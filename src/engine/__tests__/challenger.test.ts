import { describe, expect, it } from 'vitest';
import type {
  CustomerOrder,
  FoodId,
  FoodTile,
  GeneratedLevel,
  WeekLevelConfig,
} from '../../types/game';
import { IMPLEMENTED_FOOD_IDS, getFoodsUnlockedAtWeek } from '../../data/foodsMeta';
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
  doSameLayerTilesOverlap,
  recomputeCoveredBy,
} from '../occlusion';
import { SPECIAL_CUSTOMER_BONUS, calcBenchmarkScore, calcStarThresholds } from '../scoring';
import { generateWeekLevel, verifyLevelBalance } from '../levelGenerator';
import { buildStateKey, solveLevel, verifySolution } from '../solver';
import {
  getRecommendedWeek,
  recordWeekClear,
  resetProgress,
  sanitizeProgress,
  saveProgress,
} from '../../store/progressStore';

function makeTestConfig(overrides: Partial<WeekLevelConfig> = {}): WeekLevelConfig {
  return {
    week: 10,
    title: '对抗测试关卡',
    baseTrayCount: 4,
    maxTrayCount: 5,
    activeCustomerSlots: 3,
    unlockFoods: [],
    tools: { undo: 5, addTray: 1, shuffle: 5, callNext: 5 },
    starThresholds: [650, 850],
    benchmarkScore: 1000,
    seed: 9999,
    implemented: true,
    ...overrides,
  };
}

function makeTile(
  uid: string,
  foodId: FoodId,
  layer = 1,
  x = 50,
  y = 34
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
  foodIds: FoodId[],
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

function countFoods(tiles: readonly FoodTile[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const t of tiles) {
    map[t.foodId] = (map[t.foodId] ?? 0) + 1;
  }
  return map;
}

describe('Gate 2 Challenger：shuffle 连续压测与边界不变量', () => {
  it('W4~W20 连续 20 次颠勺洗牌：严格保持 board 数量、foodId 多重集、uid/layer 不变、安全边框与同层零重叠', () => {
    for (const week of Array.from({ length: 17 }, (_, i) => i + 4)) {
      const level = generateWeekLevel(week);
      let state = createGameStateFromLevel({
        ...level,
        config: {
          ...level.config,
          tools: { ...level.config.tools, shuffle: 20, undo: 20 },
        },
      });
      state = {
        ...state,
        toolsRemaining: { ...state.toolsRemaining, shuffle: 20, undo: 20 },
      };

      const initialBoardTiles = state.tiles.filter((t) => t.status === 'board');
      const expectedFoodCounts = countFoods(initialBoardTiles);
      const expectedLayerByUid = new Map(initialBoardTiles.map((t) => [t.uid, t.layer]));

      for (let step = 0; step < 20; step += 1) {
        state = gameReducer(state, { type: 'SYNC_TIME', elapsedMs: (step + 1) * 333 });
        const next = useTool(state, 'shuffle');
        expect(next).not.toBe(state);
        expect(next.toolsRemaining.shuffle).toBe(20 - step - 1);

        const boardAfter = next.tiles.filter((t) => t.status === 'board');
        expect(boardAfter.length).toBe(initialBoardTiles.length);
        expect(countFoods(boardAfter)).toEqual(expectedFoodCounts);

        for (let i = 0; i < boardAfter.length; i += 1) {
          const a = boardAfter[i];
          expect(expectedLayerByUid.get(a.uid)).toBe(a.layer);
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
        state = next;
      }
    }
  });

  it('满空盘边缘态 + 瘦长/宽大贴纸混合场景下多次 shuffle：绝不让急需菜落入被盖死局，且 shuffle 后再点击可准确 undo 还原', () => {
    // 构造窄瘦冰啤酒压盖与宽大肉夹馍混合，满 4 空盘只剩顶层 1 个匹配菜维持 playing
    const tiles = [
      makeTile('tr1', 'ningmengcha', 1, 15, 15),
      makeTile('tr2', 'suanmeitang', 1, 35, 15),
      makeTile('tr3', 'guandongzhu', 1, 55, 15),
      makeTile('tr4', 'kaodianfenchang', 1, 75, 15),
      makeTile('deep_need', 'roujiamo', 1, 50, 42),
      makeTile('mid_skinny', 'bingpijiu', 2, 56, 42),
      makeTile('top_match', 'yangrouchuan', 3, 46, 42),
      makeTile('top_junk', 'bingfen', 3, 25, 42),
    ];
    const customers = [
      makeCustomer('c1', ['roujiamo', 'yangrouchuan']),
      makeCustomer('c2', ['choudoufu', 'kaomianjin']),
    ];

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, {
        activeCustomerSlots: 2,
        baseTrayCount: 4,
        tools: { undo: 4, addTray: 0, shuffle: 10, callNext: 0 },
      })
    );
    state = clickTile(state, 'tr1');
    state = clickTile(state, 'tr2');
    state = clickTile(state, 'tr3');
    state = clickTile(state, 'tr4');
    expect(getOccupiedTrayCount(state.traySlots)).toBe(4);
    expect(state.status).toBe('playing');

    for (let i = 0; i < 10; i += 1) {
      const preShuffle = state;
      const shuffled = useTool(state, 'shuffle');
      expect(shuffled.status).toBe('playing');
      const uncovered = getUncoveredBoardTiles(shuffled);
      const playable = uncovered.filter(
        (t) => findTargetCustomerForFood(shuffled.activeCustomers, t.foodId, shuffled.elapsedMs) !== null
      );
      expect(playable.length).toBeGreaterThanOrEqual(1);

      // shuffle 后立即点击顶层可交付菜，再连续 undo 两次：先撤回点击，再撤回 shuffle
      const afterClick = clickTile(shuffled, playable[0].uid, 2000 + i * 100);
      expect(afterClick.tiles.filter((t) => t.status === 'served').length).toBe(1);

      const undoClick = useTool(afterClick, 'undo');
      expect(undoClick.tiles).toEqual(shuffled.tiles);
      expect(undoClick.activeCustomers).toEqual(shuffled.activeCustomers);

      const undoShuffle = useTool(undoClick, 'undo');
      expect(undoShuffle.tiles).toEqual(preShuffle.tiles);
      // undo 不返还 shuffle 次数
      expect(undoShuffle.toolsRemaining.shuffle).toBe(shuffled.toolsRemaining.shuffle);

      state = shuffled;
    }
  });
});

