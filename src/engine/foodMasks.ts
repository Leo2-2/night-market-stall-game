import type { FoodId } from '../types/game';

/** 贴纸轮廓采样网格边长（16×16） */
export const MASK_GRID_SIZE = 16;

export interface FoodSilhouetteMask {
  /** 16 行 16-bit 位图（bit x = 1 表示该格属于贴纸可见区域，含粗白边） */
  readonly rows: readonly number[];
  /** 预展开的实心采样点归一化偏移（以贴纸中心为原点，范围约 -0.5 ~ +0.5） */
  readonly pointsX: Float32Array;
  readonly pointsY: Float32Array;
  /** 实心格总数 */
  readonly filledCount: number;
  /** 从中心出发的最大实心归一化半径（用于快速外接圆剪枝） */
  readonly maxRadius: number;
}

/**
 * 全部 17 道手绘 WebP 贴纸的 16×16 实心轮廓位图（alpha >= 96 提取自 src/assets/foods/stickers/*.webp）。
 * 保证与屏幕上真实渲染的贴纸轮廓 1:1 吻合，彻底消除瘦长瓶/斜放烤串四角透明区引起的“隔空压盖”。
 */
const RAW_FOOD_MASK_ROWS: Partial<Record<FoodId, readonly number[]>> = {
  bingfen: [
    0x0000, 0x0000, 0x7ff0, 0x7ffc, 0x7ffe, 0x7ffe, 0x3fff, 0x3fff,
    0x3ffe, 0x3ffe, 0x1ffe, 0x1ffc, 0x0ff8, 0x07f0, 0x0000, 0x0000,
  ],
  bingpijiu: [
    0x0000, 0x03c0, 0x07e0, 0x03e0, 0x03e0, 0x03e0, 0x07e0, 0x07e0,
    0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x0180,
  ],
  choudoufu: [
    0x0000, 0x0180, 0x07e0, 0x1ff8, 0x3ffc, 0x7ffe, 0x7ffe, 0x7ffe,
    0x7ffe, 0x7ffe, 0x3ffc, 0x3ffc, 0x3ffc, 0x1ff8, 0x07e0, 0x0000,
  ],
  guandongzhu: [
    0x0000, 0x0200, 0x3318, 0x1bf0, 0x1ff8, 0x1ff8, 0x3ffc, 0x3ffc,
    0x1ff8, 0x1ff8, 0x1ff8, 0x1ff8, 0x1ff8, 0x0ff0, 0x07e0, 0x0000,
  ],
  jianbingguozi: [
    0x0000, 0x0ff8, 0x3ffc, 0x3ffc, 0x3ffc, 0x3ffc, 0x3ffc, 0x1ff8,
    0x1ff8, 0x1ff8, 0x0ff0, 0x0ff0, 0x07e0, 0x07e0, 0x03c0, 0x0180,
  ],
  kaodianfenchang: [
    0x0000, 0x3c00, 0x3e00, 0x3f00, 0x3f80, 0x3fc0, 0x1fc0, 0x0ff0,
    0x0ff0, 0x03f8, 0x03f8, 0x01f8, 0x00f8, 0x000c, 0x0006, 0x0000,
  ],
  kaolengmian: [
    0x0000, 0x0000, 0x3800, 0x3f80, 0x3ff0, 0x3ffc, 0x7ffe, 0x7fff,
    0x7ffe, 0x7ffe, 0x7ffc, 0x1ffc, 0x07f8, 0x01f0, 0x0040, 0x0000,
  ],
  kaomianjin: [
    0x0000, 0x7c00, 0x7f00, 0x7f80, 0x7fc0, 0x7fe0, 0x3ff0, 0x1ff8,
    0x0ff8, 0x07fc, 0x03fc, 0x01fc, 0x00fe, 0x003e, 0x000e, 0x0000,
  ],
  kaoshenghao: [
    0x0000, 0x0000, 0x7e00, 0x7fc0, 0x7ff0, 0x7ff8, 0x7ffc, 0x7ffe,
    0x7ffe, 0x3ffe, 0x3ffe, 0x1ffe, 0x0ffc, 0x03f8, 0x0080, 0x0000,
  ],
  langyatudou: [
    0x0000, 0x0000, 0x4080, 0x67e0, 0x7ff8, 0x7ffe, 0x7ffe, 0x7ffe,
    0x7ffe, 0x3ffe, 0x3ffc, 0x1ff8, 0x0fe0, 0x0700, 0x0000, 0x0000,
  ],
  ningmengcha: [
    0x0000, 0x0700, 0x07c0, 0x07e0, 0x0ff0, 0x0ff0, 0x1ff0, 0x0ff0,
    0x0ff0, 0x0ff0, 0x0ff0, 0x0ff0, 0x0ff0, 0x07e0, 0x07e0, 0x0180,
  ],
  roujiamo: [
    0x0000, 0x0000, 0x0fe0, 0x3ff8, 0x3ffc, 0x3ffe, 0x7ffe, 0x7ffe,
    0x7ffe, 0x7ffe, 0x7ffe, 0x3ffc, 0x1ff8, 0x07e0, 0x0000, 0x0000,
  ],
  suanmeitang: [
    0x0000, 0x0300, 0x0300, 0x07e0, 0x0ff0, 0x0ff0, 0x1ff8, 0x1ff8,
    0x0ff0, 0x0ff0, 0x0ff0, 0x0ff0, 0x0ff0, 0x0ff0, 0x07e0, 0x0000,
  ],
  tiebanyouyu: [
    0x0000, 0x0600, 0x1f80, 0x0f80, 0x1f80, 0x0fc0, 0x07c0, 0x07e0,
    0x07e0, 0x07f0, 0x03f8, 0x07f8, 0x03f0, 0x00f0, 0x0050, 0x0000,
  ],
  xiaolongxia: [
    0x0080, 0x01e0, 0x3bf0, 0x3ff0, 0x7ff8, 0x3ffc, 0x3ffc, 0x7ffe,
    0x7ffe, 0x7ffe, 0x7ffe, 0x3ffc, 0x3ffc, 0x1ff8, 0x07f0, 0x0180,
  ],
  yangrouchuan: [
    0x0000, 0x7800, 0x7e00, 0x7f00, 0x7f80, 0x7fc0, 0x3fe0, 0x1ff0,
    0x0ff8, 0x07f8, 0x03fc, 0x01fc, 0x00fe, 0x003e, 0x000e, 0x0000,
  ],
  zhajiliu: [
    0x0000, 0x0ee0, 0x0ff0, 0x3ffc, 0x3ffc, 0x3ffc, 0x3ffc, 0x3ffc,
    0x3ffc, 0x1ff8, 0x1ff8, 0x1ffc, 0x1ffc, 0x1ff8, 0x0fe0, 0x0000,
  ],
};

