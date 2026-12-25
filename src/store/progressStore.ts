import { useSyncExternalStore } from 'react';
import { soundEngine } from '../audio/soundEngine';
import {
  ALL_FOOD_IDS,
  IMPLEMENTED_FOOD_IDS,
  getFoodsUnlockedAtWeek,
} from '../data/foodsMeta';
import { getStallLevelByStars } from '../data/stallLevels';
import type {
  FoodId,
  PlayerProgress,
  RecordClearResult,
  StarRating,
  StallLevel,
  WeekRecord,
} from '../types/game';

/** localStorage 持久化存储键名 */
export const PROGRESS_STORAGE_KEY = 'night_market_stall_progress_v1';

/** 当前存档结构版本 */
export const PROGRESS_VERSION = 1;

/** 允许的合法美食 ID 集合（用于读档校验，防止脏数据污染） */
const VALID_FOOD_ID_SET: ReadonlySet<string> = new Set<string>(ALL_FOOD_IDS);

/** 内存中兜底存档（在隐私模式/Node 测试环境无 localStorage 时保持可用） */
let memoryFallback: PlayerProgress | null = null;

/** 当前快照缓存（保证 useSyncExternalStore 引用稳定） */
let cachedSnapshot: PlayerProgress | null = null;

/** 外部订阅监听列表 */
const listeners = new Set<() => void>();

/** 更新一次通关记录时的入参 */
export interface RecordWeekClearInput {
  /** 通关周数 (1~20) */
  week: number;
  /** 本次获得星级（通关保底 1 星） */
  stars: 1 | 2 | 3;
  /** 本次最终口碑分 */
  score: number;
  /** 本关首通新解锁进图鉴的菜品列表（不传则自动使用 foodsMeta 中的 unlockWeek） */
  unlockFoods?: FoodId[];
  /** 本局实际售出的各菜品份数（用于累加图鉴售出统计） */
  servedCountsByFood?: Partial<Record<FoodId, number>>;
  /** 可选：通关时间戳（ms） */
  clearedAt?: number;
}

/** 创建全新初始存档 */
export function createDefaultProgress(): PlayerProgress {
  return {
    version: PROGRESS_VERSION,
    totalStars: 0,
    currentStallLevel: 1,
    weekRecords: {},
    unlockedFoods: [],
    soldCounts: {},
    soundEnabled: true,
    musicEnabled: false,
    tutorialSeen: false,
  };
}

/** 安全获取浏览器 localStorage */
function getStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

/** 深拷贝存档对象，避免外部误修改内部缓存 */
function cloneProgress(progress: PlayerProgress): PlayerProgress {
  const weekRecords: Record<number, WeekRecord> = {};
  for (const [key, rec] of Object.entries(progress.weekRecords)) {
    weekRecords[Number(key)] = { ...rec };
  }
  return {
    ...progress,
    weekRecords,
    unlockedFoods: [...progress.unlockedFoods],
    soldCounts: { ...progress.soldCounts },
  };
}

/** 将星级值钳位至合法 StarRating */
function normalizeStarRating(value: unknown): StarRating {
  const num = typeof value === 'number' && Number.isFinite(value) ? Math.floor(value) : 0;
  if (num >= 3) return 3;
  if (num === 2) return 2;
  if (num === 1) return 1;
  return 0;
}

