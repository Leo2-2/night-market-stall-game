import type {
  FoodCategory,
  FoodId,
  FoodMeta,
  Phase1FoodId,
  PlannedFoodId,
} from '../types/game';

/** 美食分类展示文案 */
export const FOOD_CATEGORY_LABELS: Record<FoodCategory, string> = {
  bbq: '烧烤串',
  fried: '铁板/炸物',
  dish: '硬菜/卤煮',
  staple: '主食/煎饼',
  drink: '冰饮',
  dessert: '甜品',
};

/** 第一阶段已实装的 10 道夜市小吃 ID 列表（顺序即图鉴展示顺序） */
export const PHASE1_FOOD_IDS: readonly Phase1FoodId[] = [
  'yangrouchuan',
  'kaomianjin',
  'choudoufu',
  'kaolengmian',
  'zhajiliu',
  'xiaolongxia',
  'jianbingguozi',
  'bingpijiu',
  'ningmengcha',
  'bingfen',
] as const;

/** 第二阶段规划扩展的剩余 14 道菜 ID 列表（共 24 道，对应 GDD 6.3） */
export const PLANNED_PHASE2_FOOD_IDS: readonly PlannedFoodId[] = [
  'tiebanyouyu',
  'kaodianfenchang',
  'kaoqiezi',
  'langyatudou',
  'guobaorou',
  'kaoshenghao',
  'chaohefen',
  'guandongzhu',
  'yanshuimaodou',
  'paihuanggua',
  'luyabo',
  'roujiamo',
  'shengjianbao',
  'suanmeitang',
] as const;

/** 全量 24 道菜 ID 清单 */
export const ALL_FOOD_IDS: readonly FoodId[] = [
  ...PHASE1_FOOD_IDS,
  ...PLANNED_PHASE2_FOOD_IDS,
];

