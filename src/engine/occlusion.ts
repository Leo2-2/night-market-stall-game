import type { FoodTile } from '../types/game';
import {
  MASK_GRID_SIZE,
  getFoodMask,
  isLocalPointInMask,
} from './foodMasks';

/** 盘面等比逻辑坐标系尺寸（1 单位 X === 1 单位 Y，紧致横矩形 100×68，消除上下多余空位） */
export const BOARD_LOGICAL_WIDTH = 100;
export const BOARD_LOGICAL_HEIGHT = 68;

/** 盘面逻辑坐标系下的贴纸视觉渲染边长（与 GameBoardView 严格共享真源） */
export const TILE_VISUAL_SIZE = 20;

/** 同层食材中心安全间距基准（保留导出以兼容历史引用与单测） */
export const TILE_WIDTH = 17;
export const TILE_HEIGHT = 17;

/** 判定为有效压盖所需的最小真实轮廓重叠格数（16×16 网格中约 4 格 ≈ 85px²，过滤白边轻擦） */
export const OVERLAP_THRESHOLD = 4;

const DEG_TO_RAD = Math.PI / 180;

export interface OcclusionOptions {
  /** 贴纸在 0~100 盘面坐标系中的视觉边长（默认 TILE_VISUAL_SIZE = 21） */
  tileSize?: number;
  /** 兼容旧参数别名（若传入则取其均值作为 tileSize） */
  tileWidth?: number;
  tileHeight?: number;
  /** 判定有效压盖的最小重叠格数（默认 OVERLAP_THRESHOLD = 4） */
  minOverlap?: number;
}

type TileGeometry = Pick<FoodTile, 'x' | 'y' | 'layer'> &
  Partial<Pick<FoodTile, 'foodId' | 'rotation'>>;

function resolveTileSize(options: OcclusionOptions): number {
  if (options.tileSize !== undefined) return options.tileSize;
  if (options.tileWidth !== undefined || options.tileHeight !== undefined) {
    const w = options.tileWidth ?? TILE_VISUAL_SIZE;
    const h = options.tileHeight ?? TILE_VISUAL_SIZE;
    return (w + h) * 0.5;
  }
  return TILE_VISUAL_SIZE;
}

/**
 * 基于真实贴纸 16×16 可见轮廓与旋转角度，精确计算两块食材的像素级重叠格数。
 */
export function computeTileOverlapCells(
  lower: TileGeometry,
  upper: TileGeometry,
  options: OcclusionOptions = {}
): number {
  const tileSize = resolveTileSize(options);
  const dx = lower.x - upper.x;
  const dy = lower.y - upper.y;

  const lowerMask = getFoodMask(lower.foodId);
  const upperMask = getFoodMask(upper.foodId);

  // 快速外接圆剪枝：两贴纸最大可见半径之和小于中心距时绝对无接触
  const maxReach = (lowerMask.maxRadius + upperMask.maxRadius) * tileSize;
  if (dx * dx + dy * dy >= maxReach * maxReach) {
    return 0;
  }

  const lowerRot = (lower.rotation ?? 0) * DEG_TO_RAD;
  const upperRot = (upper.rotation ?? 0) * DEG_TO_RAD;
  const cosL = Math.cos(lowerRot);
  const sinL = Math.sin(lowerRot);
  const cosU = Math.cos(-upperRot);
  const sinU = Math.sin(-upperRot);

  const invSize = 1 / tileSize;
  const upperRows = upperMask.rows;
  const ptsX = lowerMask.pointsX;
  const ptsY = lowerMask.pointsY;
  const count = lowerMask.filledCount;

  let overlapCells = 0;
  for (let i = 0; i < count; i += 1) {
    const lx = ptsX[i] * tileSize;
    const ly = ptsY[i] * tileSize;

    // 1. 下层贴纸实心采样点旋至盘面偏移（相对 upper 中心）
    const relX = dx + (lx * cosL - ly * sinL);
    const relY = dy + (lx * sinL + ly * cosL);

    // 2. 逆旋至上层贴纸局部归一化坐标 [-0.5, +0.5]
    const uxNorm = (relX * cosU - relY * sinU) * invSize;
    const uyNorm = (relX * sinU + relY * cosU) * invSize;

    const gx = Math.floor((uxNorm + 0.5) * MASK_GRID_SIZE);
    if (gx < 0 || gx >= MASK_GRID_SIZE) continue;
    const gy = Math.floor((uyNorm + 0.5) * MASK_GRID_SIZE);
    if (gy < 0 || gy >= MASK_GRID_SIZE) continue;

    if (((upperRows[gy] ?? 0) & (1 << gx)) !== 0) {
      overlapCells += 1;
    }
  }

  return overlapCells;
}

