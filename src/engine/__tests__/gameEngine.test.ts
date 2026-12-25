import { describe, expect, it } from 'vitest';
import type {
  CustomerOrder,
  FoodTile,
  GeneratedLevel,
  WeekLevelConfig,
} from '../../types/game';
import {
  PHASE1_WEEKS_CONFIG,
  PHASE2_HALF1_WEEKS_CONFIG,
  PHASE2_HALF2_WEEKS_CONFIG,
  WEEKS_CONFIG,
  getWeekConfig,
} from '../../data/weeksConfig';
import {
  canUseTool,
  clickTile,
  createGameStateFromLevel,
  findTargetCustomerForFood,
  gameReducer,
  getOccupiedTrayCount,
  getUncoveredBoardTiles,
  useTool,
} from '../gameEngine';
import {
  BOARD_LOGICAL_HEIGHT,
  BOARD_LOGICAL_WIDTH,
  TILE_VISUAL_SIZE,
  doSameLayerTilesOverlap,
  doesTileOverlap,
  isBoardPointOnTile,
  recomputeCoveredBy,
} from '../occlusion';
import {
  BASE_SERVE_SCORE,
  DELIVERY_BONUS_SCORE,
  SPECIAL_CUSTOMER_BONUS,
  SPEED_FAST_BONUS,
  SPEED_NORMAL_BONUS,
  UNUSED_TOOL_BONUS,
  calcBenchmarkScore,
  calcComboBonus,
  calcSpeedBonus,
  calcStarThresholds,
  calcStars,
} from '../scoring';
import { generateWeekLevel, verifyLevelBalance } from '../levelGenerator';
import { solveLevel, verifySolution } from '../solver';

function makeTestConfig(overrides: Partial<WeekLevelConfig> = {}): WeekLevelConfig {
  return {
    week: 1,
    title: '测试关卡',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 2,
    unlockFoods: [],
    tools: { undo: 2, addTray: 1, shuffle: 0, callNext: 0 },
    starThresholds: [650, 850],
    benchmarkScore: 1000,
    seed: 1,
    implemented: true,
    ...overrides,
  };
}

function makeTile(
  uid: string,
  foodId: FoodTile['foodId'],
  layer = 1,
  x = 50,
  y = 50
): FoodTile {
  return {
    uid,
    foodId,
    x,
    y,
    layer,
    rotation: 0,
    coveredBy: [],
    status: 'board',
  };
}

function makeCustomer(
  uid: string,
  foodIds: CustomerOrder['items'][number]['foodId'][],
  overrides: Partial<CustomerOrder> = {}
): CustomerOrder {
  return {
    uid,
    type: 'normal',
    avatarId: 'normal_1',
    line: '测试台词',
    items: foodIds.map((foodId) => ({ foodId, fulfilled: false })),
    enteredAtMs: 0,
    ...overrides,
  };
}

function makeLevel(
  tiles: FoodTile[],
  customers: CustomerOrder[],
  configOverrides: Partial<WeekLevelConfig> = {}
): GeneratedLevel {
  const config = makeTestConfig(configOverrides);
  const benchmarkScore =
    configOverrides.benchmarkScore ??
    calcBenchmarkScore(customers, tiles.length, config.tools);
  const starThresholds =
    configOverrides.starThresholds ?? calcStarThresholds(benchmarkScore);
  return {
    config: { ...config, benchmarkScore, starThresholds },
    tiles: recomputeCoveredBy(tiles).tiles,
    customers,
    benchmarkScore,
    starThresholds,
  };
}

describe('层级压盖判定（occlusion）', () => {
  it('准确计算 coveredBy 并在移走上层后实时释放下层高亮态', () => {
    const tBottom = makeTile('b1', 'yangrouchuan', 1, 50, 50);
    const tTop1 = makeTile('t1', 'choudoufu', 2, 54, 52);
    const tTop2 = makeTile('t2', 'kaolengmian', 3, 46, 48);
    const tFar = makeTile('f1', 'bingpijiu', 2, 85, 85);

    const { tiles } = recomputeCoveredBy([tBottom, tTop1, tTop2, tFar]);
    const b1 = tiles.find((t) => t.uid === 'b1')!;
    const t1 = tiles.find((t) => t.uid === 't1')!;
    const t2 = tiles.find((t) => t.uid === 't2')!;
    const f1 = tiles.find((t) => t.uid === 'f1')!;

    expect(b1.coveredBy).toEqual(['t1', 't2']);
    expect(t1.coveredBy).toEqual(['t2']);
    expect(t2.coveredBy).toEqual([]);
    expect(f1.coveredBy).toEqual([]);

    const level = makeLevel(
      [tBottom, tTop1, tTop2, tFar],
      [
        makeCustomer('c1', ['kaolengmian', 'choudoufu']),
        makeCustomer('c2', ['yangrouchuan', 'bingpijiu']),
      ]
    );
    let state = createGameStateFromLevel(level);

    // 点击被压盖的下层食材应为无操作
    const blockedClick = clickTile(state, 'b1');
    expect(blockedClick).toBe(state);

    // 移走最上层 t2 后，t1 被释放高亮，但 b1 仍被 t1 压盖
    state = clickTile(state, 't2');
    expect(state.tiles.find((t) => t.uid === 't1')!.coveredBy).toEqual([]);
    expect(state.tiles.find((t) => t.uid === 'b1')!.coveredBy).toEqual(['t1']);
    expect(state.lastEvents).toContainEqual({
      type: 'tiles_uncovered',
      tileUids: ['t1'],
    });

    // 移走 t1 后，b1 立刻释放高亮
    state = clickTile(state, 't1');
    expect(state.tiles.find((t) => t.uid === 'b1')!.coveredBy).toEqual([]);
    expect(state.lastEvents).toContainEqual({
      type: 'tiles_uncovered',
      tileUids: ['b1'],
    });
  });

  it('基于真实贴纸轮廓判定：斜角隔空或瘦长瓶透明留白绝不误锁下层食物', () => {
    // 复现右下角炸鸡柳与左上方啤酒瓶斜角隔空场景（旧 AABB 会误判压盖）
    const bottomChicken = makeTile('chicken', 'zhajiliu', 1, 72.4, 72.3);
    const diagBeer = makeTile('beer', 'bingpijiu', 2, 60.6, 61.6);
    expect(doesTileOverlap(bottomChicken, diagBeer)).toBe(false);

    // 瘦长啤酒瓶与柠檬茶水平相隔 11% 时视觉上互不接触，绝不压盖
    const sideBeer = makeTile('side_beer', 'bingpijiu', 2, 80.2, 39.0);
    const leftLemon = makeTile('left_lemon', 'ningmengcha', 3, 69.5, 37.0);
    expect(doesTileOverlap(sideBeer, leftLemon)).toBe(false);

    // 真正盖在炸鸡柳身上的上层柠檬茶必须准确判定压盖，移走后立即释放
    const coveringLemon = makeTile('cover_lemon', 'ningmengcha', 2, 76.5, 63.5);
    expect(doesTileOverlap(bottomChicken, coveringLemon)).toBe(true);

    const { tiles } = recomputeCoveredBy([bottomChicken, diagBeer, coveringLemon]);
    expect(tiles.find((t) => t.uid === 'chicken')!.coveredBy).toEqual(['cover_lemon']);

    // 轮廓命中检测：点在啤酒瓶中心命中，点在其左侧透明留白区不命中（可穿透点下方食材）
    expect(isBoardPointOnTile(diagBeer, 60.6, 61.6, TILE_VISUAL_SIZE, 0)).toBe(true);
    expect(isBoardPointOnTile(diagBeer, 52.5, 61.6, TILE_VISUAL_SIZE, 0)).toBe(false);
  });
});

