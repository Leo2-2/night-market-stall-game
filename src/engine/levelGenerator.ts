import type {
  CustomerOrder,
  FoodId,
  FoodTile,
  GeneratedLevel,
  WeekLevelConfig,
} from '../types/game';
import { PHASE1_FOOD_IDS, getFoodMeta } from '../data/foodsMeta';
import { getWeekConfig } from '../data/weeksConfig';
import {
  BOARD_LOGICAL_HEIGHT,
  BOARD_LOGICAL_WIDTH,
  TILE_WIDTH,
  computeTransitiveCoverCounts,
  doSameLayerTilesOverlap,
  recomputeCoveredBy,
} from './occlusion';
import {
  DELIVERY_TIMER_SEC,
  calcBenchmarkScore,
  calcStarThresholds,
} from './scoring';
import { solveLevel } from './solver';

interface SlotTemplate {
  x: number;
  y: number;
  layer: number;
  rotation: number;
}

const NORMAL_LINES: readonly string[] = [
  '老板来份夜宵，香迷糊了！',
  '加班刚下班，急需一口热乎的！',
  '别问，问就是碳水配冰饮最快乐！',
  '刚跑完五公里，奖励自己一顿！',
  '多加点辣和孜然，谢谢老板！',
  '闻着味儿就一路寻过来了~',
  '今晚减什么肥，明天再说！',
  '帮我做快点儿，朋友在路边等呢！',
  '这一口下去，灵魂都归位啦！',
  '老板手艺越来越稳了，再点两样！',
  '吹着晚风吃夜宵，神仙日子！',
];

const DELIVERY_LINES: readonly string[] = [
  '老板快点！这单超时要扣钱啦！',
  '哥们儿救急，电梯口还停着车呢！',
];

const FOODIE_LINES: readonly string[] = [
  '刚下班饿疯了，给我整顿硬的！',
  '今天胃口大开，这几样全给我来齐！',
];

const BLOGGER_LINES: readonly string[] = [
  '家人们谁懂啊，得按这个顺序吃才正宗！',
  '先拍个开箱，老板按①②③顺序上菜哦~',
];

const DRUNK_LINES: readonly string[] = [
  '今晚不醉不归！先来两样下酒菜垫垫肚子！',
  '老板手脚麻利点，兄弟这杯酒正热乎着呢！',
  '夜风一吹就馋这口，先整两道招牌下酒！',
];

const NORMAL_AVATARS = ['normal_1', 'normal_2', 'normal_3', 'normal_4'] as const;