/** 归一化非负整数 */
function normalizeNonNegativeInt(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

/** 计算所有通关周最高星级之和 */
export function calculateTotalStars(weekRecords: Record<number, WeekRecord>): number {
  let total = 0;
  for (const rec of Object.values(weekRecords)) {
    if (rec.cleared) {
      total += rec.bestStars;
    }
  }
  return total;
}

/** 将未知/老版本/可能损坏的存档对象安全规范化为 PlayerProgress */
export function sanitizeProgress(raw: unknown): PlayerProgress {
  const defaults = createDefaultProgress();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  const obj = raw as Record<string, unknown>;
  const weekRecords: Record<number, WeekRecord> = {};

  if (obj.weekRecords && typeof obj.weekRecords === 'object') {
    for (const [key, value] of Object.entries(obj.weekRecords as Record<string, unknown>)) {
      const week = Number(key);
      if (!Number.isInteger(week) || week < 1 || week > 20) continue;
      if (!value || typeof value !== 'object') continue;
      const rec = value as Record<string, unknown>;
      const bestStars = normalizeStarRating(rec.bestStars);
      const cleared = Boolean(rec.cleared) && bestStars >= 1;
      const clearCount = normalizeNonNegativeInt(rec.clearCount);
      const lastClearedAt =
        typeof rec.lastClearedAt === 'number' && Number.isFinite(rec.lastClearedAt)
          ? rec.lastClearedAt
          : undefined;

      weekRecords[week] = {
        week,
        cleared,
        bestStars: cleared ? bestStars : 0,
        bestScore: normalizeNonNegativeInt(rec.bestScore),
        clearCount: cleared ? Math.max(1, clearCount) : clearCount,
        ...(lastClearedAt !== undefined ? { lastClearedAt } : {}),
      };
    }
  }

  const unlockedSet = new Set<FoodId>();
  if (Array.isArray(obj.unlockedFoods)) {
    for (const item of obj.unlockedFoods) {
      if (typeof item === 'string' && VALID_FOOD_ID_SET.has(item)) {
        unlockedSet.add(item as FoodId);
      }
    }
  }

  const soldCounts: Partial<Record<FoodId, number>> = {};
  if (obj.soldCounts && typeof obj.soldCounts === 'object') {
    for (const [foodKey, countVal] of Object.entries(obj.soldCounts as Record<string, unknown>)) {
      if (!VALID_FOOD_ID_SET.has(foodKey)) continue;
      const count = normalizeNonNegativeInt(countVal);
      if (count > 0) {
        soldCounts[foodKey as FoodId] = count;
      }
    }
  }

  // 严格根据各周最高星数重算累计星数与摊位等级（纯按 0/5/12/20/30 星解耦）
  const totalStars = calculateTotalStars(weekRecords);
  const currentStallLevel: StallLevel = getStallLevelByStars(totalStars);

  return {
    version: PROGRESS_VERSION,
    totalStars,
    currentStallLevel,
    weekRecords,
    unlockedFoods: Array.from(unlockedSet),
    soldCounts,
    soundEnabled: typeof obj.soundEnabled === 'boolean' ? obj.soundEnabled : defaults.soundEnabled,
    musicEnabled: typeof obj.musicEnabled === 'boolean' ? obj.musicEnabled : defaults.musicEnabled,
    tutorialSeen: typeof obj.tutorialSeen === 'boolean' ? obj.tutorialSeen : defaults.tutorialSeen,
  };
}

/** 将音效/音乐开关同步至全局 soundEngine */
export function syncAudioWithProgress(progress: PlayerProgress): void {
  soundEngine.setMuted(!progress.soundEnabled);
  soundEngine.setMusicEnabled(progress.musicEnabled);
}

/** 通知所有订阅者存档已变化 */
function emitChange(next: PlayerProgress): void {
  cachedSnapshot = next;
  memoryFallback = next;
  for (const listener of listeners) {
    listener();
  }
}

/** 从 localStorage 读取并校验存档 */
export function loadProgress(): PlayerProgress {
  const storage = getStorage();
  if (!storage) {
    return memoryFallback ? cloneProgress(memoryFallback) : createDefaultProgress();
  }

  try {
    const rawText = storage.getItem(PROGRESS_STORAGE_KEY);
    if (!rawText) {
      return createDefaultProgress();
    }
    const parsed: unknown = JSON.parse(rawText);
    return sanitizeProgress(parsed);
  } catch {
    return createDefaultProgress();
  }
}

/** 持久化保存存档至 localStorage 并广播更新 */
export function saveProgress(progress: PlayerProgress): PlayerProgress {
  const normalized = sanitizeProgress(progress);
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // 存储配额满或被禁用时仍保留内存态，不中断游戏体验
    }
  }
  emitChange(normalized);
  return cloneProgress(normalized);
}

/** 读取当前内存快照（供 useSyncExternalStore 使用） */
export function getProgressSnapshot(): PlayerProgress {
  if (!cachedSnapshot) {
    cachedSnapshot = loadProgress();
    memoryFallback = cachedSnapshot;
  }
  return cachedSnapshot;
}

