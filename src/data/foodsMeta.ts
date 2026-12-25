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

/** 第二阶段上半程（W4~W10）新实装的 7 道菜 ID 类型 */
export type Phase2Half1FoodId =
  | 'tiebanyouyu'
  | 'langyatudou'
  | 'kaoshenghao'
  | 'roujiamo'
  | 'kaodianfenchang'
  | 'guandongzhu'
  | 'suanmeitang';

/** 第二阶段上半程（W4~W10）新实装的 7 道菜 ID 列表（按 W4→W10 解锁顺序） */
export const PHASE2_HALF1_FOOD_IDS: readonly Phase2Half1FoodId[] = [
  'tiebanyouyu',
  'langyatudou',
  'kaoshenghao',
  'roujiamo',
  'kaodianfenchang',
  'guandongzhu',
  'suanmeitang',
] as const;

/** 第二阶段下半程（W11~W17）新实装的 7 道菜 ID 类型 */
export type Phase2Half2FoodId =
  | 'kaoqiezi'
  | 'shengjianbao'
  | 'chaohefen'
  | 'yanshuimaodou'
  | 'paihuanggua'
  | 'guobaorou'
  | 'luyabo';

/** 第二阶段下半程（W11~W17）新实装的 7 道菜 ID 列表（按 W11→W17 解锁顺序） */
export const PHASE2_HALF2_FOOD_IDS: readonly Phase2Half2FoodId[] = [
  'kaoqiezi',
  'shengjianbao',
  'chaohefen',
  'yanshuimaodou',
  'paihuanggua',
  'guobaorou',
  'luyabo',
] as const;

/** 当前已实装的全部 24 道菜 ID 列表 */
export const IMPLEMENTED_FOOD_IDS: readonly FoodId[] = [
  ...PHASE1_FOOD_IDS,
  ...PHASE2_HALF1_FOOD_IDS,
  ...PHASE2_HALF2_FOOD_IDS,
];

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

/** 第二阶段上半程（W4~W10）7 道新菜元数据（严格非空索引） */
export const PHASE2_HALF1_FOODS_META: Record<Phase2Half1FoodId, FoodMeta> = {
  tiebanyouyu: {
    id: 'tiebanyouyu',
    name: '铁板鱿鱼',
    shortName: '铁板鱿鱼',
    category: 'bbq',
    flavorTag: '脆弹酱爆',
    primaryColor: '#E86F68',
    accentColor: '#FFF0D6',
    silhouetteHint: '斜穿两根竹签的大片展开鱿鱼须，刷亮酱汁撒芝麻',
    unlockWeek: 4,
    phase: 2,
    implemented: true,
    caption: '铁板一压滋滋冒白烟，鱿鱼须卷着甜辣酱香到十米外！',
  },
  langyatudou: {
    id: 'langyatudou',
    name: '狼牙土豆',
    shortName: '狼牙土豆',
    category: 'fried',
    flavorTag: '外糯里香',
    primaryColor: '#E5A93C',
    accentColor: '#C83E2B',
    silhouetteHint: '波浪锯齿条金黄土豆块盛在红底浅纸盒里，撒折耳根碎',
    unlockWeek: 5,
    phase: 2,
    implemented: true,
    caption: '锯齿沟里裹满辣椒面和糖醋汁，端着纸碗边走边炫停不下来。',
  },
  kaoshenghao: {
    id: 'kaoshenghao',
    name: '烤生蚝',
    shortName: '烤生蚝',
    category: 'dish',
    flavorTag: '蒜蓉爆汁',
    primaryColor: '#8D99AE',
    accentColor: '#F4C95D',
    silhouetteHint: '不规则灰褐扇贝壳托起饱满乳白蚝肉与金黄蒜蓉粉丝',
    unlockWeek: 6,
    phase: 2,
    implemented: true,
    caption: '炭火烤得原汤咕嘟冒泡，一勺金银蒜蓉倒下去直接封神！',
  },
  roujiamo: {
    id: 'roujiamo',
    name: '肉夹馍',
    shortName: '肉夹馍',
    category: 'staple',
    flavorTag: '酥脆卤香',
    primaryColor: '#D99B52',
    accentColor: '#7A3B1E',
    silhouetteHint: '虎背铁圈酥脆白吉馍横切开口，塞满肥瘦相间腊汁碎肉',
    unlockWeek: 7,
    phase: 2,
    implemented: true,
    caption: '刚出炉的千层饼咔嚓掉渣，浇一勺老卤汤汁香迷糊了！',
  },
  kaodianfenchang: {
    id: 'kaodianfenchang',
    name: '烤淀粉肠',
    shortName: '淀粉肠',
    category: 'bbq',
    flavorTag: '开花焦脆',
    primaryColor: '#E0483E',
    accentColor: '#F7B538',
    silhouetteHint: '单根斜插竹签的红亮炸裂开花火腿肠，表面洒金黄辣椒面',
    unlockWeek: 8,
    phase: 2,
    implemented: true,
    caption: '表皮炸成脆壳绽放成小花，撒上干碟孜然就是夜市顶流！',
  },
  guandongzhu: {
    id: 'guandongzhu',
    name: '关东煮',
    shortName: '关东煮',
    category: 'dish',
    flavorTag: '热汤鲜暖',
    primaryColor: '#C47F45',
    accentColor: '#7CC674',
    silhouetteHint: '暖褐手捧汤杯内露出竹签鱼丸、白萝卜块与海带结',
    unlockWeek: 9,
    phase: 2,
    implemented: true,
    caption: '夜风一吹就想捧一杯热汤，甜辣酱配白萝卜暖到心窝里。',
  },
  suanmeitang: {
    id: 'suanmeitang',
    name: '冰镇酸梅汤',
    shortName: '酸梅汤',
    category: 'drink',
    flavorTag: '酸甜解辣',
    primaryColor: '#7A2853',
    accentColor: '#A7E8F2',
    silhouetteHint: '透明胖肚冰饮杯盛深紫红梅汤，顶漂冰块、山楂片与桂花',
    unlockWeek: 10,
    phase: 2,
    implemented: true,
    caption: '乌梅山楂慢火熬出琥珀紫，嗦一口冰镇酸梅汤立马继续撸串！',
  },
};

