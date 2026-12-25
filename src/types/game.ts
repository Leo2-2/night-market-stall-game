/**
 * 《夜宵出摊啦！》全局共享 TypeScript 类型与接口契约
 * 严格对齐 GDD.md，并为第二阶段（24 道菜、20 周、4 类特殊食客、4 个工具、5 阶摊位）完整预留扩展类型。
 *
 * 注意：本文件保持零 React 依赖，供游戏引擎、求解器、Vitest 单测及各 UI 模块共同引用。
 */

/** 第一阶段（MVP）已实装的 10 道夜市小吃 ID */
export type Phase1FoodId =
  | 'yangrouchuan'   // 羊肉串
  | 'kaomianjin'     // 烤面筋
  | 'choudoufu'      // 臭豆腐
  | 'kaolengmian'    // 烤冷面
  | 'zhajiliu'       // 炸鸡柳
  | 'xiaolongxia'    // 麻辣小龙虾
  | 'jianbingguozi'  // 煎饼果子
  | 'bingpijiu'      // 冰镇大绿棒子啤酒
  | 'ningmengcha'    // 手打柠檬茶
  | 'bingfen';       // 红糖冰粉

/** 第二阶段规划新增的 14 道夜市小吃 ID（共 24 道，严格对应 GDD 6.3） */
export type PlannedFoodId =
  // 烧烤串类 (+3)
  | 'tiebanyouyu'     // 铁板鱿鱼
  | 'kaodianfenchang' // 烤淀粉肠
  | 'kaoqiezi'        // 烤茄子
  // 铁板/炸物类 (+2)
  | 'langyatudou'     // 狼牙土豆
  | 'guobaorou'       // 锅包肉/炸蘑菇
  // 硬菜/卤煮类 (+6)
  | 'kaoshenghao'     // 烤生蚝
  | 'chaohefen'       // 炒河粉
  | 'guandongzhu'     // 关东煮/钵钵鸡
  | 'yanshuimaodou'   // 盐水毛豆
  | 'paihuanggua'     // 拍黄瓜
  | 'luyabo'          // 卤鸭脖/鸡爪
  // 主食/煎饼类 (+2)
  | 'roujiamo'        // 肉夹馍
  | 'shengjianbao'    // 生煎包
  // 冰饮/甜品类 (+1)
  | 'suanmeitang';    // 冰镇绿豆沙/酸梅汤

/** 全量 24 道夜市小吃联合类型 */
export type FoodId = Phase1FoodId | PlannedFoodId;

/** 美食分类（轮廓与风格区分维度） */
export type FoodCategory =
  | 'bbq'      // 烧烤串类（细长斜向剪影）
  | 'fried'    // 铁板/炸物类（方盒/纸袋/扁平剪影）
  | 'dish'     // 硬菜/卤煮类（圆盘/碗钵异形剪影）
  | 'staple'   // 主食/煎饼类（扇形/圆饼/竹笼剪影）
  | 'drink'    // 冰饮类（瓶装/透明高杯剪影）
  | 'dessert'; // 甜品类（冰碗剪影）

/** 单道美食图鉴元数据 */
export interface FoodMeta {
  id: FoodId;
  /** 完整中文名 */
  name: string;
  /** 托盘/角标紧凑简称 */
  shortName: string;
  /** 所属大类 */
  category: FoodCategory;
  /** 图鉴风味标签，如「焦香孜然」 */
  flavorTag: string;
  /** 主色调（Hex，与其他菜品错开防眼花） */
  primaryColor: string;
  /** 辅助点缀色（Hex） */
  accentColor: string;
  /** 外轮廓剪影说明（美术绘制参考） */
  silhouetteHint: string;
  /** 图鉴解锁周数（1~20） */
  unlockWeek: number;
  /** 所属开发阶段 */
  phase: 1 | 2;
  /** 是否已在当前阶段实装可用 */
  implemented: boolean;
  /** 图鉴幽默馋人文案 */
  caption: string;
}

/** 食客类型（普通 + 4 类特殊彩蛋食客） */
export type CustomerType =
  | 'normal'    // 普通夜宵食客
  | 'delivery'  // 第 3 周：赶时间外卖小哥（18秒倒计时 +150）
  | 'foodie'    // 第 6 周：深夜大胃王（4~5样大餐 +180）
  | 'blogger'   // 第 10 周：探店美食博主（①→②→③顺序吃法 +200）
  | 'drunk';    // 第 14 周：微醺拼单大哥（吃完追单1样 +140）

