import { useMemo, useRef, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { IMPLEMENTED_FOODS_LIST } from '../data/foodsMeta';
import { MAX_STALL_STARS, getStallProgressInfo } from '../data/stallLevels';
import { getRecommendedWeek, getWeekRecord, isWeekUnlocked } from '../store/progressStore';
import type { PlayerProgress, StarRating, WeekPhase } from '../types/game';
import { StallBackdrop } from './StallBackdrop';

/** 主界面单周选关摘要 */
export interface HomeWeekSummary {
  week: number;
  title: string;
  subtitle?: string;
  highlightTag?: string;
  implemented?: boolean;
  maxStars?: number;
}

/** HomeView 对外 Props 接口 */
export interface HomeViewProps {
  progress: PlayerProgress;
  /** 可选：由 weeksConfig 注入的关卡展示信息，缺省使用第一阶段精调默认文案 */
  weeks?: HomeWeekSummary[];
  /** 可选：初始选中的周数 */
  initialSelectedWeek?: number;
  /** 点击开始出摊 */
  onStartWeek: (week: number) => void;
  /** 打开美食图鉴 */
  onOpenCodex: () => void;
  /** 可选：打开营业战报分享卡 */
  onOpenShareCard?: () => void;
  /** 切换音效开关 */
  onToggleSound: () => void;
  /** 确认重置进度 */
  onResetProgress: () => void;
  /** 是否强制顺序解锁前一周（默认 true：前一周至少 1 星通关后才解锁下一周） */
  requireSequentialUnlock?: boolean;
  className?: string;
}

const DEFAULT_IMPLEMENTED_WEEKS: readonly HomeWeekSummary[] = [
  {
    week: 1,
    title: '第1周：初出茅庐',
    subtitle: '小三轮试摊 · 5格空盘全开教学',
    highlightTag: '新手友好',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 2,
    title: '第2周：熟客回头',
    subtitle: '解锁临时加盘 · 三层错位翻找',
    highlightTag: '临时加盘',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 3,
    title: '第3周：外卖爆单',
    subtitle: '赶时间外卖小哥登场 · 18秒准时彩蛋',
    highlightTag: '外卖小哥',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 4,
    title: '第4周：热锅颠勺',
    subtitle: '3客并行出餐 · 解锁颠勺洗牌',
    highlightTag: '颠勺洗牌',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 5,
    title: '第5周：土豆飘香',
    subtitle: '6层立体叠放 · 狼牙土豆上新',
    highlightTag: '6层叠放',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 6,
    title: '第6周：大胃王驾到',
    subtitle: '深夜大胃王登场 · 4~5样大餐狂点',
    highlightTag: '大胃王',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 7,
    title: '第7周：吆喝叫号',
    subtitle: '解锁吆喝叫号 · 主动制造连锁解套',
    highlightTag: '吆喝叫号',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 8,
    title: '第8周：铁板焦香',
    subtitle: '7层高密度叠放 · 烤淀粉肠爆火',
    highlightTag: '7层挑战',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 9,
    title: '第9周：暖汤关东煮',
    subtitle: '8层深夜大考 · 暖汤关东煮上新',
    highlightTag: '8层深叠',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 10,
    title: '第10周：探店博主',
    subtitle: '探店博主①②③顺序打卡 · 酸梅汤解锁',
    highlightTag: '美食博主',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 11,
    title: '第11周：蒜香烤茄子',
    subtitle: '8层叠放升级 · 烤茄子上新冲星',
    highlightTag: '烤茄子',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 12,
    title: '第12周：爆汁生煎包',
    subtitle: '9层错落翻找 · 生煎包爆汤登场',
    highlightTag: '生煎包',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 13,
    title: '第13周：锅气炒河粉',
    subtitle: '20种菜品同台 · 猛火锅气炒河粉',
    highlightTag: '炒河粉',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 14,
    title: '第14周：微醺拼单客',
    subtitle: '微醺拼单大哥登场 · 吃完追单 +140',
    highlightTag: '微醺大哥',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 15,
    title: '第15周：脆爽拍黄瓜',
    subtitle: '10层深叠博弈 · 清脆拍黄瓜上新',
    highlightTag: '10层深叠',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 16,
    title: '第16周：酥脆锅包肉',
    subtitle: '全类食客齐聚 · 酸甜锅包肉登场',
    highlightTag: '锅包肉',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 17,
    title: '第17周：卤味全图鉴',
    subtitle: '卤鸭脖上线 · 24道夜市图鉴集齐',
    highlightTag: '全24道菜',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 18,
    title: '第18周：排号不夜城',
    subtitle: '11层极限叠放 · 三位微醺大哥齐发',
    highlightTag: '11层叠放',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 19,
    title: '第19周：食神前夜祭',
    subtitle: '107份食材大考 · 四大特殊客满编',
    highlightTag: '百份食材',
    implemented: true,
    maxStars: 3,
  },
  {
    week: 20,
    title: '第20周：夜市嘉年华',
    subtitle: '全城夜市收官大考 · 37位食客爆单',
    highlightTag: '终极收官',
    implemented: true,
    maxStars: 3,
  },
] as const;

interface PhaseGroupMeta {
  key: WeekPhase;
  label: string;
  shortLabel: string;
  minWeek: number;
  maxWeek: number;
  desc: string;
}

const WEEK_PHASE_GROUPS: readonly PhaseGroupMeta[] = [
  {
    key: 'novice',
    label: '新手出摊',
    shortLabel: 'W1~4 新手',
    minWeek: 1,
    maxWeek: 4,
    desc: '开摊上手 · 认识空盘连锁与基础工具',
  },
  {
    key: 'steady',
    label: '站稳脚跟',
    shortLabel: 'W5~8 站稳',
    minWeek: 5,
    maxWeek: 8,
    desc: '大胃王与吆喝叫号登场 · 6~7层深叠周转',
  },
  {
    key: 'rising',
    label: '人气攀升',
    shortLabel: 'W9~12 攀升',
    minWeek: 9,
    maxWeek: 12,
    desc: '探店博主顺序打卡 · 8~9层预判解套',
  },
  {
    key: 'hot',
    label: '火爆排号',
    shortLabel: 'W13~16 排号',
    minWeek: 13,
    maxWeek: 16,
    desc: '微醺拼单大哥追单 +140 · 群客同台',
  },
  {
    key: 'peak',
    label: '巅峰大排档',
    shortLabel: 'W17~20 巅峰',
    minWeek: 17,
    maxWeek: 20,
    desc: '24道菜全图鉴集齐 · 11层嘉年华收官大考',
  },
] as const;

function getPhaseForWeek(week: number): WeekPhase {
  if (week <= 4) return 'novice';
  if (week <= 8) return 'steady';
  if (week <= 12) return 'rising';
  if (week <= 16) return 'hot';
  return 'peak';
}

const HOME_VIEW_STYLES = `
.nm-home-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #14182b 0%, #171c33 52%, #111526 100%);
}

.nm-home-header {
  flex: 0 0 auto;
  position: relative;
  box-shadow: 0 10px 26px rgba(6, 9, 20, 0.48);
  z-index: 2;
}

.nm-home-header-inner {
  position: relative;
  z-index: 2;
  padding: 16px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nm-home-brand-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.nm-home-title {
  margin: 0;
  font-size: 25px;
  line-height: 1.15;
  font-weight: 900;
  letter-spacing: 1px;
  color: #fff6dc;
  text-shadow:
    0 2px 0 #4d2514,
    0 0 18px rgba(255, 183, 77, 0.62);
}

.nm-home-subtitle {
  display: inline-block;
  margin: 5px 0 0;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(14, 17, 32, 0.72);
  border: 1px solid rgba(255, 240, 214, 0.14);
  font-size: 11px;
  color: rgba(255, 240, 214, 0.92);
  letter-spacing: 0.4px;
  backdrop-filter: blur(4px);
}

.nm-home-star-pill {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(14, 17, 32, 0.72);
  border: 1px solid rgba(255, 213, 79, 0.45);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28);
  font-size: 12px;
  font-weight: 800;
  color: var(--nm-warm-gold);
  backdrop-filter: blur(6px);
}

.nm-home-stall-card {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(14, 18, 34, 0.76);
  border: 1px solid rgba(255, 213, 79, 0.28);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.nm-home-stall-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.nm-home-stall-name-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.nm-home-lv-badge {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  box-shadow: 0 2px 8px rgba(255, 183, 77, 0.35);
}

.nm-home-stall-name {
  font-size: 14px;
  font-weight: 800;
  color: var(--nm-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nm-home-stall-progress-label {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-warm-amber);
}

.nm-home-progress-track {
  position: relative;
  height: 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
}

.nm-home-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a3d 0%, #ffb74d 55%, #ffd54f 100%);
  box-shadow: 0 0 10px rgba(255, 213, 79, 0.55);
  transition: width 360ms cubic-bezier(0.22, 1, 0.36, 1);
}

.nm-home-progress-fill--max {
  background: linear-gradient(90deg, #ff8a3d 0%, #ffd54f 48%, #ff7ea8 100%);
  box-shadow: 0 0 14px rgba(255, 213, 79, 0.8);
}

.nm-home-max-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 900;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe57f, #ffb74d);
  box-shadow: 0 0 10px rgba(255, 213, 79, 0.48);
}

.nm-home-stall-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-home-stall-hint strong {
  color: var(--nm-warm-gold);
}

.nm-home-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 12px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 183, 77, 0.3) transparent;
}

.nm-home-phase-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.nm-home-phase-nav::-webkit-scrollbar {
  display: none;
}

.nm-home-phase-pill {
  flex: 0 0 auto;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: rgba(30, 36, 61, 0.85);
  color: var(--nm-text-secondary);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  transition: all 140ms ease;
}

.nm-home-phase-pill--active {
  border-color: rgba(255, 213, 79, 0.72);
  background: rgba(255, 183, 77, 0.22);
  color: #ffe8a3;
  box-shadow: 0 2px 10px rgba(255, 183, 77, 0.22);
}

.nm-home-phase-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-home-phase-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 248, 235, 0.08);
}

.nm-home-phase-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.nm-home-phase-badge {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
}

.nm-home-phase-name {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--nm-text-primary);
  white-space: nowrap;
}

.nm-home-phase-desc {
  font-size: 10.5px;
  color: var(--nm-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.nm-home-body::-webkit-scrollbar {
  width: 4px;
}

.nm-home-body::-webkit-scrollbar-thumb {
  background: rgba(255, 183, 77, 0.32);
  border-radius: 999px;
}

.nm-home-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.nm-home-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--nm-text-primary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.nm-home-section-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--nm-warm-amber);
  box-shadow: 0 0 8px var(--nm-warm-amber);
}

.nm-home-section-meta {
  font-size: 11px;
  color: var(--nm-text-muted);
}

.nm-home-week-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.nm-home-week-card {
  width: 100%;
  text-align: left;
  padding: 11px 12px;
  border-radius: 15px;
  border: 1.5px solid rgba(255, 198, 102, 0.28);
  background: linear-gradient(135deg, rgba(40, 48, 82, 0.96), rgba(28, 35, 62, 0.96));
  box-shadow: 0 6px 16px rgba(6, 9, 20, 0.36);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 150ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.nm-home-week-card:active {
  transform: scale(0.985);
}

.nm-home-week-card--cleared {
  border-color: rgba(255, 213, 79, 0.4);
  background: linear-gradient(135deg, rgba(46, 56, 84, 0.96), rgba(30, 40, 66, 0.96));
}

.nm-home-week-card--selected {
  border-color: #ffd54f;
  background: linear-gradient(135deg, rgba(64, 52, 76, 0.98), rgba(38, 42, 74, 0.98));
  box-shadow:
    0 0 0 2px rgba(255, 213, 79, 0.38),
    0 10px 24px rgba(255, 138, 61, 0.28);
}

.nm-home-week-card--locked {
  opacity: 0.52;
  filter: grayscale(0.45);
  border-color: rgba(255, 248, 235, 0.12);
  background: linear-gradient(135deg, rgba(28, 33, 54, 0.92), rgba(21, 25, 42, 0.92));
  cursor: not-allowed;
}

.nm-home-week-num {
  flex: 0 0 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(145deg, rgba(255, 193, 79, 0.38), rgba(255, 126, 71, 0.3));
  border: 1.5px solid rgba(255, 213, 79, 0.78);
  box-shadow:
    0 3px 10px rgba(255, 183, 77, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff2c2;
  font-weight: 900;
  line-height: 1;
}

.nm-home-week-card--cleared .nm-home-week-num {
  background: linear-gradient(145deg, rgba(255, 213, 79, 0.44), rgba(92, 230, 154, 0.24));
  border-color: rgba(255, 224, 130, 0.85);
  color: #fff7d6;
}

.nm-home-week-card--selected .nm-home-week-num {
  background: linear-gradient(145deg, #ffd54f, #ff8a3d);
  border-color: #fff3c4;
  color: #2b1608;
  box-shadow: 0 4px 14px rgba(255, 183, 77, 0.48);
}

.nm-home-week-card--locked .nm-home-week-num {
  background: rgba(140, 150, 185, 0.12);
  border-color: rgba(140, 150, 185, 0.24);
  box-shadow: none;
  color: #8a92b8;
}

.nm-home-week-num small {
  font-size: 9px;
  font-weight: 700;
  opacity: 0.85;
  margin-bottom: 1px;
}

.nm-home-week-num span {
  font-size: 16px;
}

.nm-home-week-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.nm-home-week-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.nm-home-week-title {
  font-size: 14px;
  font-weight: 800;
  color: var(--nm-text-primary);
}

.nm-home-tag {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  color: #7eeaf7;
  background: rgba(77, 208, 225, 0.14);
  border: 1px solid rgba(77, 208, 225, 0.32);
}

.nm-home-tag--rec {
  color: #ff9bb0;
  background: rgba(255, 94, 126, 0.16);
  border-color: rgba(255, 94, 126, 0.36);
}

.nm-home-tag--selected {
  color: #2b1608;
  font-weight: 900;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  border-color: #fff3c4;
}

.nm-home-week-sub {
  font-size: 11px;
  line-height: 1.35;
  color: var(--nm-text-secondary);
}

.nm-home-week-score {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.nm-home-stars-row {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  font-size: 14px;
  line-height: 1;
}

.nm-home-star--on {
  color: #ffd54f;
  text-shadow: 0 0 8px rgba(255, 213, 79, 0.55);
}

.nm-home-star--off {
  color: rgba(255, 255, 255, 0.2);
}

.nm-home-best-score {
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-text-muted);
}

.nm-home-best-score--cleared {
  color: var(--nm-neon-green);
}

.nm-home-footer {
  flex: 0 0 auto;
  padding: 10px 14px 12px;
  background: linear-gradient(180deg, rgba(17, 21, 38, 0.85), rgba(13, 16, 30, 0.98));
  border-top: 1px solid rgba(255, 248, 235, 0.1);
  display: flex;
  flex-direction: column;
  gap: 9px;
  z-index: 3;
}

.nm-home-cta {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff9f43 0%, #ff6b4a 58%, #ff5e7e 100%);
  color: #fff9f0;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 0.8px;
  box-shadow:
    0 5px 0 #a3322a,
    0 10px 24px rgba(255, 94, 126, 0.34);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.nm-home-cta:active {
  transform: translateY(2px);
  box-shadow:
    0 3px 0 #a3322a,
    0 6px 14px rgba(255, 94, 126, 0.28);
}

.nm-home-cta-sub {
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
}

.nm-home-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.nm-home-action-btn {
  height: 36px;
  min-width: 0;
  padding: 0 8px;
  border-radius: 11px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: rgba(40, 48, 82, 0.72);
  color: var(--nm-text-primary);
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  overflow: hidden;
  transition: transform 120ms ease, background 160ms ease;
}

.nm-home-action-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.nm-home-action-btn:active:not(:disabled) {
  transform: scale(0.96);
}

.nm-home-action-btn--codex {
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.2), rgba(40, 48, 82, 0.9));
  border-color: rgba(77, 208, 225, 0.36);
}

.nm-home-action-btn--share {
  background: linear-gradient(135deg, rgba(255, 183, 77, 0.22), rgba(255, 94, 126, 0.16));
  border-color: rgba(255, 213, 79, 0.42);
  color: #ffe8a3;
}

.nm-home-action-btn--muted {
  color: var(--nm-text-muted);
  background: rgba(26, 30, 50, 0.8);
}

.nm-home-action-btn--reset {
  color: #ffb0b8;
  border-color: rgba(255, 91, 107, 0.24);
}

.nm-home-codex-pill {
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  color: #102530;
  background: var(--nm-neon-cyan);
}

.nm-home-confirm-overlay {
  position: fixed;
  inset: 0;
  z-index: 1040;
  background: rgba(7, 9, 20, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.nm-home-confirm-card {
  width: 100%;
  max-width: 320px;
  padding: 18px 16px 16px;
  border-radius: 18px;
  background: linear-gradient(180deg, #252c4b 0%, #191e36 100%);
  border: 1px solid rgba(255, 91, 107, 0.38);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  text-align: center;
}

.nm-home-confirm-title {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  color: var(--nm-text-primary);
}

.nm-home-confirm-desc {
  margin: 8px 0 16px;
  font-size: 12px;
  line-height: 1.55;
  color: var(--nm-text-secondary);
}

.nm-home-confirm-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.nm-home-confirm-cancel {
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: var(--nm-text-primary);
  font-size: 13px;
  font-weight: 700;
}

.nm-home-confirm-danger {
  height: 40px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ff5b6b, #d93c4f);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(255, 91, 107, 0.35);
}
`;

/** 渲染 1~3 颗迷你星星 */
function MiniStars({ earned, max = 3 }: { earned: StarRating; max?: number }) {
  return (
    <span className="nm-home-stars-row" aria-label={`已获得 ${earned} 颗星，满分 ${max} 颗星`}>
      {Array.from({ length: max }).map((_, idx) => {
        const lit = idx < earned;
        return (
          <span
            key={idx}
            className={lit ? 'nm-home-star--on' : 'nm-home-star--off'}
            aria-hidden="true"
          >
            ★
          </span>
        );
      })}
    </span>
  );
}

/**
 * 9:16 竖屏主界面与选关页
 */
export function HomeView({
  progress,
  weeks,
  initialSelectedWeek,
  onStartWeek,
  onOpenCodex,
  onOpenShareCard,
  onToggleSound,
  onResetProgress,
  requireSequentialUnlock = true,
  className = '',
}: HomeViewProps) {
  const weekList = weeks && weeks.length > 0 ? weeks : DEFAULT_IMPLEMENTED_WEEKS;
  const maxImplementedWeek = weekList.reduce(
    (max, item) => (item.implemented !== false ? Math.max(max, item.week) : max),
    1
  );
  const recommendedWeek = getRecommendedWeek(progress, maxImplementedWeek);

  const [selectedWeek, setSelectedWeek] = useState<number>(
    initialSelectedWeek ?? recommendedWeek
  );
  const [activePhase, setActivePhase] = useState<WeekPhase>(
    () => getPhaseForWeek(initialSelectedWeek ?? recommendedWeek)
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const phaseSectionRefs = useRef<Partial<Record<WeekPhase, HTMLDivElement | null>>>({});

  const stallInfo = useMemo(
    () => getStallProgressInfo(progress.totalStars),
    [progress.totalStars]
  );

  const totalImplementedFoods = IMPLEMENTED_FOODS_LIST.length;
  const unlockedImplementedCount = useMemo(() => {
    const validIds = new Set<string>(IMPLEMENTED_FOODS_LIST.map((f) => f.id));
    return progress.unlockedFoods.filter((id) => validIds.has(id)).length;
  }, [progress.unlockedFoods]);

  const isWeekPlayable = (weekNum: number) => {
    if (!requireSequentialUnlock) return true;
    return isWeekUnlocked(progress, weekNum);
  };

  const effectiveSelectedWeek = weekList.some(
    (w) => w.week === selectedWeek && isWeekPlayable(w.week)
  )
    ? selectedWeek
    : recommendedWeek;

  const groupedPhases = useMemo(() => {
    return WEEK_PHASE_GROUPS.map((group) => ({
      ...group,
      weeks: weekList.filter(
        (w) => w.week >= group.minWeek && w.week <= group.maxWeek
      ),
    })).filter((group) => group.weeks.length > 0);
  }, [weekList]);

  const handleJumpToPhase = (phase: WeekPhase) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setActivePhase(phase);
    const el = phaseSectionRefs.current[phase];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectWeek = (weekNum: number) => {
    if (!isWeekPlayable(weekNum)) return;
    soundEngine.unlock();
    soundEngine.playClick();
    setSelectedWeek(weekNum);
    setActivePhase(getPhaseForWeek(weekNum));
  };

  const handleStartClick = () => {
    if (!isWeekPlayable(effectiveSelectedWeek)) return;
    soundEngine.unlock();
    soundEngine.playClick();
    onStartWeek(effectiveSelectedWeek);
  };

  const handleCodexClick = () => {
    soundEngine.unlock();
    soundEngine.playClick();
    onOpenCodex();
  };

  const handleSoundClick = () => {
    soundEngine.unlock();
    onToggleSound();
  };

  const handleConfirmReset = () => {
    soundEngine.unlock();
    soundEngine.playClick();
    setConfirmResetOpen(false);
    setSelectedWeek(1);
    setActivePhase('novice');
    onResetProgress();
  };

  const progressBarLabel = stallInfo.next
    ? `${stallInfo.totalStars}/${stallInfo.next.requiredStars} ★`
    : `${stallInfo.totalStars}/${MAX_STALL_STARS} ★`;

  return (
    <div className={`nm-home-root ${className}`.trim()}>
      <style>{HOME_VIEW_STYLES}</style>

      {/* 顶部区域：摊位场景背景 + 标题 + 摊位升级进度条 */}
      <header className="nm-home-header">
        <StallBackdrop level={stallInfo.current.level} mode="home">
          <div className="nm-home-header-inner">
            <div className="nm-home-brand-row">
              <div>
                <h1 className="nm-home-title">夜宵出摊啦！</h1>
                <p className="nm-home-subtitle">按单翻找 · 空盘连锁解套 · 冲星升大排档</p>
              </div>
              <div className="nm-home-star-pill" data-testid="home-total-stars">
                <span aria-hidden="true">★</span>
                <span>{progress.totalStars} 星</span>
              </div>
            </div>

            <div className="nm-home-stall-card">
              <div className="nm-home-stall-top">
                <div className="nm-home-stall-name-wrap">
                  <span className="nm-home-lv-badge">Lv.{stallInfo.current.level}</span>
                  <span className="nm-home-stall-name">{stallInfo.current.name}</span>
                </div>
                <span className="nm-home-stall-progress-label">{progressBarLabel}</span>
              </div>

              <div
                className="nm-home-progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={stallInfo.next?.requiredStars ?? MAX_STALL_STARS}
                aria-valuenow={stallInfo.totalStars}
                aria-label="摊位升级星数进度"
              >
                <div
                  className={[
                    'nm-home-progress-fill',
                    stallInfo.isMaxLevel ? 'nm-home-progress-fill--max' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ width: `${stallInfo.progressPercent}%` }}
                />
              </div>

              <div className="nm-home-stall-hint">
                {stallInfo.next ? (
                  <>
                    <span>
                      再攒 <strong>{stallInfo.starsToNext} ★</strong> 升级「{stallInfo.next.shortName}」
                    </span>
                    <span>{stallInfo.progressPercent}%</span>
                  </>
                ) : (
                  <>
                    <span className="nm-home-max-badge" data-testid="home-max-stall-badge">
                      🏆 满级 · 夜市食神大排档
                    </span>
                    <span>100%</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </StallBackdrop>
      </header>

      {/* 中部滚动区：5 大阶段快捷锚点 + W1~W20 选关卡片 */}
      <main className="nm-home-body">
        <section aria-label="出摊关卡列表">
          <div className="nm-home-section-head">
            <h2 className="nm-home-section-title">
              <span className="nm-home-section-dot" aria-hidden="true" />
              夜市出摊 · W1~W{maxImplementedWeek}
            </h2>
            <span className="nm-home-section-meta">
              共 {weekList.length} 周 · 满 {MAX_STALL_STARS} ★ 升网红大排档
            </span>
          </div>

          <nav
            className="nm-home-phase-nav"
            aria-label="出摊阶段快捷跳转"
            data-testid="home-phase-nav"
          >
            {groupedPhases.map((group) => (
              <button
                key={group.key}
                type="button"
                data-testid={`home-phase-tab-${group.key}`}
                className={[
                  'nm-home-phase-pill',
                  activePhase === group.key ? 'nm-home-phase-pill--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handleJumpToPhase(group.key)}
              >
                {group.shortLabel}
              </button>
            ))}
          </nav>

          <div className="nm-home-week-list" style={{ marginTop: 10 }}>
            {groupedPhases.map((group) => (
              <div
                key={group.key}
                ref={(node) => {
                  phaseSectionRefs.current[group.key] = node;
                }}
                className="nm-home-phase-group"
                data-testid={`home-phase-group-${group.key}`}
              >
                <div className="nm-home-phase-header">
                  <div className="nm-home-phase-title-wrap">
                    <span className="nm-home-phase-badge">
                      W{group.minWeek}~W{group.maxWeek}
                    </span>
                    <span className="nm-home-phase-name">{group.label}</span>
                  </div>
                  <span className="nm-home-phase-desc">{group.desc}</span>
                </div>

                {group.weeks.map((weekCfg) => {
                  const rec = getWeekRecord(progress, weekCfg.week);
                  const earnedStars: StarRating = rec?.cleared ? rec.bestStars : 0;
                  const bestScore = rec?.bestScore ?? 0;
                  const playable = isWeekPlayable(weekCfg.week);
                  const selected = effectiveSelectedWeek === weekCfg.week;
                  const isCleared = Boolean(rec?.cleared);
                  const isRecommended = weekCfg.week === recommendedWeek && !isCleared;

                  return (
                    <button
                      key={weekCfg.week}
                      type="button"
                      data-testid={`week-card-${weekCfg.week}`}
                      disabled={!playable}
                      onClick={() => handleSelectWeek(weekCfg.week)}
                      className={[
                        'nm-home-week-card',
                        isCleared ? 'nm-home-week-card--cleared' : '',
                        selected ? 'nm-home-week-card--selected' : '',
                        !playable ? 'nm-home-week-card--locked' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <div className="nm-home-week-num">
                        <small>WEEK</small>
                        <span>{weekCfg.week}</span>
                      </div>

                      <div className="nm-home-week-info">
                        <div className="nm-home-week-title-row">
                          <span className="nm-home-week-title">{weekCfg.title}</span>
                          {selected && (
                            <span className="nm-home-tag nm-home-tag--selected">已选中</span>
                          )}
                          {isRecommended ? (
                            <span className="nm-home-tag nm-home-tag--rec">推荐</span>
                          ) : weekCfg.highlightTag ? (
                            <span className="nm-home-tag">{weekCfg.highlightTag}</span>
                          ) : null}
                        </div>
                        <span className="nm-home-week-sub">
                          {!playable
                            ? `先通关第 ${weekCfg.week - 1} 周（≥1★）后解锁`
                            : (weekCfg.subtitle ?? '点击选中后开始出摊')}
                        </span>
                      </div>

                      <div className="nm-home-week-score">
                        <MiniStars earned={earnedStars} max={weekCfg.maxStars ?? 3} />
                        <span
                          className={[
                            'nm-home-best-score',
                            rec?.cleared ? 'nm-home-best-score--cleared' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          {!playable
                            ? '🔒 未解锁'
                            : rec?.cleared
                              ? `口碑 ${bestScore}`
                              : '待出摊'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 底部操作区 */}
      <footer className="nm-home-footer">
        <button
          type="button"
          className="nm-home-cta"
          data-testid="home-start-btn"
          onClick={handleStartClick}
        >
          <span>开始出摊</span>
          <span className="nm-home-cta-sub">第 {effectiveSelectedWeek} 周</span>
        </button>

        <div className="nm-home-actions">
          <button
            type="button"
            className="nm-home-action-btn nm-home-action-btn--codex"
            data-testid="home-codex-btn"
            onClick={handleCodexClick}
          >
            <span>美食图鉴</span>
            <span className="nm-home-codex-pill" data-testid="home-codex-count">
              {unlockedImplementedCount}/{totalImplementedFoods}
            </span>
          </button>

          <button
            type="button"
            className="nm-home-action-btn nm-home-action-btn--share"
            data-testid="home-share-btn"
            disabled={!onOpenShareCard}
            onClick={() => {
              if (!onOpenShareCard) return;
              soundEngine.unlock();
              soundEngine.playClick();
              onOpenShareCard();
            }}
          >
            <span aria-hidden="true">📸</span>
            <span>营业战报</span>
          </button>

          <button
            type="button"
            className={[
              'nm-home-action-btn',
              !progress.soundEnabled ? 'nm-home-action-btn--muted' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            data-testid="home-sound-btn"
            onClick={handleSoundClick}
            aria-pressed={progress.soundEnabled}
          >
            <span aria-hidden="true">{progress.soundEnabled ? '🔊' : '🔇'}</span>
            <span>{progress.soundEnabled ? '音效开' : '已静音'}</span>
          </button>

          <button
            type="button"
            className="nm-home-action-btn nm-home-action-btn--reset"
            data-testid="home-reset-btn"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClick();
              setConfirmResetOpen(true);
            }}
          >
            <span>重置进度</span>
          </button>
        </div>
      </footer>

      {/* 重置进度二次确认弹层 */}
      {confirmResetOpen && (
        <div
          className="nm-home-confirm-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nm-reset-confirm-title"
          onClick={() => setConfirmResetOpen(false)}
        >
          <div
            className="nm-home-confirm-card nm-anim-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="nm-reset-confirm-title" className="nm-home-confirm-title">
              确认清空全部出摊进度？
            </h3>
            <p className="nm-home-confirm-desc">
              各周星级、最高口碑、摊位升级进度以及已解锁的美食图鉴和售出份数都将被重置为初始状态，无法撤销。
            </p>
            <div className="nm-home-confirm-actions">
              <button
                type="button"
                className="nm-home-confirm-cancel"
                onClick={() => {
                  soundEngine.playClick();
                  setConfirmResetOpen(false);
                }}
              >
                先留着
              </button>
              <button
                type="button"
                className="nm-home-confirm-danger"
                data-testid="home-reset-confirm-btn"
                onClick={handleConfirmReset}
              >
                确认重置
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