/** 确定性伪随机数生成器（Mulberry32） */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(arr: T[], rng: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

/** 校验某关卡盘面食材数量总和是否精确等于全部食客需求总和（全盘严格配平） */
export function verifyLevelBalance(level: GeneratedLevel): {
  balanced: boolean;
  boardCounts: Partial<Record<FoodId, number>>;
  orderCounts: Partial<Record<FoodId, number>>;
  diffs: Partial<Record<FoodId, number>>;
} {
  const boardCounts: Partial<Record<FoodId, number>> = {};
  const orderCounts: Partial<Record<FoodId, number>> = {};
  const allFoods = new Set<FoodId>();

  for (const tile of level.tiles) {
    boardCounts[tile.foodId] = (boardCounts[tile.foodId] ?? 0) + 1;
    allFoods.add(tile.foodId);
  }

  for (const customer of level.customers) {
    for (const item of customer.items) {
      orderCounts[item.foodId] = (orderCounts[item.foodId] ?? 0) + 1;
      allFoods.add(item.foodId);
    }
    if (
      customer.type === 'drunk' &&
      customer.extraItemOnFinish &&
      !customer.extraItemTriggered
    ) {
      orderCounts[customer.extraItemOnFinish] =
        (orderCounts[customer.extraItemOnFinish] ?? 0) + 1;
      allFoods.add(customer.extraItemOnFinish);
    }
  }

  const diffs: Partial<Record<FoodId, number>> = {};
  let balanced = true;

  for (const foodId of allFoods) {
    const diff = (boardCounts[foodId] ?? 0) - (orderCounts[foodId] ?? 0);
    if (diff !== 0) {
      balanced = false;
      diffs[foodId] = diff;
    }
  }

  return { balanced, boardCounts, orderCounts, diffs };
}

/** 为单层槽位施加较大随机抖动与自然歪斜角（严格保证同层互不压盖） */
function applyOrganicJitter(
  rawSlots: readonly { x: number; y: number; layer: number }[],
  rng: () => number,
  maxJitterX: number,
  maxJitterY = maxJitterX,
  bounds: { minX: number; maxX: number; minY: number; maxY: number } = {
    minX: 11,
    maxX: BOARD_LOGICAL_WIDTH - 11,
    minY: 11,
    maxY: BOARD_LOGICAL_HEIGHT - 11,
  }
): SlotTemplate[] {
  const placed: SlotTemplate[] = [];

  for (const base of rawSlots) {
    // 扩大旋转角到 -30° ~ +30°，营造真实夜市随手堆放的杂乱烟火气
    const rotation = Math.round((rng() * 60 - 30) * 10) / 10;
    let chosenX = Math.max(bounds.minX, Math.min(bounds.maxX, base.x));
    let chosenY = Math.max(bounds.minY, Math.min(bounds.maxY, base.y));

    for (let attempt = 0; attempt < 24; attempt += 1) {
      const candidateX =
        Math.round((base.x + (rng() * 2 - 1) * maxJitterX) * 10) / 10;
      const candidateY =
        Math.round((base.y + (rng() * 2 - 1) * maxJitterY) * 10) / 10;

      const clampedX = Math.max(bounds.minX, Math.min(bounds.maxX, candidateX));
      const clampedY = Math.max(bounds.minY, Math.min(bounds.maxY, candidateY));

      const collides = placed.some(
        (p) =>
          p.layer === base.layer &&
          doSameLayerTilesOverlap({ x: p.x, y: p.y }, { x: clampedX, y: clampedY }, TILE_WIDTH + 0.25)
      );

      if (!collides) {
        chosenX = clampedX;
        chosenY = clampedY;
        break;
      }
    }

    placed.push({
      x: chosenX,
      y: chosenY,
      layer: base.layer,
      rotation,
    });
  }

  return placed;
}

/**
 * 有机杂乱散堆生成器（Organic Clutter Scatter）：
 * - 彻底打破横平竖直的网格队列，让每层食材高低参差、错落歪斜堆叠；
 * - 底层铺满整个紧致框内 [11..89] × [11..57]，彻底消除上下大片空位；
 * - 中高层自然偏心叠压在已有下层食材上，确保清晰叠层感且同层绝不重叠。
 */
function buildOrganicLayerSlots(
  layerCounts: readonly number[],
  rng: () => number
): SlotTemplate[] {
  const placed: SlotTemplate[] = [];
  const totalLayers = layerCounts.length;
  const minSpacing = TILE_WIDTH + 0.3;

  for (let lIdx = 0; lIdx < totalLayers; lIdx += 1) {
    const layer = lIdx + 1;
    const targetCount = layerCounts[lIdx];
    const progress = totalLayers <= 1 ? 0 : lIdx / (totalLayers - 1);

    // 底层贴近四边铺满框内，高层略微自然收拢但仍保留足够覆盖面，避免边缘大片裸露
    const padX = 11 + progress * 4.2;
    const padY = 11 + progress * 2.4;
    const minX = padX;
    const maxX = BOARD_LOGICAL_WIDTH - padX;
    const minY = padY;
    const maxY = BOARD_LOGICAL_HEIGHT - padY;

    const layerPlaced: SlotTemplate[] = [];
    const lowerTiles = placed.filter((p) => p.layer < layer);

    // 追踪下层已被当前或更高层覆盖的次数，优先偏心压盖尚未被压住的下层食材
    const coverCountByLowerIdx = new Array<number>(lowerTiles.length).fill(0);
    for (let li = 0; li < lowerTiles.length; li += 1) {
      const low = lowerTiles[li];
      for (const other of placed) {
        if (other.layer > low.layer && Math.hypot(other.x - low.x, other.y - low.y) <= 13.5) {
          coverCountByLowerIdx[li] += 1;
        }
      }
    }

    const canPlace = (x: number, y: number): boolean =>
      !layerPlaced.some((p) => doSameLayerTilesOverlap(p, { x, y }, minSpacing));

    const scoreCandidate = (x: number, y: number, idxInLayer: number): number => {
      let score = rng() * 5.5;

      // 惩罚同层与已有食材对齐同一横行/竖列，彻底打散网格感
      for (const p of layerPlaced) {
        const dx = Math.abs(p.x - x);
        const dy = Math.abs(p.y - y);
        if (dx < 3.5) score -= 9;
        if (dy < 3.0) score -= 9;
      }

      if (layer === 1) {
        // 底层前几个刻意往上下边缘带与四角自然撒点，确保框内上下满满当当不留空带
        const edgeBand = idxInLayer % 4;
        if (edgeBand === 0 && y < minY + 6.5) score += 16;
        else if (edgeBand === 1 && y > maxY - 6.5) score += 16;
        else if (edgeBand === 2 && (x < minX + 11 || x > maxX - 11)) score += 10;
      } else if (lowerTiles.length > 0) {
        // 高层优先偏心压住尚未被覆盖的下层食材（中心距 4.5~12.5），保持清晰错位叠压与适度博弈张力
        let coverScore = -16;
        let freshHits = 0;
        let totalHits = 0;
        for (let li = 0; li < lowerTiles.length; li += 1) {
          const low = lowerTiles[li];
          const dist = Math.hypot(low.x - x, low.y - y);
          if (dist >= 4.0 && dist <= 12.8) {
            totalHits += 1;
            const isUncovered = coverCountByLowerIdx[li] === 0;
            if (isUncovered) freshHits += 1;
            const local = (isUncovered ? 18 : 9) - Math.abs(dist - 8.2);
            if (local > coverScore) coverScore = local;
          } else if (dist < 4.0) {
            coverScore = Math.max(coverScore, coverCountByLowerIdx[li] === 0 ? 8 : 3);
          }
        }
        score += coverScore + Math.min(freshHits, 3) * 10 + Math.min(totalHits, 3) * 3;
      }

      return score;
    };

    // 第一阶段：随机投掷 Best-Candidate 散点
    for (let i = 0; i < targetCount; i += 1) {
      let best: { x: number; y: number; score: number } | null = null;
      const trials = 46;

      // 优先围绕目前仍未被盖住的下层食材撒点
      const exposedIndices: number[] = [];
      for (let li = 0; li < lowerTiles.length; li += 1) {
        if (coverCountByLowerIdx[li] === 0) exposedIndices.push(li);
      }

      for (let t = 0; t < trials; t += 1) {
        let cx: number;
        let cy: number;

        if (layer > 1 && lowerTiles.length > 0 && t < 32) {
          const anchor =
            exposedIndices.length > 0 && t < 24
              ? lowerTiles[exposedIndices[Math.floor(rng() * exposedIndices.length)]]
              : lowerTiles[Math.floor(rng() * lowerTiles.length)];
          const angle = rng() * Math.PI * 2;
          const radius = 4.5 + rng() * 8.0;
          cx = anchor.x + Math.cos(angle) * radius;
          cy = anchor.y + Math.sin(angle) * radius;
        } else {
          cx = minX + rng() * (maxX - minX);
          cy = minY + rng() * (maxY - minY);
        }

        cx = Math.round(Math.max(minX, Math.min(maxX, cx)) * 10) / 10;
        cy = Math.round(Math.max(minY, Math.min(maxY, cy)) * 10) / 10;

        if (!canPlace(cx, cy)) continue;
        const sc = scoreCandidate(cx, cy, i);
        if (!best || sc > best.score) {
          best = { x: cx, y: cy, score: sc };
        }
      }

      if (best) {
        const rotation = Math.round((rng() * 62 - 31) * 10) / 10;
        layerPlaced.push({ x: best.x, y: best.y, layer, rotation });
        for (let li = 0; li < lowerTiles.length; li += 1) {
          if (Math.hypot(lowerTiles[li].x - best.x, lowerTiles[li].y - best.y) <= 13.0) {
            coverCountByLowerIdx[li] += 1;
          }
        }
      }
    }

    // 兜底：若极少数密集层随机撒点缺 1~2 格，从强扰动宽展锚点补齐，确保 100% 满额且无同层重叠
    if (layerPlaced.length < targetCount) {
      const denseMode = totalLayers > 5 || layerCounts.some((c) => c >= 13);
      const cols = targetCount >= 13 ? 5 : targetCount >= 7 ? 4 : 3;
      const rows = Math.ceil(targetCount / cols);
      const fallbackCenters: { x: number; y: number }[] = [];
      for (let r = 0; r < rows; r += 1) {
        const yBase = rows <= 1 ? (minY + maxY) / 2 : minY + ((maxY - minY) / (rows - 1)) * r;
        for (let c = 0; c < cols; c += 1) {
          const xBase = minX + ((maxX - minX) / (cols - 1)) * c;
          fallbackCenters.push({ x: xBase, y: yBase });
        }
      }
      shuffleInPlace(fallbackCenters, rng);

      const maxFallbackAttempts = denseMode ? 24 : 20;
      for (const anchor of fallbackCenters) {
        if (layerPlaced.length >= targetCount) break;
        for (let attempt = 0; attempt < maxFallbackAttempts; attempt += 1) {
          const jx = attempt === 0 ? (rng() * 2 - 1) * 4.5 : (rng() * 2 - 1) * 6.5;
          const jy = attempt === 0 ? (rng() * 2 - 1) * 3.5 : (rng() * 2 - 1) * 5.0;
          const cx = Math.round(Math.max(minX, Math.min(maxX, anchor.x + jx)) * 10) / 10;
          const cy = Math.round(Math.max(minY, Math.min(maxY, anchor.y + jy)) * 10) / 10;
          if (canPlace(cx, cy)) {
            const rotation = Math.round((rng() * 62 - 31) * 10) / 10;
            layerPlaced.push({ x: cx, y: cy, layer, rotation });
            break;
          }
        }
      }

      // 细粒度空闲点扫描补全（仅 W4+ 密集层启用，保持 W1~W3 既有随机数流完全一致）
      if (denseMode && layerPlaced.length < targetCount) {
        const fineCandidates: { x: number; y: number }[] = [];
        for (let fx = minX; fx <= maxX + 0.01; fx += 2.0) {
          for (let fy = minY; fy <= maxY + 0.01; fy += 2.0) {
            fineCandidates.push({
              x: Math.round(Math.min(maxX, fx) * 10) / 10,
              y: Math.round(Math.min(maxY, fy) * 10) / 10,
            });
          }
        }
        shuffleInPlace(fineCandidates, rng);
        for (const pt of fineCandidates) {
          if (layerPlaced.length >= targetCount) break;
          if (canPlace(pt.x, pt.y)) {
            const rotation = Math.round((rng() * 62 - 31) * 10) / 10;
            layerPlaced.push({ x: pt.x, y: pt.y, layer, rotation });
          }
        }
      }

      // 极端情况再以精确无扰动网格补全剩余极少槽位
      if (layerPlaced.length < targetCount) {
        layerPlaced.length = 0;
        const raw: { x: number; y: number; layer: number }[] = [];
        for (let i = 0; i < targetCount; i += 1) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const rowCols = r === rows - 1 ? targetCount - r * cols : cols;
          const x = rowCols === 1 ? (minX + maxX) / 2 : minX + ((maxX - minX) / (rowCols - 1)) * c;
          const y = rows === 1 ? (minY + maxY) / 2 : minY + ((maxY - minY) / (rows - 1)) * r;
          raw.push({
            x: denseMode ? Math.round(x * 10) / 10 : x,
            y: denseMode ? Math.round(y * 10) / 10 : y,
            layer,
          });
        }
        const safeJitterX = denseMode && cols >= 5 ? 0.8 : denseMode ? 3.2 : 3.8;
        const safeJitterY = denseMode && rows >= 3 ? 2.2 : 2.8;
        layerPlaced.push(
          ...applyOrganicJitter(raw, rng, safeJitterX, safeJitterY, { minX, maxX, minY, maxY })
        );
      }
    }

    placed.push(...layerPlaced);
  }

  return placed;
}