export type SpecialCustomerType = Exclude<CustomerType, 'normal'>;

/** 食客头像表情状态 */
export type CustomerMood = 'waiting' | 'happy' | 'urgent';

/** 食客订单中的单个菜品槽位 */
export interface OrderItem {
  foodId: FoodId;
  fulfilled: boolean;
  /** 探店美食博主推荐顺序标记（1 起，可选） */
  orderIndex?: number;
}

/** 食客订单运行时实体 */
export interface CustomerOrder {
  uid: string;
  type: CustomerType;
  /** 头像变体 ID（如 'normal_1'..'normal_4'、'delivery_1' 等） */
  avatarId: string;
  /** 展示名/头衔（可选） */
  displayName?: string;
  /** 搞怪烟火气气泡台词 */
  line: string;
  /** 本单要求的组合小吃（普通 2~3 样，大胃王 4~5 样） */
  items: OrderItem[];
  /** 美食博主是否要求按顺序上菜 */
  orderedStrict?: boolean;
  /** 博主乱序标志（乱序仍可正常通关，仅不发顺序彩蛋奖） */
  strictOrderBroken?: boolean;
  /** 外卖小哥倒计时彩蛋总秒数（默认 18，超时绝不判负） */
  bonusTimerSec?: number;
  /** 外卖小哥倒计时是否已过期（转为普通客继续等待） */
  bonusExpired?: boolean;
  /** 微醺拼单大哥吃完后追加的 1 样加分菜品 */
  extraItemOnFinish?: FoodId;
  /** 是否已触发过微醺大哥追单 */
  extraItemTriggered?: boolean;
  /** 触发微醺追单后切换的台词（可选） */
  extraLine?: string;
  /** 进场时间戳（ms；在排队区尚未进场时为 0） */
  enteredAtMs: number;
  /** 完成结账时间戳（ms，可选） */
  completedAtMs?: number;
  /** 本单已结算的彩蛋加分（可选） */
  bonusAwarded?: number;
}

/** 盘面食材所在位置状态 */
export type FoodTileStatus = 'board' | 'tray' | 'served';

/** 摊位上的单块食材贴纸实体 */
export interface FoodTile {
  uid: string;
  foodId: FoodId;
  /** 归一化盘面横坐标 (0~100) */
  x: number;
  /** 归一化盘面纵坐标 (0~100) */
  y: number;
  /** 层级，越大越靠上（1 起） */
  layer: number;
  /** 微旋转角度 (-12 ~ +12) */
  rotation: number;
  /** 压在它上方的 tile uid 列表（空数组即 100% 高亮可点击） */
  coveredBy: string[];
  /** 当前状态 */
  status: FoodTileStatus;
  /** 若位于空盘区，对应的盘位索引 (0~4) */
  trayIndex?: number;
}

/** 底部空盘区单个盘位（总计固定 5 个，每盘限放 1 个食物） */
export interface TraySlot {
  /** 盘位下标 (0~4) */
  index: number;
  /** 是否锁定（正式关第 5 格默认锁定，使用「临时加盘」解锁） */
  locked: boolean;
  /** 当前暂存的食材 tile uid；为空则 null */
  tileUid: string | null;
}

/** 夜市绝活免费工具类型（共 4 个） */
export type ToolType =
  | 'undo'      // 第 1 周：撤回一步
  | 'addTray'   // 第 2 周：临时加盘（解锁第 5 个锁定盘位）
  | 'shuffle'   // 第 4 周：颠勺洗牌
  | 'callNext'; // 第 7 周：吆喝叫号

export type ToolCounts = Record<ToolType, number>;

/** 工具元数据描述 */
export interface ToolMeta {
  type: ToolType;
  name: string;
  tagline: string;
  description: string;
  unlockWeek: number;
  defaultCount: number;
  implemented: boolean;
}

/** 摊位升级等级（1~5，纯按累计星数解锁，与周数解耦） */
export type StallLevel = 1 | 2 | 3 | 4 | 5;

/** 摊位升级阶段配置 */
export interface StallLevelConfig {
  level: StallLevel;
  /** 累计星数解锁门槛（严格为 0 / 5 / 12 / 20 / 30） */
  requiredStars: number;
  /** 完整摊位名称 */
  name: string;
  /** 紧凑短名 */
  shortName: string;
  /** 摊位招牌标语 */
  signboardText: string;
  /** 氛围与视觉升级说明 */
  atmosphereDesc: string;
  /** 主氛围色 */
  themeColor: string;
  /** 点缀色 */
  accentColor: string;
  /** 当前阶段是否已完成精细场景美术 */
  visualImplemented: boolean;
}