/**
 * 判断位于上层的 upper 是否在视觉上真实压盖住 lower（仅比较位置/形状重叠，不检查 status）
 */
export function doesTileOverlap(
  lower: TileGeometry,
  upper: TileGeometry,
  options: OcclusionOptions = {}
): boolean {
  if (upper.layer <= lower.layer) {
    return false;
  }

  const minOverlap = options.minOverlap ?? OVERLAP_THRESHOLD;
  const overlapCells = computeTileOverlapCells(lower, upper, options);
  return overlapCells >= minOverlap;
}

/**
 * 判断 0~100 盘面坐标点 (boardX, boardY) 是否命中指定贴纸的真实可见轮廓（供精确点击穿透使用）
 */
export function isBoardPointOnTile(
  tile: Pick<FoodTile, 'x' | 'y' | 'foodId' | 'rotation'>,
  boardX: number,
  boardY: number,
  tileSize = TILE_VISUAL_SIZE,
  toleranceCells = 0
): boolean {
  const relX = boardX - tile.x;
  const relY = boardY - tile.y;
  const rot = -(tile.rotation ?? 0) * DEG_TO_RAD;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);

  const normX = (relX * cos - relY * sin) / tileSize;
  const normY = (relX * sin + relY * cos) / tileSize;
  const mask = getFoodMask(tile.foodId);
  return isLocalPointInMask(mask, normX, normY, toleranceCells);
}

/**
 * 判定两块同层食材是否过度重叠（用于关卡生成时保证同层互不压盖）
 */
export function doSameLayerTilesOverlap(
  a: Pick<FoodTile, 'x' | 'y'>,
  b: Pick<FoodTile, 'x' | 'y'>,
  minSpacing = TILE_WIDTH
): boolean {
  return Math.abs(a.x - b.x) < minSpacing && Math.abs(a.y - b.y) < minSpacing;
}

/**
 * 纯函数重算所有食材的 coveredBy 遮挡列表，并返回本次新释放高亮的盘面食材 uid 列表
 */
export function recomputeCoveredBy(
  tiles: readonly FoodTile[],
  options: OcclusionOptions = {}
): { tiles: FoodTile[]; newlyUncoveredUids: string[] } {
  const boardTiles = tiles.filter((t) => t.status === 'board');
  const newlyUncoveredUids: string[] = [];

  const nextTiles = tiles.map((tile) => {
    if (tile.status !== 'board') {
      if (tile.coveredBy.length === 0) {
        return tile;
      }
      return { ...tile, coveredBy: [] };
    }

    const blockers: FoodTile[] = [];
    for (const candidate of boardTiles) {
      if (candidate.uid !== tile.uid && doesTileOverlap(tile, candidate, options)) {
        blockers.push(candidate);
      }
    }

    blockers.sort((a, b) => a.layer - b.layer || a.uid.localeCompare(b.uid));
    const nextCoveredBy = blockers.map((b) => b.uid);

    if (tile.coveredBy.length > 0 && nextCoveredBy.length === 0) {
      newlyUncoveredUids.push(tile.uid);
    }

    const unchanged =
      tile.coveredBy.length === nextCoveredBy.length &&
      tile.coveredBy.every((uid, idx) => uid === nextCoveredBy[idx]);

    if (unchanged) {
      return tile;
    }

    return {
      ...tile,
      coveredBy: nextCoveredBy,
    };
  });

  return { tiles: nextTiles, newlyUncoveredUids };
}

/**
 * 计算某块食材被上层直接/间接遮挡的深度计数（供波次布阵与求解启发式使用）
 */
export function computeTransitiveCoverCounts(
  tiles: readonly FoodTile[]
): Map<string, number> {
  const tileMap = new Map<string, FoodTile>();
  for (const tile of tiles) {
    if (tile.status === 'board') {
      tileMap.set(tile.uid, tile);
    }
  }

  const memo = new Map<string, Set<string>>();

  const collectAncestors = (uid: string): Set<string> => {
    const cached = memo.get(uid);
    if (cached) return cached;

    const tile = tileMap.get(uid);
    const result = new Set<string>();
    if (!tile) {
      memo.set(uid, result);
      return result;
    }

    for (const blockerUid of tile.coveredBy) {
      if (!tileMap.has(blockerUid)) continue;
      result.add(blockerUid);
      for (const upper of collectAncestors(blockerUid)) {
        result.add(upper);
      }
    }

    memo.set(uid, result);
    return result;
  };

  const counts = new Map<string, number>();
  for (const uid of tileMap.keys()) {
    counts.set(uid, collectAncestors(uid).size);
  }
  return counts;
}