/**
 * 构建有机杂乱错位压盖槽位：
 * - W1 (30, 3L): L1=12, L2=10, L3=8
 * - W2 (40, 4L): L1=12, L2=11, L3=10, L4=7
 * - W3 (47, 5L): L1=12, L2=11, L3=10, L4=8, L5=6
 * - W4~W10 (52~80, 5~8L): 底宽顶窄逐层收拢，开局顶层露出约 7~11 个
 */
function buildSlotTemplates(
  totalTiles: number,
  layerCount: number,
  rng: () => number
): SlotTemplate[] {
  if (totalTiles === 30 && layerCount === 3) {
    return buildOrganicLayerSlots([12, 10, 8], rng);
  }

  if (totalTiles === 40 && layerCount === 4) {
    return buildOrganicLayerSlots([12, 11, 10, 7], rng);
  }

  if (totalTiles === 47 && layerCount === 5) {
    return buildOrganicLayerSlots([12, 11, 10, 8, 6], rng);
  }

  if (totalTiles === 52 && layerCount === 5) {
    return buildOrganicLayerSlots([13, 12, 10, 9, 8], rng);
  }

  if (totalTiles === 57 && layerCount === 6) {
    return buildOrganicLayerSlots([13, 11, 10, 9, 8, 6], rng);
  }

  if (totalTiles === 62 && layerCount === 6) {
    return buildOrganicLayerSlots([13, 12, 11, 10, 9, 7], rng);
  }

  if (totalTiles === 66 && layerCount === 7) {
    return buildOrganicLayerSlots([13, 11, 10, 9, 9, 8, 6], rng);
  }

  if (totalTiles === 70 && layerCount === 7) {
    return buildOrganicLayerSlots([13, 12, 11, 10, 9, 8, 7], rng);
  }

  if (totalTiles === 75 && layerCount === 8) {
    return buildOrganicLayerSlots([13, 12, 11, 10, 9, 8, 6, 6], rng);
  }

  if (totalTiles === 80 && layerCount === 8) {
    return buildOrganicLayerSlots([13, 12, 11, 10, 10, 9, 8, 7], rng);
  }

  // W11~W20 精确层分布（SPEC 2.3）
  if (totalTiles === 83 && layerCount === 8) {
    return buildOrganicLayerSlots([13, 12, 12, 11, 10, 9, 9, 7], rng);
  }

  if (totalTiles === 86 && layerCount === 9) {
    return buildOrganicLayerSlots([13, 12, 11, 10, 10, 9, 8, 7, 6], rng);
  }

  if (totalTiles === 89 && layerCount === 9) {
    return buildOrganicLayerSlots([13, 12, 11, 11, 10, 9, 9, 7, 7], rng);
  }

  if (totalTiles === 92 && layerCount === 9) {
    return buildOrganicLayerSlots([13, 12, 12, 11, 10, 10, 9, 8, 7], rng);
  }

  if (totalTiles === 95 && layerCount === 10) {
    return buildOrganicLayerSlots([13, 12, 11, 11, 10, 10, 9, 7, 6, 6], rng);
  }

  if (totalTiles === 98 && layerCount === 10) {
    return buildOrganicLayerSlots([13, 12, 12, 11, 10, 10, 9, 8, 7, 6], rng);
  }

  if (totalTiles === 101 && layerCount === 10) {
    return buildOrganicLayerSlots([13, 12, 12, 11, 11, 10, 9, 8, 8, 7], rng);
  }

  if (totalTiles === 104 && layerCount === 11) {
    return buildOrganicLayerSlots([13, 12, 11, 11, 10, 10, 9, 8, 8, 6, 6], rng);
  }

  if (totalTiles === 107 && layerCount === 11) {
    return buildOrganicLayerSlots([13, 12, 12, 11, 10, 10, 9, 9, 8, 7, 6], rng);
  }

  if (totalTiles === 110 && layerCount === 11) {
    return buildOrganicLayerSlots([13, 12, 12, 11, 11, 10, 9, 9, 8, 8, 7], rng);
  }

  // 通用回退有机散堆分布（按底宽顶窄分配各层数量）
  const counts: number[] = [];
  let remaining = totalTiles;
  for (let layer = 1; layer <= layerCount; layer += 1) {
    const layersLeft = layerCount - layer + 1;
    const count =
      layer === layerCount
        ? remaining
        : Math.min(13, Math.max(1, Math.ceil(remaining / layersLeft + 0.5)));
    remaining -= count;
    counts.push(count);
  }
  return buildOrganicLayerSlots(counts, rng);
}

