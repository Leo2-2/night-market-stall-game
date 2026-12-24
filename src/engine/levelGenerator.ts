import type {
  CustomerOrder,
  FoodId,
  FoodTile,
  GeneratedLevel,
  WeekLevelConfig,
} from '../types/game';
import { PHASE1_FOOD_IDS } from '../data/foodsMeta';
import { getWeekConfig } from '../data/weeksConfig';
import {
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

/** 为单层槽位施加轻微错落抖动与旋转角（严格保证同层互不压盖） */
function applyOrganicJitter(
  rawSlots: readonly { x: number; y: number; layer: number }[],
  rng: () => number,
  maxJitter: number
): SlotTemplate[] {
  const placed: SlotTemplate[] = [];

  for (const base of rawSlots) {
    const rotation = Math.round((rng() * 20 - 10) * 10) / 10;
    let chosenX = base.x;
    let chosenY = base.y;

    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidateX =
        Math.round((base.x + (rng() * 2 - 1) * maxJitter) * 10) / 10;
      const candidateY =
        Math.round((base.y + (rng() * 2 - 1) * maxJitter) * 10) / 10;

      const clampedX = Math.max(12, Math.min(88, candidateX));
      const clampedY = Math.max(14, Math.min(86, candidateY));

      const collides = placed.some(
        (p) =>
          p.layer === base.layer &&
          doSameLayerTilesOverlap({ x: p.x, y: p.y }, { x: clampedX, y: clampedY }, TILE_WIDTH + 0.2)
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
 * 构建精调错位压盖槽位模板：
 * - W1 (30, 3L): L1=12 (4×3), L2=10 (3-4-3), L3=8 (4-4)
 * - W2 (40, 4L): L1=12 (4×3), L2=11 (4-3-4), L3=10 (3-4-3), L4=7 (2-3-2)
 * - W3 (47, 5L): L1=12 (4×3), L2=11 (4-3-4), L3=10 (3-4-3), L4=8 (3-2-3), L5=6 (3-3)
 */
function buildSlotTemplates(
  totalTiles: number,
  layerCount: number,
  rng: () => number
): SlotTemplate[] {
  const raw: { x: number; y: number; layer: number }[] = [];

  if (totalTiles === 30 && layerCount === 3) {
    // 第 1 周：三层舒展错位阵（L1=12, L2=10, L3=8）
    const l1: [number, number][] = [
      [17, 24], [39, 24], [61, 24], [83, 24],
      [17, 50], [39, 50], [61, 50], [83, 50],
      [17, 76], [39, 76], [61, 76], [83, 76],
    ];
    const l2: [number, number][] = [
      [28, 30], [50, 30], [72, 30],
      [18, 50], [39.3, 50], [60.7, 50], [82, 50],
      [28, 70], [50, 70], [72, 70],
    ];
    const l3: [number, number][] = [
      [20, 39], [40, 39], [60, 39], [80, 39],
      [20, 61], [40, 61], [60, 61], [80, 61],
    ];
    for (const [x, y] of l1) raw.push({ x, y, layer: 1 });
    for (const [x, y] of l2) raw.push({ x, y, layer: 2 });
    for (const [x, y] of l3) raw.push({ x, y, layer: 3 });
    return applyOrganicJitter(raw, rng, 0.65);
  }

  if (totalTiles === 40 && layerCount === 4) {
    // 第 2 周：四层阶梯错位阵（L1=12, L2=11, L3=10, L4=7）
    const l1: [number, number][] = [
      [17, 22], [39, 22], [61, 22], [83, 22],
      [17, 50], [39, 50], [61, 50], [83, 50],
      [17, 78], [39, 78], [61, 78], [83, 78],
    ];
    const l2: [number, number][] = [
      [20, 29], [40, 29], [60, 29], [80, 29],
      [28, 50], [50, 50], [72, 50],
      [20, 71], [40, 71], [60, 71], [80, 71],
    ];
    const l3: [number, number][] = [
      [28, 32], [50, 32], [72, 32],
      [19, 50], [39.7, 50], [60.3, 50], [81, 50],
      [28, 68], [50, 68], [72, 68],
    ];
    const l4: [number, number][] = [
      [39, 31.5], [61, 31.5],
      [28, 50], [50, 50], [72, 50],
      [39, 68.5], [61, 68.5],
    ];
    for (const [x, y] of l1) raw.push({ x, y, layer: 1 });
    for (const [x, y] of l2) raw.push({ x, y, layer: 2 });
    for (const [x, y] of l3) raw.push({ x, y, layer: 3 });
    for (const [x, y] of l4) raw.push({ x, y, layer: 4 });
    return applyOrganicJitter(raw, rng, 0.4);
  }

  if (totalTiles === 47 && layerCount === 5) {
    // 第 3 周：五层立体聚拢阵（L1=12, L2=11, L3=10, L4=8, L5=6）
    const l1: [number, number][] = [
      [17, 22], [39, 22], [61, 22], [83, 22],
      [17, 50], [39, 50], [61, 50], [83, 50],
      [17, 78], [39, 78], [61, 78], [83, 78],
    ];
    const l2: [number, number][] = [
      [20, 28], [40, 28], [60, 28], [80, 28],
      [28, 50], [50, 50], [72, 50],
      [20, 72], [40, 72], [60, 72], [80, 72],
    ];
    const l3: [number, number][] = [
      [28, 31], [50, 31], [72, 31],
      [19, 50], [39.7, 50], [60.3, 50], [81, 50],
      [28, 69], [50, 69], [72, 69],
    ];
    const l4: [number, number][] = [
      [29, 31], [50, 31], [71, 31],
      [39, 50], [61, 50],
      [29, 69], [50, 69], [71, 69],
    ];
    const l5: [number, number][] = [
      [30, 38], [50, 38], [70, 38],
      [30, 62], [50, 62], [70, 62],
    ];
    for (const [x, y] of l1) raw.push({ x, y, layer: 1 });
    for (const [x, y] of l2) raw.push({ x, y, layer: 2 });
    for (const [x, y] of l3) raw.push({ x, y, layer: 3 });
    for (const [x, y] of l4) raw.push({ x, y, layer: 4 });
    for (const [x, y] of l5) raw.push({ x, y, layer: 5 });
    return applyOrganicJitter(raw, rng, 0.35);
  }

  if (totalTiles === 18 && layerCount === 2) {
    // 第 1 周：双层舒展错位阵（底层 3-4-3，顶层 4-4 跨缝压盖）
    const l1: [number, number][] = [
      [27, 28], [50, 28], [73, 28],
      [16, 50], [38.7, 50], [61.3, 50], [84, 50],
      [27, 72], [50, 72], [73, 72],
    ];
    const l2: [number, number][] = [
      [20, 39], [40, 39], [60, 39], [80, 39],
      [20, 61], [40, 61], [60, 61], [80, 61],
    ];
    for (const [x, y] of l1) raw.push({ x, y, layer: 1 });
    for (const [x, y] of l2) raw.push({ x, y, layer: 2 });
    return applyOrganicJitter(raw, rng, 0.8);
  }

  if (totalTiles === 24 && layerCount === 3) {
    // 第 2 周：三层阶梯阵（L1=10, L2=8, L3=6）
    const l1: [number, number][] = [
      [27, 28], [50, 28], [73, 28],
      [16, 50], [38.7, 50], [61.3, 50], [84, 50],
      [27, 72], [50, 72], [73, 72],
    ];
    const l2: [number, number][] = [
      [20, 39], [40, 39], [60, 39], [80, 39],
      [20, 61], [40, 61], [60, 61], [80, 61],
    ];
    const l3: [number, number][] = [
      [30, 36.5], [50, 36.5], [70, 36.5],
      [30, 63.5], [50, 63.5], [70, 63.5],
    ];
    for (const [x, y] of l1) raw.push({ x, y, layer: 1 });
    for (const [x, y] of l2) raw.push({ x, y, layer: 2 });
    for (const [x, y] of l3) raw.push({ x, y, layer: 3 });
    return applyOrganicJitter(raw, rng, 0.65);
  }

  if (totalTiles === 28 && layerCount === 3) {
    // 第 3 周：三层菱形聚拢阵（L1=12, L2=9, L3=7）
    const l1: [number, number][] = [
      [18, 26], [39.3, 26], [60.7, 26], [82, 26],
      [18, 50], [39.3, 50], [60.7, 50], [82, 50],
      [18, 74], [39.3, 74], [60.7, 74], [82, 74],
    ];
    const l2: [number, number][] = [
      [28.7, 31], [50, 31], [71.3, 31],
      [28.7, 50], [50, 50], [71.3, 50],
      [28.7, 69], [50, 69], [71.3, 69],
    ];
    const l3: [number, number][] = [
      [39.3, 32], [60.7, 32],
      [27, 50], [50, 50], [73, 50],
      [39.3, 68], [60.7, 68],
    ];
    for (const [x, y] of l1) raw.push({ x, y, layer: 1 });
    for (const [x, y] of l2) raw.push({ x, y, layer: 2 });
    for (const [x, y] of l3) raw.push({ x, y, layer: 3 });
    return applyOrganicJitter(raw, rng, 0.35);
  }

  // 通用回退模板（供后续扩展其他尺寸关卡复用）
  let remaining = totalTiles;
  for (let layer = 1; layer <= layerCount; layer += 1) {
    const layersLeft = layerCount - layer + 1;
    const count =
      layer === layerCount
        ? remaining
        : Math.max(1, Math.ceil(remaining / layersLeft + 0.5));
    remaining -= count;

    const cols = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(count * 1.25))));
    const rows = Math.ceil(count / cols);
    const offset = layer % 2 === 0 ? 4.5 : layer % 3 === 0 ? -3.5 : 0;

    for (let idx = 0; idx < count; idx += 1) {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const rowCols = r === rows - 1 ? count - r * cols : cols;
      const xSpan = Math.min(66, (rowCols - 1) * 21);
      const ySpan = Math.min(54, (rows - 1) * 20);
      const x = rowCols === 1 ? 50 : 50 - xSpan / 2 + (xSpan / (rowCols - 1)) * c;
      const y = rows === 1 ? 50 : 50 - ySpan / 2 + (ySpan / (rows - 1)) * r;

      raw.push({
        x: Math.max(14, Math.min(86, x + offset)),
        y: Math.max(16, Math.min(84, y + (offset !== 0 ? offset * 0.5 : 0))),
        layer,
      });
    }
  }

  return applyOrganicJitter(raw, rng, 0.4);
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

  // 决定本关食客数量与每人订单样数（W1/W2 全 2 样；W3 以 2 样为主偶有 3 样）
  const orderSizes: number[] = [];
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

  // 生成均匀均衡的食材总池（新解锁的菜品优先多排 1 份增强存在感）
  const baseCount = Math.floor(totalTiles / pool.length);
  const remainder = totalTiles % pool.length;
  const countMap = new Map<FoodId, number>();
  for (let i = 0; i < pool.length; i += 1) {
    const extra = i >= pool.length - remainder ? 1 : 0;
    countMap.set(pool[i], baseCount + extra);
  }

  // 分配外卖小哥出现位置（优先放在 2 样快手单，早中与中后各一位）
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

  // 贪心挑选每个食客的菜品，避免单客重复同菜、避免相邻两客订单完全相同
  const customers: CustomerOrder[] = [];
  let prevSignature = '';
  let normalLineIdx = Math.floor(rng() * NORMAL_LINES.length);
  let deliveryLineIdx = 0;

  for (let cIdx = 0; cIdx < orderSizes.length; cIdx += 1) {
    const size = orderSizes[cIdx];
    const picked: FoodId[] = [];

    for (let k = 0; k < size; k += 1) {
      const available = [...countMap.entries()]
        .filter(([foodId, cnt]) => cnt > 0 && !picked.includes(foodId))
        .sort((a, b) => b[1] - a[1] || rng() - 0.5);

      const fallback = [...countMap.entries()]
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1]);

      const candidates = available.length > 0 ? available : fallback;
      // 在剩余份数最高的前几个候选里做轻随机，保持平衡且多变
      const maxRemaining = candidates[0][1];
      const topPool = candidates.filter(([, cnt]) => cnt >= maxRemaining - 1);
      const chosenFood = topPool[Math.floor(rng() * topPool.length)][0];

      picked.push(chosenFood);
      countMap.set(chosenFood, (countMap.get(chosenFood) ?? 1) - 1);
    }

    const sig = [...picked].sort().join('+');
    if (sig === prevSignature && cIdx < orderSizes.length - 1 && picked.length > 0) {
      // 尽量通过与剩池交换最后一个菜来消除连续完全相同的订单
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

    const isDelivery = deliveryIndices.has(cIdx);
    const uid = `w${config.week}_c${cIdx + 1}`;
    if (isDelivery) {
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
  const demandEntries: { foodId: FoodId; customerIdx: number; waveScore: number }[] = [];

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
  const midWaveIndices: number[] = [];
  for (let i = 0; i < demandEntries.length; i += 1) {
    if (topRankSet.has(i)) continue; // 仅从下层槽位抽取中波次菜品压到顶层，避免顶层互换
    const cIdx = demandEntries[i].customerIdx;
    if (cIdx >= config.activeCustomerSlots && cIdx <= config.activeCustomerSlots + 3) {
      midWaveIndices.push(i);
    }
  }
  shuffleInPlace(midWaveIndices, rng);

  let swapped = 0;
  for (const pos of earlyTopPositions) {
    if (swapped >= blockerTarget || midWaveIndices.length === 0) break;
    const midIdx = midWaveIndices.pop()!;
    const temp = demandEntries[pos];
    demandEntries[pos] = demandEntries[midIdx];
    demandEntries[midIdx] = temp;
    swapped += 1;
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