/** 订阅进度变化 */
export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * 更新某周通关记录，并返回是否触发了摊位星级升级与新解锁美食列表。
 * - 累计总星数始终为各周最高星级之和（不会因重复游玩刷出虚高星数）。
 * - 摊位等级纯按 0 / 5 / 12 / 20 / 30 累计星数计算，与当前周数彻底解耦。
 */
export function recordWeekClear(input: RecordWeekClearInput): RecordClearResult {
  const prev = getProgressSnapshot();
  const previousStallLevel = getStallLevelByStars(prev.totalStars);
  const safeWeek = Math.max(1, Math.min(20, Math.floor(input.week)));
  const safeStars: 1 | 2 | 3 = input.stars >= 3 ? 3 : input.stars === 2 ? 2 : 1;
  const safeScore = normalizeNonNegativeInt(input.score);
  const clearedAt =
    typeof input.clearedAt === 'number' && Number.isFinite(input.clearedAt)
      ? input.clearedAt
      : Date.now();

  const prevRecord = prev.weekRecords[safeWeek];
  const prevBestStars = prevRecord?.cleared ? prevRecord.bestStars : 0;
  const prevBestScore = prevRecord?.bestScore ?? 0;

  const bestStars: StarRating = Math.max(prevBestStars, safeStars) as StarRating;
  const bestScore = Math.max(prevBestScore, safeScore);
  const isNewBestStars = bestStars > prevBestStars;
  const isNewBestScore = bestScore > prevBestScore;
  const starsGained = bestStars - prevBestStars;

  const nextWeekRecords: Record<number, WeekRecord> = {
    ...prev.weekRecords,
    [safeWeek]: {
      week: safeWeek,
      cleared: true,
      bestStars,
      bestScore,
      clearCount: (prevRecord?.clearCount ?? 0) + 1,
      lastClearedAt: clearedAt,
    },
  };

  // 计算新解锁美食（去重，仅记录本次真正新增的菜品）
  const unlockedSet = new Set<FoodId>(prev.unlockedFoods);
  const candidateFoods: FoodId[] =
    input.unlockFoods !== undefined
      ? input.unlockFoods
      : getFoodsUnlockedAtWeek(safeWeek).map((food) => food.id);
  const newlyUnlockedFoods: FoodId[] = [];

  for (const foodId of candidateFoods) {
    if (!VALID_FOOD_ID_SET.has(foodId)) continue;
    if (!unlockedSet.has(foodId)) {
      unlockedSet.add(foodId);
      newlyUnlockedFoods.push(foodId);
    }
  }

  // 累加本局各菜品售出份数
  const nextSoldCounts: Partial<Record<FoodId, number>> = { ...prev.soldCounts };
  if (input.servedCountsByFood) {
    for (const [foodKey, deltaVal] of Object.entries(input.servedCountsByFood)) {
      if (!VALID_FOOD_ID_SET.has(foodKey)) continue;
      const delta = normalizeNonNegativeInt(deltaVal);
      if (delta <= 0) continue;
      const foodId = foodKey as FoodId;
      nextSoldCounts[foodId] = (nextSoldCounts[foodId] ?? 0) + delta;
    }
  }

  const totalStars = calculateTotalStars(nextWeekRecords);
  const newStallLevel = getStallLevelByStars(totalStars);
  const stallUpgraded = newStallLevel > previousStallLevel;

  const saved = saveProgress({
    ...prev,
    version: PROGRESS_VERSION,
    totalStars,
    currentStallLevel: newStallLevel,
    weekRecords: nextWeekRecords,
    unlockedFoods: Array.from(unlockedSet),
    soldCounts: nextSoldCounts,
  });

  return {
    progress: saved,
    previousStallLevel,
    newStallLevel,
    stallUpgraded,
    newlyUnlockedFoods,
    isNewBestScore,
    isNewBestStars,
    starsGained,
  };
}

/** 设置音效开关并同步至 soundEngine */
export function setSoundEnabled(enabled: boolean): PlayerProgress {
  const prev = getProgressSnapshot();
  const saved = saveProgress({
    ...prev,
    soundEnabled: enabled,
  });
  soundEngine.setMuted(!enabled);
  return saved;
}