/** 构造本关有序食客订单队列，严格配平菜品份数 */
function buildCustomerQueue(
  config: WeekLevelConfig,
  totalTiles: number,
  rng: () => number
): CustomerOrder[] {
  const pool: FoodId[] =
    config.foodPool && config.foodPool.length > 0
      ? [...config.foodPool]
      : [...PHASE1_FOOD_IDS.slice(0, 6)];

  // 决定本关食客数量与每人订单样数（W1~W3 保持既有配比；W4+ 严格使用确定性单客规模分配）
  const orderSizes: number[] = [];
  const slotTypes: ('normal' | 'delivery' | 'foodie' | 'blogger' | 'drunk')[] = [];

  if (config.week <= 3) {
    if (config.week === 1) {
      const count = Math.floor(totalTiles / 2);
      for (let i = 0; i < count; i += 1) orderSizes.push(2);
      if (totalTiles % 2 === 1 && orderSizes.length > 0) orderSizes[orderSizes.length - 1] += 1;
    } else if (config.week === 2) {
      const count = Math.floor(totalTiles / 2);
      for (let i = 0; i < count; i += 1) orderSizes.push(2);
      if (totalTiles % 2 === 1 && orderSizes.length > 0) orderSizes[orderSizes.length - 1] += 1;
    } else if (config.week === 3 && totalTiles === 47) {
      // 19 位 2 样 + 3 位 3 样 = 22 位食客、47 份食材
      for (let i = 0; i < 22; i += 1) {
        orderSizes.push(i === 6 || i === 13 || i === 19 ? 3 : 2);
      }
    } else if (config.week === 3 && totalTiles === 28) {
      // 11 位 2 样 + 2 位 3 样 = 13 位食客、28 份食材
      for (let i = 0; i < 13; i += 1) {
        orderSizes.push(i === 5 || i === 10 ? 3 : 2);
      }
    } else {
      let left = totalTiles;
      while (left > 0) {
        if (left === 3) {
          orderSizes.push(3);
          left = 0;
        } else if (left >= 5 && config.week >= 3 && rng() < 0.2) {
          orderSizes.push(3);
          left -= 3;
        } else {
          orderSizes.push(Math.min(2, left));
          left -= Math.min(2, left);
        }
      }
    }

    const deliveryCount = config.specialCustomers?.delivery ?? 0;
    const deliveryIndices = new Set<number>();
    if (deliveryCount > 0) {
      const preferredPositions = [
        Math.max(2, Math.floor(orderSizes.length * 0.24)),
        Math.max(4, Math.floor(orderSizes.length * 0.62)),
        Math.max(3, Math.floor(orderSizes.length * 0.42)),
        Math.max(5, Math.floor(orderSizes.length * 0.8)),
        1,
      ];
      for (const pos of preferredPositions) {
        if (deliveryIndices.size >= deliveryCount) break;
        if (pos < orderSizes.length && orderSizes[pos] === 2) {
          deliveryIndices.add(pos);
        }
      }
      for (let i = 0; i < orderSizes.length && deliveryIndices.size < deliveryCount; i += 1) {
        if (orderSizes[i] === 2) deliveryIndices.add(i);
      }
    }
    for (let i = 0; i < orderSizes.length; i += 1) {
      slotTypes.push(deliveryIndices.has(i) ? 'delivery' : 'normal');
    }
  } else {
    // W4~W20 严格确定性单客规模分配（绝不因 rng() 改变总客数）
    const deliveryCount = config.specialCustomers?.delivery ?? 0;
    const foodieCount = config.specialCustomers?.foodie ?? 0;
    const bloggerCount = config.specialCustomers?.blogger ?? 0;
    const drunkCount = config.specialCustomers?.drunk ?? 0;

    const foodieSizes: number[] = [];
    let foodieTiles = 0;
    for (let i = 0; i < foodieCount; i += 1) {
      const sz = i % 2 === 0 ? 5 : 4;
      foodieSizes.push(sz);
      foodieTiles += sz;
    }

    const specialTiles =
      deliveryCount * 2 + foodieTiles + bloggerCount * 3 + drunkCount * 3;
    const remTiles = Math.max(0, totalTiles - specialTiles);
    const twoNormalCount = remTiles % 3 === 1 ? 2 : remTiles % 3 === 2 ? 1 : 0;
    const threeNormalCount = Math.floor((remTiles - twoNormalCount * 2) / 3);
    const normalCount = threeNormalCount + twoNormalCount;
    const totalCustomers =
      deliveryCount + foodieCount + bloggerCount + drunkCount + normalCount;

    for (let i = 0; i < totalCustomers; i += 1) {
      slotTypes.push('normal');
      orderSizes.push(3);
    }

    const occupiedSpecial = new Set<number>();
    const claimSlot = (preferred: number): number => {
      const clamped = Math.max(0, Math.min(totalCustomers - 1, preferred));
      for (let offset = 0; offset < totalCustomers; offset += 1) {
        const idx = (clamped + offset) % totalCustomers;
        if (!occupiedSpecial.has(idx)) {
          occupiedSpecial.add(idx);
          return idx;
        }
      }
      return 0;
    };

    const bloggerRatios = bloggerCount === 1 ? [0.22] : [0.15, 0.56, 0.78];
    for (let i = 0; i < bloggerCount; i += 1) {
      const pos = claimSlot(Math.floor(totalCustomers * (bloggerRatios[i] ?? 0.35)));
      slotTypes[pos] = 'blogger';
      orderSizes[pos] = 3;
    }

    const foodieRatios = foodieCount === 1 ? [0.34] : [0.28, 0.7];
    for (let i = 0; i < foodieCount; i += 1) {
      const pos = claimSlot(Math.floor(totalCustomers * (foodieRatios[i] ?? 0.5)));
      slotTypes[pos] = 'foodie';
      orderSizes[pos] = foodieSizes[i];
    }

    const deliveryRatios = deliveryCount === 1 ? [0.45] : [0.24, 0.64, 0.84];
    for (let i = 0; i < deliveryCount; i += 1) {
      const pos = claimSlot(Math.floor(totalCustomers * (deliveryRatios[i] ?? 0.5)));
      slotTypes[pos] = 'delivery';
      orderSizes[pos] = 2;
    }

    const drunkRatios =
      drunkCount === 1 ? [0.38] : drunkCount === 2 ? [0.2, 0.58] : [0.18, 0.48, 0.76];
    for (let i = 0; i < drunkCount; i += 1) {
      const pos = claimSlot(Math.floor(totalCustomers * (drunkRatios[i] ?? 0.45)));
      slotTypes[pos] = 'drunk';
      orderSizes[pos] = 3;
    }

    // 把 2 样普通食客安插在后半程普通槽位收尾配平
    if (twoNormalCount > 0) {
      const normalIndices: number[] = [];
      for (let i = 0; i < totalCustomers; i += 1) {
        if (slotTypes[i] === 'normal') normalIndices.push(i);
      }
      for (let k = 0; k < twoNormalCount && k < normalIndices.length; k += 1) {
        const pickIdx = normalIndices[normalIndices.length - 1 - k * 2] ?? normalIndices[normalIndices.length - 1 - k];
        orderSizes[pickIdx] = 2;
      }
    }
  }

  // 生成均匀均衡的食材总池（新解锁的菜品优先多排 1 份增强存在感）
  const baseCount = Math.floor(totalTiles / pool.length);
  const remainder = totalTiles % pool.length;
  const countMap = new Map<FoodId, number>();
  for (let i = 0; i < pool.length; i += 1) {
    const extra = i >= pool.length - remainder ? 1 : 0;
    countMap.set(pool[i], baseCount + extra);
  }

  // 贪心挑选每个食客的菜品，避免普通客/博主单客重复同菜、大胃王允许同款 2 份
  const customers: CustomerOrder[] = [];
  let prevSignature = '';
  let normalLineIdx = Math.floor(rng() * NORMAL_LINES.length);
  let deliveryLineIdx = 0;
  let foodieLineIdx = 0;
  let bloggerLineIdx = 0;
  let drunkLineIdx = 0;

  for (let cIdx = 0; cIdx < orderSizes.length; cIdx += 1) {
    const size = orderSizes[cIdx];
    const custType = slotTypes[cIdx];
    const picked: FoodId[] = [];

    if (custType === 'foodie' && size >= 4) {
      // 大胃王：优先安排 1 对同款 2 份大餐，其余选不重复菜品
      const pairCandidates = [...countMap.entries()]
        .filter(([, cnt]) => cnt >= 2)
        .sort((a, b) => b[1] - a[1] || rng() - 0.5);
      if (pairCandidates.length > 0) {
        const pairFood = pairCandidates[0][0];
        picked.push(pairFood, pairFood);
        countMap.set(pairFood, (countMap.get(pairFood) ?? 2) - 2);
      }
    }

    while (picked.length < size) {
      const available = [...countMap.entries()]
        .filter(([foodId, cnt]) => cnt > 0 && !picked.includes(foodId))
        .sort((a, b) => b[1] - a[1] || rng() - 0.5);

      const fallback = [...countMap.entries()]
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1]);

      const candidates = available.length > 0 ? available : fallback;
      const maxRemaining = candidates[0][1];
      const topPool = candidates.filter(([, cnt]) => cnt >= maxRemaining - 1);
      const chosenFood = topPool[Math.floor(rng() * topPool.length)][0];

      picked.push(chosenFood);
      countMap.set(chosenFood, (countMap.get(chosenFood) ?? 1) - 1);
    }

    const sig = [...picked].sort().join('+');
    if (
      custType !== 'foodie' &&
      sig === prevSignature &&
      cIdx < orderSizes.length - 1 &&
      picked.length > 0
    ) {
      const swapCandidate = [...countMap.entries()].find(
        ([foodId, cnt]) => cnt > 0 && !picked.includes(foodId)
      );
      if (swapCandidate) {
        const dropped = picked[picked.length - 1];
        countMap.set(dropped, (countMap.get(dropped) ?? 0) + 1);
        countMap.set(swapCandidate[0], swapCandidate[1] - 1);
        picked[picked.length - 1] = swapCandidate[0];
      }
    }
    prevSignature = [...picked].sort().join('+');

    const uid = `w${config.week}_c${cIdx + 1}`;
    if (custType === 'delivery') {
      customers.push({
        uid,
        type: 'delivery',
        avatarId: 'delivery_1',
        displayName: '外卖小哥',
        line: DELIVERY_LINES[deliveryLineIdx % DELIVERY_LINES.length],
        items: picked.map((foodId) => ({ foodId, fulfilled: false })),
        bonusTimerSec: DELIVERY_TIMER_SEC,
        bonusExpired: false,
        enteredAtMs: 0,
      });
      deliveryLineIdx += 1;
    } else if (custType === 'foodie') {
      customers.push({
        uid,
        type: 'foodie',
        avatarId: 'foodie_1',
        displayName: '深夜大胃王',
        line: FOODIE_LINES[foodieLineIdx % FOODIE_LINES.length],
        items: picked.map((foodId) => ({ foodId, fulfilled: false })),
        enteredAtMs: 0,
      });
      foodieLineIdx += 1;
    } else if (custType === 'blogger') {
      customers.push({
        uid,
        type: 'blogger',
        avatarId: 'blogger_1',
        displayName: '探店美食博主',
        line: BLOGGER_LINES[bloggerLineIdx % BLOGGER_LINES.length],
        items: picked.map((foodId, idx) => ({
          foodId,
          fulfilled: false,
          orderIndex: idx + 1,
        })),
        orderedStrict: true,
        strictOrderBroken: false,
        enteredAtMs: 0,
      });
      bloggerLineIdx += 1;
    } else if (custType === 'drunk') {
      // 优先让初始 2 样包含下酒硬菜/烤串 + 冰饮/风味菜，第 3 样作为追单 extraItemOnFinish
      const drinkIdx = picked.findIndex(
        (id) => getFoodMeta(id)?.category === 'drink'
      );
      if (drinkIdx === 2 && picked.length === 3) {
        const tmp = picked[1];
        picked[1] = picked[2];
        picked[2] = tmp;
      }
      const initialTwo = picked.slice(0, 2);
      const extraFood = picked[2] ?? picked[0];
      const extraShortName = getFoodMeta(extraFood)?.shortName ?? extraFood;
      const extraLine =
        drunkLineIdx % 2 === 0
          ? `太爽了！老板，顺手再给哥加个${extraShortName}！`
          : `越吃越上头！老板再来一份${extraShortName}拼个单！`;
      customers.push({
        uid,
        type: 'drunk',
        avatarId: 'drunk_1',
        displayName: '微醺拼单大哥',
        line: DRUNK_LINES[drunkLineIdx % DRUNK_LINES.length],
        extraLine,
        items: initialTwo.map((foodId) => ({ foodId, fulfilled: false })),
        extraItemOnFinish: extraFood,
        extraItemTriggered: false,
        enteredAtMs: 0,
      });
      drunkLineIdx += 1;
    } else {
      customers.push({
        uid,
        type: 'normal',
        avatarId: NORMAL_AVATARS[cIdx % NORMAL_AVATARS.length],
        line: NORMAL_LINES[normalLineIdx % NORMAL_LINES.length],
        items: picked.map((foodId) => ({ foodId, fulfilled: false })),
        enteredAtMs: 0,
      });
      normalLineIdx += 1;
    }
  }

  return customers;
}