describe('多食客同需求分配优先级', () => {
  it('优先交付计时中外卖小哥 > 所缺最少的食客 > 顺序下一道 > 从左到右', () => {
    const leftNormal = makeCustomer('left', ['choudoufu', 'bingpijiu']);
    const almostDoneNormal = makeCustomer('almost', ['choudoufu', 'kaolengmian']);
    almostDoneNormal.items[1].fulfilled = true; // 只差 1 样

    const delivery = makeCustomer('rider', ['choudoufu', 'ningmengcha'], {
      type: 'delivery',
      bonusTimerSec: 18,
      bonusExpired: false,
      enteredAtMs: 0,
    });

    // 1. 计时中外卖小哥优先于只差 1 样的普通食客
    const m1 = findTargetCustomerForFood([leftNormal, almostDoneNormal, delivery], 'choudoufu', 5_000);
    expect(m1?.customer.uid).toBe('rider');

    // 2. 外卖小哥超时后失去彩蛋优先级，退回所缺最少食客优先
    const expiredDelivery: CustomerOrder = { ...delivery, bonusExpired: true };
    const m2 = findTargetCustomerForFood(
      [leftNormal, almostDoneNormal, expiredDelivery],
      'choudoufu',
      19_000
    );
    expect(m2?.customer.uid).toBe('almost');

    // 3. 所缺数量相同时，顺序下一道命中者优先于左侧无序客
    const bloggerNext = makeCustomer('blogger', ['choudoufu', 'bingfen'], {
      type: 'blogger',
      orderedStrict: true,
      strictOrderBroken: false,
    });
    const m3 = findTargetCustomerForFood([leftNormal, bloggerNext], 'choudoufu', 0);
    expect(m3?.customer.uid).toBe('blogger');

    // 4. 条件完全相同时从左到右分配
    const rightNormal = makeCustomer('right', ['choudoufu', 'kaomianjin']);
    const m4 = findTargetCustomerForFood([leftNormal, rightNormal], 'choudoufu', 0);
    expect(m4?.customer.uid).toBe('left');
  });
});

describe('空盘连锁解套（含二次连换客）', () => {
  it('食客离场新客进场时自动按序飞出空盘食材，支持二次连换客并叠加 Combo', () => {
    // 开局：c1 需要 [yangrouchuan, kaomianjin]，c2 需要 [bingpijiu, ningmengcha]
    // c3（排队1）需要 [choudoufu, kaolengmian]
    // c4（排队2）需要 [zhajiliu, jianbingguozi]
    // 先把 choudoufu、kaolengmian、zhajiliu 放进空盘暂存；再完成 c1，
    // 期望：c3 进场 → 连飞 choudoufu + kaolengmian 结账离场 → c4 进场 → 连飞 zhajiliu！（二次连换客）
    const tiles = [
      makeTile('t_chou', 'choudoufu', 1, 15, 50),
      makeTile('t_leng', 'kaolengmian', 1, 35, 50),
      makeTile('t_zha', 'zhajiliu', 1, 55, 50),
      makeTile('t_yang', 'yangrouchuan', 1, 75, 50),
      makeTile('t_mian', 'kaomianjin', 1, 15, 25),
      makeTile('t_pi', 'bingpijiu', 1, 35, 25),
      makeTile('t_ning', 'ningmengcha', 1, 55, 25),
      makeTile('t_jian', 'jianbingguozi', 1, 75, 25),
    ];
    const customers = [
      makeCustomer('c1', ['yangrouchuan', 'kaomianjin']),
      makeCustomer('c2', ['bingpijiu', 'ningmengcha']),
      makeCustomer('c3', ['choudoufu', 'kaolengmian']),
      makeCustomer('c4', ['zhajiliu', 'jianbingguozi']),
    ];

    let state = createGameStateFromLevel(makeLevel(tiles, customers));
    state = clickTile(state, 't_chou', 1000);
    state = clickTile(state, 't_leng', 2000);
    state = clickTile(state, 't_zha', 3000);
    expect(getOccupiedTrayCount(state.traySlots)).toBe(3);
    expect(state.combo).toBe(0);

    // 直接交付 c1 的第一道菜（combo=1）
    state = clickTile(state, 't_yang', 4000);
    expect(state.combo).toBe(1);

    // 交付 c1 的第二道菜 → 触发二次连换客连锁解套！
    state = clickTile(state, 't_mian', 5000);

    // c1 完结(combo 2) → c3 进场连飞 t_chou(combo 3, step 1) + t_leng(combo 4, step 2) → c3 完结
    // → c4 进场连飞 t_zha(combo 5, step 3)
    expect(state.completedCustomerCount).toBe(2);
    expect(state.combo).toBe(5);
    expect(state.maxCombo).toBe(5);
    expect(state.chainCount).toBe(3);
    expect(state.maxChainCount).toBe(3);
    expect(getOccupiedTrayCount(state.traySlots)).toBe(0);
    expect(state.activeCustomers[0]?.uid).toBe('c4');
    expect(state.activeCustomers[0]?.items[0].fulfilled).toBe(true);
    expect(state.activeCustomers[0]?.items[1].fulfilled).toBe(false);

    const chainStarts = state.lastEvents.filter((e) => e.type === 'chain_started');
    expect(chainStarts).toEqual([
      { type: 'chain_started', customerUid: 'c3', chainCount: 2 },
      { type: 'chain_started', customerUid: 'c4', chainCount: 1 },
    ]);

    const chainFlies = state.lastEvents.filter(
      (e) => e.type === 'tile_to_customer' && e.isChain
    );
    expect(chainFlies).toHaveLength(3);
    expect(chainFlies.map((e) => (e.type === 'tile_to_customer' ? e.chainStep : -1))).toEqual([
      1, 2, 3,
    ]);

    // 连击分验证：combo 2(+20) + 3(+40) + 4(+60) + 5(+80) = 200
    expect(state.scoreDetails.comboBonus).toBe(20 + 40 + 60 + 80);

    // 事件顺序应保证：c3 进场在 c3 的 chain_started 之前，c4 进场在 c4 的 chain_started 之前
    const idxC3Enter = state.lastEvents.findIndex(
      (e) => e.type === 'customer_entered' && e.customerUid === 'c3'
    );
    const idxC3Chain = state.lastEvents.findIndex(
      (e) => e.type === 'chain_started' && e.customerUid === 'c3'
    );
    const idxC3Done = state.lastEvents.findIndex(
      (e) => e.type === 'customer_completed' && e.customerUid === 'c3'
    );
    const idxC4Enter = state.lastEvents.findIndex(
      (e) => e.type === 'customer_entered' && e.customerUid === 'c4'
    );
    const idxC4Chain = state.lastEvents.findIndex(
      (e) => e.type === 'chain_started' && e.customerUid === 'c4'
    );
    expect(idxC3Enter).toBeLessThan(idxC3Chain);
    expect(idxC3Chain).toBeLessThan(idxC3Done);
    expect(idxC3Done).toBeLessThan(idxC4Enter);
    expect(idxC4Enter).toBeLessThan(idxC4Chain);
  });
});

