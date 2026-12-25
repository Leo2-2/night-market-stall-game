import type {
  CustomerOrder,
  FoodId,
  FoodTile,
  GameEvent,
  GameState,
  GeneratedLevel,
  LiveScoreDetails,
  ToolType,
  TraySlot,
  UndoSnapshot,
} from '../types/game';
import { getFoodMeta } from '../data/foodsMeta';
import {
  BOARD_LOGICAL_HEIGHT,
  BOARD_LOGICAL_WIDTH,
  computeTransitiveCoverCounts,
  doSameLayerTilesOverlap,
  recomputeCoveredBy,
} from './occlusion';
import {
  BASE_SERVE_SCORE,
  SPECIAL_CUSTOMER_BONUS,
  calcComboBonus,
  calcSpeedBonus,
  createEmptyLiveScoreDetails,
  finalizeScoreBreakdown,
} from './scoring';

/** 局内状态机支持的全部 Action */
export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'CLICK_TILE'; tileUid: string; elapsedMs?: number }
  | { type: 'TICK_TIME'; deltaMs: number }
  | { type: 'SYNC_TIME'; elapsedMs: number }
  | { type: 'USE_TOOL'; tool: ToolType; targetCustomerUid?: string }
  | { type: 'RESET_LEVEL'; level: GeneratedLevel; startMs?: number };

/** 第二阶段工具扩展点钩子（颠勺洗牌 shuffle、吆喝叫号 callNext） */
export interface ToolExtensionHandlers {
  shuffle?: (state: GameState) => GameState;
  callNext?: (state: GameState, targetCustomerUid?: string) => GameState;
}

export interface CreateGameStateOptions {
  /** 默认直接进入 playing，便于无缝开玩与单元测试 */
  initialStatus?: 'ready' | 'playing';
  /** 初始局内计时起点（ms，默认 0） */
  startMs?: number;
}

function cloneOrder(order: CustomerOrder): CustomerOrder {
  return {
    ...order,
    items: order.items.map((item) => ({ ...item })),
  };
}

function cloneTile(tile: FoodTile): FoodTile {
  return {
    ...tile,
    coveredBy: [...tile.coveredBy],
  };
}

function cloneTraySlot(slot: TraySlot): TraySlot {
  return { ...slot };
}

function cloneScoreDetails(details: LiveScoreDetails): LiveScoreDetails {
  return { ...details };
}

function createUndoSnapshot(state: GameState): UndoSnapshot {
  return {
    tiles: state.tiles.map(cloneTile),
    traySlots: state.traySlots.map(cloneTraySlot),
    activeCustomers: state.activeCustomers.map((c) => (c ? cloneOrder(c) : null)),
    queueCustomers: state.queueCustomers.map(cloneOrder),
    completedCustomerCount: state.completedCustomerCount,
    combo: state.combo,
    maxCombo: state.maxCombo,
    chainCount: state.chainCount,
    maxChainCount: state.maxChainCount,
    score: state.score,
    scoreDetails: cloneScoreDetails(state.scoreDetails),
    servedCountsByFood: { ...state.servedCountsByFood },
  };
}

/** 固定构造 5 个空盘位（超过 baseTrayCount 的盘位默认锁定） */
export function createInitialTraySlots(
  baseTrayCount: number,
  maxTrayCount = 5
): TraySlot[] {
  const safeBase = Math.max(1, Math.min(maxTrayCount, baseTrayCount));
  return Array.from({ length: maxTrayCount }, (_, index) => ({
    index,
    locked: index >= safeBase,
    tileUid: null,
  }));
}

/** 根据生成的关卡数据创建初始局内 GameState */
export function createGameStateFromLevel(
  level: GeneratedLevel,
  options: CreateGameStateOptions = {}
): GameState {
  const startMs = Math.max(0, options.startMs ?? 0);
  const initialStatus = options.initialStatus ?? 'playing';

  const clonedTiles = level.tiles.map((t) => ({
    ...cloneTile(t),
    status: 'board' as const,
    trayIndex: undefined,
  }));
  const { tiles } = recomputeCoveredBy(clonedTiles);

  const slotCount = Math.max(1, level.config.activeCustomerSlots);
  const clonedCustomers = level.customers.map(cloneOrder);
  const activeCustomers: (CustomerOrder | null)[] = Array.from(
    { length: slotCount },
    () => null
  );

  for (let i = 0; i < slotCount; i += 1) {
    const next = clonedCustomers.shift();
    if (next) {
      next.enteredAtMs = startMs;
      activeCustomers[i] = next;
    }
  }

  return {
    week: level.config.week,
    config: {
      ...level.config,
      tools: { ...level.config.tools },
      starThresholds: [...level.starThresholds] as [number, number],
      benchmarkScore: level.benchmarkScore,
    },
    status: initialStatus,
    tiles,
    traySlots: createInitialTraySlots(
      level.config.baseTrayCount,
      level.config.maxTrayCount
    ),
    activeCustomers,
    queueCustomers: clonedCustomers,
    completedCustomerCount: 0,
    totalCustomerCount: level.customers.length,
    toolsRemaining: { ...level.config.tools },
    combo: 0,
    maxCombo: 0,
    chainCount: 0,
    maxChainCount: 0,
    score: 0,
    scoreDetails: createEmptyLiveScoreDetails(),
    benchmarkScore: level.benchmarkScore,
    servedCountsByFood: {},
    undoStack: [],
    lastEvents: [],
    elapsedMs: startMs,
    finalScore: undefined,
  };
}

/** 计算食客当前仍未完成的菜品数 */
export function getUnfulfilledCount(customer: CustomerOrder): number {
  let count = 0;
  for (const item of customer.items) {
    if (!item.fulfilled) count += 1;
  }
  return count;
}

/** 判断某位外卖小哥是否仍处于计时有效态 */
export function isActiveTimedDelivery(customer: CustomerOrder): boolean {
  return (
    customer.type === 'delivery' &&
    !customer.bonusExpired &&
    customer.bonusTimerSec !== undefined
  );
}

/** 获取食客（外卖小哥）剩余彩蛋倒计时秒数；非计时中返回 null */
export function getDeliveryRemainingMs(
  customer: CustomerOrder,
  elapsedMs: number
): number | null {
  if (!isActiveTimedDelivery(customer) || customer.bonusTimerSec === undefined) {
    return null;
  }
  const limitMs = customer.bonusTimerSec * 1000;
  const spentMs = Math.max(0, elapsedMs - customer.enteredAtMs);
  return Math.max(0, limitMs - spentMs);
}

/** 获取美食博主等顺序食客当前待上菜的下一个严格顺序项下标 */
function getFirstUnfulfilledIndex(customer: CustomerOrder): number {
  return customer.items.findIndex((item) => !item.fulfilled);
}