describe('Gate 2 Challenger：callNext 终局联动、博主断点重进与完整撤回', () => {
  it('3 客并行且满 5 空盘时 callNext 换入无匹配新客，准确判负 game_failed', () => {
    const tiles = [
      makeTile('f1', 'zhajiliu', 1, 15, 25),
      makeTile('f2', 'jianbingguozi', 1, 35, 25),
      makeTile('f3', 'bingfen', 1, 55, 25),
      makeTile('f4', 'kaodianfenchang', 1, 75, 25),
      makeTile('f5', 'guandongzhu', 1, 25, 50),
      makeTile('board_only', 'choudoufu', 1, 65, 50),
    ];
    const customers = [
      makeCustomer('a1', ['yangrouchuan', 'kaomianjin']),
      makeCustomer('a2', ['choudoufu', 'kaolengmian']), // board_only 匹配 a2
      makeCustomer('a3', ['tiebanyouyu', 'langyatudou']),
      makeCustomer('q_none', ['bingpijiu', 'ningmengcha']),
    ];

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, {
        activeCustomerSlots: 3,
        baseTrayCount: 5,
        maxTrayCount: 5,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 1 },
      })
    );
    for (const id of ['f1', 'f2', 'f3', 'f4', 'f5']) {
      state = clickTile(state, id);
    }
    expect(state.status).toBe('playing');
    expect(getOccupiedTrayCount(state.traySlots)).toBe(5);
    expect(canUseTool(state, 'callNext')).toBe(true);

    const failed = useTool(state, 'callNext', 'a2');
    expect(failed.status).toBe('failed');
    expect(canUseTool(failed, 'callNext')).toBe(false);
    expect(failed.lastEvents).toContainEqual({
      type: 'game_failed',
      reason: 'tray_full',
    });
  });

  it('callNext 触发双客连续连锁解套，且 undo 完全回滚换客与连锁解套并保持状态精确一致', () => {
    // 盘面保留 1 个 t_keep 匹配 c_stuck（使其处于 playing），空盘放满 4 个 q1+q2 所需食材
    const tiles = [
      makeTile('t1', 'tiebanyouyu', 1, 15, 25),
      makeTile('t2', 'langyatudou', 1, 35, 25),
      makeTile('t3', 'kaoshenghao', 1, 55, 25),
      makeTile('t4', 'roujiamo', 1, 75, 25),
      makeTile('t_keep', 'yangrouchuan', 1, 45, 50),
    ];
    const customers = [
      makeCustomer('c_stuck', ['yangrouchuan', 'bingpijiu']),
      makeCustomer('q1', ['tiebanyouyu', 'langyatudou']),
      makeCustomer('q2', ['kaoshenghao', 'roujiamo']),
    ];

    // 先验证：有 3 个空盘食材 + 另 1 位 q2 还剩 1 样，或用 2 客并行时第 2 客是 q2
    const statePre = createGameStateFromLevel(
      makeLevel(tiles, customers, {
        activeCustomerSlots: 1,
        baseTrayCount: 4,
        tools: { undo: 2, addTray: 0, shuffle: 0, callNext: 2 },
      })
    );
    let s = clickTile(statePre, 't1', 1000);
    s = clickTile(s, 't2', 2000);
    s = clickTile(s, 't3', 3000);
    s = clickTile(s, 't4', 4000);
    // 此时 4 空盘已满，但 t_keep 匹配 c_stuck 处于 playing！
    expect(s.status).toBe('playing');
    expect(getOccupiedTrayCount(s.traySlots)).toBe(4);

    // 叫号换走 c_stuck：q1 进场连飞 t1,t2 离场 -> q2 进场连飞 t3,t4 离场 -> c_stuck 补回（还缺 2 样所以未通关）
    const afterCall = useTool(s, 'callNext');
    expect(afterCall.status).toBe('playing');
    expect(afterCall.completedCustomerCount).toBe(2);
    expect(getOccupiedTrayCount(afterCall.traySlots)).toBe(0);
    expect(afterCall.activeCustomers[0]?.uid).toBe('c_stuck');
    expect(afterCall.chainCount).toBe(4);

    // undo 必须同时回滚 callNext 换客 + 两位食客结账 + 4 块连锁飞菜 + 连击与得分，且不返还 callNext 次数！
    const undone = useTool(afterCall, 'undo');
    expect(undone.toolsRemaining.undo).toBe(1);
    expect(undone.toolsRemaining.callNext).toBe(1);
    expect(undone.tiles).toEqual(s.tiles);
    expect(undone.traySlots).toEqual(s.traySlots);
    expect(undone.activeCustomers).toEqual(s.activeCustomers);
    expect(undone.queueCustomers).toEqual(s.queueCustomers);
    expect(undone.completedCustomerCount).toBe(s.completedCustomerCount);
    expect(undone.combo).toBe(s.combo);
    expect(undone.maxCombo).toBe(s.maxCombo);
    expect(undone.chainCount).toBe(s.chainCount);
    expect(undone.maxChainCount).toBe(s.maxChainCount);
    expect(undone.score).toBe(s.score);
    expect(undone.scoreDetails).toEqual(s.scoreDetails);
    expect(undone.servedCountsByFood).toEqual(s.servedCountsByFood);

    // 再验证「直接通关」场景：当队列里只有 q1、q2，且 c_stuck 已被其他途径移走或只有 2 客要完结：
    // 设 activeCustomerSlots=2：[c_a(剩1样已被满足前的c_stuck), c_b]，先把 c_a 变成剩 0 样? 不，设 totalCustomers=2，在场 c1(缺bingpijiu), 排队 q1(要空盘2样)，
    // 换走 c1 不会减少 totalCustomerCount（c1 还在队列里）。要通过 callNext 直接 won，除非 c_stuck 原本也只缺空盘里已有的？
    // 不可能因为空盘若有 c_stuck 需要的早就飞出了。唯一可能：callNext 换走 c_stuck 后，q1 进场消化空盘并完结，若 c_stuck 也被后续某机制...
    // 等一下：c_stuck 回到 queueCustomers，所以 totalCustomerCount 永远包含 c_stuck（未完成）！因此 callNext 换走未完成食客后 c_stuck 还在 queue 中，不可能直接 won，除非 all customers finished。
    expect(afterCall.totalCustomerCount).toBe(3);
  });

  it('探店博主（blogger）先完成 ① 后被 callNext 换到队尾，稍后重回在场仍保留 ① 进度并按 ②→③ 拿到 +200 彩蛋', () => {
    const tiles = [
      makeTile('t_1', 'tiebanyouyu', 1, 15, 25),
      makeTile('t_2', 'kaoshenghao', 1, 35, 25),
      makeTile('t_3', 'suanmeitang', 1, 55, 25),
      makeTile('t_q1', 'roujiamo', 1, 75, 25),
      makeTile('t_q2', 'guandongzhu', 1, 45, 50),
    ];
    const blogger = makeCustomer('blogger_partial', ['tiebanyouyu', 'kaoshenghao', 'suanmeitang'], {
      type: 'blogger',
      avatarId: 'blogger_1',
      orderedStrict: true,
      strictOrderBroken: false,
    });
    const q1 = makeCustomer('q_wait', ['roujiamo', 'guandongzhu']);

    let state = createGameStateFromLevel(
      makeLevel(tiles, [blogger, q1], {
        activeCustomerSlots: 1,
        baseTrayCount: 4,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 1 },
      })
    );

    // 先完成 ① tiebanyouyu
    state = clickTile(state, 't_1', 1000);
    expect(state.activeCustomers[0]?.items[0].fulfilled).toBe(true);
    expect(state.activeCustomers[0]?.strictOrderBroken).toBe(false);

    // callNext 换走只差 ②③ 的 blogger 到队尾，q_wait 进场
    state = useTool(state, 'callNext', 'blogger_partial');
    expect(state.activeCustomers[0]?.uid).toBe('q_wait');
    const queuedBlogger = state.queueCustomers.find((c) => c.uid === 'blogger_partial')!;
    expect(queuedBlogger).toBeDefined();
    expect(queuedBlogger.items.map((i) => i.fulfilled)).toEqual([true, false, false]);
    expect(queuedBlogger.strictOrderBroken).toBe(false);

    // 在 q_wait 占位期间，把 ③ 和 ② 依次放入空盘（故意倒序 [③, ②]）
    state = clickTile(state, 't_3', 2000);
    state = clickTile(state, 't_2', 3000);
    expect(getOccupiedTrayCount(state.traySlots)).toBe(2);

    // 完成 q_wait 后，blogger 重新进场：空盘里是 [③, ②]，连锁必须先飞 ② 再飞 ③，完美保留 +200！
    state = clickTile(state, 't_q1', 4000);
    state = clickTile(state, 't_q2', 5000);
    expect(state.status).toBe('won');
    expect(state.finalScore?.specialBonus).toBe(SPECIAL_CUSTOMER_BONUS.blogger);
    expect(state.lastEvents.some((e) => e.type === 'blogger_order_broken')).toBe(false);
  });
});