describe('防提前误判死局（绝地反击）', () => {
  it('塞满最后一个空盘若同时暴露出在场食客所需菜，绝不判负', () => {
    const tiles = [
      makeTile('blocker1', 'choudoufu', 1, 15, 50),
      makeTile('blocker2', 'kaolengmian', 1, 35, 50),
      makeTile('blocker3', 'zhajiliu', 1, 55, 50),
      // 最后一个挡路菜压在 c1 急需的 yangrouchuan 上面
      makeTile('blocker4', 'jianbingguozi', 2, 75, 50),
      makeTile('needed', 'yangrouchuan', 1, 75, 50),
      makeTile('other1', 'kaomianjin', 1, 15, 25),
      makeTile('other2', 'bingpijiu', 1, 35, 25),
    ];
    const customers = [
      makeCustomer('c1', ['yangrouchuan', 'kaomianjin']),
      makeCustomer('c2', ['choudoufu', 'bingpijiu']),
    ];
    // 修改 c2 让 blocker1..4 全都暂时无人需要
    customers[1] = makeCustomer('c2', ['bingpijiu', 'ningmengcha']);

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, { baseTrayCount: 4 })
    );
    // 移走前 3 块到空盘（还剩 1 空盘）
    state = clickTile(state, 'blocker1');
    state = clickTile(state, 'blocker2');
    state = clickTile(state, 'blocker3');
    // 移走第 4 块塞满全部 4 个空盘，但同时暴露了下方 needed(yangrouchuan)！
    state = clickTile(state, 'blocker4');

    expect(getOccupiedTrayCount(state.traySlots)).toBe(4);
    expect(state.status).toBe('playing');
    expect(state.lastEvents.some((e) => e.type === 'game_failed')).toBe(false);
    expect(state.tiles.find((t) => t.uid === 'needed')!.coveredBy).toEqual([]);

    // 玩家可立即点击暴露出的 needed 绝地反击！
    state = clickTile(state, 'needed');
    expect(state.status).toBe('playing');
    expect(state.activeCustomers[0]?.items[0].fulfilled).toBe(true);
  });

  it('可用空盘全满且解除最新压盖后所有顶层食材均无人需要时，准确判负', () => {
    const tiles = [
      makeTile('b1', 'choudoufu', 1, 15, 50),
      makeTile('b2', 'kaolengmian', 1, 35, 50),
      makeTile('b3', 'zhajiliu', 1, 55, 50),
      makeTile('b4', 'jianbingguozi', 2, 75, 50),
      makeTile('stillUseless', 'bingfen', 1, 75, 50),
    ];
    const customers = [
      makeCustomer('c1', ['yangrouchuan', 'kaomianjin']),
      makeCustomer('c2', ['bingpijiu', 'ningmengcha']),
    ];

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, { baseTrayCount: 4 })
    );
    state = clickTile(state, 'b1');
    state = clickTile(state, 'b2');
    state = clickTile(state, 'b3');
    state = clickTile(state, 'b4');

    expect(state.status).toBe('failed');
    expect(state.lastEvents).toContainEqual({
      type: 'game_failed',
      reason: 'tray_full',
    });
  });
});