/** 判定某位在场食客是否匹配指定菜品，返回优先命中的订单槽位下标；无匹配返回 -1 */
export function findMatchingItemIndex(
  customer: CustomerOrder,
  foodId: FoodId
): number {
  if (customer.orderedStrict && !customer.strictOrderBroken) {
    const nextIdx = getFirstUnfulfilledIndex(customer);
    if (nextIdx >= 0 && customer.items[nextIdx].foodId === foodId) {
      return nextIdx;
    }
  }
  return customer.items.findIndex((item) => !item.fulfilled && item.foodId === foodId);
}

export interface CustomerMatch {
  slotIndex: number;
  customer: CustomerOrder;
  itemIndex: number;
}

/**
 * 多顾客同需求分配优先级（严格对齐 GDD 2.3）：
 * ① 计时中的彩蛋食客（赶时间外卖小哥，剩余时间更少者优先）
 * ② 距离凑齐整单离场所缺数量最少的食客
 * ③ 按顺序要求的食客（若正好是其下一道顺序菜）
 * ④ 从左到右槽位顺序
 */
export function findTargetCustomerForFood(
  activeCustomers: readonly (CustomerOrder | null)[],
  foodId: FoodId,
  elapsedMs = 0
): CustomerMatch | null {
  const candidates: (CustomerMatch & {
    isTimedDelivery: boolean;
    remainingTimerMs: number;
    remainingItems: number;
    nonBreakingMatch: boolean;
    matchesStrictNext: boolean;
  })[] = [];

  for (let slotIndex = 0; slotIndex < activeCustomers.length; slotIndex += 1) {
    const customer = activeCustomers[slotIndex];
    if (!customer) continue;
    const itemIndex = findMatchingItemIndex(customer, foodId);
    if (itemIndex < 0) continue;

    const timed = isActiveTimedDelivery(customer);
    const remainingTimerMs = timed
      ? (getDeliveryRemainingMs(customer, elapsedMs) ?? Number.POSITIVE_INFINITY)
      : Number.POSITIVE_INFINITY;
    const firstUnfulfilled = getFirstUnfulfilledIndex(customer);
    const matchesStrictNext =
      Boolean(customer.orderedStrict && !customer.strictOrderBroken) &&
      firstUnfulfilled >= 0 &&
      customer.items[firstUnfulfilled].foodId === foodId;
    const nonBreakingMatch =
      !customer.orderedStrict ||
      Boolean(customer.strictOrderBroken) ||
      matchesStrictNext;

    candidates.push({
      slotIndex,
      customer,
      itemIndex,
      isTimedDelivery: timed,
      remainingTimerMs,
      remainingItems: getUnfulfilledCount(customer),
      nonBreakingMatch,
      matchesStrictNext,
    });
  }

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    if (a.isTimedDelivery !== b.isTimedDelivery) {
      return a.isTimedDelivery ? -1 : 1;
    }
    if (a.isTimedDelivery && b.isTimedDelivery && a.remainingTimerMs !== b.remainingTimerMs) {
      return a.remainingTimerMs - b.remainingTimerMs;
    }
    if (a.remainingItems !== b.remainingItems) {
      return a.remainingItems - b.remainingItems;
    }
    if (a.nonBreakingMatch !== b.nonBreakingMatch) {
      return a.nonBreakingMatch ? -1 : 1;
    }
    if (a.matchesStrictNext !== b.matchesStrictNext) {
      return a.matchesStrictNext ? -1 : 1;
    }
    return a.slotIndex - b.slotIndex;
  });

  const best = candidates[0];
  return {
    slotIndex: best.slotIndex,
    customer: best.customer,
    itemIndex: best.itemIndex,
  };
}

/** 扫描并标记已超时的外卖小哥（超时转为普通等待客，绝不判负） */
function expireTimedCustomers(
  activeCustomers: (CustomerOrder | null)[],
  elapsedMs: number
): { activeCustomers: (CustomerOrder | null)[]; events: GameEvent[]; changed: boolean } {
  const events: GameEvent[] = [];
  let changed = false;

  const nextCustomers = activeCustomers.map((customer, slotIndex) => {
    if (!customer || !isActiveTimedDelivery(customer) || customer.bonusTimerSec === undefined) {
      return customer;
    }
    const spentMs = elapsedMs - customer.enteredAtMs;
    if (spentMs > customer.bonusTimerSec * 1000) {
      changed = true;
      events.push({
        type: 'timer_expired',
        customerUid: customer.uid,
        slotIndex,
      });
      return {
        ...customer,
        bonusExpired: true,
      };
    }
    return customer;
  });

  return { activeCustomers: nextCustomers, events, changed };
}

/** 计算某个已完成所有当前订单槽位的食客应获得的彩蛋加分 */
function calcCustomerSpecialBonus(
  customer: CustomerOrder,
  elapsedMs: number
): number {
  if (customer.type === 'delivery') {
    if (
      !customer.bonusExpired &&
      customer.bonusTimerSec !== undefined &&
      elapsedMs - customer.enteredAtMs <= customer.bonusTimerSec * 1000
    ) {
      return SPECIAL_CUSTOMER_BONUS.delivery;
    }
    return 0;
  }
  if (customer.type === 'foodie') {
    return SPECIAL_CUSTOMER_BONUS.foodie;
  }
  if (customer.type === 'blogger') {
    return customer.strictOrderBroken ? 0 : SPECIAL_CUSTOMER_BONUS.blogger;
  }
  if (customer.type === 'drunk') {
    return customer.extraItemTriggered ? SPECIAL_CUSTOMER_BONUS.drunk : 0;
  }
  return 0;
}

/** 判断在场食客是否还能消化当前顶层可点击盘面食材（或空盘中食材） */
function hasAnyPlayableMatch(
  tiles: readonly FoodTile[],
  traySlots: readonly TraySlot[],
  activeCustomers: readonly (CustomerOrder | null)[],
  elapsedMs: number
): boolean {
  for (const tile of tiles) {
    if (tile.status === 'board' && tile.coveredBy.length === 0) {
      if (findTargetCustomerForFood(activeCustomers, tile.foodId, elapsedMs) !== null) {
        return true;
      }
    }
  }
  for (const slot of traySlots) {
    if (slot.tileUid === null) continue;
    const tile = tiles.find((t) => t.uid === slot.tileUid);
    if (tile && findTargetCustomerForFood(activeCustomers, tile.foodId, elapsedMs) !== null) {
      return true;
    }
  }
  return false;
}

/** 获取当前所有未锁定空盘位数量 */
export function getUnlockedTrayCount(traySlots: readonly TraySlot[]): number {
  return traySlots.filter((s) => !s.locked).length;
}