/** 第二阶段下半程（W11~W17）7 道新菜元数据（严格非空索引） */
export const PHASE2_HALF2_FOODS_META: Record<Phase2Half2FoodId, FoodMeta> = {
  kaoqiezi: {
    id: 'kaoqiezi',
    name: '烤茄子',
    shortName: '烤茄子',
    category: 'bbq',
    flavorTag: '蒜香绵软',
    primaryColor: '#6D3B8E',
    accentColor: '#F6C945',
    silhouetteHint: '紫皮长茄剖开平摊，铺满金黄蒜蓉、小米辣与葱花',
    unlockWeek: 11,
    phase: 2,
    implemented: true,
    caption: '炭火把茄肉烤得绵密化汁，一筷子下去蒜香直接往天灵盖冲！',
  },
  shengjianbao: {
    id: 'shengjianbao',
    name: '生煎包',
    shortName: '生煎包',
    category: 'staple',
    flavorTag: '底脆爆汤',
    primaryColor: '#F2E4CE',
    accentColor: '#4B9B5E',
    silhouetteHint: '雪白圆胖小包子挤在浅盘，顶撒黑芝麻葱花、底壳焦脆金黄',
    unlockWeek: 12,
    phase: 2,
    implemented: true,
    caption: '咬破小口先嘬一口鲜甜热汤，底壳焦脆嘎吱响才是夜市顶流！',
  },
  chaohefen: {
    id: 'chaohefen',
    name: '炒河粉',
    shortName: '炒河粉',
    category: 'dish',
    flavorTag: '猛火锅气',
    primaryColor: '#7D4E24',
    accentColor: '#8ED081',
    silhouetteHint: '宽口浅碗盛酱褐油亮宽河粉，拌着爽脆绿豆芽与青菜段',
    unlockWeek: 13,
    phase: 2,
    implemented: true,
    caption: '大火颠锅三十秒出锅气，粉条油润不断条，半夜炫一碗直接满血复活！',
  },
  yanshuimaodou: {
    id: 'yanshuimaodou',
    name: '盐水毛豆',
    shortName: '盐水毛豆',
    category: 'dish',
    flavorTag: '鲜脆下酒',
    primaryColor: '#67B845',
    accentColor: '#F2DC8A',
    silhouetteHint: '弯弯翠绿尖角毛豆荚堆成小山，点缀八角与干辣椒段',
    unlockWeek: 14,
    phase: 2,
    implemented: true,
    caption: '左手冰啤右手毛豆，叭叭剥豆壳的节奏一响，夜宵吹牛局正式开场！',
  },
  paihuanggua: {
    id: 'paihuanggua',
    name: '拍黄瓜',
    shortName: '拍黄瓜',
    category: 'dish',
    flavorTag: '冰爽脆口',
    primaryColor: '#2EAD8F',
    accentColor: '#EF473A',
    silhouetteHint: '浅碟堆着鲜绿棱角拍黄瓜块，浇上红油蒜末与香菜叶',
    unlockWeek: 15,
    phase: 2,
    implemented: true,
    caption: '刀背拍裂才挂汁！酸辣冰脆一口下去，连撸十串烧烤都不腻。',
  },
  guobaorou: {
    id: 'guobaorou',
    name: '锅包肉',
    shortName: '锅包肉',
    category: 'fried',
    flavorTag: '琥珀酸甜',
    primaryColor: '#F58231',
    accentColor: '#FFF3D1',
    silhouetteHint: '白瓷椭圆碟高高堆起金橙亮泽薄脆肉片，点缀葱丝胡萝卜丝',
    unlockWeek: 16,
    phase: 2,
    implemented: true,
    caption: '外皮挂满晶亮糖醋汁，咬下去咔嚓一声酥到耳朵里，酸甜不呛鼻！',
  },
  luyabo: {
    id: 'luyabo',
    name: '卤鸭脖',
    shortName: '卤鸭脖',
    category: 'dish',
    flavorTag: '老卤麻辣',
    primaryColor: '#9E2A2B',
    accentColor: '#F4A261',
    silhouetteHint: '牛皮纸小盒斜躺几节酱红油亮切段弯骨卤鸭脖，撒满白芝麻',
    unlockWeek: 17,
    phase: 2,
    implemented: true,
    caption: '越啃越有味、越辣越停不下来，骨缝里的老卤香气能嗦到天亮！',
  },
};

