import type { CustomerOrder, WeekLevelConfig } from '../types/game';
import { calcBenchmarkScore, calcStarThresholds } from '../engine/scoring';

function computePresetScoring(
  customerCount: number,
  deliveryCount: number,
  totalTiles: number,
  tools: WeekLevelConfig['tools']
): { benchmarkScore: number; starThresholds: [number, number] } {
  const dummyCustomers: CustomerOrder[] = Array.from(
    { length: customerCount },
    (_, idx) => ({
      uid: `preset_${idx}`,
      type: idx < deliveryCount ? 'delivery' : 'normal',
      avatarId: 'normal_1',
      line: '',
      items: [],
      enteredAtMs: 0,
    })
  );
  const benchmarkScore = calcBenchmarkScore(dummyCustomers, totalTiles, tools);
  return {
    benchmarkScore,
    starThresholds: calcStarThresholds(benchmarkScore),
  };
}

const W1_TOOLS: WeekLevelConfig['tools'] = {
  undo: 2,
  addTray: 0,
  shuffle: 0,
  callNext: 0,
};
const W1_SCORING = computePresetScoring(15, 0, 30, W1_TOOLS);

const W2_TOOLS: WeekLevelConfig['tools'] = {
  undo: 2,
  addTray: 1,
  shuffle: 0,
  callNext: 0,
};
const W2_SCORING = computePresetScoring(20, 0, 40, W2_TOOLS);

const W3_TOOLS: WeekLevelConfig['tools'] = {
  undo: 2,
  addTray: 1,
  shuffle: 0,
  callNext: 0,
};
const W3_SCORING = computePresetScoring(22, 2, 47, W3_TOOLS);

/**
 * 第一阶段精调前 3 周关卡配置（食材数按 +2/3 扩容：18→30、24→40、28→47）
 * - W1（教学关）：6 种菜、30 食材、3 层压盖、5 空盘全开、2 客并行（15 位×2 样）、undo×2
 * - W2：8 种菜、40 食材、4 层压盖、4 空盘+1 锁定、2 客并行（20 位×2 样）、undo×2 + addTray×1
 * - W3：10 种菜、47 食材、5 层压盖、4 空盘+1 锁定、2 客并行（19 位×2 样 + 3 位×3 样）、外卖小哥×2、undo×2 + addTray×1
 */
export const PHASE1_WEEKS_CONFIG: readonly WeekLevelConfig[] = [
  {
    week: 1,
    title: '第1周：初出茅庐',
    subtitle: '小三轮试摊 · 5格空盘全开教学',
    phase: 'novice',
    baseTrayCount: 5,
    maxTrayCount: 5,
    activeCustomerSlots: 2,
    foodPool: [
      'yangrouchuan',
      'kaomianjin',
      'choudoufu',
      'kaolengmian',
      'bingpijiu',
      'ningmengcha',
    ],
    unlockFoods: [
      'yangrouchuan',
      'kaomianjin',
      'choudoufu',
      'kaolengmian',
      'bingpijiu',
      'ningmengcha',
    ],
    targetTileCount: 30,
    layerCount: 3,
    tools: W1_TOOLS,
    benchmarkScore: W1_SCORING.benchmarkScore,
    starThresholds: W1_SCORING.starThresholds,
    seed: 1011,
    implemented: true,
  },
  {
    week: 2,
    title: '第2周：熟客回头',
    subtitle: '解锁临时加盘 · 三层错位翻找',
    phase: 'novice',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 2,
    foodPool: [
      'yangrouchuan',
      'kaomianjin',
      'choudoufu',
      'kaolengmian',
      'bingpijiu',
      'ningmengcha',
      'zhajiliu',
      'jianbingguozi',
    ],
    unlockFoods: ['zhajiliu', 'jianbingguozi'],
    targetTileCount: 40,
    layerCount: 4,
    tools: W2_TOOLS,
    benchmarkScore: W2_SCORING.benchmarkScore,
    starThresholds: W2_SCORING.starThresholds,
    seed: 2022,
    implemented: true,
  },
  {
    week: 3,
    title: '第3周：外卖爆单',
    subtitle: '赶时间外卖小哥登场 · 18秒准时彩蛋',
    phase: 'novice',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 2,
    foodPool: [
      'yangrouchuan',
      'kaomianjin',
      'choudoufu',
      'kaolengmian',
      'bingpijiu',
      'ningmengcha',
      'zhajiliu',
      'jianbingguozi',
      'xiaolongxia',
      'bingfen',
    ],
    unlockFoods: ['xiaolongxia', 'bingfen'],
    targetTileCount: 47,
    layerCount: 5,
    specialCustomers: {
      delivery: 2,
    },
    tools: W3_TOOLS,
    benchmarkScore: W3_SCORING.benchmarkScore,
    starThresholds: W3_SCORING.starThresholds,
    seed: 3033,
    implemented: true,
  },
] as const;

/** 全量已配置关卡列表（第二阶段直接在此追加 W4~W20） */
export const WEEKS_CONFIG: readonly WeekLevelConfig[] = PHASE1_WEEKS_CONFIG;

/** 按周数获取关卡配置（未配置则返回 undefined） */
export function getWeekConfig(week: number): WeekLevelConfig | undefined {
  return WEEKS_CONFIG.find((cfg) => cfg.week === week);
}

/** 获取当前阶段已开放游玩的周数列表 */
export function getImplementedWeeks(): WeekLevelConfig[] {
  return WEEKS_CONFIG.filter((cfg) => cfg.implemented !== false);
}