/** 获取当前已占用的空盘位数量 */
export function getOccupiedTrayCount(traySlots: readonly TraySlot[]): number {
  return traySlots.filter((s) => !s.locked && s.tileUid !== null).length;
}

/** 获取当前所有处于盘面顶层、高亮可点击的食材 */
export function getUncoveredBoardTiles(state: GameState): FoodTile[] {
  return state.tiles.filter((t) => t.status === 'board' && t.coveredBy.length === 0);
}

/** 获取当前盘面顶层中能直接交付给在场食客的食材 uid 列表 */
export function getDeliverableTileUids(state: GameState): string[] {
  return getUncoveredBoardTiles(state)
    .filter(
      (t) => findTargetCustomerForFood(state.activeCustomers, t.foodId, state.elapsedMs) !== null
    )
    .map((t) => t.uid);
}

/** 获取剩余排号（含在场未结账食客 + 排队区食客） */
export function getRemainingCustomerCount(state: GameState): number {
  const activeCount = state.activeCustomers.filter((c) => c !== null).length;
  return activeCount + state.queueCustomers.length;
}

/** 检查指定工具当前是否可用 */
export function canUseTool(state: GameState, tool: ToolType): boolean {
  if (state.status !== 'playing') return false;
  if (state.toolsRemaining[tool] <= 0) return false;
  if (tool === 'undo') return state.undoStack.length > 0;
  if (tool === 'addTray') return state.traySlots.some((s) => s.locked);
  if (tool === 'shuffle') {
    return state.tiles.filter((t) => t.status === 'board').length >= 2;
  }
  if (tool === 'callNext') {
    return state.queueCustomers.length > 0;
  }
  return true;
}

/** 结账某位凑齐订单的食客，并从排队区补进新食客 */
function completeCustomerSlot(
  activeCustomers: (CustomerOrder | null)[],
  queueCustomers: CustomerOrder[],
  slotIndex: number,
  elapsedMs: number,
  scoreDetails: LiveScoreDetails,
  events: GameEvent[]
): {
  completedDelta: number;
  scoreDelta: number;
  enteredCustomer: CustomerOrder | null;
  extraTriggeredCustomer: CustomerOrder | null;
} {
  const customer = activeCustomers[slotIndex];
  if (!customer) {
    return {
      completedDelta: 0,
      scoreDelta: 0,
      enteredCustomer: null,
      extraTriggeredCustomer: null,
    };
  }

  // 「微醺拼单大哥」追单机制：吃完前 2 样后追加 1 样加分小菜并切换台词，不立刻结账离场
  if (
    customer.type === 'drunk' &&
    customer.extraItemOnFinish &&
    !customer.extraItemTriggered
  ) {
    const updated = cloneOrder(customer);
    updated.extraItemTriggered = true;
    updated.items.push({ foodId: customer.extraItemOnFinish, fulfilled: false });
    updated.line =
      updated.extraLine ??
      `太爽了！老板，顺手再给哥加个${getFoodMeta(customer.extraItemOnFinish)?.shortName ?? customer.extraItemOnFinish}！`;
    activeCustomers[slotIndex] = updated;
    events.push({
      type: 'customer_extra_item',
      customerUid: updated.uid,
      slotIndex,
      foodId: customer.extraItemOnFinish,
    });
    return {
      completedDelta: 0,
      scoreDelta: 0,
      enteredCustomer: null,
      extraTriggeredCustomer: updated,
    };
  }

  const dwellMs = Math.max(0, elapsedMs - customer.enteredAtMs);
  const baseScore = BASE_SERVE_SCORE;
  const speedBonus = calcSpeedBonus(dwellMs);
  const specialBonus = calcCustomerSpecialBonus(customer, elapsedMs);
  const reputationGained = baseScore + speedBonus + specialBonus;

  scoreDetails.baseServe += baseScore;
  scoreDetails.speedBonus += speedBonus;
  scoreDetails.specialBonus += specialBonus;

  events.push({
    type: 'customer_completed',
    customerUid: customer.uid,
    customerType: customer.type,
    slotIndex,
    baseScore,
    speedBonus,
    specialBonus,
    reputationGained,
  });

  const nextQueued = queueCustomers.shift() ?? null;
  if (nextQueued) {
    const entered: CustomerOrder = {
      ...cloneOrder(nextQueued),
      enteredAtMs: elapsedMs,
    };
    activeCustomers[slotIndex] = entered;
    events.push({
      type: 'customer_entered',
      customerUid: entered.uid,
      customerType: entered.type,
      slotIndex,
    });
    return {
      completedDelta: 1,
      scoreDelta: reputationGained,
      enteredCustomer: entered,
      extraTriggeredCustomer: null,
    };
  }

  activeCustomers[slotIndex] = null;
  return {
    completedDelta: 1,
    scoreDelta: reputationGained,
    enteredCustomer: null,
    extraTriggeredCustomer: null,
  };
}

/**
 * 连锁解套（空盘自动连飞上菜，支持二次/多次连换客级联触发）
 * 事件顺序对每个触发连锁的新食客生成：
 * customer_entered -> chain_started(chainCount) -> tile_to_customer(isChain: true)... -> customer_completed...
 */
