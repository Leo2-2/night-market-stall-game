import type {
  CustomerOrder,
  CustomerType,
  LiveScoreDetails,
  ScoreBreakdown,
  ToolCounts,
} from '../types/game';

/** 基础出餐分（每位食客） */
export const BASE_SERVE_SCORE = 100;

/** 极速热乎奖时间阈值与加分 */
export const SPEED_FAST_THRESHOLD_MS = 15_000;
export const SPEED_NORMAL_THRESHOLD_MS = 25_000;
export const SPEED_FAST_BONUS = 50;
export const SPEED_NORMAL_BONUS = 25;

/** 连击与连锁解套加分（第 2 连起每次 +20 × (combo - 1)，单次上限 +100） */
export const COMBO_STEP_BONUS = 20;
export const COMBO_BONUS_CAP = 100;

/** 外卖小哥准时达倒计时与彩蛋加分 */
export const DELIVERY_TIMER_SEC = 18;
export const DELIVERY_BONUS_SCORE = 150;

/** 其他特殊食客彩蛋基础分（预留第二阶段） */
export const SPECIAL_CUSTOMER_BONUS: Record<CustomerType, number> = {
  normal: 0,
  delivery: DELIVERY_BONUS_SCORE,
  foodie: 180,
  blogger: 200,
  drunk: 140,
};

/** 结算时每个未使用免费夜市工具的结余口碑 */
export const UNUSED_TOOL_BONUS = 80;

/** 星级判定占基准满分比例（2 星 ≥ 65%，3 星 ≥ 85%） */
export const STAR_2_RATIO = 0.65;
export const STAR_3_RATIO = 0.85;

/** 创建全零局内口碑明细 */
export function createEmptyLiveScoreDetails(): LiveScoreDetails {
  return {
    baseServe: 0,
    speedBonus: 0,
    comboBonus: 0,
    specialBonus: 0,
    unusedToolBonus: 0,
  };
}

/** 根据食客在场耗时（ms）计算极速热乎奖 */
export function calcSpeedBonus(dwellMs: number): number {
  const safeMs = Math.max(0, dwellMs);
  if (safeMs <= SPEED_FAST_THRESHOLD_MS) return SPEED_FAST_BONUS;
  if (safeMs <= SPEED_NORMAL_THRESHOLD_MS) return SPEED_NORMAL_BONUS;
  return 0;
}

/** 计算当前连击阶梯的单次加分（第 1 连 0 分，第 2 连起 +20、+40、+60、+80、+100 封顶） */
export function calcComboBonus(combo: number): number {
  if (combo <= 1) return 0;
  return Math.min(COMBO_BONUS_CAP, COMBO_STEP_BONUS * (combo - 1));
}

/** 计算全部未使用的免费工具结余口碑 */
export function calcUnusedToolBonus(toolsRemaining: ToolCounts): number {
  const remainingCount =
    Math.max(0, toolsRemaining.undo) +
    Math.max(0, toolsRemaining.addTray) +
    Math.max(0, toolsRemaining.shuffle) +
    Math.max(0, toolsRemaining.callNext);
  return remainingCount * UNUSED_TOOL_BONUS;
}

/** 计算理论全连击时的总连击分 */
export function calcMaxComboBonus(totalTiles: number): number {
  let sum = 0;
  for (let combo = 1; combo <= totalTiles; combo += 1) {
    sum += calcComboBonus(combo);
  }
  return sum;
}

/**
 * 计算关卡基准满分（对齐 GDD 3.2）：
 * 全部基础出餐分 + 全部极速奖 + 彩蛋基础奖 + 50% 理论连击分 + 全部工具结余分
 */
export function calcBenchmarkScore(
  customers: readonly CustomerOrder[],
  totalTiles: number,
  initialTools: ToolCounts
): number {
  let baseServe = 0;
  let speedBonus = 0;
  let specialBonus = 0;

  for (const customer of customers) {
    baseServe += BASE_SERVE_SCORE;
    speedBonus += SPEED_FAST_BONUS;
    specialBonus += SPECIAL_CUSTOMER_BONUS[customer.type];
  }

  const comboHalf = Math.round(calcMaxComboBonus(totalTiles) * 0.5);
  const toolBonus = calcUnusedToolBonus(initialTools);

  return baseServe + speedBonus + specialBonus + comboHalf + toolBonus;
}

/** 按基准满分计算 [2星口碑线, 3星口碑线] */
export function calcStarThresholds(benchmarkScore: number): [number, number] {
  return [
    Math.ceil(benchmarkScore * STAR_2_RATIO),
    Math.ceil(benchmarkScore * STAR_3_RATIO),
  ];
}

/** 计算最终星级（通关保底 1 星） */
export function calcStars(
  totalScore: number,
  starThresholds: [number, number]
): 1 | 2 | 3 {
  if (totalScore >= starThresholds[1]) return 3;
  if (totalScore >= starThresholds[0]) return 2;
  return 1;
}

/** 生成通关结算口碑明细 */
export function finalizeScoreBreakdown(
  scoreDetails: LiveScoreDetails,
  toolsRemaining: ToolCounts,
  benchmarkScore: number,
  starThresholds: [number, number]
): ScoreBreakdown {
  const unusedToolBonus = calcUnusedToolBonus(toolsRemaining);
  const total =
    scoreDetails.baseServe +
    scoreDetails.speedBonus +
    scoreDetails.comboBonus +
    scoreDetails.specialBonus +
    unusedToolBonus;

  return {
    baseServe: scoreDetails.baseServe,
    speedBonus: scoreDetails.speedBonus,
    comboBonus: scoreDetails.comboBonus,
    specialBonus: scoreDetails.specialBonus,
    unusedToolBonus,
    total,
    benchmarkScore,
    starThresholds,
    stars: calcStars(total, starThresholds),
  };
}
