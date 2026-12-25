import type {
  GameState,
  GeneratedLevel,
  ScoreBreakdown,
} from '../types/game';
import {
  createGameStateFromLevel,
  findTargetCustomerForFood,
  getOccupiedTrayCount,
  getUncoveredBoardTiles,
  getUnfulfilledCount,
  gameReducer,
} from './gameEngine';

export interface SolverOptions {
  /** 最大搜索节点数上限（默认 25000） */
  maxNodes?: number;
  /** 每次点击模拟推进的耗时（ms，默认 0 表示纯结构验算，可设如 1200 预览节奏得分） */
  stepTimeMs?: number;
  /** 要求求解路径至少触发的空盘占用峰值（用于筛选有博弈感的布局，默认 0） */
  minPeakTray?: number;
  /** 要求求解路径至少触发的连锁解套次数（默认 0） */
  minChainRescues?: number;
}

export interface SolverResult {
  solved: boolean;
  /** 零道具通关点击序列（按序的 tileUid） */
  moves: string[];
  totalTiles: number;
  layerCount: number;
  baseTrayCount: number;
  /** 解题过程中的最大同时空盘占用数 */
  peakTrayUsed: number;
  /** 解题过程中累计触发的空盘连锁解套飞菜总数 */
  totalChainRescues: number;
  /** 解题过程中单次最高连锁解套数 */
  maxSingleChain: number;
  maxCombo: number;
  finalScore: ScoreBreakdown | null;
  nodesExplored: number;
}

interface SearchMetrics {
  peakTrayUsed: number;
  totalChainRescues: number;
  maxSingleChain: number;
}

/** 构造精确状态去重 Key（零误撞，保证搜索完备性） */
export function buildStateKey(state: GameState): string {
  const boardMask = state.tiles
    .map((t) => (t.status === 'board' ? '1' : '0'))
    .join('');

  const trayFoods: string[] = [];
  for (const slot of state.traySlots) {
    if (slot.tileUid === null) continue;
    const tile = state.tiles.find((t) => t.uid === slot.tileUid);
    if (tile) trayFoods.push(tile.foodId);
  }
  trayFoods.sort();

  const activeSig = state.activeCustomers
    .map((c) => {
      if (!c) return '_';
      const unfulfilled = c.items
        .filter((i) => !i.fulfilled)
        .map((i) => i.foodId);
      if (c.orderedStrict) {
        return `${c.uid}:${c.strictOrderBroken ? 'B' : 'S'}:${unfulfilled.join(',')}`;
      }
      unfulfilled.sort();
      if (c.type === 'drunk') {
        return `${c.uid}:${c.extraItemTriggered ? 'E1' : 'E0'}:${unfulfilled.join(',')}`;
      }
      return `${c.uid}:${unfulfilled.join(',')}`;
    })
    .join(';');

  return `${boardMask}|${trayFoods.join(',')}|${activeSig}|${state.queueCustomers.length}`;
}

/** 统计某块食材移走后直接暴露出的下层盘面食材数量 */
function countDirectlyExposed(state: GameState, tileUid: string): number {
  let count = 0;
  for (const tile of state.tiles) {
    if (
      tile.status === 'board' &&
      tile.coveredBy.length === 1 &&
      tile.coveredBy[0] === tileUid
    ) {
      count += 1;
    }
  }
  return count;
}