function runChainRescue(
  tiles: FoodTile[],
  traySlots: TraySlot[],
  activeCustomers: (CustomerOrder | null)[],
  queueCustomers: CustomerOrder[],
  elapsedMs: number,
  initialCombo: number,
  scoreDetails: LiveScoreDetails,
  servedCountsByFood: Partial<Record<FoodId, number>>,
  events: GameEvent[],
  initialTriggerCustomerUid: string | null
): {
  combo: number;
  maxComboDelta: number;
  totalChainRescues: number;
  completedDelta: number;
  scoreDelta: number;
} {
  let combo = initialCombo;
  let maxComboDelta = initialCombo;
  let totalChainRescues = 0;
  let completedDelta = 0;
  let scoreDelta = 0;
  let chainStep = 0;

  // 记录当前正在为其发射连锁事件的触发食客，用于插入精确计数的 chain_started 事件
  let currentGroupCustomerUid: string | null = initialTriggerCustomerUid;
  let currentGroupInsertIdx = events.length;
  let currentGroupCount = 0;

  const flushChainStarted = () => {
    if (currentGroupCustomerUid && currentGroupCount > 0) {
      events.splice(currentGroupInsertIdx, 0, {
        type: 'chain_started',
        customerUid: currentGroupCustomerUid,
        chainCount: currentGroupCount,
      });
    }
    currentGroupCount = 0;
    currentGroupInsertIdx = events.length;
  };

  while (true) {
    let matchedTraySlot: TraySlot | null = null;
    let matchedTileIdx = -1;
    let matchedCustomer: CustomerMatch | null = null;

    // 两段优先级扫描空盘：
    // 第一遍优先匹配「非破序交付」的空盘槽位（普通客/大胃王/外卖小哥/已破序博主，或未破序博主的下一道顺序菜）
    // 仅当不存在任何非破序匹配时，才从左到右回退匹配剩余可交付槽位
    for (let pass = 0; pass < 2 && !matchedTraySlot; pass += 1) {
      for (const slot of traySlots) {
        if (slot.tileUid === null) continue;
        const tileIdx = tiles.findIndex((t) => t.uid === slot.tileUid);
        if (tileIdx < 0) continue;
        const tile = tiles[tileIdx];
        const target = findTargetCustomerForFood(
          activeCustomers,
          tile.foodId,
          elapsedMs
        );
        if (!target) continue;

        const isNonBreaking =
          !target.customer.orderedStrict ||
          Boolean(target.customer.strictOrderBroken) ||
          getFirstUnfulfilledIndex(target.customer) === target.itemIndex;

        if (pass === 0 && !isNonBreaking) continue;

        matchedTraySlot = slot;
        matchedTileIdx = tileIdx;
        matchedCustomer = target;
        break;
      }
    }

    if (!matchedTraySlot || matchedTileIdx < 0 || !matchedCustomer) {
      break;
    }

    const fromTrayIndex = matchedTraySlot.index;
    const tile = tiles[matchedTileIdx];
    const customer = activeCustomers[matchedCustomer.slotIndex]!;

    // 如果本次命中的食客与当前连锁分组不同，先结算上一组 chain_started 事件
    if (currentGroupCustomerUid !== customer.uid) {
      flushChainStarted();
      currentGroupCustomerUid = customer.uid;
      currentGroupInsertIdx = events.length;
    }

    // 执行自动从空盘飞菜上菜
    combo += 1;
    if (combo > maxComboDelta) maxComboDelta = combo;
    const comboBonus = calcComboBonus(combo);
    scoreDetails.comboBonus += comboBonus;
    scoreDelta += comboBonus;

    chainStep += 1;
    totalChainRescues += 1;
    currentGroupCount += 1;

    matchedTraySlot.tileUid = null;
    tiles[matchedTileIdx] = {
      ...tile,
      status: 'served',
      trayIndex: undefined,
      coveredBy: [],
    };
    servedCountsByFood[tile.foodId] = (servedCountsByFood[tile.foodId] ?? 0) + 1;

    const updatedCustomer = cloneOrder(customer);
    let brokeOrder = false;
    if (
      updatedCustomer.orderedStrict &&
      !updatedCustomer.strictOrderBroken &&
      getFirstUnfulfilledIndex(updatedCustomer) !== matchedCustomer.itemIndex
    ) {
      updatedCustomer.strictOrderBroken = true;
      brokeOrder = true;
    }
    updatedCustomer.items[matchedCustomer.itemIndex].fulfilled = true;
    activeCustomers[matchedCustomer.slotIndex] = updatedCustomer;

    events.push({
      type: 'tile_to_customer',
      tileUid: tile.uid,
      foodId: tile.foodId,
      customerUid: updatedCustomer.uid,
      customerSlotIndex: matchedCustomer.slotIndex,
      itemIndex: matchedCustomer.itemIndex,
      combo,
      comboBonus,
      isChain: true,
      chainStep,
      fromBoard: false,
      fromTrayIndex,
    });
    if (brokeOrder) {
      events.push({
        type: 'blogger_order_broken',
        customerUid: updatedCustomer.uid,
        slotIndex: matchedCustomer.slotIndex,
      });
    }

    // 若本次连锁上菜凑齐整单，立即结账换客并继续下一轮空盘扫描（二次/多次连换客）
    if (getUnfulfilledCount(updatedCustomer) === 0) {
      flushChainStarted();
      const settled = completeCustomerSlot(
        activeCustomers,
        queueCustomers,
        matchedCustomer.slotIndex,
        elapsedMs,
        scoreDetails,
        events
      );
      completedDelta += settled.completedDelta;
      scoreDelta += settled.scoreDelta;
      currentGroupCustomerUid =
        settled.enteredCustomer?.uid ?? settled.extraTriggeredCustomer?.uid ?? null;
      currentGroupInsertIdx = events.length;
    }
  }

  flushChainStarted();

  return {
    combo,
    maxComboDelta,
    totalChainRescues,
    completedDelta,
    scoreDelta,
  };
}