describe('Gate 2 Challenger：3 路优先级竞争与 [③, ②, ①] 逆序空盘连锁解套', () => {
  it('delivery + foodie + blogger 三路同求一菜时的分配优先级严格准确', () => {
    const delivery = makeCustomer('deliv', ['roujiamo', 'bingfen'], {
      type: 'delivery',
      bonusTimerSec: 18,
      enteredAtMs: 0,
    });
    const foodie = makeCustomer('foodie', ['roujiamo', 'kaoshenghao', 'guandongzhu', 'suanmeitang'], {
      type: 'foodie',
    });
    // blogger 剩余 2 样（① 已完，当前急需 ②=roujiamo）
    const bloggerNext = makeCustomer('blogger_next', ['tiebanyouyu', 'roujiamo', 'suanmeitang'], {
      type: 'blogger',
      orderedStrict: true,
      strictOrderBroken: false,
    });
    bloggerNext.items[0].fulfilled = true;

    // 1. 计时中外卖小哥 > 剩余2样顺序下一道博主 > 剩余4样大胃王
    expect(findTargetCustomerForFood([foodie, bloggerNext, delivery], 'roujiamo', 5_000)?.customer.uid).toBe('deliv');

    // 2. 外卖小哥超时后：剩余 2 样的博主 vs 剩余 4 样的大胃王 -> 博主所缺更少胜出
    const expiredDeliv = { ...delivery, bonusExpired: true };
    expect(findTargetCustomerForFood([foodie, bloggerNext, expiredDeliv], 'roujiamo', 19_000)?.customer.uid).toBe('blogger_next');

    // 3. 若大胃王也只剩 2 样，且菜品是博主的乱序菜（③）而非下一道（②）：非破序大胃王胜出，保护博主！
    const foodieTwoLeft = makeCustomer('foodie2', ['suanmeitang', 'kaoshenghao', 'bingfen', 'yangrouchuan'], {
      type: 'foodie',
    });
    foodieTwoLeft.items[2].fulfilled = true;
    foodieTwoLeft.items[3].fulfilled = true;
    expect(findTargetCustomerForFood([bloggerNext, foodieTwoLeft], 'suanmeitang', 19_000)?.customer.uid).toBe('foodie2');

    // 4. 若菜品正好是博主下一道（②）且双方均剩 2 样：博主 matchesStrictNext 胜出！
    const foodieTwoLeftMatch = makeCustomer('foodie2m', ['roujiamo', 'kaoshenghao', 'bingfen', 'yangrouchuan'], {
      type: 'foodie',
    });
    foodieTwoLeftMatch.items[2].fulfilled = true;
    foodieTwoLeftMatch.items[3].fulfilled = true;
    expect(findTargetCustomerForFood([foodieTwoLeftMatch, bloggerNext], 'roujiamo', 19_000)?.customer.uid).toBe('blogger_next');
  });

  it('空盘按逆序 [③, ②, ①] 存放时，博主进场连锁必须严格按 ①→②→③ 飞出并拿到 +200', () => {
    const tiles = [
      makeTile('t3', 'suanmeitang', 1, 15, 25),
      makeTile('t2', 'kaoshenghao', 1, 35, 25),
      makeTile('t1', 'tiebanyouyu', 1, 55, 25),
      makeTile('front_tile', 'yangrouchuan', 1, 75, 25),
    ];
    const customers = [
      makeCustomer('front', ['yangrouchuan']),
      makeCustomer('blogger_rev', ['tiebanyouyu', 'kaoshenghao', 'suanmeitang'], {
        type: 'blogger',
        orderedStrict: true,
        strictOrderBroken: false,
      }),
    ];

    let state = createGameStateFromLevel(
      makeLevel(tiles, customers, {
        activeCustomerSlots: 1,
        baseTrayCount: 4,
        tools: { undo: 0, addTray: 0, shuffle: 0, callNext: 0 },
      })
    );
    // 故意按 3 -> 2 -> 1 顺序存入空盘 0, 1, 2 号格
    state = clickTile(state, 't3', 500);
    state = clickTile(state, 't2', 1000);
    state = clickTile(state, 't1', 1500);
    state = clickTile(state, 'front_tile', 2000);

    expect(state.status).toBe('won');
    expect(state.finalScore?.specialBonus).toBe(SPECIAL_CUSTOMER_BONUS.blogger);
    expect(state.lastEvents.some((e) => e.type === 'blogger_order_broken')).toBe(false);

    const chainFlies = state.lastEvents.filter(
      (e): e is Extract<typeof e, { type: 'tile_to_customer' }> =>
        e.type === 'tile_to_customer' && e.isChain
    );
    expect(chainFlies.map((e) => e.foodId)).toEqual([
      'tiebanyouyu',
      'kaoshenghao',
      'suanmeitang',
    ]);
  });

  it('drunk + blogger + delivery + foodie 四路并存竞争，且 solver buildStateKey 区分 E0/E1 杜绝哈希误撞', () => {
    const delivery = makeCustomer('deliv4', ['yanshuimaodou', 'bingpijiu'], {
      type: 'delivery',
      bonusTimerSec: 18,
      enteredAtMs: 0,
    });
    const drunkTriggered = makeCustomer('drunk4', ['yangrouchuan', 'bingpijiu'], {
      type: 'drunk',
      avatarId: 'drunk_1',
      extraItemOnFinish: 'yanshuimaodou',
      extraItemTriggered: true,
    });
    drunkTriggered.items[0].fulfilled = true;
    drunkTriggered.items[1].fulfilled = true;
    drunkTriggered.items.push({ foodId: 'yanshuimaodou', fulfilled: false }); // 只剩追单 1 样

    const blogger = makeCustomer('blogger4', ['kaoqiezi', 'yanshuimaodou', 'paihuanggua'], {
      type: 'blogger',
      orderedStrict: true,
      strictOrderBroken: false,
    });
    blogger.items[0].fulfilled = true; // 下一道 ② 是 yanshuimaodou，剩 2 样

    const foodie = makeCustomer('foodie4', ['yanshuimaodou', 'guobaorou', 'luyabo', 'chaohefen'], {
      type: 'foodie',
    });

    // 1. 计时中外卖小哥 > 已追单剩1样微醺大哥 > 博主 > 大胃王
    expect(
      findTargetCustomerForFood([foodie, blogger, drunkTriggered, delivery], 'yanshuimaodou', 4000)
        ?.customer.uid
    ).toBe('deliv4');

    // 2. 外卖小哥超时后：只剩追单 1 样的微醺大哥（remainingItems=1）优先于博主（2）与大胃王（4）
    const expiredDeliv = { ...delivery, bonusExpired: true };
    expect(
      findTargetCustomerForFood(
        [foodie, blogger, drunkTriggered, expiredDeliv],
        'yanshuimaodou',
        19_000
      )?.customer.uid
    ).toBe('drunk4');

    // 3. 若微醺大哥未追单还剩 2 样，而博主 ① 已完成只差 ②（还剩 2 样）：博主 matchesStrictNext 优先
    const drunkFresh = makeCustomer('drunk_fresh', ['yanshuimaodou', 'bingpijiu'], {
      type: 'drunk',
      extraItemOnFinish: 'luyabo',
      extraItemTriggered: false,
    });
    expect(
      findTargetCustomerForFood([drunkFresh, blogger], 'yanshuimaodou', 19_000)?.customer.uid
    ).toBe('blogger4');

    // 4. buildStateKey 必须区分同一 drunk 顾客「初始缺菜 X (E0)」与「追单后缺菜 X (E1)」
    const levelE0 = makeLevel(
      [makeTile('x1', 'yanshuimaodou', 1, 20, 30)],
      [
        makeCustomer('drunk_hash', ['yangrouchuan', 'yanshuimaodou'], {
          type: 'drunk',
          extraItemOnFinish: 'yanshuimaodou',
          extraItemTriggered: false,
        }),
      ],
      { activeCustomerSlots: 1, baseTrayCount: 4 }
    );
    const stateE0 = createGameStateFromLevel(levelE0);
    stateE0.activeCustomers[0]!.items[0].fulfilled = true; // 仅缺 yanshuimaodou，E0

    const stateE1 = createGameStateFromLevel(levelE0);
    stateE1.activeCustomers[0]!.items[0].fulfilled = true;
    stateE1.activeCustomers[0]!.items[1].fulfilled = true;
    stateE1.activeCustomers[0]!.extraItemTriggered = true;
    stateE1.activeCustomers[0]!.items.push({ foodId: 'yanshuimaodou', fulfilled: false }); // 仅缺 yanshuimaodou，E1

    const keyE0 = buildStateKey(stateE0);
    const keyE1 = buildStateKey(stateE1);
    expect(keyE0).not.toBe(keyE1);
    expect(keyE0).toContain('drunk_hash:E0:yanshuimaodou');
    expect(keyE1).toContain('drunk_hash:E1:yanshuimaodou');

    // 5. 求解器可在「初始含 X 且追单也是 X」的情况下完整求解通过
    const trickyDrunkLevel = makeLevel(
      [
        makeTile('tk1', 'yangrouchuan', 1, 20, 30),
        makeTile('tk2', 'yanshuimaodou', 1, 45, 30),
        makeTile('tk3', 'yanshuimaodou', 1, 70, 30),
      ],
      [
        makeCustomer('drunk_solve', ['yangrouchuan', 'yanshuimaodou'], {
          type: 'drunk',
          extraItemOnFinish: 'yanshuimaodou',
          extraItemTriggered: false,
        }),
      ],
      { activeCustomerSlots: 1, baseTrayCount: 4 }
    );
    const trickySolved = solveLevel(trickyDrunkLevel);
    expect(trickySolved.solved).toBe(true);
    expect(verifySolution(trickyDrunkLevel, trickySolved.moves).valid).toBe(true);
  });
});