/**
 * 全量美食元数据字典（已合并第一阶段 10 道 + 第二阶段上半程 7 道 + 下半程 7 道，共 24 道）
 */
export const FOODS_META: Record<FoodId, FoodMeta> = {
  ...PHASE1_FOODS_META,
  ...PHASE2_HALF1_FOODS_META,
  ...PHASE2_HALF2_FOODS_META,
};

/** 第一阶段 10 道菜有序数组（向后兼容旧引用） */
export const PHASE1_FOODS_LIST: FoodMeta[] = PHASE1_FOOD_IDS.map(
  (id) => PHASE1_FOODS_META[id]
);

/** 当前已实装的全部 24 道菜有序数组（W1→W20 图鉴、预览页等统一使用） */
export const IMPLEMENTED_FOODS_LIST: FoodMeta[] = [
  ...PHASE1_FOOD_IDS.map((id) => PHASE1_FOODS_META[id]),
  ...PHASE2_HALF1_FOOD_IDS.map((id) => PHASE2_HALF1_FOODS_META[id]),
  ...PHASE2_HALF2_FOOD_IDS.map((id) => PHASE2_HALF2_FOODS_META[id]),
];

/** 安全查询美食元数据 */
export function getFoodMeta(foodId: FoodId): FoodMeta | undefined {
  return FOODS_META[foodId];
}

/** 判断某道菜是否属于第一阶段已实装菜品 */
export function isPhase1FoodId(foodId: FoodId): foodId is Phase1FoodId {
  return Object.prototype.hasOwnProperty.call(PHASE1_FOODS_META, foodId);
}

/** 判断某道菜是否已在当前版本实装可用（24 道） */
export function isImplementedFoodId(foodId: FoodId): boolean {
  return (
    Object.prototype.hasOwnProperty.call(FOODS_META, foodId) &&
    Boolean(FOODS_META[foodId]?.implemented)
  );
}

/** 查询指定周数新解锁的已实装美食 */
export function getFoodsUnlockedAtWeek(week: number): FoodMeta[] {
  return IMPLEMENTED_FOODS_LIST.filter((food) => food.unlockWeek === week);
}