/** 处理点击摊位食材核心流程 */
function handleClickTile(
  state: GameState,
  tileUid: string,
  actionElapsedMs?: number
): GameState {
  if (state.status !== 'playing' && state.status !== 'ready') {
    return state;
  }

  const nextElapsedMs =
    actionElapsedMs !== undefined
      ? Math.max(state.elapsedMs, actionElapsedMs)
      : state.elapsedMs;

  const tileIndex = state.tiles.findIndex((t) => t.uid === tileUid);
  if (tileIndex < 0) return state;

  const clickedTile = state.tiles[tileIndex];
  if (clickedTile.status !== 'board' || clickedTile.coveredBy.length > 0) {
    return state;
  }

  // 先在推进后的时间戳检查外卖小哥是否已超时
  const expiryCheck = expireTimedCustomers(state.activeCustomers, nextElapsedMs);
  const baseActiveCustomers = expiryCheck.activeCustomers;

  const match = findTargetCustomerForFood(
    baseActiveCustomers,
    clickedTile.foodId,
    nextElapsedMs
  );

  // 保存撤回快照（基于点击前的状态，但同步了当前时刻已超时状态，防撤回卡 bug）
  const snapshot = createUndoSnapshot({
    ...state,
    activeCustomers: baseActiveCustomers,
  });

  const events: GameEvent[] = [...expiryCheck.events];
  let tiles = state.tiles.map(cloneTile);
  const traySlots = state.traySlots.map(cloneTraySlot);
  const activeCustomers = baseActiveCustomers.map((c) => (c ? cloneOrder(c) : null));
  const queueCustomers = state.queueCustomers.map(cloneOrder);
  const scoreDetails = cloneScoreDetails(state.scoreDetails);
  const servedCountsByFood: Partial<Record<FoodId, number>> = {
    ...state.servedCountsByFood,
  };

  let combo = state.combo;
  let maxCombo = state.maxCombo;
  let turnChainCount = 0;
  let maxChainCount = state.maxChainCount;
  let completedCustomerCount = state.completedCustomerCount;
  let score = state.score;

  if (match) {
    // 分支 A：在场食客需要该食材 → 直接交付上菜（不占空盘）
    combo += 1;
    maxCombo = Math.max(maxCombo, combo);
    const comboBonus = calcComboBonus(combo);
    scoreDetails.comboBonus += comboBonus;
    score += comboBonus;

    tiles[tileIndex] = {
      ...tiles[tileIndex],
      status: 'served',
      trayIndex: undefined,
      coveredBy: [],
    };
    servedCountsByFood[clickedTile.foodId] =
      (servedCountsByFood[clickedTile.foodId] ?? 0) + 1;

    const targetCustomer = activeCustomers[match.slotIndex]!;
    let brokeOrder = false;
    if (
      targetCustomer.orderedStrict &&
      !targetCustomer.strictOrderBroken &&
      getFirstUnfulfilledIndex(targetCustomer) !== match.itemIndex
    ) {
      targetCustomer.strictOrderBroken = true;
      brokeOrder = true;
    }
    targetCustomer.items[match.itemIndex].fulfilled = true;

    events.push({
      type: 'tile_to_customer',
      tileUid: clickedTile.uid,
      foodId: clickedTile.foodId,
      customerUid: targetCustomer.uid,
      customerSlotIndex: match.slotIndex,
      itemIndex: match.itemIndex,
      combo,
      comboBonus,
      isChain: false,
      chainStep: 0,
      fromBoard: true,
    });
    if (brokeOrder) {
      events.push({
        type: 'blogger_order_broken',
        customerUid: targetCustomer.uid,
        slotIndex: match.slotIndex,
      });
    }

    // 实时解除压盖并通知新亮灯的下层食材
    const uncovered = recomputeCoveredBy(tiles);
    tiles = uncovered.tiles;
    if (uncovered.newlyUncoveredUids.length > 0) {
      events.push({
        type: 'tiles_uncovered',
        tileUids: uncovered.newlyUncoveredUids,
      });
    }

    // 若整单凑齐，结账换客并触发「空盘连锁解套」
    if (getUnfulfilledCount(targetCustomer) === 0) {
      const settled = completeCustomerSlot(
        activeCustomers,
        queueCustomers,
        match.slotIndex,
        nextElapsedMs,
        scoreDetails,
        events
      );
      completedCustomerCount += settled.completedDelta;
      score += settled.scoreDelta;

      const chainTriggerCustomer =
        settled.enteredCustomer ?? settled.extraTriggeredCustomer;
      if (chainTriggerCustomer) {
        const chainResult = runChainRescue(
          tiles,
          traySlots,
          activeCustomers,
          queueCustomers,
          nextElapsedMs,
          combo,
          scoreDetails,
          servedCountsByFood,
          events,
          chainTriggerCustomer.uid
        );
        combo = chainResult.combo;
        maxCombo = Math.max(maxCombo, chainResult.maxComboDelta);
        turnChainCount = chainResult.totalChainRescues;
        maxChainCount = Math.max(maxChainCount, turnChainCount);
        completedCustomerCount += chainResult.completedDelta;
        score += chainResult.scoreDelta;
      }
    }
  } else {
    // 分支 B：无在场食客需要 → 落入最左侧解锁空盘位暂存
    const emptySlot = traySlots.find((s) => !s.locked && s.tileUid === null);
    if (!emptySlot) {
      return state;
    }

    combo = 0;
    turnChainCount = 0;
    emptySlot.tileUid = clickedTile.uid;
    tiles[tileIndex] = {
      ...tiles[tileIndex],
      status: 'tray',
      trayIndex: emptySlot.index,
      coveredBy: [],
    };

    events.push({
      type: 'tile_to_tray',
      tileUid: clickedTile.uid,
      foodId: clickedTile.foodId,
      trayIndex: emptySlot.index,
    });

    // 防提前误判死局：先解除压盖，再判定是否爆盘！
    const uncovered = recomputeCoveredBy(tiles);
    tiles = uncovered.tiles;
    if (uncovered.newlyUncoveredUids.length > 0) {
      events.push({
        type: 'tiles_uncovered',
        tileUids: uncovered.newlyUncoveredUids,
      });
    }
  }

  let status: GameState['status'] = 'playing';
  let finalScore: GameState['finalScore'] = undefined;

  if (completedCustomerCount >= state.totalCustomerCount) {
    status = 'won';
    finalScore = finalizeScoreBreakdown(
      scoreDetails,
      state.toolsRemaining,
      state.benchmarkScore,
      state.config.starThresholds
    );
    events.push({
      type: 'game_won',
      score: finalScore,
    });
  } else {
    const allUnlockedTraysFull = traySlots
      .filter((s) => !s.locked)
      .every((s) => s.tileUid !== null);

    if (
      allUnlockedTraysFull &&
      !hasAnyPlayableMatch(tiles, traySlots, activeCustomers, nextElapsedMs)
    ) {
      status = 'failed';
      events.push({
        type: 'game_failed',
        reason: 'tray_full',
      });
    }
  }

  return {
    ...state,
    status,
    tiles,
    traySlots,
    activeCustomers,
    queueCustomers,
    completedCustomerCount,
    combo,
    maxCombo,
    chainCount: turnChainCount,
    maxChainCount,
    score,
    scoreDetails,
    servedCountsByFood,
    undoStack: [...state.undoStack, snapshot],
    lastEvents: events,
    elapsedMs: nextElapsedMs,
    finalScore,
  };
}

/** 确定性伪随机数生成器（供颠勺洗牌使用，禁止 Math.random） */
function createDeterministicRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function computeShuffleSeed(
  state: GameState,
  boardTiles: readonly FoodTile[]
): number {
  let h =
    (state.config.seed ^
      (Math.floor(state.elapsedMs) * 31) ^
      (state.completedCustomerCount * 131) ^
      (state.toolsRemaining.shuffle * 997) ^
      (boardTiles.length * 17)) >>>
    0;
  for (const tile of boardTiles) {
    for (let i = 0; i < tile.uid.length; i += 1) {
      h = (Math.imul(h, 31) + tile.uid.charCodeAt(i)) >>> 0;
    }
    for (let i = 0; i < tile.foodId.length; i += 1) {
      h = (Math.imul(h, 37) + tile.foodId.charCodeAt(i)) >>> 0;
    }
  }
  return h;
}