/** 20 周关卡所处阶段（对应 GDD 6.2） */
export type WeekPhase = 'novice' | 'steady' | 'rising' | 'hot' | 'peak';

/** 关卡配置（支持第 1~20 周） */
export interface WeekLevelConfig {
  /** 周数 (1~20) */
  week: number;
  /** 关卡标题，如 "第1周：初出茅庐" */
  title: string;
  /** 阶段/副标题说明（可选） */
  subtitle?: string;
  /** 所属成长阶段 */
  phase?: WeekPhase;
  /** 默认可用空盘数 (W1=5, W2~W20=4) */
  baseTrayCount: number;
  /** 总盘位上限恒定为 5，差额为锁定盘位 */
  maxTrayCount: 5;
  /** 并行在场顾客数 (W1~W3=2, W4~W20=3) */
  activeCustomerSlots: number;
  /** 本关可用的菜品池（可选用于生成器约束） */
  foodPool?: FoodId[];
  /** 本关首通新解锁进图鉴的菜品 */
  unlockFoods: FoodId[];
  /** 目标总食材数（严格全盘配平，可选） */
  targetTileCount?: number;
  /** 堆叠层数（2~11，可选） */
  layerCount?: number;
  /** 本关投放的特殊食客数量配置（可选） */
  specialCustomers?: Partial<Record<SpecialCustomerType, number>>;
  /** 开局免费自带工具次数 */
  tools: ToolCounts;
  /** [2星口碑线, 3星口碑线] */
  starThresholds: [number, number];
  /** 基准满分（65%→2星，85%→3星） */
  benchmarkScore?: number;
  /** 固定关卡种子（保证布局稳定且已验算零道具可解） */
  seed: number;
  /** 是否已在当前阶段开放游玩 */
  implemented?: boolean;
}

/** 星级评分（0 表示未通关或失败） */
export type StarRating = 0 | 1 | 2 | 3;

/** 局内累计口碑细分（结算前不含未用工具结余） */
export interface LiveScoreDetails {
  /** 基础出餐分（+100/位） */
  baseServe: number;
  /** 极速热乎奖（≤15秒 +50，≤25秒 +25，>25秒 +0） */
  speedBonus: number;
  /** 连击与连锁解套加分 */
  comboBonus: number;
  /** 彩蛋食客加成（外卖小哥/大胃王/博主/拼单大哥） */
  specialBonus: number;
  /** 未用工具结余分（结算时按剩余次数 × 80 计算） */
  unusedToolBonus: number;
}

/** 结算口碑与星级明细 */
export interface ScoreBreakdown extends LiveScoreDetails {
  /** 最终总口碑 */
  total: number;
  /** 基准满分 */
  benchmarkScore: number;
  /** [2星口碑线, 3星口碑线] */
  starThresholds: [number, number];
  /** 最终获得星级（通关保底 1 星） */
  stars: 1 | 2 | 3;
}

/** 游戏运行状态 */
export type GameStatus = 'ready' | 'playing' | 'won' | 'failed';

/** 引擎输出的离散动效/业务事件（供 UI 动画层与音效层消费） */
export type GameEvent =
  | {
      type: 'tile_to_customer';
      tileUid: string;
      foodId: FoodId;
      customerUid: string;
      customerSlotIndex: number;
      itemIndex: number;
      combo: number;
      comboBonus: number;
      isChain: boolean;
      chainStep: number;
      fromBoard: boolean;
      fromTrayIndex?: number;
    }
  | {
      type: 'tile_to_tray';
      tileUid: string;
      foodId: FoodId;
      trayIndex: number;
    }
  | {
      type: 'tiles_uncovered';
      tileUids: string[];
    }
  | {
      type: 'customer_completed';
      customerUid: string;
      customerType: CustomerType;
      slotIndex: number;
      baseScore: number;
      speedBonus: number;
      specialBonus: number;
      reputationGained: number;
    }
  | {
      type: 'customer_extra_item';
      customerUid: string;
      slotIndex: number;
      foodId: FoodId;
    }
  | {
      type: 'customer_entered';
      customerUid: string;
      customerType: CustomerType;
      slotIndex: number;
    }
  | {
      type: 'chain_started';
      customerUid: string;
      chainCount: number;
    }
  | {
      type: 'timer_expired';
      customerUid: string;
      slotIndex: number;
    }
  | {
      type: 'tool_used';
      tool: ToolType;
      trayIndex?: number;
      swappedCustomerUid?: string;
    }
  | {
      type: 'tiles_shuffled';
      movedTileUids: string[];
    }
  | {
      type: 'customer_called_next';
      swappedOutCustomerUid: string;
      swappedInCustomerUid: string;
      slotIndex: number;
    }
  | {
      type: 'blogger_order_broken';
      customerUid: string;
      slotIndex: number;
    }
  | {
      type: 'game_won';
      score: ScoreBreakdown;
    }
  | {
      type: 'game_failed';
      reason: 'tray_full';
    };