/** 切换音效开关并同步至 soundEngine */
export function toggleSoundEnabled(): PlayerProgress {
  const prev = getProgressSnapshot();
  return setSoundEnabled(!prev.soundEnabled);
}

/** 预留：设置背景音乐开关并同步至 soundEngine */
export function setMusicEnabled(enabled: boolean): PlayerProgress {
  const prev = getProgressSnapshot();
  const saved = saveProgress({
    ...prev,
    musicEnabled: enabled,
  });
  soundEngine.setMusicEnabled(enabled);
  return saved;
}

/** 标记教学提示是否已查看 */
export function setTutorialSeen(seen = true): PlayerProgress {
  const prev = getProgressSnapshot();
  return saveProgress({
    ...prev,
    tutorialSeen: seen,
  });
}

/** 重置全部本地进度（可选择是否保留音频偏好） */
export function resetProgress(options?: { preserveAudio?: boolean }): PlayerProgress {
  const prev = getProgressSnapshot();
  const base = createDefaultProgress();
  if (options?.preserveAudio) {
    base.soundEnabled = prev.soundEnabled;
    base.musicEnabled = prev.musicEnabled;
  }

  const storage = getStorage();
  if (storage) {
    try {
      storage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // 忽略异常
    }
  }

  const saved = saveProgress(base);
  syncAudioWithProgress(saved);
  return saved;
}

/** 获取指定周数的存档记录 */
export function getWeekRecord(progress: PlayerProgress, week: number): WeekRecord | undefined {
  return progress.weekRecords[week];
}

/**
 * 判断指定周数是否已解锁：
 * - 有效周数范围限定为 1~20；
 * - 第 1 周默认解锁；
 * - 第 N 周（2 <= N <= 20）需要第 N-1 周至少获得 1 星通关后才能开启。
 */
export function isWeekUnlocked(progress: PlayerProgress, week: number): boolean {
  if (!Number.isInteger(week) || week < 1 || week > 20) return false;
  if (week === 1) return true;
  const prevRecord = progress.weekRecords[week - 1];
  return Boolean(prevRecord?.cleared && prevRecord.bestStars >= 1);
}

/** 计算当前最推荐出摊的周数（首个未通关周；若全通则返回最后一个开放周） */
export function getRecommendedWeek(progress: PlayerProgress, maxImplementedWeek = 20): number {
  const safeMax = Math.max(1, Math.min(20, Math.floor(maxImplementedWeek)));
  for (let week = 1; week <= safeMax; week += 1) {
    if (!progress.weekRecords[week]?.cleared) {
      return week;
    }
  }
  return safeMax;
}

/** 计算当前累计总售出份数 */
export function getTotalSoldCount(progress: PlayerProgress): number {
  let total = 0;
  for (const val of Object.values(progress.soldCounts)) {
    if (typeof val === 'number' && val > 0) {
      total += val;
    }
  }
  return total;
}

/** 获取销量最高的已实装招牌菜（按售出份数降序，同分按 IMPLEMENTED_FOOD_IDS 顺序稳定排序） */
export function getTopSoldFoods(
  progress: PlayerProgress,
  limit = 3
): { foodId: FoodId; count: number }[] {
  const safeLimit = Number.isFinite(limit) ? Math.floor(limit) : 3;
  if (safeLimit <= 0) return [];

  const entries: { foodId: FoodId; count: number; order: number }[] = [];
  for (let idx = 0; idx < IMPLEMENTED_FOOD_IDS.length; idx += 1) {
    const foodId = IMPLEMENTED_FOOD_IDS[idx];
    const rawCount = progress.soldCounts[foodId];
    const count =
      typeof rawCount === 'number' && Number.isFinite(rawCount)
        ? Math.floor(rawCount)
        : 0;
    if (count > 0) {
      entries.push({ foodId, count, order: idx });
    }
  }

  entries.sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.order - b.order;
  });

  return entries.slice(0, safeLimit).map(({ foodId, count }) => ({
    foodId,
    count,
  }));
}

/** React Hook：响应式读取本地存档与操作方法 */
export function useProgressStore() {
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    createDefaultProgress
  );

  return {
    progress,
    recordWeekClear,
    setSoundEnabled,
    toggleSoundEnabled,
    setMusicEnabled,
    setTutorialSeen,
    resetProgress,
  };
}