/** 评估移走某块非即时需求食材的启发式优先级（越高越先尝试） */
function scoreTrayMoveHeuristic(state: GameState, tileUid: string): number {
  const tile = state.tiles.find((t) => t.uid === tileUid);
  if (!tile) return -1000;

  let score = 0;

  // 若挪开此菜能直接暴露出当前在场食客需要的菜，极大加分
  for (const other of state.tiles) {
    if (
      other.status === 'board' &&
      other.coveredBy.length === 1 &&
      other.coveredBy[0] === tileUid
    ) {
      const target = findTargetCustomerForFood(
        state.activeCustomers,
        other.foodId,
        state.elapsedMs
      );
      if (target) {
        const remaining = getUnfulfilledCount(target.customer);
        score += remaining === 1 ? 120 : 65;
      } else if (state.queueCustomers[0]?.items.some((i) => i.foodId === other.foodId)) {
        score += 20;
      }
    }
  }

  // 若当前挪进空盘的食材正是排队区最靠前食客需要的菜，容易触发连锁解套
  for (let i = 0; i < Math.min(3, state.queueCustomers.length); i += 1) {
    const queued = state.queueCustomers[i];
    if (queued.items.some((item) => item.foodId === tile.foodId)) {
      score += i === 0 ? 45 : i === 1 ? 25 : 10;
      break;
    }
  }

  // 偏好解锁更多下层食材的顶层障碍
  score += countDirectlyExposed(state, tileUid) * 12;
  score += tile.layer * 2;

  return score;
}

/** 评估可立即交付上菜的启发式优先级（越高越先尝试） */
function scoreDeliverableMoveHeuristic(state: GameState, tileUid: string): number {
  const tile = state.tiles.find((t) => t.uid === tileUid);
  if (!tile) return -1000;

  const target = findTargetCustomerForFood(
    state.activeCustomers,
    tile.foodId,
    state.elapsedMs
  );
  if (!target) return -1000;

  let score = 100;
  const remaining = getUnfulfilledCount(target.customer);
  if (remaining === 1) {
    // 优先促发换客与空盘连锁解套
    score += 200;
    const nextQueued = state.queueCustomers[0];
    if (nextQueued) {
      for (const slot of state.traySlots) {
        if (!slot.tileUid) continue;
        const trayTile = state.tiles.find((t) => t.uid === slot.tileUid);
        if (trayTile && nextQueued.items.some((i) => i.foodId === trayTile.foodId)) {
          score += 50;
        }
      }
    }
  }

  if (target.customer.type === 'delivery' && !target.customer.bonusExpired) {
    score += 30;
  }

  if (target.customer.orderedStrict && !target.customer.strictOrderBroken) {
    const firstUnfulfilledIdx = target.customer.items.findIndex((i) => !i.fulfilled);
    if (firstUnfulfilledIdx === target.itemIndex) {
      score += 60;
    } else {
      score -= 40;
    }
  }

  score += countDirectlyExposed(state, tileUid) * 8;
  score += tile.layer;
  return score;
}

/**
 * 零道具自动求解器（严格不使用 undo / addTray / shuffle / callNext）
 * 采用「即时交付优先 + 启发式空盘分支 + 精确状态记忆化 DFS」。
 */