/** 用于「撤回一步」工具的状态快照 */
export interface UndoSnapshot {
  tiles: FoodTile[];
  traySlots: TraySlot[];
  activeCustomers: (CustomerOrder | null)[];
  queueCustomers: CustomerOrder[];
  completedCustomerCount: number;
  combo: number;
  maxCombo: number;
  chainCount: number;
  maxChainCount: number;
  score: number;
  scoreDetails: LiveScoreDetails;
  servedCountsByFood: Partial<Record<FoodId, number>>;
}

/** 完整局内游戏状态 */
export interface GameState {
  week: number;
  config: WeekLevelConfig;
  status: GameStatus;
  /** 本关全部食材（含 board / tray / served） */
  tiles: FoodTile[];
  /** 固定 5 个空盘位 */
  traySlots: TraySlot[];
  /** 在场食客槽位（长度为 2 或 3） */
  activeCustomers: (CustomerOrder | null)[];
  /** 排队区剩余食客队列 */
  queueCustomers: CustomerOrder[];
  /** 已完成结账的食客数量 */
  completedCustomerCount: number;
  /** 本关总食客数 */
  totalCustomerCount: number;
  /** 剩余免费夜市工具次数 */
  toolsRemaining: ToolCounts;
  /** 当前连续直接上菜/连锁连击数 */
  combo: number;
  /** 局内最高连击数 */
  maxCombo: number;
  /** 最近一次连锁解套触发数 */
  chainCount: number;
  /** 局内最高单次连锁解套数 */
  maxChainCount: number;
  /** 实时累计口碑（未计入未用工具结余分） */
  score: number;
  /** 局内口碑细分 */
  scoreDetails: LiveScoreDetails;
  /** 基准满分 */
  benchmarkScore: number;
  /** 本局各菜品已上菜份数（用于回写图鉴累计售出数） */
  servedCountsByFood: Partial<Record<FoodId, number>>;
  /** 撤回栈（仅保留可撤销的操作快照） */
  undoStack: UndoSnapshot[];
  /** 最近一次 action 产生的事件列表 */
  lastEvents: GameEvent[];
  /** 当前局内累计已过时间（ms） */
  elapsedMs: number;
  /** 通关后的完整结算明细 */
  finalScore?: ScoreBreakdown;
}

/** 关卡生成器产出的初始局数据 */
export interface GeneratedLevel {
  config: WeekLevelConfig;
  tiles: FoodTile[];
  customers: CustomerOrder[];
  benchmarkScore: number;
  starThresholds: [number, number];
}

/** 单周通关存档记录 */
export interface WeekRecord {
  week: number;
  cleared: boolean;
  bestStars: StarRating;
  bestScore: number;
  clearCount: number;
  lastClearedAt?: number;
}

/** 本地持久化玩家总进度 */
export interface PlayerProgress {
  version: number;
  totalStars: number;
  currentStallLevel: StallLevel;
  weekRecords: Record<number, WeekRecord>;
  unlockedFoods: FoodId[];
  soldCounts: Partial<Record<FoodId, number>>;
  soundEnabled: boolean;
  musicEnabled: boolean;
  tutorialSeen: boolean;
}

/** 记录一次通关后返回的变更摘要（用于触发升级庆典与新菜提示） */
export interface RecordClearResult {
  progress: PlayerProgress;
  previousStallLevel: StallLevel;
  newStallLevel: StallLevel;
  stallUpgraded: boolean;
  newlyUnlockedFoods: FoodId[];
  isNewBestScore: boolean;
  isNewBestStars: boolean;
  starsGained: number;
}