describe('免费夜市工具与扩展点', () => {
  it('undo 准确退回原位并恢复压盖、连击与得分，且不重新锁定已解锁的第 5 格', () => {
    const topTile = makeTile('top', 'choudoufu', 2, 50, 50);
    const bottomTile = makeTile('bottom', 'yangrouchuan', 1, 50, 50);
    const extraTile = makeTile('extra', 'kaomianjin', 1, 80, 50);

    let state = createGameStateFromLevel(
      makeLevel(
        [topTile, bottomTile, extraTile],
        [
          makeCustomer('c1', ['choudoufu', 'bingpijiu']),
          makeCustomer('c2', ['yangrouchuan', 'kaomianjin']),
        ],
        { baseTrayCount: 4, tools: { undo: 2, addTray: 1, shuffle: 0, callNext: 0 } }
      )
    );

    // 1. 直接上菜 top，释放 bottom
    state = clickTile(state, 'top', 1000);
    expect(state.tiles.find((t) => t.uid === 'bottom')!.coveredBy).toEqual([]);
    expect(state.combo).toBe(1);
    expect(state.activeCustomers[0]?.items[0].fulfilled).toBe(true);

    // 2. 解锁第 5 个空盘位
    state = useTool(state, 'addTray');
    expect(state.traySlots[4].locked).toBe(false);
    expect(state.toolsRemaining.addTray).toBe(0);

    // 3. 撤回上一步点击：top 退回盘面压住 bottom，第 5 格仍保持解锁！
    state = useTool(state, 'undo');
    expect(state.toolsRemaining.undo).toBe(1);
    expect(state.tiles.find((t) => t.uid === 'top')!.status).toBe('board');
    expect(state.tiles.find((t) => t.uid === 'bottom')!.coveredBy).toEqual(['top']);
    expect(state.combo).toBe(0);
    expect(state.activeCustomers[0]?.items[0].fulfilled).toBe(false);
    expect(state.traySlots[4].locked).toBe(false);

    // 4. 撤回从空盘暂存的操作同样正确
    const uselessTop = makeTile('u1', 'bingfen', 1, 20, 20);
    let trayState = createGameStateFromLevel(
      makeLevel(
        [uselessTop, makeTile('u2', 'yangrouchuan', 1, 50, 50)],
        [makeCustomer('c1', ['yangrouchuan', 'bingpijiu'])],
        { baseTrayCount: 4, tools: { undo: 1, addTray: 1, shuffle: 0, callNext: 0 } }
      )
    );
    trayState = clickTile(trayState, 'u1');
    expect(getOccupiedTrayCount(trayState.traySlots)).toBe(1);
    trayState = useTool(trayState, 'undo');
    expect(getOccupiedTrayCount(trayState.traySlots)).toBe(0);
    expect(trayState.tiles.find((t) => t.uid === 'u1')!.status).toBe('board');
    expect(canUseTool(trayState, 'undo')).toBe(false);
    // 次数用尽后再次调用为 no-op
    const unchanged = useTool(trayState, 'undo');
    expect(unchanged).toBe(trayState);
  });

  it('addTray 解锁第 5 个锁定盘位并支持暂存第 5 块食材', () => {
    const tiles = [
      makeTile('t1', 'choudoufu', 1, 15, 20),
      makeTile('t2', 'kaolengmian', 1, 35, 20),
      makeTile('t3', 'zhajiliu', 1, 55, 20),
      makeTile('t4', 'jianbingguozi', 1, 75, 20),
      makeTile('t5', 'bingfen', 1, 15, 50),
      makeTile('t6', 'yangrouchuan', 1, 50, 50),
    ];
    let state = createGameStateFromLevel(
      makeLevel(tiles, [makeCustomer('c1', ['yangrouchuan', 'bingpijiu'])], {
        baseTrayCount: 4,
      })
    );
    expect(state.traySlots[4].locked).toBe(true);
    state = useTool(state, 'addTray');
    expect(state.traySlots[4].locked).toBe(false);

    state = clickTile(state, 't1');
    state = clickTile(state, 't2');
    state = clickTile(state, 't3');
    state = clickTile(state, 't4');
    state = clickTile(state, 't5');

    expect(getOccupiedTrayCount(state.traySlots)).toBe(5);
    expect(state.traySlots[4].tileUid).toBe('t5');
    expect(state.status).toBe('playing'); // t6 仍可交付
  });

  it('shuffle 与 callNext 扩展点：保留外部注入钩子，同时验证内置边界（不足2块/空队列不可用）', () => {
    const state = createGameStateFromLevel(
      makeLevel(
        [makeTile('t1', 'yangrouchuan')],
        [makeCustomer('c1', ['yangrouchuan'])],
        { tools: { undo: 0, addTray: 0, shuffle: 1, callNext: 1 } }
      )
    );

    // 仅剩 1 块盘面食材时 shuffle 不可用且安全 no-op；无排队食客时 callNext 不可用且安全 no-op
    expect(canUseTool(state, 'shuffle')).toBe(false);
    expect(canUseTool(state, 'callNext')).toBe(false);

    const noShuffle = useTool(state, 'shuffle');
    expect(noShuffle).toBe(state);
    expect(noShuffle.toolsRemaining.shuffle).toBe(1);

    const noCall = useTool(state, 'callNext', 'c1');
    expect(noCall).toBe(state);
    expect(noCall.toolsRemaining.callNext).toBe(1);

    const handled = gameReducer(
      state,
      { type: 'USE_TOOL', tool: 'shuffle' },
      {
        shuffle: (s) => ({
          ...s,
          toolsRemaining: { ...s.toolsRemaining, shuffle: s.toolsRemaining.shuffle - 1 },
          lastEvents: [{ type: 'tool_used', tool: 'shuffle' }],
        }),
      }
    );
    expect(handled.toolsRemaining.shuffle).toBe(0);
    expect(handled.lastEvents).toEqual([{ type: 'tool_used', tool: 'shuffle' }]);
  });

  it('shuffle 内置确定性颠勺：保持多重集与同层零重叠、浅层倾斜急需菜、满空盘确保露出且撤回不返还次数', () => {
    const tiles = [
      // 深层压住急需菜 yangrouchuan 与 kaomianjin
      makeTile('deep_needed_1', 'yangrouchuan', 1, 50, 34),
      makeTile('deep_needed_2', 'kaomianjin', 1, 25, 34),
      makeTile('mid_1', 'bingfen', 2, 50, 34),
      makeTile('mid_2', 'choudoufu', 2, 25, 34),
      makeTile('top_1', 'zhajiliu', 3, 50, 34),
      makeTile('top_2', 'kaolengmian', 3, 25, 34),
      // 提前放满空盘的前置杂物
      makeTile('t_fill_1', 'ningmengcha', 1, 78, 15),
      makeTile('t_fill_2', 'jianbingguozi', 1, 78, 45),
    ];
    const customers = [
      makeCustomer('c1', ['yangrouchuan', 'kaomianjin']),
      makeCustomer('c2', ['choudoufu', 'bingfen']),
    ];

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, {
        baseTrayCount: 2,
        maxTrayCount: 5,
        tools: { undo: 2, addTray: 0, shuffle: 1, callNext: 0 },
        seed: 777,
      })
    );

    // 占满 2 个空盘但盘面仍有可匹配或未满前测试：先只放 1 块到空盘，再测洗牌
    state = clickTile(state, 't_fill_1', 500);
    expect(canUseTool(state, 'shuffle')).toBe(true);

    const beforeBoardFoods = state.tiles
      .filter((t) => t.status === 'board')
      .map((t) => t.foodId)
      .sort();
    const beforeBoardUids = state.tiles
      .filter((t) => t.status === 'board')
      .map((t) => t.uid)
      .sort();

    const shuffled1 = useTool(state, 'shuffle');
    const shuffled2 = useTool(state, 'shuffle');
    // 完全确定性
    expect(shuffled1.tiles).toEqual(shuffled2.tiles);
    expect(shuffled1.lastEvents).toEqual(shuffled2.lastEvents);

    expect(shuffled1.toolsRemaining.shuffle).toBe(0);
    expect(shuffled1.lastEvents.some((e) => e.type === 'tiles_shuffled')).toBe(true);
    expect(shuffled1.lastEvents).toContainEqual({ type: 'tool_used', tool: 'shuffle' });

    const boardAfter = shuffled1.tiles.filter((t) => t.status === 'board');
    expect(boardAfter.map((t) => t.uid).sort()).toEqual(beforeBoardUids);
    expect(boardAfter.map((t) => t.foodId).sort()).toEqual(beforeBoardFoods);

    // 安全边框与同层零重叠
    for (let i = 0; i < boardAfter.length; i += 1) {
      const a = boardAfter[i];
      expect(a.x).toBeGreaterThanOrEqual(11);
      expect(a.x).toBeLessThanOrEqual(BOARD_LOGICAL_WIDTH - 11);
      expect(a.y).toBeGreaterThanOrEqual(11);
      expect(a.y).toBeLessThanOrEqual(BOARD_LOGICAL_HEIGHT - 11);
      for (let j = i + 1; j < boardAfter.length; j += 1) {
        if (a.layer === boardAfter[j].layer) {
          expect(doSameLayerTilesOverlap(a, boardAfter[j])).toBe(false);
        }
      }
    }

    // 在场急需菜（yangrouchuan / kaomianjin）被倾斜至浅层可点击槽位
    const topFoods = getUncoveredBoardTiles(shuffled1).map((t) => t.foodId);
    expect(
      topFoods.includes('yangrouchuan') || topFoods.includes('kaomianjin')
    ).toBe(true);

    // undo 恢复洗牌前盘面但不返还 shuffle 次数
    const undone = useTool(shuffled1, 'undo');
    expect(undone.toolsRemaining.undo).toBe(1);
    expect(undone.toolsRemaining.shuffle).toBe(0);
    expect(undone.tiles).toEqual(state.tiles);

    // 满空盘场景（baseTrayCount=2，全占满，顶层仅靠 1 块匹配维持未死局）：洗牌后必须确保至少 1 块在场所需菜位于顶层可点
    const fullTrayTiles = [
      makeTile('ft_deep1', 'yangrouchuan', 1, 30, 34),
      makeTile('ft_deep2', 'kaomianjin', 1, 55, 34),
      makeTile('ft_top1', 'zhajiliu', 2, 30, 34),
      makeTile('ft_top2', 'bingfen', 2, 55, 34), // 匹配 c2
      makeTile('ft_f1', 'ningmengcha', 1, 78, 15),
      makeTile('ft_f2', 'jianbingguozi', 1, 78, 45),
    ];
    let fullState = createGameStateFromLevel(
      makeLevel(fullTrayTiles, customers, {
        baseTrayCount: 2,
        maxTrayCount: 5,
        tools: { undo: 0, addTray: 0, shuffle: 1, callNext: 0 },
        seed: 888,
      })
    );
    fullState = clickTile(fullState, 'ft_f1');
    fullState = clickTile(fullState, 'ft_f2');
    expect(getOccupiedTrayCount(fullState.traySlots)).toBe(2);
    expect(fullState.status).toBe('playing');

    const fullShuffled = useTool(fullState, 'shuffle');
    const uncoveredAfterFull = getUncoveredBoardTiles(fullShuffled);
    expect(
      uncoveredAfterFull.some(
        (t) => findTargetCustomerForFood(fullShuffled.activeCustomers, t.foodId) !== null
      )
    ).toBe(true);
  });

  it('callNext 内置吆喝叫号：选客换走、外卖小哥退回置 bonusExpired、连锁解套、判负校验与撤回不返还', () => {
    const tiles = [
      makeTile('t_chou', 'choudoufu', 1, 15, 50),
      makeTile('t_leng', 'kaolengmian', 1, 35, 50),
      makeTile('t_yang', 'yangrouchuan', 1, 55, 50),
      makeTile('t_pi', 'bingpijiu', 1, 75, 50),
    ];
    const customers = [
      makeCustomer('c1', ['yangrouchuan', 'kaomianjin'], {
        type: 'delivery',
        bonusTimerSec: 18,
      }),
      makeCustomer('c2', ['bingpijiu', 'ningmengcha']),
      makeCustomer('q_poor', ['bingfen', 'zhajiliu']),
      makeCustomer('q_best', ['choudoufu', 'kaolengmian']),
    ];

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, {
        activeCustomerSlots: 2,
        baseTrayCount: 4,
        tools: { undo: 2, addTray: 0, shuffle: 0, callNext: 2 },
      })
    );
    // 把 choudoufu、kaolengmian 放进空盘
    state = clickTile(state, 't_chou', 1000);
    state = clickTile(state, 't_leng', 2000);

    // 先交付 c2 的 bingpijiu，使 c2 有 1 样已上菜而 c1 有 0 样已上菜（自动选出最卡住的 c1）
    state = clickTile(state, 't_pi', 3000);
    expect(state.activeCustomers[1]?.items[0].fulfilled).toBe(true);

    // 自动调用 callNext：应换走最卡住的 c1(delivery)，并从队列优先挑出能消化 2 个空盘食材的 q_best！
    const called = useTool(state, 'callNext');
    expect(called.toolsRemaining.callNext).toBe(1);
    expect(called.lastEvents).toContainEqual({
      type: 'customer_called_next',
      swappedOutCustomerUid: 'c1',
      swappedInCustomerUid: 'q_best',
      slotIndex: 0,
    });
    expect(called.lastEvents).toContainEqual({
      type: 'tool_used',
      tool: 'callNext',
      swappedCustomerUid: 'c1',
    });

    // q_best 进场后立刻连锁消化空盘两块并结账离场 → q_poor 补位上场！
    expect(called.completedCustomerCount).toBe(1);
    expect(getOccupiedTrayCount(called.traySlots)).toBe(0);
    expect(called.activeCustomers[0]?.uid).toBe('q_poor');

    // 被换走的外卖小哥 c1 进入队尾且 bonusExpired 被强制置为 true，防止刷回 18 秒倒计时
    const swappedOutInQueue = called.queueCustomers.find((c) => c.uid === 'c1')!;
    expect(swappedOutInQueue).toBeDefined();
    expect(swappedOutInQueue.enteredAtMs).toBe(0);
    expect(swappedOutInQueue.bonusExpired).toBe(true);

    // undo 恢复叫号前状态但不返还 callNext 次数
    const undone = useTool(called, 'undo');
    expect(undone.toolsRemaining.undo).toBe(1);
    expect(undone.toolsRemaining.callNext).toBe(1);
    expect(undone.activeCustomers[0]?.uid).toBe('c1');
    expect(getOccupiedTrayCount(undone.traySlots)).toBe(2);

    // 指定 targetCustomerUid 换客 + 满空盘无解判负校验
    const stuckTiles = [
      makeTile('s1', 'zhajiliu', 1, 20, 30),
      makeTile('s2', 'jianbingguozi', 1, 45, 30),
      makeTile('s3', 'bingfen', 1, 70, 30),
    ];
    let failState = createGameStateFromLevel(
      makeLevel(
        stuckTiles,
        [
          makeCustomer('a1', ['yangrouchuan', 'kaomianjin']),
          makeCustomer('a2', ['choudoufu', 'kaolengmian']),
          makeCustomer('q1', ['bingpijiu', 'ningmengcha']),
        ],
        {
          activeCustomerSlots: 2,
          baseTrayCount: 2,
          tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 1 },
        }
      )
    );
    // 放 1 个 s1 到空盘（还剩 1 空盘，不爆盘）；用 s2 触发前不放，改用 baseTrayCount=2 放满前还有 s3 在场上匹配
    // 构造“2个空盘已满且唯一可点击食材 s3 原本匹配 a2，叫号把 a2 换成 q1 后 s3 不再匹配且空盘仍满 → 立刻判负”
    const failOnCallLevel = makeLevel(
      [
        makeTile('f1', 'zhajiliu', 1, 20, 30),
        makeTile('f2', 'jianbingguozi', 1, 45, 30),
        makeTile('f3', 'choudoufu', 1, 70, 30),
      ],
      [
        makeCustomer('a1', ['yangrouchuan', 'kaomianjin']),
        makeCustomer('a2', ['choudoufu', 'kaolengmian']),
        makeCustomer('q1', ['bingpijiu', 'ningmengcha']),
      ],
      {
        activeCustomerSlots: 2,
        baseTrayCount: 2,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 1 },
      }
    );
    failState = createGameStateFromLevel(failOnCallLevel);
    failState = clickTile(failState, 'f1');
    failState = clickTile(failState, 'f2'); // 空盘 2/2 满，但 f3 匹配 a2 故仍在 playing
    expect(failState.status).toBe('playing');

    const failedByCall = useTool(failState, 'callNext', 'a2');
    expect(failedByCall.status).toBe('failed');
    expect(failedByCall.lastEvents).toContainEqual({
      type: 'game_failed',
      reason: 'tray_full',
    });
  });
});