export function solveLevel(
  level: GeneratedLevel,
  options: SolverOptions = {}
): SolverResult {
  const maxNodes = options.maxNodes ?? 25_000;
  const stepTimeMs = options.stepTimeMs ?? 0;
  const minPeakTray = options.minPeakTray ?? 0;
  const minChainRescues = options.minChainRescues ?? 0;

  const layerCount = level.tiles.reduce((max, t) => Math.max(max, t.layer), 0);
  const initialState = createGameStateFromLevel(level, {
    initialStatus: 'playing',
    startMs: 0,
  });

  const visited = new Set<string>();
  let nodesExplored = 0;

  // 若找到的第一个通关解尚未达到偏好的趣味性指标，继续短暂缓存它作为保底解
  let fallbackSolution: {
    moves: string[];
    state: GameState;
    metrics: SearchMetrics;
  } | null = null;

  const dfs = (
    state: GameState,
    moves: string[],
    metrics: SearchMetrics
  ): { moves: string[]; state: GameState; metrics: SearchMetrics } | null => {
    if (state.status === 'won') {
      if (
        metrics.peakTrayUsed >= minPeakTray &&
        metrics.totalChainRescues >= minChainRescues
      ) {
        return { moves, state, metrics };
      }
      if (!fallbackSolution) {
        fallbackSolution = { moves, state, metrics };
      }
      return null;
    }

    if (state.status !== 'playing') {
      return null;
    }

    if (nodesExplored >= maxNodes) {
      return null;
    }

    const key = buildStateKey(state);
    if (visited.has(key)) {
      return null;
    }
    visited.add(key);
    nodesExplored += 1;

    const uncovered = getUncoveredBoardTiles(state);
    if (uncovered.length === 0) {
      return null;
    }

    const deliverable: { uid: string; priority: number }[] = [];
    const trayMoves: { uid: string; priority: number }[] = [];

    for (const tile of uncovered) {
      if (findTargetCustomerForFood(state.activeCustomers, tile.foodId, state.elapsedMs)) {
        deliverable.push({
          uid: tile.uid,
          priority: scoreDeliverableMoveHeuristic(state, tile.uid),
        });
      } else {
        trayMoves.push({
          uid: tile.uid,
          priority: scoreTrayMoveHeuristic(state, tile.uid),
        });
      }
    }

    deliverable.sort((a, b) => b.priority - a.priority || a.uid.localeCompare(b.uid));
    trayMoves.sort((a, b) => b.priority - a.priority || a.uid.localeCompare(b.uid));

    const candidates =
      deliverable.length > 0 && fallbackSolution === null
        ? [...deliverable, ...trayMoves]
        : [...trayMoves, ...deliverable];

    // 先尝试即时上菜（若仅需找到解）；若为追求趣味性已有保底解，则优先探测不同空盘顺序
    const orderedCandidates =
      fallbackSolution === null
        ? candidates
        : candidates.slice(0, Math.min(candidates.length, 4));

    for (const cand of orderedCandidates) {
      const nextState = gameReducer(state, {
        type: 'CLICK_TILE',
        tileUid: cand.uid,
        elapsedMs: state.elapsedMs + stepTimeMs,
      });
      if (nextState === state || nextState.status === 'failed') {
        continue;
      }

      const trayUsed = getOccupiedTrayCount(nextState.traySlots);
      const nextMetrics: SearchMetrics = {
        peakTrayUsed: Math.max(metrics.peakTrayUsed, trayUsed),
        totalChainRescues: metrics.totalChainRescues + nextState.chainCount,
        maxSingleChain: Math.max(metrics.maxSingleChain, nextState.chainCount),
      };

      const found = dfs(nextState, [...moves, cand.uid], nextMetrics);
      if (found) return found;
      if (nodesExplored >= maxNodes) break;
    }

    return null;
  };

  const preferred = dfs(initialState, [], {
    peakTrayUsed: 0,
    totalChainRescues: 0,
    maxSingleChain: 0,
  });
  const chosen = preferred ?? fallbackSolution;

  if (!chosen) {
    return {
      solved: false,
      moves: [],
      totalTiles: level.tiles.length,
      layerCount,
      baseTrayCount: level.config.baseTrayCount,
      peakTrayUsed: 0,
      totalChainRescues: 0,
      maxSingleChain: 0,
      maxCombo: 0,
      finalScore: null,
      nodesExplored,
    };
  }

  return {
    solved: true,
    moves: chosen.moves,
    totalTiles: level.tiles.length,
    layerCount,
    baseTrayCount: level.config.baseTrayCount,
    peakTrayUsed: chosen.metrics.peakTrayUsed,
    totalChainRescues: chosen.metrics.totalChainRescues,
    maxSingleChain: chosen.metrics.maxSingleChain,
    maxCombo: chosen.state.maxCombo,
    finalScore: chosen.state.finalScore ?? null,
    nodesExplored,
  };
}

/**
 * 独立回放校验：将求解器输出的点击序列从头经过 gameReducer 执行（零道具），验证确实抵达 won
 */
export function verifySolution(
  level: GeneratedLevel,
  moves: readonly string[],
  stepTimeMs = 0
): { valid: boolean; finalState: GameState } {
  let state = createGameStateFromLevel(level, {
    initialStatus: 'playing',
    startMs: 0,
  });

  for (const tileUid of moves) {
    const next = gameReducer(state, {
      type: 'CLICK_TILE',
      tileUid,
      elapsedMs: state.elapsedMs + stepTimeMs,
    });
    if (next === state) {
      return { valid: false, finalState: state };
    }
    state = next;
  }

  return {
    valid: state.status === 'won',
    finalState: state,
  };
}