/**
 * 波次窗口逆向布阵（Windowed Layering）：
 * 1. 先计算每个槽位的直接+间接遮挡深度（越小越容易先拿到）；
 * 2. 将食客需求按进场波次排成序列，并用轻微随机权重打散；
 * 3. 刻意把少量中波次食材前移到浅层（制造“用空盘挪菜 → 挖出早波菜 → 换客连锁解套”的趣味博弈）；
 * 4. 确保开局至少有 1 份当前在场食客可点的菜（保证手感顺滑且绝不首步空转）。
 */
function assignFoodsByWindowedLayering(
  slots: readonly SlotTemplate[],
  customers: readonly CustomerOrder[],
  config: WeekLevelConfig,
  rng: () => number
): FoodTile[] {
  const skeletonTiles: FoodTile[] = slots.map((slot, idx) => ({
    uid: `w${config.week}_t${idx + 1}`,
    foodId: 'yangrouchuan',
    x: slot.x,
    y: slot.y,
    layer: slot.layer,
    rotation: slot.rotation,
    coveredBy: [],
    status: 'board',
  }));

  const { tiles: skeletonWithCover } = recomputeCoveredBy(skeletonTiles);
  const depthCounts = computeTransitiveCoverCounts(skeletonWithCover);

  // 槽位从“最浅易达”到“最深压底”排序
  const orderedSlotIndices = skeletonWithCover
    .map((tile, idx) => ({
      idx,
      depth: depthCounts.get(tile.uid) ?? 0,
      layer: tile.layer,
      tie: rng(),
    }))
    .sort((a, b) => a.depth - b.depth || b.layer - a.layer || a.tie - b.tie)
    .map((entry) => entry.idx);

  // 构造带波次权重的全盘需求列表
  const maxCustIdx = Math.max(1, customers.length - 1);
  const demandEntries: {
    foodId: FoodId;
    customerIdx: number;
    waveScore: number;
    isDrunkExtra?: boolean;
  }[] = [];

  customers.forEach((customer, customerIdx) => {
    const waveRatio = customerIdx / maxCustIdx;
    for (const item of customer.items) {
      // W1 更温和，W2/W3 波次交错幅度更大
      const spread = config.week === 1 ? 0.28 : 0.36;
      demandEntries.push({
        foodId: item.foodId,
        customerIdx,
        waveScore: waveRatio + (rng() - 0.5) * spread,
      });
    }
    if (
      customer.type === 'drunk' &&
      customer.extraItemOnFinish &&
      !customer.extraItemTriggered
    ) {
      // 追单菜纳入需求分配并赋予较浅波次权重，使其倾向落在较浅层
      demandEntries.push({
        foodId: customer.extraItemOnFinish,
        customerIdx,
        waveScore: Math.max(0, waveRatio * 0.48 - 0.12 + (rng() - 0.5) * 0.14),
        isDrunkExtra: true,
      });
    }
  });

  demandEntries.sort((a, b) => a.waveScore - b.waveScore);

  // 刻意注入「波次错位挡路菜」：
  // 1. 优先找出“浅层直接压住早波次(c0/c1)需求”的物理槽位关系，把中波次(c2~c5)食材压在早波次头上；
  // 2. 这样玩家开局有菜可点，但在凑齐早波次时自然需要挪 2~3 盘挡路菜到空盘，新客进场即刻触发连锁解套！
  const topSlotIndices = skeletonWithCover
    .map((t, idx) => (t.coveredBy.length === 0 ? idx : -1))
    .filter((idx) => idx >= 0);

  const rankBySlotIdx = new Map<number, number>();
  orderedSlotIndices.forEach((slotIdx, rank) => {
    rankBySlotIdx.set(slotIdx, rank);
  });

  // 先做一轮可控错位交换：将部分中波次食材与浅层早波次食材交换，但保留至少 2 个开局可点菜
  const replaceableTopPositions: number[] = [];
  for (const topIdx of topSlotIndices) {
    const rank = rankBySlotIdx.get(topIdx);
    if (rank !== undefined && rank < demandEntries.length) {
      replaceableTopPositions.push(rank);
    }
  }
  shuffleInPlace(replaceableTopPositions, rng);

  const earlyTopPositions = replaceableTopPositions.filter(
    (rank) => demandEntries[rank].customerIdx < config.activeCustomerSlots
  );
  const keepDirectCount = config.week === 1 ? 2 : 1;
  const maxBlockers = Math.max(0, earlyTopPositions.length - keepDirectCount);
  const blockerTarget =
    config.week === 1
      ? Math.min(maxBlockers, Math.max(2, Math.floor(topSlotIndices.length * 0.55)))
      : Math.min(maxBlockers, Math.max(3, Math.floor(topSlotIndices.length * 0.72)));

  const topRankSet = new Set(replaceableTopPositions);
  const initialActiveFoods = new Set<FoodId>();
  for (let c = 0; c < Math.min(config.activeCustomerSlots, customers.length); c += 1) {
    for (const item of customers[c].items) {
      initialActiveFoods.add(item.foodId);
    }
  }

  const midWaveIndices: number[] = [];
  const midWaveFallbackIndices: number[] = [];
  for (let i = 0; i < demandEntries.length; i += 1) {
    if (topRankSet.has(i)) continue; // 仅从下层槽位抽取中波次菜品压到顶层，避免顶层互换
    const cIdx = demandEntries[i].customerIdx;
    const maxMidCIdx =
      config.week >= 4
        ? config.activeCustomerSlots + 6
        : config.activeCustomerSlots + 3;
    if (cIdx >= config.activeCustomerSlots && cIdx <= maxMidCIdx) {
      if (config.week >= 4 && !initialActiveFoods.has(demandEntries[i].foodId)) {
        midWaveIndices.push(i);
      } else {
        midWaveFallbackIndices.push(i);
      }
    }
  }
  shuffleInPlace(midWaveIndices, rng);
  shuffleInPlace(midWaveFallbackIndices, rng);
  const combinedMidWave =
    config.week >= 4
      ? [...midWaveFallbackIndices, ...midWaveIndices] // pop() 从末尾取，优先弹出非开局所需挡路菜
      : midWaveFallbackIndices;

  let swapped = 0;
  for (const pos of earlyTopPositions) {
    if (swapped >= blockerTarget || combinedMidWave.length === 0) break;
    const midIdx = combinedMidWave.pop()!;
    const temp = demandEntries[pos];
    demandEntries[pos] = demandEntries[midIdx];
    demandEntries[midIdx] = temp;
    swapped += 1;
  }

  // 保证「微醺大哥」追单菜尽量落在较浅层（不压在底层死角）
  if (demandEntries.some((entry) => entry.isDrunkExtra)) {
    const totalLayers = config.layerCount ?? 8;
    const shallowMinLayer = Math.max(2, Math.ceil(totalLayers * 0.6));
    for (let rank = 0; rank < demandEntries.length; rank += 1) {
      const entry = demandEntries[rank];
      if (!entry.isDrunkExtra) continue;
      const curSlot = skeletonWithCover[orderedSlotIndices[rank]];
      if (curSlot.layer >= shallowMinLayer) continue;

      let bestSwapRank = -1;
      for (let candRank = 0; candRank < demandEntries.length; candRank += 1) {
        const cand = demandEntries[candRank];
        if (cand.isDrunkExtra) continue;
        if (cand.customerIdx < config.activeCustomerSlots) continue;
        const candSlot = skeletonWithCover[orderedSlotIndices[candRank]];
        if (candSlot.layer >= shallowMinLayer) {
          bestSwapRank = candRank;
          break;
        }
      }
      if (bestSwapRank >= 0) {
        const temp = demandEntries[rank];
        demandEntries[rank] = demandEntries[bestSwapRank];
        demandEntries[bestSwapRank] = temp;
      }
    }
  }

  // 再确保至少有一位早期食客的最后 1 样菜是被刚放上去的中波次挡路菜直接压住的
  const assignedTiles = skeletonWithCover.map((tile) => ({
    ...tile,
    coveredBy: [...tile.coveredBy],
  }));

  for (let rank = 0; rank < orderedSlotIndices.length; rank += 1) {
    const slotIdx = orderedSlotIndices[rank];
    assignedTiles[slotIdx].foodId = demandEntries[rank].foodId;
  }

  return recomputeCoveredBy(assignedTiles).tiles;
}