describe('特殊食客：深夜大胃王与探店美食博主', () => {
  it('深夜大胃王（foodie）支持 4~5 样含同款 2 份订单，结账发放 +180 彩蛋分', () => {
    const tiles = [
      makeTile('t1', 'xiaolongxia', 1, 15, 25),
      makeTile('t2', 'xiaolongxia', 1, 35, 25),
      makeTile('t3', 'yangrouchuan', 1, 55, 25),
      makeTile('t4', 'bingpijiu', 1, 75, 25),
      makeTile('t5', 'bingfen', 1, 45, 50),
    ];
    const foodie = makeCustomer(
      'foodie1',
      ['xiaolongxia', 'xiaolongxia', 'yangrouchuan', 'bingpijiu', 'bingfen'],
      { type: 'foodie', avatarId: 'foodie_1', displayName: '深夜大胃王' }
    );
    let state = createGameStateFromLevel(
      makeLevel(tiles, [foodie], {
        activeCustomerSlots: 1,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 0 },
      })
    );
    for (const id of ['t1', 't2', 't3', 't4', 't5']) {
      state = clickTile(state, id, 3000);
    }
    expect(state.status).toBe('won');
    expect(state.finalScore?.specialBonus).toBe(SPECIAL_CUSTOMER_BONUS.foodie);
    expect(SPECIAL_CUSTOMER_BONUS.foodie).toBe(180);
  });

  it('探店美食博主（blogger）：严格 ①→②→③ 获 +200，连锁防自动破序与优先级保护生效，乱序发事件但仍可通关', () => {
    // 1. 严格顺序完成获得 +200
    const strictTiles = [
      makeTile('b1', 'ningmengcha', 1, 20, 30),
      makeTile('b2', 'choudoufu', 1, 45, 30),
      makeTile('b3', 'bingfen', 1, 70, 30),
    ];
    const strictBlogger = makeCustomer(
      'blogger1',
      ['ningmengcha', 'choudoufu', 'bingfen'],
      {
        type: 'blogger',
        avatarId: 'blogger_1',
        orderedStrict: true,
        strictOrderBroken: false,
      }
    );
    let s1 = createGameStateFromLevel(
      makeLevel(strictTiles, [strictBlogger], {
        activeCustomerSlots: 1,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 0 },
      })
    );
    s1 = clickTile(s1, 'b1', 1000);
    s1 = clickTile(s1, 'b2', 2000);
    s1 = clickTile(s1, 'b3', 3000);
    expect(s1.status).toBe('won');
    expect(s1.finalScore?.specialBonus).toBe(SPECIAL_CUSTOMER_BONUS.blogger);
    expect(SPECIAL_CUSTOMER_BONUS.blogger).toBe(200);

    // 2. 空盘为 [②, ①] 时，新客博主进场连锁必须自动先飞 ① 再飞 ②，不误破序！
    const chainTiles = [
      makeTile('c_second', 'choudoufu', 1, 20, 25),
      makeTile('c_first', 'ningmengcha', 1, 45, 25),
      makeTile('c_front', 'yangrouchuan', 1, 70, 25),
      makeTile('c_third', 'bingfen', 1, 45, 50),
    ];
    let sChain = createGameStateFromLevel(
      makeLevel(
        chainTiles,
        [
          makeCustomer('front', ['yangrouchuan']),
          makeCustomer('blogger_q', ['ningmengcha', 'choudoufu', 'bingfen'], {
            type: 'blogger',
            orderedStrict: true,
            strictOrderBroken: false,
          }),
        ],
        {
          activeCustomerSlots: 1,
          baseTrayCount: 4,
          tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 0 },
        }
      )
    );
    // 先把 ②(choudoufu) 和 ①(ningmengcha) 放入空盘（②在左侧0号盘，①在右侧1号盘）
    sChain = clickTile(sChain, 'c_second', 500);
    sChain = clickTile(sChain, 'c_first', 1000);
    // 完成前客，博主进场触发连锁
    sChain = clickTile(sChain, 'c_front', 1500);

    expect(sChain.activeCustomers[0]?.uid).toBe('blogger_q');
    expect(sChain.activeCustomers[0]?.strictOrderBroken).toBe(false);
    expect(sChain.lastEvents.some((e) => e.type === 'blogger_order_broken')).toBe(false);
    expect(sChain.activeCustomers[0]?.items.map((i) => i.fulfilled)).toEqual([
      true,
      true,
      false,
    ]);

    sChain = clickTile(sChain, 'c_third', 2000);
    expect(sChain.status).toBe('won');
    expect(sChain.finalScore?.specialBonus).toBe(200);

    // 3. findTargetCustomerForFood 同所缺数下优先非破序普通客，防止无辜破序博主
    const normalSameRem = makeCustomer('normal_eq', ['choudoufu', 'kaomianjin', 'bingpijiu']);
    const bloggerSameRem = makeCustomer('blogger_eq', ['ningmengcha', 'choudoufu', 'bingfen'], {
      type: 'blogger',
      orderedStrict: true,
      strictOrderBroken: false,
    });
    const match = findTargetCustomerForFood(
      [bloggerSameRem, normalSameRem],
      'choudoufu',
      0
    );
    expect(match?.customer.uid).toBe('normal_eq');

    // 4. 玩家主动乱序交付（先给 ② 再给 ① ③）：派发 blogger_order_broken，仍可正常通关但无 +200 彩蛋
    let sBroken = createGameStateFromLevel(
      makeLevel(strictTiles, [strictBlogger], {
        activeCustomerSlots: 1,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 0 },
      })
    );
    sBroken = clickTile(sBroken, 'b2', 1000); // 先点②
    expect(sBroken.activeCustomers[0]?.strictOrderBroken).toBe(true);
    expect(sBroken.lastEvents).toContainEqual({
      type: 'blogger_order_broken',
      customerUid: 'blogger1',
      slotIndex: 0,
    });
    sBroken = clickTile(sBroken, 'b1', 2000);
    sBroken = clickTile(sBroken, 'b3', 3000);
    expect(sBroken.status).toBe('won');
    expect(sBroken.finalScore?.specialBonus).toBe(0);
  });
});

