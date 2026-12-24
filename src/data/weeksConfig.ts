import type {
  CustomerOrder,
  CustomerType,
  SpecialCustomerType,
  WeekLevelConfig,
} from '../types/game';
import { calcBenchmarkScore, calcStarThresholds } from '../engine/scoring';

function computePresetScoring(
  customerCount: number,
  specialCustomers: number | Partial<Record<SpecialCustomerType, number>>,
  totalTiles: number,
  tools: WeekLevelConfig['tools']
): { benchmarkScore: number; starThresholds: [number, number] } {
  const specialMap: Partial<Record<SpecialCustomerType, number>> =
    typeof specialCustomers === 'number'
      ? { delivery: specialCustomers }
      : specialCustomers;

  const specialTypes: CustomerType[] = [];
  for (const kind of ['delivery', 'foodie', 'blogger', 'drunk'] as const) {
    const cnt = specialMap[kind] ?? 0;
    for (let i = 0; i < cnt; i += 1) {
      specialTypes.push(kind);
    }
  }

  const dummyCustomers: CustomerOrder[] = Array.from(
    { length: customerCount },
    (_, idx) => ({
      uid: `preset_${idx}`,
      type: idx < specialTypes.length ? specialTypes[idx] : 'normal',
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

const W4_6_TOOLS: WeekLevelConfig['tools'] = {
  undo: 2,
  addTray: 1,
  shuffle: 1,
  callNext: 0,
};
const W7_10_TOOLS: WeekLevelConfig['tools'] = {
  undo: 2,
  addTray: 1,
  shuffle: 1,
  callNext: 1,
};

const W4_SCORING = computePresetScoring(18, {}, 52, W4_6_TOOLS);
const W5_SCORING = computePresetScoring(20, { delivery: 2 }, 57, W4_6_TOOLS);
const W6_SCORING = computePresetScoring(
  21,
  { foodie: 1, delivery: 1 },
  62,
  W4_6_TOOLS
);
const W7_SCORING = computePresetScoring(
  22,
  { foodie: 1, delivery: 2 },
  66,
  W7_10_TOOLS
);
const W8_SCORING = computePresetScoring(
  23,
  { foodie: 2, delivery: 1 },
  70,
  W7_10_TOOLS
);
const W9_SCORING = computePresetScoring(
  25,
  { foodie: 2, delivery: 2 },
  75,
  W7_10_TOOLS
);
const W10_SCORING = computePresetScoring(
  27,
  { blogger: 2, foodie: 1, delivery: 2 },
  80,
  W7_10_TOOLS
);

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

/**
 * 第二阶段上半程（W4~W10）关卡配置：
 * - W4：11 种菜、52 食材、5 层、3 客并行（18 位）、解锁铁板鱿鱼 & 颠勺洗牌
 * - W5：12 种菜、57 食材、6 层、3 客并行（20 位，外卖小哥×2）、解锁狼牙土豆
 * - W6：13 种菜、62 食材、6 层、3 客并行（21 位，大胃王×1 + 外卖×1）、解锁烤生蚝
 * - W7：14 种菜、66 食材、7 层、3 客并行（22 位，大胃王×1 + 外卖×2）、解锁肉夹馍 & 吆喝叫号
 * - W8：15 种菜、70 食材、7 层、3 客并行（23 位，大胃王×2 + 外卖×1）、解锁烤淀粉肠
 * - W9：16 种菜、75 食材、8 层、3 客并行（25 位，大胃王×2 + 外卖×2）、解锁关东煮
 * - W10：17 种菜、80 食材、8 层、3 客并行（27 位，博主×2 + 大胃王×1 + 外卖×2）、解锁冰镇酸梅汤
 */
export const PHASE2_HALF1_WEEKS_CONFIG: readonly WeekLevelConfig[] = [
  {
    week: 4,
    title: '第4周：热锅颠勺',
    subtitle: '3客同时出餐 · 解锁颠勺洗牌',
    phase: 'novice',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
    ],
    unlockFoods: ['tiebanyouyu'],
    targetTileCount: 52,
    layerCount: 5,
    tools: W4_6_TOOLS,
    benchmarkScore: W4_SCORING.benchmarkScore,
    starThresholds: W4_SCORING.starThresholds,
    seed: 4044,
    implemented: true,
  },
  {
    week: 5,
    title: '第5周：土豆飘香',
    subtitle: '双外卖小哥赶单 · 6层错落堆叠',
    phase: 'steady',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
      'langyatudou',
    ],
    unlockFoods: ['langyatudou'],
    targetTileCount: 57,
    layerCount: 6,
    specialCustomers: {
      delivery: 2,
    },
    tools: W4_6_TOOLS,
    benchmarkScore: W5_SCORING.benchmarkScore,
    starThresholds: W5_SCORING.starThresholds,
    seed: 5055,
    implemented: true,
  },
  {
    week: 6,
    title: '第6周：大胃王驾到',
    subtitle: '深夜大胃王点5样大餐 · +180口碑彩蛋',
    phase: 'steady',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
      'langyatudou',
      'kaoshenghao',
    ],
    unlockFoods: ['kaoshenghao'],
    targetTileCount: 62,
    layerCount: 6,
    specialCustomers: {
      foodie: 1,
      delivery: 1,
    },
    tools: W4_6_TOOLS,
    benchmarkScore: W6_SCORING.benchmarkScore,
    starThresholds: W6_SCORING.starThresholds,
    seed: 6066,
    implemented: true,
  },
  {
    week: 7,
    title: '第7周：吆喝叫号',
    subtitle: '解锁吆喝叫号 · 主动换客制造连锁',
    phase: 'steady',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
      'langyatudou',
      'kaoshenghao',
      'roujiamo',
    ],
    unlockFoods: ['roujiamo'],
    targetTileCount: 66,
    layerCount: 7,
    specialCustomers: {
      foodie: 1,
      delivery: 2,
    },
    tools: W7_10_TOOLS,
    benchmarkScore: W7_SCORING.benchmarkScore,
    starThresholds: W7_SCORING.starThresholds,
    seed: 7077,
    implemented: true,
  },
  {
    week: 8,
    title: '第8周：铁板焦香',
    subtitle: '双大胃王坐镇 · 7层深堆周转考验',
    phase: 'steady',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
      'langyatudou',
      'kaoshenghao',
      'roujiamo',
      'kaodianfenchang',
    ],
    unlockFoods: ['kaodianfenchang'],
    targetTileCount: 70,
    layerCount: 7,
    specialCustomers: {
      foodie: 2,
      delivery: 1,
    },
    tools: W7_10_TOOLS,
    benchmarkScore: W8_SCORING.benchmarkScore,
    starThresholds: W8_SCORING.starThresholds,
    seed: 8088,
    implemented: true,
  },
  {
    week: 9,
    title: '第9周：暖汤关东煮',
    subtitle: '8层高密食材堆 · 预判解套冲三星',
    phase: 'rising',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
      'langyatudou',
      'kaoshenghao',
      'roujiamo',
      'kaodianfenchang',
      'guandongzhu',
    ],
    unlockFoods: ['guandongzhu'],
    targetTileCount: 75,
    layerCount: 8,
    specialCustomers: {
      foodie: 2,
      delivery: 2,
    },
    tools: W7_10_TOOLS,
    benchmarkScore: W9_SCORING.benchmarkScore,
    starThresholds: W9_SCORING.starThresholds,
    seed: 9099,
    implemented: true,
  },
  {
    week: 10,
    title: '第10周：探店博主',
    subtitle: '探店博主①→②→③顺序上菜 · +200彩蛋',
    phase: 'rising',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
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
      'tiebanyouyu',
      'langyatudou',
      'kaoshenghao',
      'roujiamo',
      'kaodianfenchang',
      'guandongzhu',
      'suanmeitang',
    ],
    unlockFoods: ['suanmeitang'],
    targetTileCount: 80,
    layerCount: 8,
    specialCustomers: {
      blogger: 2,
      foodie: 1,
      delivery: 2,
    },
    tools: W7_10_TOOLS,
    benchmarkScore: W10_SCORING.benchmarkScore,
    starThresholds: W10_SCORING.starThresholds,
    seed: 10100,
    implemented: true,
  },
] as const;

/** 全量已配置关卡列表（W1~W10） */
export const WEEKS_CONFIG: readonly WeekLevelConfig[] = [
  ...PHASE1_WEEKS_CONFIG,
  ...PHASE2_HALF1_WEEKS_CONFIG,
];

/** 按周数获取关卡配置（未配置则返回 undefined） */
export function getWeekConfig(week: number): WeekLevelConfig | undefined {
  return WEEKS_CONFIG.find((cfg) => cfg.week === week);
}

/** 获取当前阶段已开放游玩的周数列表 */
export function getImplementedWeeks(): WeekLevelConfig[] {
  return WEEKS_CONFIG.filter((cfg) => cfg.implemented !== false);
}