/** 通用圆润回退轮廓（用于第二阶段未出图菜品或未传 foodId 的通用几何判定） */
const DEFAULT_MASK_ROWS: readonly number[] = [
  0x0000, 0x07e0, 0x1ff8, 0x3ffc, 0x7ffe, 0x7ffe, 0x7ffe, 0x7ffe,
  0x7ffe, 0x7ffe, 0x7ffe, 0x7ffe, 0x3ffc, 0x1ff8, 0x07e0, 0x0000,
];

function compileMask(rows: readonly number[]): FoodSilhouetteMask {
  const xs: number[] = [];
  const ys: number[] = [];
  let maxDistSq = 0;

  for (let y = 0; y < MASK_GRID_SIZE; y += 1) {
    const bits = rows[y] ?? 0;
    const ny = (y + 0.5) / MASK_GRID_SIZE - 0.5;
    for (let x = 0; x < MASK_GRID_SIZE; x += 1) {
      if ((bits & (1 << x)) !== 0) {
        const nx = (x + 0.5) / MASK_GRID_SIZE - 0.5;
        xs.push(nx);
        ys.push(ny);
        const dSq = nx * nx + ny * ny;
        if (dSq > maxDistSq) maxDistSq = dSq;
      }
    }
  }

  return {
    rows,
    pointsX: new Float32Array(xs),
    pointsY: new Float32Array(ys),
    filledCount: xs.length,
    maxRadius: Math.sqrt(maxDistSq) + 0.5 / MASK_GRID_SIZE,
  };
}

const DEFAULT_MASK = compileMask(DEFAULT_MASK_ROWS);
const COMPILED_MASKS = new Map<FoodId, FoodSilhouetteMask>();
for (const [foodId, rows] of Object.entries(RAW_FOOD_MASK_ROWS)) {
  if (rows) {
    COMPILED_MASKS.set(foodId as FoodId, compileMask(rows));
  }
}

/** 获取指定菜品的编译后 16×16 实心轮廓掩码 */
export function getFoodMask(foodId?: FoodId): FoodSilhouetteMask {
  if (!foodId) return DEFAULT_MASK;
  return COMPILED_MASKS.get(foodId) ?? DEFAULT_MASK;
}

/**
 * 判断贴纸局部归一化坐标 (normX, normY)（相对中心，范围 [-0.5, +0.5]）是否落在可见轮廓内。
 * 支持 toleranceCells 容差（用于触摸点击宽容判定，默认 0 表示严格像素轮廓）。
 */
export function isLocalPointInMask(
  mask: FoodSilhouetteMask,
  normX: number,
  normY: number,
  toleranceCells = 0
): boolean {
  const gx = Math.floor((normX + 0.5) * MASK_GRID_SIZE);
  const gy = Math.floor((normY + 0.5) * MASK_GRID_SIZE);
  if (toleranceCells <= 0) {
    if (gx < 0 || gx >= MASK_GRID_SIZE || gy < 0 || gy >= MASK_GRID_SIZE) {
      return false;
    }
    return ((mask.rows[gy] ?? 0) & (1 << gx)) !== 0;
  }

  for (let dy = -toleranceCells; dy <= toleranceCells; dy += 1) {
    const ny = gy + dy;
    if (ny < 0 || ny >= MASK_GRID_SIZE) continue;
    const rowBits = mask.rows[ny] ?? 0;
    for (let dx = -toleranceCells; dx <= toleranceCells; dx += 1) {
      const nx = gx + dx;
      if (nx < 0 || nx >= MASK_GRID_SIZE) continue;
      if ((rowBits & (1 << nx)) !== 0) {
        return true;
      }
    }
  }
  return false;
}