describe('特殊食客：微醺拼单大哥（drunk）全链路', () => {
  it('凑齐前2样触发 customer_extra_item、切换台词、空盘已有追单菜立即 runChainRescue、+140 彩蛋与 undo/callNext 兼容', () => {
    // 场景 1：盘面直接交付前 2 样触发追单，但空盘里早已暂存了第 3 样追单菜 -> 立即连锁飞菜完结并拿 +140！
    const tiles = [
      makeTile('t_extra', 'yanshuimaodou', 1, 20, 25),
      makeTile('t_1', 'yangrouchuan', 1, 45, 25),
      makeTile('t_2', 'bingpijiu', 1, 70, 25),
      makeTile('t_next', 'kaolengmian', 1, 45, 50),
    ];
    const drunk = makeCustomer('drunk1', ['yangrouchuan', 'bingpijiu'], {
      type: 'drunk',
      avatarId: 'drunk_1',
      displayName: '微醺拼单大哥',
      line: '先来两样下酒菜！',
      extraLine: '太爽了！老板，顺手再给哥加个盐水毛豆！',
      extraItemOnFinish: 'yanshuimaodou',
      extraItemTriggered: false,
    });
    const nextCust = makeCustomer('c_next', ['kaolengmian']);

    let state = createGameStateFromLevel(
      makeLevel(tiles, [drunk, nextCust], {
        activeCustomerSlots: 1,
        baseTrayCount: 4,
        tools: { undo: 2, addTray: 0, shuffle: 0, callNext: 1 },
      })
    );

    // 1. 先将追单菜 yanshuimaodou 存入空盘
    state = clickTile(state, 't_extra', 500);
    expect(getOccupiedTrayCount(state.traySlots)).toBe(1);

    // 2. 交付第 1 样，尚未触发追单
    state = clickTile(state, 't_1', 1000);
    expect(state.activeCustomers[0]?.extraItemTriggered).toBe(false);
    expect(state.activeCustomers[0]?.items).toHaveLength(2);

    // 3. 交付第 2 样 -> 触发 customer_extra_item -> 立即 runChainRescue 从空盘飞出 t_extra -> 结账 +140 并进入 c_next！
    const afterSecond = clickTile(state, 't_2', 2000);
    expect(afterSecond.completedCustomerCount).toBe(1);
    expect(getOccupiedTrayCount(afterSecond.traySlots)).toBe(0);
    expect(afterSecond.activeCustomers[0]?.uid).toBe('c_next');
    expect(afterSecond.scoreDetails.specialBonus).toBe(SPECIAL_CUSTOMER_BONUS.drunk);
    expect(SPECIAL_CUSTOMER_BONUS.drunk).toBe(140);

    const extraIdx = afterSecond.lastEvents.findIndex(
      (e) => e.type === 'customer_extra_item' && e.customerUid === 'drunk1'
    );
    const chainStartIdx = afterSecond.lastEvents.findIndex(
      (e) => e.type === 'chain_started' && e.customerUid === 'drunk1'
    );
    const chainFlyIdx = afterSecond.lastEvents.findIndex(
      (e) => e.type === 'tile_to_customer' && e.isChain && e.foodId === 'yanshuimaodou'
    );
    const completedIdx = afterSecond.lastEvents.findIndex(
      (e) => e.type === 'customer_completed' && e.customerUid === 'drunk1'
    );
    expect(extraIdx).toBeGreaterThanOrEqual(0);
    expect(chainStartIdx).toBeGreaterThan(extraIdx);
    expect(chainFlyIdx).toBeGreaterThan(chainStartIdx);
    expect(completedIdx).toBeGreaterThan(chainFlyIdx);

    // 4. undo 完整回滚：drunk1 回到在场（extraItemTriggered=false，2个槽位，原台词），t_extra 仍在空盘
    const undone = useTool(afterSecond, 'undo');
    expect(undone.completedCustomerCount).toBe(0);
    expect(undone.scoreDetails.specialBonus).toBe(0);
    expect(getOccupiedTrayCount(undone.traySlots)).toBe(1);
    expect(undone.activeCustomers[0]?.uid).toBe('drunk1');
    expect(undone.activeCustomers[0]?.extraItemTriggered).toBe(false);
    expect(undone.activeCustomers[0]?.items).toHaveLength(2);
    expect(undone.activeCustomers[0]?.line).toBe('先来两样下酒菜！');

    // 场景 2：空盘无追单菜时触发追单 -> 不结账、切换台词、追加第 3 槽位；undo 与 callNext 后不重复追单
    const plainTiles = [
      makeTile('p_1', 'yangrouchuan', 1, 20, 25),
      makeTile('p_2', 'bingpijiu', 1, 45, 25),
      makeTile('p_extra', 'kaoqiezi', 1, 70, 25),
      makeTile('p_q', 'kaolengmian', 1, 45, 50),
    ];
    const drunkPlain = makeCustomer('drunk_plain', ['yangrouchuan', 'bingpijiu'], {
      type: 'drunk',
      avatarId: 'drunk_1',
      displayName: '微醺拼单大哥',
      line: '先点两样！',
      extraItemOnFinish: 'kaoqiezi',
      extraItemTriggered: false,
    });
    let s2 = createGameStateFromLevel(
      makeLevel(plainTiles, [drunkPlain, makeCustomer('q_wait', ['kaolengmian'])], {
        activeCustomerSlots: 1,
        baseTrayCount: 4,
        tools: { undo: 2, addTray: 0, shuffle: 0, callNext: 1 },
      })
    );
    s2 = clickTile(s2, 'p_1', 1000);
    s2 = clickTile(s2, 'p_2', 2000);

    expect(s2.completedCustomerCount).toBe(0);
    expect(s2.activeCustomers[0]?.uid).toBe('drunk_plain');
    expect(s2.activeCustomers[0]?.extraItemTriggered).toBe(true);
    expect(s2.activeCustomers[0]?.items).toHaveLength(3);
    expect(s2.activeCustomers[0]?.items[2]).toEqual({ foodId: 'kaoqiezi', fulfilled: false });
    expect(s2.activeCustomers[0]?.line).toContain('烤茄子');
    expect(s2.lastEvents).toContainEqual({
      type: 'customer_extra_item',
      customerUid: 'drunk_plain',
      slotIndex: 0,
      foodId: 'kaoqiezi',
    });

    // undo 必须还原 extraItemTriggered / items / line
    const s2Undo = useTool(s2, 'undo');
    expect(s2Undo.activeCustomers[0]?.extraItemTriggered).toBe(false);
    expect(s2Undo.activeCustomers[0]?.items).toHaveLength(2);
    expect(s2Undo.activeCustomers[0]?.line).toBe('先点两样！');

    // 重新触发追单并用 callNext 退回队尾：保留 extraItemTriggered=true，稍后重回不重复追单
    let s2Re = clickTile(s2Undo, 'p_2', 2500);
    s2Re = useTool(s2Re, 'callNext', 'drunk_plain');
    const queuedDrunk = s2Re.queueCustomers.find((c) => c.uid === 'drunk_plain')!;
    expect(queuedDrunk.extraItemTriggered).toBe(true);
    expect(queuedDrunk.items).toHaveLength(3);

    s2Re = clickTile(s2Re, 'p_q', 3500);
    expect(s2Re.activeCustomers[0]?.uid).toBe('drunk_plain');
    expect(s2Re.activeCustomers[0]?.extraItemTriggered).toBe(true);
    s2Re = clickTile(s2Re, 'p_extra', 4500);
    expect(s2Re.status).toBe('won');
    expect(s2Re.finalScore?.specialBonus).toBe(140);
    expect(
      s2Re.lastEvents.filter((e) => e.type === 'customer_extra_item')
    ).toHaveLength(0);

    // 场景 3：runChainRescue 内部级联凑齐 drunk 前 2 样触发追单，继续消化空盘第 3 样追单菜
    const cascadeTiles = [
      makeTile('c_d1', 'yangrouchuan', 1, 15, 25),
      makeTile('c_d2', 'bingpijiu', 1, 35, 25),
      makeTile('c_d3', 'yanshuimaodou', 1, 55, 25),
      makeTile('c_front', 'kaolengmian', 1, 75, 25),
    ];
    let s3 = createGameStateFromLevel(
      makeLevel(
        cascadeTiles,
        [
          makeCustomer('front_c', ['kaolengmian']),
          makeCustomer('drunk_cas', ['yangrouchuan', 'bingpijiu'], {
            type: 'drunk',
            avatarId: 'drunk_1',
            extraItemOnFinish: 'yanshuimaodou',
            extraItemTriggered: false,
          }),
        ],
        {
          activeCustomerSlots: 1,
          baseTrayCount: 4,
          tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 0 },
        }
      )
    );
    s3 = clickTile(s3, 'c_d1', 500);
    s3 = clickTile(s3, 'c_d2', 1000);
    s3 = clickTile(s3, 'c_d3', 1500);
    s3 = clickTile(s3, 'c_front', 2000);

    expect(s3.status).toBe('won');
    expect(s3.finalScore?.specialBonus).toBe(140);
    expect(getOccupiedTrayCount(s3.traySlots)).toBe(0);

    const casExtraIdx = s3.lastEvents.findIndex(
      (e) => e.type === 'customer_extra_item' && e.customerUid === 'drunk_cas'
    );
    const casChainStarts = s3.lastEvents
      .map((e, idx) => ({ e, idx }))
      .filter(({ e }) => e.type === 'chain_started');
    expect(casChainStarts).toHaveLength(2);
    expect(casChainStarts[0].idx).toBeLessThan(casExtraIdx);
    expect(casChainStarts[1].idx).toBeGreaterThan(casExtraIdx);
  });
});