/** 第一阶段 10 道菜元数据（严格非空索引） */
export const PHASE1_FOODS_META: Record<Phase1FoodId, FoodMeta> = {
  yangrouchuan: {
    id: 'yangrouchuan',
    name: '羊肉串',
    shortName: '羊肉串',
    category: 'bbq',
    flavorTag: '炭火孜然',
    primaryColor: '#B84A27',
    accentColor: '#E5A93C',
    silhouetteHint: '斜向细长签子 + 肥瘦相间烤肉块与孜然粒',
    unlockWeek: 1,
    phase: 1,
    implemented: true,
    caption: '滋啦冒油一撒孜然，隔壁猫都闻着味翻墙来排队了！',
  },
  kaomianjin: {
    id: 'kaomianjin',
    name: '烤面筋',
    shortName: '烤面筋',
    category: 'bbq',
    flavorTag: 'Q弹酱香',
    primaryColor: '#C96F1A',
    accentColor: '#7A3B14',
    silhouetteHint: '粗签螺旋纹金褐面筋卷，刷亮红辣油',
    unlockWeek: 1,
    phase: 1,
    implemented: true,
    caption: '拧成麻花也挡不住它弹牙，刷三遍辣酱才是灵魂。',
  },
  choudoufu: {
    id: 'choudoufu',
    name: '臭豆腐',
    shortName: '臭豆腐',
    category: 'fried',
    flavorTag: '外酥里爆',
    primaryColor: '#353038',
    accentColor: '#F04A38',
    silhouetteHint: '深灰黑方块叠放小纸碗，点缀红辣酱与青葱',
    unlockWeek: 1,
    phase: 1,
    implemented: true,
    caption: '闻着想逃跑，咬一口真香警告！汤汁爆开记得吹吹。',
  },
  kaolengmian: {
    id: 'kaolengmian',
    name: '烤冷面',
    shortName: '烤冷面',
    category: 'fried',
    flavorTag: '酸甜拉丝',
    primaryColor: '#F2C14E',
    accentColor: '#C84B31',
    silhouetteHint: '金黄蛋皮卷切小段排成方盒，插着双齿竹签',
    unlockWeek: 1,
    phase: 1,
    implemented: true,
    caption: '加蛋加肠多刷酸甜酱，趁热插起一块香到跺脚。',
  },
  zhajiliu: {
    id: 'zhajiliu',
    name: '炸鸡柳',
    shortName: '炸鸡柳',
    category: 'fried',
    flavorTag: '金脆咸香',
    primaryColor: '#D49456',
    accentColor: '#F7C957',
    silhouetteHint: '牛皮纸袋口探出数根金黄酥脆鸡柳条',
    unlockWeek: 2,
    phase: 1,
    implemented: true,
    caption: '走路边走边掏袋子，咔嚓声响到全条街都回头看你。',
  },
  xiaolongxia: {
    id: 'xiaolongxia',
    name: '麻辣小龙虾',
    shortName: '小龙虾',
    category: 'dish',
    flavorTag: '麻辣过瘾',
    primaryColor: '#D93226',
    accentColor: '#FF8C42',
    silhouetteHint: '圆盘里大红弯身小龙虾张开一对大钳子',
    unlockWeek: 3,
    phase: 1,
    implemented: true,
    caption: '戴上手套就放下手机，今夜没人能打断我剥虾大业！',
  },
  jianbingguozi: {
    id: 'jianbingguozi',
    name: '煎饼果子',
    shortName: '煎饼果子',
    category: 'staple',
    flavorTag: '酥脆管饱',
    primaryColor: '#E3BC7A',
    accentColor: '#6BBF59',
    silhouetteHint: '米黄扇形折角面饼，开口露出翠绿生菜与薄脆',
    unlockWeek: 2,
    phase: 1,
    implemented: true,
    caption: '只要加两根油条和薄脆，夜宵摊上你就是最有排面的崽。',
  },
  bingpijiu: {
    id: 'bingpijiu',
    name: '冰镇大绿棒子啤酒',
    shortName: '冰啤酒',
    category: 'drink',
    flavorTag: '冰爽杀口',
    primaryColor: '#269453',
    accentColor: '#F8F4E6',
    silhouetteHint: '翠绿修长玻璃酒瓶带冰珠，瓶口冒白色泡沫',
    unlockWeek: 1,
    phase: 1,
    implemented: true,
    caption: '瓶身凝着水珠咔一声撬开盖，白天的烦恼全被气泡带走。',
  },
  ningmengcha: {
    id: 'ningmengcha',
    name: '手打柠檬茶',
    shortName: '柠檬茶',
    category: 'drink',
    flavorTag: '暴打解腻',
    primaryColor: '#F5D547',
    accentColor: '#48B8A8',
    silhouetteHint: '透明高杯插吸管，漂浮鲜黄柠檬片与晶莹冰块',
    unlockWeek: 1,
    phase: 1,
    implemented: true,
    caption: '暴打三十下才出魂，撸完两把重油烧烤喝一口秒回血。',
  },
  bingfen: {
    id: 'bingfen',
    name: '红糖冰粉',
    shortName: '红糖冰粉',
    category: 'dessert',
    flavorTag: '冰凉甜润',
    primaryColor: '#A84D28',
    accentColor: '#FF758F',
    silhouetteHint: '白瓷圆碗盛琥珀红糖果冻，顶铺粉红山楂与葡萄干',
    unlockWeek: 3,
    phase: 1,
    implemented: true,
    caption: '辣到嘶哈嘶哈时的救命稻草，一勺滑溜溜冰到心坎里。',
  },
};

/**
 * 全量美食元数据字典（第一阶段已填充 10 道，第二阶段直接在此补齐剩余 14 道即可无缝扩容）
 */
export const FOODS_META: Partial<Record<FoodId, FoodMeta>> = {
  ...PHASE1_FOODS_META,
};

/** 第一阶段 10 道菜有序数组（供图鉴、预览页等遍历使用） */
export const PHASE1_FOODS_LIST: FoodMeta[] = PHASE1_FOOD_IDS.map(
  (id) => PHASE1_FOODS_META[id]
);

/** 安全查询美食元数据（未实装的第二阶段 ID 返回 undefined） */
export function getFoodMeta(foodId: FoodId): FoodMeta | undefined {
  return FOODS_META[foodId];
}

/** 判断某道菜是否属于第一阶段已实装菜品 */
export function isPhase1FoodId(foodId: FoodId): foodId is Phase1FoodId {
  return Object.prototype.hasOwnProperty.call(PHASE1_FOODS_META, foodId);
}

/** 查询指定周数新解锁的已实装美食 */
export function getFoodsUnlockedAtWeek(week: number): FoodMeta[] {
  return PHASE1_FOODS_LIST.filter((food) => food.unlockWeek === week);
}