/** 颠勺洗牌（shuffle）内置确定性实现 */
function handleShuffleTool(state: GameState): GameState {
  if (!canUseTool(state, 'shuffle')) {
    return state;
  }

  const snapshot = createUndoSnapshot(state);
  const tiles = state.tiles.map(cloneTile);
  const boardIndices: number[] = [];
  for (let i = 0; i < tiles.length; i += 1) {
    if (tiles[i].status === 'board') {
      boardIndices.push(i);
    }
  }
  if (boardIndices.length < 2) {
    return state;
  }

  const boardTilesBefore = boardIndices.map((idx) => tiles[idx]);
  const rng = createDeterministicRng(computeShuffleSeed(state, boardTilesBefore));

  const minX = 11;
  const maxX = BOARD_LOGICAL_WIDTH - 11;
  const minY = 11;
  const maxY = BOARD_LOGICAL_HEIGHT - 11;

  // 按层跟踪当前盘面位置，确保微扰后同层严格不重叠
  const layerTilesMap = new Map<number, { uid: string; x: number; y: number }[]>();
  for (const idx of boardIndices) {
    const t = tiles[idx];
    const list = layerTilesMap.get(t.layer) ?? [];
    list.push({ uid: t.uid, x: t.x, y: t.y });
    layerTilesMap.set(t.layer, list);
  }

  for (const idx of boardIndices) {
    const tile = tiles[idx];
    const dx = (rng() * 2 - 1) * 3.4;
    const dy = (rng() * 2 - 1) * 2.6;
    const candX = Math.round(Math.max(minX, Math.min(maxX, tile.x + dx)) * 10) / 10;
    const candY = Math.round(Math.max(minY, Math.min(maxY, tile.y + dy)) * 10) / 10;
    const candRot = Math.round((rng() * 60 - 30) * 10) / 10;

    const sameLayer = layerTilesMap.get(tile.layer) ?? [];
    const collides = sameLayer.some(
      (other) =>
        other.uid !== tile.uid &&
        doSameLayerTilesOverlap(other, { x: candX, y: candY })
    );

    if (!collides) {
      tile.x = candX;
      tile.y = candY;
      const entry = sameLayer.find((o) => o.uid === tile.uid);
      if (entry) {
        entry.x = candX;
        entry.y = candY;
      }
    }
    tile.rotation = candRot;
  }

  // 基于微扰后位置重算遮挡深度，按由浅入深排序盘面槽位
  const perturbedBoard = recomputeCoveredBy(tiles);
  const coverCounts = computeTransitiveCoverCounts(perturbedBoard.tiles);

  const sortedSlotIndices = [...boardIndices].sort((a, b) => {
    const ta = perturbedBoard.tiles[a];
    const tb = perturbedBoard.tiles[b];
    const topA = ta.coveredBy.length === 0 ? 0 : 1;
    const topB = tb.coveredBy.length === 0 ? 0 : 1;
    if (topA !== topB) return topA - topB;
    const depthA = coverCounts.get(ta.uid) ?? 0;
    const depthB = coverCounts.get(tb.uid) ?? 0;
    if (depthA !== depthB) return depthA - depthB;
    if (ta.coveredBy.length !== tb.coveredBy.length) {
      return ta.coveredBy.length - tb.coveredBy.length;
    }
    if (tb.layer !== ta.layer) return tb.layer - ta.layer;
    return a - b;
  });

  // 统计盘面当前 foodId 多重集（严格保持不变）
  const availableFoodCounts = new Map<FoodId, number>();
  for (const t of boardTilesBefore) {
    availableFoodCounts.set(t.foodId, (availableFoodCounts.get(t.foodId) ?? 0) + 1);
  }

  // 按急需优先级收集当前在场食客所需菜品
  const urgentDemandQueue: FoodId[] = [];
  const prioritizedCustomers = state.activeCustomers
    .filter((c): c is CustomerOrder => c !== null)
    .map((c) => {
      const timed = isActiveTimedDelivery(c);
      const remMs = timed
        ? (getDeliveryRemainingMs(c, state.elapsedMs) ?? Number.POSITIVE_INFINITY)
        : Number.POSITIVE_INFINITY;
      return {
        customer: c,
        timed,
        remMs,
        remaining: getUnfulfilledCount(c),
      };
    })
    .sort((a, b) => {
      if (a.timed !== b.timed) return a.timed ? -1 : 1;
      if (a.timed && b.timed && a.remMs !== b.remMs) return a.remMs - b.remMs;
      return a.remaining - b.remaining;
    });

  for (const entry of prioritizedCustomers) {
    const c = entry.customer;
    if (c.orderedStrict && !c.strictOrderBroken) {
      const nextIdx = getFirstUnfulfilledIndex(c);
      if (nextIdx >= 0) {
        urgentDemandQueue.push(c.items[nextIdx].foodId);
      }
    } else {
      for (const item of c.items) {
        if (!item.fulfilled) {
          urgentDemandQueue.push(item.foodId);
        }
      }
    }
  }

  const urgentFoods: FoodId[] = [];
  for (const foodId of urgentDemandQueue) {
    const left = availableFoodCounts.get(foodId) ?? 0;
    if (left > 0) {
      urgentFoods.push(foodId);
      availableFoodCounts.set(foodId, left - 1);
    }
  }

  // 其余食材做确定性洗牌
  const restFoods: FoodId[] = [];
  const sortedRemainingEntries = [...availableFoodCounts.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  );
  for (const [foodId, cnt] of sortedRemainingEntries) {
    for (let k = 0; k < cnt; k += 1) {
      restFoods.push(foodId);
    }
  }
  for (let i = restFoods.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = restFoods[i];
    restFoods[i] = restFoods[j];
    restFoods[j] = tmp;
  }

  // 若全部可用空盘已满且仍有急需菜，urgentFoods[0] 已保证位于最浅且 coveredBy.length===0 的槽位
  const assignedFoods = [...urgentFoods, ...restFoods];
  for (let k = 0; k < sortedSlotIndices.length; k += 1) {
    const tileIdx = sortedSlotIndices[k];
    tiles[tileIdx].foodId = assignedFoods[k];
  }

  const { tiles: finalTiles } = recomputeCoveredBy(tiles);
  const movedTileUids: string[] = [];
  for (const idx of boardIndices) {
    const prev = state.tiles[idx];
    const next = finalTiles[idx];
    if (
      prev.x !== next.x ||
      prev.y !== next.y ||
      prev.rotation !== next.rotation ||
      prev.foodId !== next.foodId
    ) {
      movedTileUids.push(next.uid);
    }
  }

  return {
    ...state,
    tiles: finalTiles,
    toolsRemaining: {
      ...state.toolsRemaining,
      shuffle: state.toolsRemaining.shuffle - 1,
    },
    undoStack: [...state.undoStack, snapshot],
    lastEvents: [
      { type: 'tiles_shuffled', movedTileUids },
      { type: 'tool_used', tool: 'shuffle' },
    ],
  };
}