describe('外卖小哥彩蛋与超时不判负', () => {
  it('18 秒内完成获得 +150 彩蛋奖，超时转普通客绝不判负且无法用撤回卡计时', () => {
    const levelOnTime = makeLevel(
      [makeTile('t1', 'yangrouchuan', 1, 20, 50), makeTile('t2', 'bingpijiu', 1, 50, 50)],
      [makeCustomer('rider', ['yangrouchuan', 'bingpijiu'], { type: 'delivery', bonusTimerSec: 18 })],
      { activeCustomerSlots: 1, tools: { undo: 1, addTray: 0, shuffle: 0, callNext: 0 } }
    );

    // 恰好 18.0 秒完成：获得 +150 彩蛋 + 25 中速热乎奖
    let onTime = createGameStateFromLevel(levelOnTime);
    onTime = clickTile(onTime, 't1', 10_000);
    onTime = clickTile(onTime, 't2', 18_000);
    expect(onTime.status).toBe('won');
    expect(onTime.finalScore?.specialBonus).toBe(DELIVERY_BONUS_SCORE);
    expect(onTime.finalScore?.speedBonus).toBe(SPEED_NORMAL_BONUS);

    // 超过 18 秒：发出 timer_expired，不判负，完成时无彩蛋奖，速度奖也为 0（>25s）
    let late = createGameStateFromLevel(levelOnTime);
    late = clickTile(late, 't1', 5_000);
    late = gameReducer(late, { type: 'TICK_TIME', deltaMs: 14_000 }); // 19_000ms
    expect(late.status).toBe('playing');
    expect(late.activeCustomers[0]?.bonusExpired).toBe(true);
    expect(late.lastEvents).toContainEqual({
      type: 'timer_expired',
      customerUid: 'rider',
      slotIndex: 0,
    });

    // 撤回也不能让已超时的外卖小哥复活倒计时
    late = useTool(late, 'undo');
    expect(late.activeCustomers[0]?.bonusExpired).toBe(true);

    late = clickTile(late, 't1', 26_000);
    late = clickTile(late, 't2', 27_000);
    expect(late.status).toBe('won');
    expect(late.finalScore?.specialBonus).toBe(0);
    expect(late.finalScore?.speedBonus).toBe(0);
  });
});

describe('口碑与 1~3 星结算公式', () => {
  it('准确计算速度奖、连击阶梯、未用工具结余与保底 1 星 / 65% 2 星 / 85% 3 星', () => {
    expect(calcSpeedBonus(15_000)).toBe(SPEED_FAST_BONUS);
    expect(calcSpeedBonus(15_001)).toBe(SPEED_NORMAL_BONUS);
    expect(calcSpeedBonus(25_000)).toBe(SPEED_NORMAL_BONUS);
    expect(calcSpeedBonus(25_001)).toBe(0);

    expect(calcComboBonus(1)).toBe(0);
    expect(calcComboBonus(2)).toBe(20);
    expect(calcComboBonus(3)).toBe(40);
    expect(calcComboBonus(6)).toBe(100);
    expect(calcComboBonus(10)).toBe(100);

    expect(calcStars(0, [650, 850])).toBe(1);
    expect(calcStars(649, [650, 850])).toBe(1);
    expect(calcStars(650, [650, 850])).toBe(2);
    expect(calcStars(849, [650, 850])).toBe(2);
    expect(calcStars(850, [650, 850])).toBe(3);

    // 验证端到端结算：1 位食客、2 份食材、基准分故意设为 1000 测 1 星保底
    const level = makeLevel(
      [makeTile('t1', 'yangrouchuan', 1, 20, 50), makeTile('t2', 'bingpijiu', 1, 50, 50)],
      [makeCustomer('c1', ['yangrouchuan', 'bingpijiu'])],
      {
        activeCustomerSlots: 1,
        tools: { undo: 2, addTray: 0, shuffle: 0, callNext: 0 },
        benchmarkScore: 1000,
        starThresholds: [650, 850],
      }
    );
    let state = createGameStateFromLevel(level);
    state = clickTile(state, 't1', 26_000);
    state = clickTile(state, 't2', 27_000);
    expect(state.status).toBe('won');
    expect(state.finalScore).toEqual({
      baseServe: BASE_SERVE_SCORE,
      speedBonus: 0,
      comboBonus: 20,
      specialBonus: 0,
      unusedToolBonus: 2 * UNUSED_TOOL_BONUS,
      total: 100 + 0 + 20 + 0 + 160,
      benchmarkScore: 1000,
      starThresholds: [650, 850],
      stars: 1,
    });
  });
});