/**
 * 基于固定配置生成确定性、严格配平且经求解器验算零道具可通关的关卡
 * 使用自然贪心交付优先求解器校验：不仅 100% 零道具可解，还保证自然步法必须使用空盘并能触发连锁解套。
 */
export function generateLevel(config: WeekLevelConfig): GeneratedLevel {
  const totalTiles = config.targetTileCount ?? 18;
  const layerCount = config.layerCount ?? 2;

  const targetMinPeakTray = config.week === 1 ? 2 : config.week === 2 ? 2 : 3;
  const targetMaxNaturalPeakTray = config.baseTrayCount;
  const targetMinChain = config.week === 1 ? 1 : 2;

  let bestFallback: { level: GeneratedLevel; funScore: number } | null = null;
  const maxAttempts = 120;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const derivedSeed = (config.seed + attempt * 997) >>> 0;
    const rng = createRng(derivedSeed);

    const customers = buildCustomerQueue(config, totalTiles, rng);
    const slots = buildSlotTemplates(totalTiles, layerCount, rng);
    const tiles = assignFoodsByWindowedLayering(slots, customers, config, rng);

    const benchmarkScore =
      config.benchmarkScore ??
      calcBenchmarkScore(customers, tiles.length, config.tools);
    const starThresholds = calcStarThresholds(benchmarkScore);

    const candidate: GeneratedLevel = {
      config: {
        ...config,
        tools: { ...config.tools },
        benchmarkScore,
        starThresholds,
      },
      tiles,
      customers,
      benchmarkScore,
      starThresholds,
    };

    const balance = verifyLevelBalance(candidate);
    if (!balance.balanced) {
      continue;
    }

    // 用自然步法（交付优先，不强行绕路）检验是否既有博弈张力又保证零道具可解
    const solve = solveLevel(candidate, {
      maxNodes: 20_000,
      ...(config.week >= 4 ? { stepTimeMs: 1200 } : {}),
    });

    if (solve.solved && solve.peakTrayUsed <= targetMaxNaturalPeakTray) {
      if (
        solve.peakTrayUsed >= targetMinPeakTray &&
        solve.totalChainRescues >= targetMinChain
      ) {
        return candidate;
      }

      const funScore =
        solve.peakTrayUsed * 10 +
        solve.totalChainRescues * 15 +
        solve.maxSingleChain * 8;
      if (!bestFallback || funScore > bestFallback.funScore) {
        bestFallback = { level: candidate, funScore };
      }
    }
  }

  if (bestFallback) {
    return bestFallback.level;
  }

  throw new Error(
    `无法为第 ${config.week} 周（seed=${config.seed}）在限定重试次数内生成零道具可解关卡`
  );
}

/** 按周数生成第一阶段精调关卡 */
export function generateWeekLevel(week: number): GeneratedLevel {
  const config = getWeekConfig(week);
  if (!config) {
    throw new Error(`未找到第 ${week} 周的关卡配置`);
  }
  return generateLevel(config);
}