/** 模拟计算排队候选食客能立刻消化当前底部空盘的食材数 */
function countTrayDigestForCustomer(
  customer: CustomerOrder,
  trayFoodCounts: ReadonlyMap<FoodId, number>
): { nonBreaking: number; total: number } {
  const counts = new Map(trayFoodCounts);
  let nonBreaking = 0;
  let total = 0;

  if (customer.orderedStrict && !customer.strictOrderBroken) {
    const startIdx = getFirstUnfulfilledIndex(customer);
    if (startIdx >= 0) {
      let idx = startIdx;
      while (idx < customer.items.length) {
        const item = customer.items[idx];
        if (!item.fulfilled) {
          const avail = counts.get(item.foodId) ?? 0;
          if (avail > 0) {
            counts.set(item.foodId, avail - 1);
            nonBreaking += 1;
            total += 1;
          } else {
            break;
          }
        }
        idx += 1;
      }
      for (let rest = idx; rest < customer.items.length; rest += 1) {
        const item = customer.items[rest];
        if (!item.fulfilled) {
          const avail = counts.get(item.foodId) ?? 0;
          if (avail > 0) {
            counts.set(item.foodId, avail - 1);
            total += 1;
          }
        }
      }
    }
    return { nonBreaking, total };
  }

  for (const item of customer.items) {
    if (item.fulfilled) continue;
    const avail = counts.get(item.foodId) ?? 0;
    if (avail > 0) {
      counts.set(item.foodId, avail - 1);
      nonBreaking += 1;
      total += 1;
    }
  }
  return { nonBreaking, total };
}

/** 吆喝叫号（callNext）内置实现 */
function handleCallNextTool(
  state: GameState,
  targetCustomerUid?: string
): GameState {
  if (!canUseTool(state, 'callNext')) {
    return state;
  }

  const expiryCheck = expireTimedCustomers(state.activeCustomers, state.elapsedMs);
  const baseActiveCustomers = expiryCheck.activeCustomers;

  let slotIndex = -1;
  if (targetCustomerUid !== undefined) {
    slotIndex = baseActiveCustomers.findIndex(
      (c) => c !== null && c.uid === targetCustomerUid
    );
    if (slotIndex < 0) {
      return state;
    }
  } else {
    const uncoveredBoard = state.tiles.filter(
      (t) => t.status === 'board' && t.coveredBy.length === 0
    );
    const candidates: {
      slotIndex: number;
      fulfilledCount: number;
      uncoveredMatchCount: number;
    }[] = [];

    for (let i = 0; i < baseActiveCustomers.length; i += 1) {
      const cust = baseActiveCustomers[i];
      if (!cust) continue;
      const fulfilledCount = cust.items.filter((item) => item.fulfilled).length;
      let uncoveredMatchCount = 0;
      for (const tile of uncoveredBoard) {
        if (findMatchingItemIndex(cust, tile.foodId) >= 0) {
          uncoveredMatchCount += 1;
        }
      }
      candidates.push({
        slotIndex: i,
        fulfilledCount,
        uncoveredMatchCount,
      });
    }

    if (candidates.length === 0) {
      return state;
    }

    candidates.sort(
      (a, b) =>
        a.fulfilledCount - b.fulfilledCount ||
        a.uncoveredMatchCount - b.uncoveredMatchCount ||
        a.slotIndex - b.slotIndex
    );
    slotIndex = candidates[0].slotIndex;
  }

  const snapshot = createUndoSnapshot({
    ...state,
    activeCustomers: baseActiveCustomers,
  });

  const tiles = state.tiles.map(cloneTile);
  const traySlots = state.traySlots.map(cloneTraySlot);
  const activeCustomers = baseActiveCustomers.map((c) => (c ? cloneOrder(c) : null));
  const queueCustomers = state.queueCustomers.map(cloneOrder);
  const scoreDetails = cloneScoreDetails(state.scoreDetails);
  const servedCountsByFood: Partial<Record<FoodId, number>> = {
    ...state.servedCountsByFood,
  };

  // 统计底部空盘中的食物多重集，选取能消化最多空盘食材的排队食客
  const trayFoodCounts = new Map<FoodId, number>();
  for (const slot of traySlots) {
    if (slot.tileUid === null) continue;
    const tile = tiles.find((t) => t.uid === slot.tileUid);
    if (tile) {
      trayFoodCounts.set(tile.foodId, (trayFoodCounts.get(tile.foodId) ?? 0) + 1);
    }
  }

  let bestQueueIdx = 0;
  let bestNonBreaking = -1;
  let bestTotal = -1;
  for (let i = 0; i < queueCustomers.length; i += 1) {
    const digest = countTrayDigestForCustomer(queueCustomers[i], trayFoodCounts);
    if (
      digest.nonBreaking > bestNonBreaking ||
      (digest.nonBreaking === bestNonBreaking && digest.total > bestTotal)
    ) {
      bestNonBreaking = digest.nonBreaking;
      bestTotal = digest.total;
      bestQueueIdx = i;
    }
  }

  const [pickedIn] = queueCustomers.splice(bestQueueIdx, 1);
  const swappedIn: CustomerOrder = {
    ...cloneOrder(pickedIn),
    enteredAtMs: state.elapsedMs,
  };

  const prevOut = activeCustomers[slotIndex]!;
  const swappedOut: CustomerOrder = {
    ...cloneOrder(prevOut),
    enteredAtMs: 0,
    ...(prevOut.type === 'delivery' ? { bonusExpired: true } : {}),
  };
  queueCustomers.push(swappedOut);
  activeCustomers[slotIndex] = swappedIn;

  const events: GameEvent[] = [
    ...expiryCheck.events,
    {
      type: 'customer_called_next',
      swappedOutCustomerUid: swappedOut.uid,
      swappedInCustomerUid: swappedIn.uid,
      slotIndex,
    },
    {
      type: 'tool_used',
      tool: 'callNext',
      swappedCustomerUid: swappedOut.uid,
    },
    {
      type: 'customer_entered',
      customerUid: swappedIn.uid,
      customerType: swappedIn.type,
      slotIndex,
    },
  ];

  const chainResult = runChainRescue(
    tiles,
    traySlots,
    activeCustomers,
    queueCustomers,
    state.elapsedMs,
    state.combo,
    scoreDetails,
    servedCountsByFood,
    events,
    swappedIn.uid
  );

  const combo = chainResult.combo;
  const maxCombo = Math.max(state.maxCombo, chainResult.maxComboDelta);
  const turnChainCount = chainResult.totalChainRescues;
  const maxChainCount = Math.max(state.maxChainCount, turnChainCount);
  const completedCustomerCount =
    state.completedCustomerCount + chainResult.completedDelta;
  const score = state.score + chainResult.scoreDelta;

  const nextToolsRemaining = {
    ...state.toolsRemaining,
    callNext: state.toolsRemaining.callNext - 1,
  };

  let status: GameState['status'] = 'playing';
  let finalScore: GameState['finalScore'] = undefined;

  if (completedCustomerCount >= state.totalCustomerCount) {
    status = 'won';
    finalScore = finalizeScoreBreakdown(
      scoreDetails,
      nextToolsRemaining,
      state.benchmarkScore,
      state.config.starThresholds
    );
    events.push({
      type: 'game_won',
      score: finalScore,
    });
  } else {
    const allUnlockedTraysFull = traySlots
      .filter((s) => !s.locked)
      .every((s) => s.tileUid !== null);

    if (
      allUnlockedTraysFull &&
      !hasAnyPlayableMatch(tiles, traySlots, activeCustomers, state.elapsedMs)
    ) {
      status = 'failed';
      events.push({
        type: 'game_failed',
        reason: 'tray_full',
      });
    }
  }

  return {
    ...state,
    status,
    tiles,
    traySlots,
    activeCustomers,
    queueCustomers,
    completedCustomerCount,
    toolsRemaining: nextToolsRemaining,
    combo,
    maxCombo,
    chainCount: turnChainCount,
    maxChainCount,
    score,
    scoreDetails,
    servedCountsByFood,
    undoStack: [...state.undoStack, snapshot],
    lastEvents: events,
    finalScore,
  };
}