describe('W1~W20 全量关卡生成与零道具求解器验算', () => {
  it('第 1~20 周配置完整、严格配平、同层无重叠且确定性稳定，零道具 100% 存在通关解', () => {
    expect(PHASE1_WEEKS_CONFIG.map((w) => w.week)).toEqual([1, 2, 3]);
    expect(PHASE2_HALF1_WEEKS_CONFIG.map((w) => w.week)).toEqual([4, 5, 6, 7, 8, 9, 10]);
    expect(PHASE2_HALF2_WEEKS_CONFIG.map((w) => w.week)).toEqual([
      11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ]);
    expect(WEEKS_CONFIG.map((w) => w.week)).toEqual(
      Array.from({ length: 20 }, (_, i) => i + 1)
    );

    const summaryRows: {
      week: number;
      title: string;
      foodKinds: number;
      totalTiles: number;
      layers: number;
      topExposed: number;
      customers: number;
      baseTray: number;
      peakTrayUsed: number;
      chainRescues: number;
      maxSingleChain: number;
      maxCombo: number;
      benchmark: number;
      star2: number;
      star3: number;
      simScore: number;
      simStars: number;
      nodes: number;
    }[] = [];

    for (const week of Array.from({ length: 20 }, (_, i) => i + 1)) {
      const cfg = getWeekConfig(week)!;
      const level = generateWeekLevel(week);
      const levelAgain = generateWeekLevel(week);

      // 确定性一致
      expect(levelAgain.tiles).toEqual(level.tiles);
      expect(levelAgain.customers).toEqual(level.customers);

      // 全盘严格配平
      const balance = verifyLevelBalance(level);
      expect(balance.balanced).toBe(true);

      // 菜品数、总食材数、层数、空盘与工具规则校验
      const distinctFoods = new Set(level.tiles.map((t) => t.foodId));
      const maxLayer = Math.max(...level.tiles.map((t) => t.layer));
      const topExposed = level.tiles.filter((t) => t.coveredBy.length === 0).length;
      expect(distinctFoods.size).toBe(cfg.foodPool?.length);
      expect(level.tiles.length).toBe(cfg.targetTileCount);
      expect(maxLayer).toBe(cfg.layerCount);
      expect(level.config.maxTrayCount).toBe(5);

      if (week === 1) {
        expect(level.config.activeCustomerSlots).toBe(2);
        expect(distinctFoods.size).toBe(6);
        expect(level.tiles.length).toBe(30);
        expect(maxLayer).toBe(3);
        expect(level.config.baseTrayCount).toBe(5);
        expect(level.config.tools).toEqual({ undo: 2, addTray: 0, shuffle: 0, callNext: 0 });
      } else if (week === 2) {
        expect(level.config.activeCustomerSlots).toBe(2);
        expect(distinctFoods.size).toBe(8);
        expect(level.tiles.length).toBe(40);
        expect(maxLayer).toBe(4);
        expect(level.config.baseTrayCount).toBe(4);
        expect(level.config.tools).toEqual({ undo: 2, addTray: 1, shuffle: 0, callNext: 0 });
      } else if (week === 3) {
        expect(level.config.activeCustomerSlots).toBe(2);
        expect(distinctFoods.size).toBe(10);
        expect(level.tiles.length).toBe(47);
        expect(maxLayer).toBe(5);
        expect(level.config.baseTrayCount).toBe(4);
        expect(level.config.tools).toEqual({ undo: 2, addTray: 1, shuffle: 0, callNext: 0 });
        expect(level.customers.filter((c) => c.type === 'delivery').length).toBe(2);
        expect(level.customers.some((c) => c.items.length === 3)).toBe(true);
      } else {
        expect(level.config.activeCustomerSlots).toBe(3);
        expect(level.config.baseTrayCount).toBe(4);
        expect(distinctFoods.size).toBe(Math.min(24, week + 7));
        expect(topExposed).toBeGreaterThanOrEqual(6);
        expect(topExposed).toBeLessThanOrEqual(16);
        if (cfg.specialCustomers?.delivery) {
          expect(level.customers.filter((c) => c.type === 'delivery').length).toBe(
            cfg.specialCustomers.delivery
          );
        }
        if (cfg.specialCustomers?.foodie) {
          const foodies = level.customers.filter((c) => c.type === 'foodie');
          expect(foodies.length).toBe(cfg.specialCustomers.foodie);
          expect(foodies.every((f) => f.items.length >= 4 && f.items.length <= 5)).toBe(true);
        }
        if (cfg.specialCustomers?.blogger) {
          const bloggers = level.customers.filter((c) => c.type === 'blogger');
          expect(bloggers.length).toBe(cfg.specialCustomers.blogger);
          expect(
            bloggers.every(
              (b) =>
                b.orderedStrict === true &&
                b.items.length === 3 &&
                b.items.map((i) => i.orderIndex).join(',') === '1,2,3'
            )
          ).toBe(true);
        }
        if (cfg.specialCustomers?.drunk) {
          const drunks = level.customers.filter((c) => c.type === 'drunk');
          expect(drunks.length).toBe(cfg.specialCustomers.drunk);
          expect(
            drunks.every(
              (d) =>
                d.avatarId === 'drunk_1' &&
                d.items.length === 2 &&
                Boolean(d.extraItemOnFinish) &&
                d.extraItemTriggered === false
            )
          ).toBe(true);
        }
      }

      // 预设基准分与实际生成队列基准分一致
      expect(level.benchmarkScore).toBe(
        calcBenchmarkScore(level.customers, level.tiles.length, level.config.tools)
      );

      // 同层绝无重叠
      for (let i = 0; i < level.tiles.length; i += 1) {
        for (let j = i + 1; j < level.tiles.length; j += 1) {
          if (level.tiles[i].layer === level.tiles[j].layer) {
            expect(
              doSameLayerTilesOverlap(level.tiles[i], level.tiles[j])
            ).toBe(false);
          }
        }
      }

      // 零道具求解器验算（步长模拟 1200ms 预览得分）
      const solve = solveLevel(level, { stepTimeMs: 1200, maxNodes: 25_000 });
      expect(solve.solved).toBe(true);
      expect(solve.moves.length).toBe(level.tiles.length);
      expect(solve.peakTrayUsed).toBeLessThanOrEqual(level.config.baseTrayCount);

      // 独立通过 gameReducer 完整回放验证
      const replay = verifySolution(level, solve.moves, 1200);
      expect(replay.valid).toBe(true);
      expect(replay.finalState.status).toBe('won');
      expect(replay.finalState.tiles.every((t) => t.status === 'served')).toBe(true);
      expect(replay.finalState.traySlots.every((s) => s.tileUid === null)).toBe(true);

      summaryRows.push({
        week,
        title: cfg.title,
        foodKinds: distinctFoods.size,
        totalTiles: level.tiles.length,
        layers: maxLayer,
        topExposed,
        customers: level.customers.length,
        baseTray: level.config.baseTrayCount,
        peakTrayUsed: solve.peakTrayUsed,
        chainRescues: solve.totalChainRescues,
        maxSingleChain: solve.maxSingleChain,
        maxCombo: solve.maxCombo,
        benchmark: level.benchmarkScore,
        star2: level.starThresholds[0],
        star3: level.starThresholds[1],
        simScore: solve.finalScore?.total ?? 0,
        simStars: solve.finalScore?.stars ?? 0,
        nodes: solve.nodesExplored,
      });
    }

    // 打印 W1~W20 求解器验算摘要，便于直观核查数值手感
    console.log('\n=== W1~W20 零道具求解器验算摘要 ===');
    for (const row of summaryRows) {
      console.log(
        `W${row.week} (${row.title}) | 菜品:${row.foodKinds} | 食材:${row.totalTiles} | 层数:${row.layers} | 顶层露出:${row.topExposed} | 食客:${row.customers} | 基础空盘:${row.baseTray} | 峰值占用:${row.peakTrayUsed}/${row.baseTray} | 连锁解套:${row.chainRescues}次(单次峰值${row.maxSingleChain}) | 最高连击:${row.maxCombo} | 基准:${row.benchmark} (2★≥${row.star2}, 3★≥${row.star3}) | 模拟得分:${row.simScore}(${row.simStars}★) | 探索节点:${row.nodes}`
      );
    }

    for (const row of summaryRows) {
      expect(row.peakTrayUsed).toBeGreaterThanOrEqual(1);
    }
  });
});