describe('Gate 2 Challenger：24 道图鉴、W1~W20 关卡与 Phase 1 存档向后兼容', () => {
  it('24 道菜与 W1~W20 解锁映射、全盘配平、确定性与零道具可解稳定成立', () => {
    expect(IMPLEMENTED_FOOD_IDS.length).toBe(24);
    const unlockedAcrossWeeks = new Set<FoodId>();
    for (let w = 1; w <= 20; w += 1) {
      for (const f of getFoodsUnlockedAtWeek(w)) {
        unlockedAcrossWeeks.add(f.id);
      }
    }
    expect(unlockedAcrossWeeks.size).toBe(24);

    for (let w = 1; w <= 20; w += 1) {
      const l1 = generateWeekLevel(w);
      const l2 = generateWeekLevel(w);
      expect(l1).toEqual(l2);
      expect(verifyLevelBalance(l1).balanced).toBe(true);
      const solved = solveLevel(l1, { maxNodes: 25_000 });
      expect(solved.solved).toBe(true);
      expect(verifySolution(l1, solved.moves).valid).toBe(true);
    }
  });

  it('旧版 Phase 1（W1~W3）存档无缝迁移并支持累计 12/20/30 星解锁 Lv.3~Lv.5 摊位', () => {
    resetProgress();
    const legacySave = {
      version: 1,
      totalStars: 9,
      currentStallLevel: 2,
      weekRecords: {
        '1': { week: 1, cleared: true, bestStars: 3, bestScore: 4500, clearCount: 2 },
        '2': { week: 2, cleared: true, bestStars: 3, bestScore: 6000, clearCount: 1 },
        '3': { week: 3, cleared: true, bestStars: 3, bestScore: 6800, clearCount: 1 },
      },
      unlockedFoods: [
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
      soldCounts: { yangrouchuan: 18, bingfen: 7 },
      soundEnabled: true,
      musicEnabled: false,
      tutorialSeen: true,
    };

    const sanitized = sanitizeProgress(legacySave);
    expect(sanitized.totalStars).toBe(9);
    expect(sanitized.currentStallLevel).toBe(2);
    expect(sanitized.unlockedFoods.length).toBe(10);
    expect(sanitized.soldCounts.yangrouchuan).toBe(18);
    expect(getRecommendedWeek(sanitized)).toBe(4);

    saveProgress(sanitized);

    // W4 拿 3 星 -> 累计 12 星，精确触发 Lv.3 升级并解锁 tiebanyouyu
    const w4 = recordWeekClear({
      week: 4,
      stars: 3,
      score: 7140,
      servedCountsByFood: { tiebanyouyu: 5, yangrouchuan: 4 },
    });
    expect(w4.progress.totalStars).toBe(12);
    expect(w4.previousStallLevel).toBe(2);
    expect(w4.newStallLevel).toBe(3);
    expect(w4.stallUpgraded).toBe(true);
    expect(w4.newlyUnlockedFoods).toEqual(['tiebanyouyu']);
    expect(w4.progress.soldCounts.yangrouchuan).toBe(22);

    // W5(3★)+W6(3★)+W7(2★) -> 12+8 = 20 星，精确触发 Lv.4 升级
    recordWeekClear({ week: 5, stars: 3, score: 7630 });
    recordWeekClear({ week: 6, stars: 3, score: 8855 });
    const w7 = recordWeekClear({ week: 7, stars: 2, score: 5000 });
    expect(w7.progress.totalStars).toBe(20);
    expect(w7.newStallLevel).toBe(4);
    expect(w7.stallUpgraded).toBe(true);

    // W7 补到 3★ + W8(3★) + W9(3★) + W10(3★) -> 30 星满级触发 Lv.5！
    recordWeekClear({ week: 7, stars: 3, score: 8650 });
    recordWeekClear({ week: 8, stars: 3, score: 8025 });
    recordWeekClear({ week: 9, stars: 3, score: 10595 });
    const w10 = recordWeekClear({ week: 10, stars: 3, score: 11675 });
    expect(w10.progress.totalStars).toBe(30);
    expect(w10.newStallLevel).toBe(5);
    expect(w10.stallUpgraded).toBe(true);
    expect(w10.progress.unlockedFoods.length).toBe(17);
    expect(getRecommendedWeek(w10.progress, 10)).toBe(10);
    expect(getRecommendedWeek(w10.progress, 20)).toBe(11);

    // 继续通关 W11~W20，集齐全部 24 道小吃且推荐周到达第 20 周
    for (let w = 11; w <= 19; w += 1) {
      recordWeekClear({ week: w, stars: 3, score: 12000 + w * 200 });
    }
    const w20 = recordWeekClear({ week: 20, stars: 3, score: 18500 });
    expect(w20.progress.totalStars).toBe(60);
    expect(w20.progress.unlockedFoods.length).toBe(24);
    expect(getRecommendedWeek(w20.progress, 20)).toBe(20);

    resetProgress();
  });
});