/** 处理使用免费夜市工具（undo / addTray / shuffle / callNext 已全部实装，并保留扩展钩子） */
function handleUseTool(
  state: GameState,
  tool: ToolType,
  targetCustomerUid?: string,
  extensions?: ToolExtensionHandlers
): GameState {
  if (state.status !== 'playing' || state.toolsRemaining[tool] <= 0) {
    return state;
  }

  if (tool === 'undo') {
    if (state.undoStack.length === 0) return state;

    const nextStack = state.undoStack.slice(0, -1);
    const snapshot = state.undoStack[state.undoStack.length - 1];

    // 保护已解锁的第 5 个盘位不被撤回操作重新上锁
    const restoredTraySlots = snapshot.traySlots.map((slot, idx) => ({
      ...slot,
      locked: slot.locked && state.traySlots[idx].locked,
    }));

    // 同步当前时间戳检查，防止利用撤回让已超时的外卖小哥重新恢复计时
    const restoredCustomers = snapshot.activeCustomers.map((c) =>
      c ? cloneOrder(c) : null
    );
    const expiryCheck = expireTimedCustomers(restoredCustomers, state.elapsedMs);

    return {
      ...state,
      status: 'playing',
      tiles: snapshot.tiles.map(cloneTile),
      traySlots: restoredTraySlots,
      activeCustomers: expiryCheck.activeCustomers,
      queueCustomers: snapshot.queueCustomers.map(cloneOrder),
      completedCustomerCount: snapshot.completedCustomerCount,
      combo: snapshot.combo,
      maxCombo: snapshot.maxCombo,
      chainCount: snapshot.chainCount,
      maxChainCount: snapshot.maxChainCount,
      score: snapshot.score,
      scoreDetails: cloneScoreDetails(snapshot.scoreDetails),
      servedCountsByFood: { ...snapshot.servedCountsByFood },
      toolsRemaining: {
        ...state.toolsRemaining,
        undo: state.toolsRemaining.undo - 1,
      },
      undoStack: nextStack,
      lastEvents: [{ type: 'tool_used', tool: 'undo' }, ...expiryCheck.events],
      finalScore: undefined,
    };
  }

  if (tool === 'addTray') {
    const lockedIdx = state.traySlots.findIndex((s) => s.locked);
    if (lockedIdx < 0) return state;

    const nextTraySlots = state.traySlots.map((slot, idx) =>
      idx === lockedIdx ? { ...slot, locked: false } : { ...slot }
    );

    return {
      ...state,
      traySlots: nextTraySlots,
      toolsRemaining: {
        ...state.toolsRemaining,
        addTray: state.toolsRemaining.addTray - 1,
      },
      lastEvents: [{ type: 'tool_used', tool: 'addTray', trayIndex: lockedIdx }],
    };
  }

  if (tool === 'shuffle') {
    return extensions?.shuffle
      ? extensions.shuffle(state)
      : handleShuffleTool(state);
  }

  if (tool === 'callNext') {
    return extensions?.callNext
      ? extensions.callNext(state, targetCustomerUid)
      : handleCallNextTool(state, targetCustomerUid);
  }

  return state;
}

/** 推进局内时钟并处理外卖小哥超时降级（绝不判负） */
function handleAdvanceTime(state: GameState, targetElapsedMs: number): GameState {
  const nextElapsedMs = Math.max(state.elapsedMs, targetElapsedMs);
  if (nextElapsedMs === state.elapsedMs && state.status !== 'playing') {
    return state;
  }
  if (state.status !== 'playing') {
    return {
      ...state,
      elapsedMs: nextElapsedMs,
      lastEvents: [],
    };
  }

  const expiryCheck = expireTimedCustomers(state.activeCustomers, nextElapsedMs);
  if (!expiryCheck.changed) {
    return {
      ...state,
      elapsedMs: nextElapsedMs,
      lastEvents: [],
    };
  }

  return {
    ...state,
    elapsedMs: nextElapsedMs,
    activeCustomers: expiryCheck.activeCustomers,
    lastEvents: expiryCheck.events,
  };
}

/**
 * 纯函数游戏状态机 Reducer
 */
export function gameReducer(
  state: GameState,
  action: GameAction,
  extensions?: ToolExtensionHandlers
): GameState {
  switch (action.type) {
    case 'START_GAME':
      if (state.status !== 'ready') return state;
      return {
        ...state,
        status: 'playing',
        lastEvents: [],
      };

    case 'CLICK_TILE':
      return handleClickTile(state, action.tileUid, action.elapsedMs);

    case 'TICK_TIME':
      return handleAdvanceTime(state, state.elapsedMs + Math.max(0, action.deltaMs));

    case 'SYNC_TIME':
      return handleAdvanceTime(state, action.elapsedMs);

    case 'USE_TOOL':
      return handleUseTool(state, action.tool, action.targetCustomerUid, extensions);

    case 'RESET_LEVEL':
      return createGameStateFromLevel(action.level, {
        initialStatus: 'playing',
        startMs: action.startMs ?? 0,
      });
  }
}

/** 便捷纯函数封装：点击食材 */
export function clickTile(
  state: GameState,
  tileUid: string,
  elapsedMs?: number
): GameState {
  return gameReducer(state, { type: 'CLICK_TILE', tileUid, elapsedMs });
}

/** 便捷纯函数封装：使用夜市工具 */
export function useTool(
  state: GameState,
  tool: ToolType,
  targetCustomerUid?: string,
  extensions?: ToolExtensionHandlers
): GameState {
  return gameReducer(
    state,
    { type: 'USE_TOOL', tool, targetCustomerUid },
    extensions
  );
}
