import type { StallLevel, StallLevelConfig } from '../types/game';

/**
 * 五大摊位升级阶段配置（严格对齐 GDD 6.1）
 * 解锁条件纯按累计获得星数判定：0 / 5 / 12 / 20 / 30，与当前周数彻底解耦。
 */
export const STALL_LEVELS: readonly StallLevelConfig[] = [
  {
    level: 1,
    requiredStars: 0,
    name: '街边小三轮推车',
    shortName: '小三轮推车',
    signboardText: '夜宵摊',
    atmosphereDesc: '昏黄单灯泡、手写硬纸板招牌、安静晚风与蝉鸣',
    themeColor: '#FFB74D',
    accentColor: '#8D6E63',
    visualImplemented: true,
  },
  {
    level: 2,
    requiredStars: 5,
    name: '折叠桌串灯小吃摊',
    shortName: '串灯小吃摊',
    signboardText: '热乎夜宵',
    atmosphereDesc: '暖黄钨丝小灯串、蓝色折叠桌与红色塑料凳，烟火气升起',
    themeColor: '#FFD54F',
    accentColor: '#4DD0E1',
    visualImplemented: true,
  },
  {
    level: 3,
    requiredStars: 12,
    name: '复古铁皮移动餐车',
    shortName: '移动餐车',
    signboardText: '深夜餐车',
    atmosphereDesc: '餐车亮灯窗、铁板飘出滋啦白烟粒子、路人逛夜市剪影',
    themeColor: '#FF8A3D',
    accentColor: '#5CE69A',
    visualImplemented: false,
  },
  {
    level: 4,
    requiredStars: 20,
    name: '霓虹招牌人气档口',
    shortName: '人气档口',
    signboardText: '爆单档口',
    atmosphereDesc: '赛博暖色中式霓虹灯牌、排队小围栏、人声鼎沸热闹氛围',
    themeColor: '#FF5E7E',
    accentColor: '#4DD0E1',
    visualImplemented: false,
  },
  {
    level: 5,
    requiredStars: 30,
    name: '全城爆火网红大排档',
    shortName: '网红大排档',
    signboardText: '夜市食神大排档',
    atmosphereDesc: '巨型发光大排档门头、满桌举杯氛围、庆典烟花与食神徽章',
    themeColor: '#FFD54F',
    accentColor: '#FF5E7E',
    visualImplemented: false,
  },
] as const;

/** 摊位满级所需累计星数 */
export const MAX_STALL_STARS = 30;

/** 根据累计星数计算当前摊位等级（纯按 0/5/12/20/30 判定，与周数解耦） */
export function getStallLevelByStars(totalStars: number): StallLevel {
  const safeStars = Math.max(0, Math.floor(totalStars));
  let matched: StallLevel = 1;
  for (const cfg of STALL_LEVELS) {
    if (safeStars >= cfg.requiredStars) {
      matched = cfg.level;
    }
  }
  return matched;
}

/** 按等级获取摊位配置 */
export function getStallConfig(level: StallLevel): StallLevelConfig {
  return STALL_LEVELS[level - 1];
}

/** 按累计星数直接获取当前摊位配置 */
export function getStallConfigByStars(totalStars: number): StallLevelConfig {
  return getStallConfig(getStallLevelByStars(totalStars));
}

/** 获取下一阶摊位配置；已满级时返回 null */
export function getNextStallConfig(level: StallLevel): StallLevelConfig | null {
  if (level >= 5) return null;
  return STALL_LEVELS[level];
}

export interface StallProgressInfo {
  current: StallLevelConfig;
  next: StallLevelConfig | null;
  totalStars: number;
  /** 距离下一级还差多少颗星（满级时为 0） */
  starsToNext: number;
  /** 当前阶段内进度百分比 (0~100，满级时为 100) */
  progressPercent: number;
  isMaxLevel: boolean;
}

/** 计算当前累计星数对应的摊位升级进度（供 HomeView / StallUpgradeModal 直接使用） */
export function getStallProgressInfo(totalStars: number): StallProgressInfo {
  const safeStars = Math.max(0, Math.floor(totalStars));
  const current = getStallConfigByStars(safeStars);
  const next = getNextStallConfig(current.level);

  if (!next) {
    return {
      current,
      next: null,
      totalStars: safeStars,
      starsToNext: 0,
      progressPercent: 100,
      isMaxLevel: true,
    };
  }

  const span = next.requiredStars - current.requiredStars;
  const gained = safeStars - current.requiredStars;
  const progressPercent =
    span > 0 ? Math.min(100, Math.max(0, Math.round((gained / span) * 100))) : 100;

  return {
    current,
    next,
    totalStars: safeStars,
    starsToNext: Math.max(0, next.requiredStars - safeStars),
    progressPercent,
    isMaxLevel: false,
  };
}
