import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { getCustomerStandeeImage } from '../assets/foods/stallsAndAvatars';
import { soundEngine } from '../audio/soundEngine';
import { getFoodMeta } from '../data/foodsMeta';
import {
  TILE_VISUAL_SIZE,
  UNUSED_TOOL_BONUS,
  calcUnusedToolBonus,
  canUseTool,
  createGameStateFromLevel,
  findTargetCustomerForFood,
  gameReducer,
  generateWeekLevel,
  getDeliveryRemainingMs,
  getRemainingCustomerCount,
  isActiveTimedDelivery,
  isBoardPointOnTile,
} from '../engine';
import type {
  CustomerMood,
  CustomerOrder,
  FoodTile,
  GameState,
  GeneratedLevel,
  StallLevel,
} from '../types/game';
import { CustomerAvatar } from './CustomerAvatar';
import {
  FlyingFoodLayer,
  type FlyingFoodLayerHandle,
  type Point2D,
} from './FlyingFoodLayer';
import { FoodSticker } from './FoodSticker';
import { StallBackdrop } from './StallBackdrop';

export interface GameBoardViewProps {
  week: number;
  /** 每次重开时自增，确保完整重置本关状态与动效 */
  sessionKey: number;
  stallLevel: StallLevel;
  soundEnabled: boolean;
  tutorialSeen: boolean;
  onToggleSound: () => void;
  onDismissTutorial: () => void;
  onBackHome: () => void;
  onRestart: () => void;
  onGameWon: (state: GameState) => void;
  onGameFailed: (state: GameState) => void;
}

const BOARD_STYLES = `
.nm-gb-root {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #14182b;
}

/* ====== 顶部区（自适应吸收剩余空间，完整展现手绘摊位烟火气，消除中部上下空蓝边） ====== */
.nm-gb-top {
  flex: 1 1 auto;
  min-height: 196px;
  position: relative;
  z-index: 5;
  box-shadow: 0 6px 20px rgba(5, 8, 20, 0.52);
}

.nm-gb-top-inner {
  width: 100%;
  height: 100%;
  padding: 6px 8px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
}

.nm-gb-hud {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nm-gb-score-card {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px 5px;
  border-radius: 12px;
  background: rgba(12, 16, 30, 0.78);
  border: 1px solid rgba(255, 213, 79, 0.28);
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.nm-gb-score-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  line-height: 1;
}

.nm-gb-week-label {
  font-weight: 900;
  color: var(--nm-warm-gold);
  white-space: nowrap;
}

.nm-gb-score-num {
  font-weight: 800;
  color: var(--nm-text-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.nm-gb-score-est {
  color: var(--nm-neon-green);
  font-weight: 700;
  font-size: 9.5px;
  margin-left: 3px;
}

.nm-gb-preview-stars {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  font-size: 11px;
  line-height: 1;
}

.nm-gb-pstar-on {
  color: #ffd54f;
  text-shadow: 0 0 6px rgba(255, 213, 79, 0.7);
}

.nm-gb-pstar-off {
  color: rgba(255, 255, 255, 0.22);
}

.nm-gb-progress-wrap {
  position: relative;
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  overflow: visible;
}

.nm-gb-progress-est {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: repeating-linear-gradient(
    -45deg,
    rgba(255, 213, 79, 0.42),
    rgba(255, 213, 79, 0.42) 4px,
    rgba(92, 230, 154, 0.35) 4px,
    rgba(92, 230, 154, 0.35) 8px
  );
  transition: width 220ms ease;
}

.nm-gb-progress-live {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a3d 0%, #ffd54f 100%);
  box-shadow: 0 0 8px rgba(255, 213, 79, 0.55);
  transition: width 220ms ease;
}

.nm-gb-tick {
  position: absolute;
  top: -2px;
  width: 2px;
  height: 10px;
  border-radius: 2px;
  background: rgba(255, 248, 235, 0.85);
  transform: translateX(-50%);
}

.nm-gb-hud-right {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nm-gb-queue-pill {
  height: 28px;
  padding: 0 7px;
  border-radius: 999px;
  background: rgba(12, 16, 30, 0.78);
  border: 1px solid rgba(77, 208, 225, 0.42);
  color: #a9f4fc;
  font-size: 10px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
}

.nm-gb-icon-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid rgba(255, 248, 235, 0.2);
  background: rgba(12, 16, 30, 0.78);
  color: var(--nm-text-primary);
  font-size: 13px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 110ms ease;
}

.nm-gb-icon-btn:active {
  transform: scale(0.9);
}

/* 并排无框食客立绘舞台区（直接站在摊位前） */
.nm-gb-customers {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  gap: 8px;
  align-items: end;
  padding: 0 2px;
}

.nm-gb-customer-slot {
  position: relative;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  animation: nm-customer-enter 300ms cubic-bezier(0.22, 1.25, 0.36, 1) both;
}

.nm-gb-customer-slot--empty {
  animation: none;
  justify-content: center;
  padding-bottom: 18px;
}

.nm-gb-empty-pill {
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(14, 18, 34, 0.56);
  border: 1px dashed rgba(255, 248, 235, 0.24);
  color: rgba(255, 248, 235, 0.65);
  font-size: 11px;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

@keyframes nm-customer-enter {
  0% {
    opacity: 0;
    transform: translateY(16px) scale(0.92);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 漫画尖尾对话气泡 */
.nm-gb-comic-bubble-wrap {
  position: relative;
  z-index: 4;
  max-width: 96%;
  margin-bottom: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.nm-gb-comic-bubble {
  position: relative;
  padding: 5px 10px 6px;
  border-radius: 15px;
  background: #fffdf7;
  border: 2.2px solid #3a2318;
  box-shadow: 0 3px 0 #3a2318, 0 5px 12px rgba(6, 9, 22, 0.42);
  color: #3a2318;
  font-size: 10.5px;
  font-weight: 800;
  line-height: 1.26;
  text-align: center;
  max-width: 100%;
}

.nm-gb-comic-bubble--almost {
  background: #fff9e6;
  border-color: #6b3410;
  box-shadow: 0 3px 0 #6b3410, 0 0 12px rgba(255, 213, 79, 0.55);
}

.nm-gb-comic-bubble--delivery {
  background: #fff9dc;
  border-color: #3a2318;
  box-shadow: 0 3px 0 #3a2318, 0 0 14px rgba(255, 208, 38, 0.5);
}

.nm-gb-comic-text {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 漫画气泡尖尾巴（双层实心描边三角，清晰指向下方人物头部） */
.nm-gb-comic-tail-border {
  position: absolute;
  left: 50%;
  bottom: -10px;
  width: 0;
  height: 0;
  transform: translateX(-50%);
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 10px solid #3a2318;
  pointer-events: none;
}

.nm-gb-comic-tail-fill {
  position: absolute;
  left: 50%;
  bottom: -6.5px;
  width: 0;
  height: 0;
  transform: translateX(-50%);
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 8px solid #fffdf7;
  pointer-events: none;
}

.nm-gb-comic-bubble--almost .nm-gb-comic-tail-fill {
  border-top-color: #fff9e6;
}

.nm-gb-comic-bubble--delivery .nm-gb-comic-tail-fill {
  border-top-color: #fff9dc;
}

.nm-gb-bubble-badge {
  position: absolute;
  top: -10px;
  right: 8px;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 900;
  line-height: 1.35;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  border: 1.5px solid #3a2318;
  white-space: nowrap;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
}

.nm-gb-bubble-badge--delivery {
  background: #ffd026;
  color: #2b1608;
}

.nm-gb-bubble-badge--expired {
  background: #d9def0;
  color: #2c334d;
}

/* 人物立绘本体容器（紧贴档口台面底边站立） */
.nm-gb-standee-stage {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  height: clamp(128px, 19.5vh, 174px);
  flex: 0 0 auto;
}

.nm-gb-standee-img {
  height: 100%;
  width: auto;
  max-width: 96%;
  object-fit: contain;
  object-position: bottom center;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  filter: drop-shadow(0 6px 10px rgba(6, 9, 22, 0.62));
  transform-origin: bottom center;
}

@keyframes nm-standee-urgent {
  0%, 100% { transform: rotate(0deg) translateY(0); }
  25% { transform: rotate(-2.4deg) translateY(-1px); }
  75% { transform: rotate(2.4deg) translateY(-1px); }
}

@keyframes nm-standee-happy {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-4px) scale(1.03); }
}

.nm-gb-standee-img--urgent {
  animation: nm-standee-urgent 0.72s ease-in-out infinite;
}

.nm-gb-standee-img--happy {
  animation: nm-standee-happy 0.9s ease-in-out infinite;
}

/* 外卖小哥头盔侧 18 秒 SVG 倒计时进度环徽章 */
.nm-gb-delivery-ring-badge {
  position: absolute;
  top: 2px;
  right: max(4px, calc(50% - 76px));
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(14, 18, 34, 0.86);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 6;
}

.nm-gb-timer-ring {
  position: absolute;
  inset: 0;
  width: 42px;
  height: 42px;
  transform: rotate(-90deg);
  pointer-events: none;
}

.nm-gb-timer-num {
  position: relative;
  z-index: 2;
  font-size: 11px;
  font-weight: 900;
  color: #5ce69a;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.nm-gb-timer-num--warn {
  color: #ffd54f;
}

.nm-gb-timer-num--crit {
  color: #ff8a3d;
  animation: nm-pulse-fast 0.55s ease-in-out infinite alternate;
}

@keyframes nm-pulse-fast {
  from { transform: scale(0.95); }
  to { transform: scale(1.1); }
}

/* 顾客身上的贴身订单食物槽（直接叠放在人物胸腹前，无外框） */
.nm-gb-body-orders {
  position: absolute;
  left: 50%;
  bottom: 6px;
  transform: translateX(-50%);
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 3px 6px;
  border-radius: 14px;
  background: rgba(14, 18, 34, 0.56);
  border: 1px solid rgba(255, 248, 235, 0.22);
  box-shadow: 0 4px 12px rgba(5, 8, 20, 0.52);
  backdrop-filter: blur(4px);
}

.nm-gb-order-slot {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: rgba(255, 248, 235, 0.14);
  border: 1.5px dashed rgba(255, 248, 235, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 180ms ease, background 180ms ease;
}

.nm-gb-order-slot--done {
  border-style: solid;
  border-color: var(--nm-neon-green);
  background: rgba(92, 230, 154, 0.28);
  box-shadow: 0 0 10px rgba(92, 230, 154, 0.48);
}

.nm-gb-order-slot--compact {
  width: 35px;
  height: 35px;
}

.nm-gb-check-badge {
  position: absolute;
  right: -4px;
  bottom: -4px;
  width: 15px;
  height: 15px;
  border-radius: 999px;
  background: var(--nm-neon-green);
  color: #0e2418;
  font-size: 10px;
  font-weight: 900;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid #14182b;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);
}

/* ====== 中部区：边长取前后中间值，上下仅留极窄过渡边、无多余蓝色空白 ====== */
.nm-gb-mid {
  flex: 0 0 clamp(296px, 43.5%, 384px);
  min-height: 0;
  position: relative;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #171b2d;
  overflow: hidden;
}

.nm-gb-mat {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  /* 温润低饱和暖木亚麻桌布 + 顶部摊位灯光暖晕，呼应手绘夜市画风（GDD 7.1） */
  background:
    radial-gradient(ellipse 72% 28% at 50% 0%, rgba(255, 196, 108, 0.15) 0%, transparent 100%),
    repeating-linear-gradient(
      90deg,
      rgba(255, 236, 204, 0.028) 0px,
      rgba(255, 236, 204, 0.028) 2px,
      transparent 2px,
      transparent 22px
    ),
    radial-gradient(circle at 50% 46%, #493e44 0%, #352f3a 62%, #262535 100%);
  border: 1.5px solid rgba(255, 202, 124, 0.26);
  box-shadow:
    inset 0 8px 24px rgba(0, 0, 0, 0.44),
    inset 0 0 0 5px rgba(255, 244, 224, 0.032),
    0 6px 18px rgba(6, 9, 20, 0.4);
  overflow: hidden;
}

.nm-gb-board-layer {
  position: relative;
  flex: 0 0 auto;
}

.nm-gb-tile-wrap {
  position: absolute;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  touch-action: manipulation;
}

.nm-gb-tile-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

/* 上层移走后下层食材弹簧弹起亮灯动画 */
@keyframes nm-uncover-spring {
  0% {
    transform: scale(0.84);
    filter: brightness(0.6) saturate(0.75);
  }
  46% {
    transform: scale(1.16);
    filter: brightness(1.32) saturate(1.15) drop-shadow(0 0 12px rgba(255, 224, 130, 0.9));
  }
  74% {
    transform: scale(0.95);
    filter: brightness(1.1);
  }
  100% {
    transform: scale(1);
    filter: brightness(1);
  }
}

.nm-gb-tile--uncovered {
  animation: nm-uncover-spring 300ms cubic-bezier(0.22, 1.45, 0.36, 1) both;
}

@keyframes nm-blocked-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  55% { transform: translateX(4px); }
  80% { transform: translateX(-2px); }
}

.nm-gb-tile--blocked {
  animation: nm-blocked-shake 220ms ease-in-out both;
}

/* 落位果冻回弹（scale 1.2 → 0.92 → 1.0） */
@keyframes nm-jelly-land {
  0% { transform: scale(1); }
  30% { transform: scale(1.2); }
  65% { transform: scale(0.92); }
  100% { transform: scale(1); }
}

.nm-gb-jelly {
  animation: nm-jelly-land 260ms cubic-bezier(0.22, 1.4, 0.36, 1) both;
}

/* W1 极简教学气泡引导 */
.nm-gb-tutorial-pill {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 8px;
  margin: 0 auto;
  z-index: 900;
  width: fit-content;
  max-width: calc(100% - 16px);
  padding: 5px 8px 5px 10px;
  border-radius: 999px;
  background: rgba(14, 18, 34, 0.9);
  border: 1.5px solid rgba(255, 213, 79, 0.72);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55), 0 0 14px rgba(255, 183, 77, 0.25);
  color: #fff6dc;
  font-size: 10.5px;
  line-height: 1.3;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  pointer-events: auto;
  animation: nm-pop-in 240ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-tutorial-close {
  border: none;
  background: rgba(255, 255, 255, 0.14);
  color: #ffe082;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  padding: 0;
  font-size: 12px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* ====== 底部区：紧凑 5 空盘位 + 夜市绝活工具栏 ====== */
.nm-gb-bottom {
  flex: 0 0 auto;
  min-height: 0;
  padding: 8px 10px 10px;
  background: linear-gradient(180deg, #1b2038 0%, #111526 100%);
  border-top: 1.5px solid rgba(255, 183, 77, 0.28);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  z-index: 6;
}

.nm-gb-tray-section {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.nm-gb-tray-row {
  width: 100%;
  max-width: 316px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
  align-items: center;
}

.nm-gb-tray-slot {
  position: relative;
  aspect-ratio: 1 / 1;
  max-height: 58px;
  width: 100%;
  margin: 0 auto;
  padding: 2px;
  border-radius: 12px;
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 248, 235, 0.16) 0%, rgba(255, 248, 235, 0.05) 68%, rgba(12, 16, 30, 0.45) 100%);
  border: 2px solid rgba(255, 248, 235, 0.24);
  box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 180ms ease, box-shadow 180ms ease, background 180ms ease;
}

.nm-gb-tray-slot--occupied {
  border-color: rgba(255, 213, 79, 0.65);
  background:
    radial-gradient(circle at 50% 45%, rgba(255, 235, 190, 0.22) 0%, rgba(44, 48, 72, 0.85) 80%);
}

.nm-gb-tray-slot--locked {
  border-style: dashed;
  border-color: rgba(77, 208, 225, 0.48);
  background: rgba(18, 28, 46, 0.72);
  flex-direction: column;
  gap: 1px;
  padding: 2px;
  cursor: pointer;
}

.nm-gb-tray-slot--locked:active {
  transform: scale(0.95);
}

.nm-gb-tray-slot--unlock-flash {
  animation: nm-tray-unlock 520ms cubic-bezier(0.22, 1.45, 0.36, 1) both;
}

@keyframes nm-tray-unlock {
  0% {
    transform: scale(0.75);
    border-color: #4dd0e1;
    box-shadow: 0 0 0 0 rgba(77, 208, 225, 0.9);
  }
  50% {
    transform: scale(1.14);
    border-color: #ffe082;
    box-shadow: 0 0 22px rgba(77, 208, 225, 0.85);
  }
  100% {
    transform: scale(1);
  }
}

.nm-gb-tray-slot--chain-glow {
  border-color: #5ce69a;
  box-shadow: 0 0 16px rgba(92, 230, 154, 0.75), inset 0 0 10px rgba(92, 230, 154, 0.35);
}

.nm-gb-tray-slot--danger {
  border-color: rgba(255, 91, 107, 0.78);
  box-shadow: 0 0 12px rgba(255, 91, 107, 0.35), inset 0 3px 9px rgba(0, 0, 0, 0.45);
}

.nm-gb-lock-icon {
  font-size: 16px;
  line-height: 1;
}

.nm-gb-lock-label {
  font-size: 9px;
  font-weight: 800;
  color: #7eeaf7;
  line-height: 1.1;
  text-align: center;
}

.nm-gb-plate-rim {
  width: 86%;
  height: 86%;
  border-radius: 50%;
  border: 1.5px dashed rgba(255, 248, 235, 0.16);
  pointer-events: none;
}

/* 夜市绝活工具栏 */
.nm-gb-toolbar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nm-gb-tool-btn {
  flex: 1 1 0;
  height: 40px;
  padding: 0 10px;
  border-radius: 12px;
  border: 1.5px solid rgba(255, 183, 77, 0.42);
  background: linear-gradient(135deg, rgba(48, 56, 94, 0.95), rgba(32, 38, 66, 0.95));
  color: var(--nm-text-primary);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.32);
  transition: transform 110ms ease, opacity 160ms ease, border-color 160ms ease;
}

.nm-gb-tool-btn:active:not(:disabled) {
  transform: scale(0.96);
}

.nm-gb-tool-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  border-color: rgba(255, 248, 235, 0.12);
}

.nm-gb-tool-btn--add {
  border-color: rgba(77, 208, 225, 0.5);
  background: linear-gradient(135deg, rgba(28, 64, 82, 0.95), rgba(24, 36, 58, 0.95));
}

.nm-gb-tool-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.1;
  min-width: 0;
}

.nm-gb-tool-name {
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
}

.nm-gb-tool-sub {
  font-size: 9px;
  color: var(--nm-text-secondary);
  white-space: nowrap;
}

.nm-gb-tool-count {
  flex: 0 0 auto;
  min-width: 22px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--nm-warm-gold);
  color: #2b1608;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nm-gb-tool-count--cyan {
  background: var(--nm-neon-cyan);
  color: #0e242c;
}

.nm-gb-tool-count--empty {
  background: rgba(255, 255, 255, 0.16);
  color: var(--nm-text-secondary);
  font-size: 9.5px;
}

.nm-gb-bonus-chip {
  flex: 0 0 auto;
  padding: 4px 7px;
  border-radius: 10px;
  background: rgba(92, 230, 154, 0.12);
  border: 1px solid rgba(92, 230, 154, 0.3);
  color: var(--nm-neon-green);
  font-size: 9.5px;
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
  white-space: nowrap;
}

/* 暂停弹层 */
.nm-gb-pause-overlay {
  position: fixed;
  inset: 0;
  z-index: 52;
  background: rgba(7, 10, 22, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.nm-gb-pause-card {
  width: 100%;
  max-width: 310px;
  padding: 18px 16px 16px;
  border-radius: 20px;
  background: linear-gradient(180deg, #252c4b 0%, #161b31 100%);
  border: 1.5px solid rgba(255, 183, 77, 0.38);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: center;
}

.nm-gb-pause-title {
  margin: 0;
  font-size: 19px;
  font-weight: 900;
  color: var(--nm-warm-gold);
}

.nm-gb-pause-stats {
  display: flex;
  justify-content: space-around;
  padding: 9px 10px;
  border-radius: 12px;
  background: rgba(14, 17, 32, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-gb-pause-stats strong {
  display: block;
  font-size: 16px;
  color: var(--nm-text-primary);
}

.nm-gb-pause-btn-primary {
  height: 42px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff9f43 0%, #ff5e7e 100%);
  color: #fff9f0;
  font-size: 14px;
  font-weight: 900;
}

.nm-gb-pause-btn-sec {
  height: 38px;
  border-radius: 11px;
  border: 1px solid rgba(255, 248, 235, 0.16);
  background: rgba(255, 255, 255, 0.07);
  color: var(--nm-text-primary);
  font-size: 13px;
  font-weight: 700;
}
`;

function getCenterPoint(el: Element | null | undefined): Point2D | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

/**
 * 9:16 竖屏三区游戏主舞台（顶部 28% / 中部 50% / 底部 22%）
 */
export function GameBoardView({
  week,
  sessionKey,
  stallLevel,
  soundEnabled,
  tutorialSeen,
  onToggleSound,
  onDismissTutorial,
  onBackHome,
  onRestart,
  onGameWon,
  onGameFailed,
}: GameBoardViewProps) {
  const level: GeneratedLevel = useMemo(() => generateWeekLevel(week), [week]);

  const [gameState, setGameState] = useState<GameState>(() =>
    createGameStateFromLevel(level, { initialStatus: 'playing', startMs: 0 })
  );
  const [paused, setPaused] = useState(false);
  const [tutorialHidden, setTutorialHidden] = useState(false);
  const [matSize, setMatSize] = useState({ width: 356, height: 356 });
  const [celebrateBackdrop, setCelebrateBackdrop] = useState(false);

  // 局部微交互动效状态
  const [uncoveredPulseUids, setUncoveredPulseUids] = useState<Record<string, boolean>>({});
  const [blockedShakeUid, setBlockedShakeUid] = useState<string | null>(null);
  const [jellyPulses, setJellyPulses] = useState<Record<string, boolean>>({});
  const [hiddenCustomerItems, setHiddenCustomerItems] = useState<Record<string, boolean>>({});
  const [hiddenTraySlots, setHiddenTraySlots] = useState<Record<number, boolean>>({});
  const [ghostTrayTiles, setGhostTrayTiles] = useState<Record<number, FoodTile>>({});
  const [unlockFlashTrayIdx, setUnlockFlashTrayIdx] = useState<number | null>(null);
  const [chainGlowTrayIdx, setChainGlowTrayIdx] = useState<Record<number, boolean>>({});

  // DOM 定位引用（供 FlyingFoodLayer 精确采样起终点坐标）
  const matRef = useRef<HTMLDivElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const flyLayerRef = useRef<FlyingFoodLayerHandle | null>(null);
  const tileElRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const customerCardRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const customerItemRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const traySlotRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  // 局内精准时钟（暂停时不流失）
  const startWallRef = useRef<number>(performance.now());
  const pausedAccumRef = useRef<number>(0);
  const pauseStartedRef = useRef<number | null>(null);
  const settledSessionRef = useRef<number | null>(null);
  const fxTimersRef = useRef<number[]>([]);

  const clearFxTimers = useCallback(() => {
    for (const id of fxTimersRef.current) {
      window.clearTimeout(id);
    }
    fxTimersRef.current = [];
  }, []);

  const scheduleFx = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(() => {
      fxTimersRef.current = fxTimersRef.current.filter((item) => item !== id);
      fn();
    }, delayMs);
    fxTimersRef.current.push(id);
    return id;
  }, []);

  // 重置关卡（week 或 sessionKey 变化）
  useEffect(() => {
    clearFxTimers();
    flyLayerRef.current?.clear();
    setGameState(createGameStateFromLevel(level, { initialStatus: 'playing', startMs: 0 }));
    setPaused(false);
    setTutorialHidden(false);
    setCelebrateBackdrop(false);
    setUncoveredPulseUids({});
    setBlockedShakeUid(null);
    setJellyPulses({});
    setHiddenCustomerItems({});
    setHiddenTraySlots({});
    setGhostTrayTiles({});
    setUnlockFlashTrayIdx(null);
    setChainGlowTrayIdx({});
    startWallRef.current = performance.now();
    pausedAccumRef.current = 0;
    pauseStartedRef.current = null;
    settledSessionRef.current = null;
  }, [level, sessionKey, clearFxTimers]);

  useEffect(() => {
    return () => {
      clearFxTimers();
    };
  }, [clearFxTimers]);

  // 监听餐垫尺寸，使盘面严格保持 1:1 正方形并与 occlusion.ts (TILE_VISUAL_SIZE) 像素级一致
  useEffect(() => {
    const el = matRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setMatSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 计算当前真实局内耗时（排除暂停时长）
  const getCurrentElapsedMs = useCallback(() => {
    const now = pauseStartedRef.current ?? performance.now();
    return Math.max(0, Math.round(now - startWallRef.current - pausedAccumRef.current));
  }, []);

  // 同步暂停时间偏移
  useEffect(() => {
    if (paused) {
      if (pauseStartedRef.current === null) {
        pauseStartedRef.current = performance.now();
      }
      return;
    }
    if (pauseStartedRef.current !== null) {
      pausedAccumRef.current += performance.now() - pauseStartedRef.current;
      pauseStartedRef.current = null;
    }
  }, [paused]);

  // 每 100ms 推进时钟，实时刷新外卖小哥倒计时环与超时自动转普通客（保持 updater 纯函数无副作用）
  useEffect(() => {
    if (paused || gameState.status !== 'playing') return;
    const timer = window.setInterval(() => {
      const elapsedMs = getCurrentElapsedMs();
      setGameState((prev) => {
        if (prev.status !== 'playing') return prev;
        return gameReducer(prev, { type: 'SYNC_TIME', elapsedMs });
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [paused, gameState.status, getCurrentElapsedMs]);

  // 独立监听外卖小哥超时事件，避免在 setState updater 内触发 FlyingFoodLayer setState
  const expiredNotifiedRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    expiredNotifiedRef.current.clear();
  }, [level, sessionKey]);

  useEffect(() => {
    if (gameState.status !== 'playing') return;
    for (const evt of gameState.lastEvents) {
      if (evt.type !== 'timer_expired') continue;
      if (expiredNotifiedRef.current.has(evt.customerUid)) continue;
      expiredNotifiedRef.current.add(evt.customerUid);
      soundEngine.playTimerExpired();
      const pt = getCenterPoint(customerCardRefs.current.get(evt.slotIndex));
      if (pt) {
        flyLayerRef.current?.spawnToast({
          text: '超时啦 · 不扣分不判负',
          subText: '继续出餐就行~',
          x: pt.x,
          y: pt.y + 8,
          tone: 'info',
          durationMs: 1200,
        });
      }
    }
  }, [gameState.lastEvents, gameState.status]);

  const triggerJelly = useCallback(
    (key: string) => {
      setJellyPulses((prev) => ({ ...prev, [key]: false }));
      window.requestAnimationFrame(() => {
        setJellyPulses((prev) => ({ ...prev, [key]: true }));
        scheduleFx(() => {
          setJellyPulses((prev) => {
            const copy = { ...prev };
            delete copy[key];
            return copy;
          });
        }, 290);
      });
    },
    [scheduleFx]
  );

  // 核心点击食材交互 + 抛物线飞菜 + 空盘连锁解套 120ms 阶梯演出
  const handleTileClick = useCallback(
    (tile: FoodTile) => {
      if (paused || gameState.status !== 'playing') return;
      soundEngine.unlock();

      // 被压盖食材轻抖提示（绝不触发误操作）
      if (tile.coveredBy.length > 0) {
        soundEngine.playClick();
        setBlockedShakeUid(null);
        window.requestAnimationFrame(() => setBlockedShakeUid(tile.uid));
        scheduleFx(() => setBlockedShakeUid((cur) => (cur === tile.uid ? null : cur)), 240);
        return;
      }

      // 采样起点与各槽位当前屏幕坐标（在 state 变更前抓取）
      const startPt =
        getCenterPoint(tileElRefs.current.get(tile.uid)) ??
        getCenterPoint(boardRef.current) ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };

      const trayPoints = new Map<number, Point2D>();
      for (let idx = 0; idx < 5; idx += 1) {
        const pt = getCenterPoint(traySlotRefs.current.get(idx));
        if (pt) trayPoints.set(idx, pt);
      }

      const customerCardPoints = new Map<number, Point2D>();
      const customerItemPoints = new Map<string, Point2D>();
      for (let s = 0; s < gameState.activeCustomers.length; s += 1) {
        const cPt = getCenterPoint(customerCardRefs.current.get(s));
        if (cPt) customerCardPoints.set(s, cPt);
        const cust = gameState.activeCustomers[s];
        if (cust) {
          for (let i = 0; i < cust.items.length; i += 1) {
            const iPt = getCenterPoint(customerItemRefs.current.get(`${s}_${i}`));
            if (iPt) customerItemPoints.set(`${s}_${i}`, iPt);
          }
        }
      }

      const elapsedMs = getCurrentElapsedMs();
      const nextState = gameReducer(gameState, {
        type: 'CLICK_TILE',
        tileUid: tile.uid,
        elapsedMs,
      });

      if (nextState === gameState) {
        soundEngine.playClick();
        return;
      }

      soundEngine.playPick();
      setGameState(nextState);

      // 若是教学关首步，轻轻收起气泡（至少体验过一次操作）
      if (week === 1 && !tutorialSeen && !tutorialHidden) {
        setTutorialHidden(true);
        onDismissTutorial();
      }

      const events = nextState.lastEvents;
      let maxFlyEndMs = 220;

      // 1. 直接飞菜事件 / 暂存空盘事件
      for (const evt of events) {
        if (evt.type === 'tile_to_customer' && !evt.isChain) {
          const itemKey = `${evt.customerSlotIndex}_${evt.itemIndex}`;
          const toPt =
            customerItemPoints.get(itemKey) ??
            customerCardPoints.get(evt.customerSlotIndex) ??
            { x: window.innerWidth / 2, y: 120 };

          soundEngine.playServe(evt.combo);

          // 飞行中先隐藏对勾高亮，落位瞬间果冻弹出打勾！
          setHiddenCustomerItems((prev) => ({ ...prev, [itemKey]: true }));
          flyLayerRef.current?.launchFood({
            foodId: evt.foodId,
            from: startPt,
            to: toPt,
            size: 60,
            durationMs: 205,
            startRotation: tile.rotation,
            onLand: () => {
              setHiddenCustomerItems((prev) => {
                const copy = { ...prev };
                delete copy[itemKey];
                return copy;
              });
              triggerJelly(`cust_${itemKey}`);
              flyLayerRef.current?.spawnBurst({ x: toPt.x, y: toPt.y, count: 6 });
            },
          });

          if (evt.combo >= 2 && evt.comboBonus > 0) {
            flyLayerRef.current?.spawnToast({
              text: `${evt.combo} 连击 +${evt.comboBonus}`,
              x: toPt.x,
              y: toPt.y - 22,
              tone: 'combo',
              delayMs: 120,
              durationMs: 780,
            });
          }
          maxFlyEndMs = Math.max(maxFlyEndMs, 240);
        }

        if (evt.type === 'tile_to_tray') {
          const toPt = trayPoints.get(evt.trayIndex) ?? {
            x: window.innerWidth / 2,
            y: window.innerHeight - 110,
          };
          soundEngine.playToTray();
          setHiddenTraySlots((prev) => ({ ...prev, [evt.trayIndex]: true }));
          flyLayerRef.current?.launchFood({
            foodId: evt.foodId,
            from: startPt,
            to: toPt,
            size: 56,
            durationMs: 195,
            startRotation: tile.rotation,
            onLand: () => {
              setHiddenTraySlots((prev) => {
                const copy = { ...prev };
                delete copy[evt.trayIndex];
                return copy;
              });
              triggerJelly(`tray_${evt.trayIndex}`);
            },
          });
          maxFlyEndMs = Math.max(maxFlyEndMs, 220);
        }

        if (evt.type === 'tiles_uncovered' && evt.tileUids.length > 0) {
          const patch: Record<string, boolean> = {};
          for (const uid of evt.tileUids) patch[uid] = true;
          setUncoveredPulseUids((prev) => ({ ...prev, ...patch }));
          scheduleFx(() => {
            setUncoveredPulseUids((prev) => {
              const copy = { ...prev };
              for (const uid of evt.tileUids) delete copy[uid];
              return copy;
            });
          }, 340);
        }

        if (evt.type === 'timer_expired') {
          // 统一交由 useEffect 去重播放超时音效与提示
        }
      }

      // 2. 空盘连锁解套多米诺演出（按 120ms 阶梯依次飞出 + 递增五声音阶 + 炫彩飘字）
      const chainEvents = events.filter(
        (e): e is Extract<(typeof events)[number], { type: 'tile_to_customer' }> =>
          e.type === 'tile_to_customer' && e.isChain
      );

      if (chainEvents.length > 0) {
        const boardCenter = getCenterPoint(boardRef.current) ?? {
          x: window.innerWidth / 2,
          y: window.innerHeight * 0.45,
        };

        // 起飞前先保留空盘内即将飞出的食材虚影，确保真正“从盘子里按阶梯飞起”
        const pendingGhosts: Record<number, FoodTile> = {};
        for (const evt of chainEvents) {
          const idx = evt.fromTrayIndex;
          if (idx === undefined) continue;
          const prevTile = gameState.tiles.find((t) => t.uid === evt.tileUid);
          if (prevTile) pendingGhosts[idx] = prevTile;
        }
        if (Object.keys(pendingGhosts).length > 0) {
          setGhostTrayTiles((prev) => ({ ...prev, ...pendingGhosts }));
        }

        // 炫彩大飘字：「连锁解套 ×2/×3!」
        flyLayerRef.current?.spawnToast({
          text: `连锁解套 ×${chainEvents.length}！`,
          subText: chainEvents.length >= 2 ? '多米诺爆单爽翻天~' : '空盘秒腾位！',
          x: boardCenter.x,
          y: boardCenter.y - 28,
          tone: 'chain',
          delayMs: 165,
          durationMs: 1080,
        });

        chainEvents.forEach((evt, idx) => {
          const delayMs = 190 + idx * 120;
          const fromTrayIdx = evt.fromTrayIndex ?? 0;
          const fromPt = trayPoints.get(fromTrayIdx) ?? {
            x: window.innerWidth / 2,
            y: window.innerHeight - 110,
          };
          const toPt =
            customerCardPoints.get(evt.customerSlotIndex) ?? {
              x: window.innerWidth / 2,
              y: 120,
            };

          flyLayerRef.current?.launchFood({
            foodId: evt.foodId,
            from: fromPt,
            to: toPt,
            size: 58,
            durationMs: 215,
            delayMs,
            isChain: true,
            onStart: () => {
              setGhostTrayTiles((prev) => {
                if (!(fromTrayIdx in prev)) return prev;
                const copy = { ...prev };
                delete copy[fromTrayIdx];
                return copy;
              });
              soundEngine.playChainServe(evt.chainStep);
              setChainGlowTrayIdx((prev) => ({ ...prev, [fromTrayIdx]: true }));
              scheduleFx(() => {
                setChainGlowTrayIdx((prev) => {
                  const copy = { ...prev };
                  delete copy[fromTrayIdx];
                  return copy;
                });
              }, 260);
            },
            onLand: () => {
              triggerJelly(`cust_card_${evt.customerSlotIndex}`);
              flyLayerRef.current?.spawnBurst({
                x: toPt.x,
                y: toPt.y,
                color: '#5CE69A',
                count: 9,
              });
              if (evt.comboBonus > 0) {
                flyLayerRef.current?.spawnToast({
                  text: `+${evt.comboBonus}`,
                  x: toPt.x + (idx % 2 === 0 ? -34 : 34),
                  y: toPt.y + 20,
                  tone: 'combo',
                  durationMs: 680,
                });
              }
            },
          });

          maxFlyEndMs = Math.max(maxFlyEndMs, delayMs + 250);
        });
      }

      // 3. 食客结账离场口碑飘字（含外卖小哥准时达彩蛋）
      const completedEvents = events.filter(
        (e): e is Extract<(typeof events)[number], { type: 'customer_completed' }> =>
          e.type === 'customer_completed'
      );
      completedEvents.forEach((evt, idx) => {
        const delayMs = 240 + idx * 140 + (chainEvents.length > 0 && idx > 0 ? 180 : 0);
        const cPt = customerCardPoints.get(evt.slotIndex) ?? {
          x: window.innerWidth / 2,
          y: 120,
        };
        const subParts: string[] = [];
        if (evt.speedBonus >= 50) subParts.push(`极速+${evt.speedBonus}`);
        else if (evt.speedBonus > 0) subParts.push(`热乎+${evt.speedBonus}`);
        if (evt.specialBonus > 0) subParts.push(`准时达+${evt.specialBonus}`);

        scheduleFx(() => {
          soundEngine.playCustomerComplete();
        }, delayMs);

        flyLayerRef.current?.spawnToast({
          text: `+${evt.reputationGained} 口碑`,
          subText: subParts.length > 0 ? subParts.join(' · ') : undefined,
          x: cPt.x,
          y: Math.max(76, cPt.y - 34),
          tone: evt.specialBonus > 0 ? 'special' : 'score',
          delayMs,
          durationMs: evt.specialBonus > 0 ? 1280 : 980,
        });
      });

      // 4. 通关 / 爆盘失败（留出最后一道飞菜落位收尾时间）
      if (nextState.status === 'won' && settledSessionRef.current !== sessionKey) {
        settledSessionRef.current = sessionKey;
        setCelebrateBackdrop(true);
        scheduleFx(() => {
          soundEngine.playWin();
          onGameWon(nextState);
        }, Math.max(580, maxFlyEndMs + 220));
      } else if (nextState.status === 'failed' && settledSessionRef.current !== sessionKey) {
        settledSessionRef.current = sessionKey;
        scheduleFx(() => {
          soundEngine.playFail();
          onGameFailed(nextState);
        }, Math.max(420, maxFlyEndMs + 160));
      }
    },
    [
      paused,
      gameState,
      getCurrentElapsedMs,
      week,
      tutorialSeen,
      tutorialHidden,
      onDismissTutorial,
      scheduleFx,
      triggerJelly,
      sessionKey,
      onGameWon,
      onGameFailed,
    ]
  );

  // 使用免费工具：撤回一步
  const handleUndo = useCallback(() => {
    if (paused || !canUseTool(gameState, 'undo')) return;
    soundEngine.unlock();
    const nextState = gameReducer(gameState, { type: 'USE_TOOL', tool: 'undo' });
    if (nextState === gameState) return;
    soundEngine.playUndo();
    setHiddenCustomerItems({});
    setHiddenTraySlots({});
    setGhostTrayTiles({});
    setGameState(nextState);
    const boardPt = getCenterPoint(boardRef.current);
    if (boardPt) {
      flyLayerRef.current?.spawnToast({
        text: '撤回一步啦',
        x: boardPt.x,
        y: boardPt.y + 40,
        tone: 'info',
        durationMs: 700,
      });
    }
  }, [paused, gameState]);

  // 使用免费工具：临时加盘（解锁第 5 盘位）
  const handleAddTray = useCallback(() => {
    if (paused || !canUseTool(gameState, 'addTray')) return;
    soundEngine.unlock();
    const nextState = gameReducer(gameState, { type: 'USE_TOOL', tool: 'addTray' });
    if (nextState === gameState) return;
    soundEngine.playUnlockTray();
    setGameState(nextState);

    const toolEvt = nextState.lastEvents.find((e) => e.type === 'tool_used');
    const unlockedIdx =
      toolEvt && toolEvt.type === 'tool_used' && toolEvt.trayIndex !== undefined
        ? toolEvt.trayIndex
        : 4;

    setUnlockFlashTrayIdx(unlockedIdx);
    scheduleFx(() => setUnlockFlashTrayIdx(null), 580);

    const slotPt = getCenterPoint(traySlotRefs.current.get(unlockedIdx));
    if (slotPt) {
      flyLayerRef.current?.spawnBurst({
        x: slotPt.x,
        y: slotPt.y,
        color: '#4DD0E1',
        count: 10,
      });
      flyLayerRef.current?.spawnToast({
        text: '第 5 盘已解锁！',
        x: slotPt.x,
        y: slotPt.y - 36,
        tone: 'unlock',
        durationMs: 1050,
      });
    }
  }, [paused, gameState, scheduleFx]);

  // 严格 1:1 等比正方形盘面边长与实时贴纸像素尺寸，保证屏幕所见叠层与引擎判定 100% 一致
  const boardSide = useMemo(
    () => Math.max(220, Math.floor(Math.min(matSize.width, matSize.height))),
    [matSize.width, matSize.height]
  );

  const tileSize = useMemo(
    () => Math.round(boardSide * (TILE_VISUAL_SIZE / 100)),
    [boardSide]
  );

  // 当前盘面食材（按层升序，保证上层渲染和命中都在下层之上）
  const boardTiles = useMemo(
    () =>
      gameState.tiles
        .filter((t) => t.status === 'board')
        .sort((a, b) => a.layer - b.layer || a.uid.localeCompare(b.uid)),
    [gameState.tiles]
  );

  // 像素级轮廓点击分发：若玩家点到上层瘦长贴纸的透明边距，自动穿透命中下方真实可见贴纸
  const handleTilePointerClick = useCallback(
    (tile: FoodTile, event?: MouseEvent<HTMLDivElement>) => {
      const boardEl = boardRef.current;
      if (
        event &&
        boardEl &&
        (event.clientX !== 0 || event.clientY !== 0)
      ) {
        const rect = boardEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const boardX = ((event.clientX - rect.left) / rect.width) * 100;
          const boardY = ((event.clientY - rect.top) / rect.height) * 100;

          if (!isBoardPointOnTile(tile, boardX, boardY, TILE_VISUAL_SIZE, 0)) {
            // 按层级从高到低寻找真实可见轮廓被点中的贴纸
            let matched: FoodTile | null = null;
            for (let i = boardTiles.length - 1; i >= 0; i -= 1) {
              const cand = boardTiles[i];
              if (isBoardPointOnTile(cand, boardX, boardY, TILE_VISUAL_SIZE, 0)) {
                matched = cand;
                break;
              }
            }
            if (!matched) {
              // 若点在贴纸间细缝，优先宽容命中可点击贴纸
              for (let i = boardTiles.length - 1; i >= 0; i -= 1) {
                const cand = boardTiles[i];
                if (
                  cand.coveredBy.length === 0 &&
                  isBoardPointOnTile(cand, boardX, boardY, TILE_VISUAL_SIZE, 1)
                ) {
                  matched = cand;
                  break;
                }
              }
            }
            if (matched) {
              handleTileClick(matched);
              return;
            }
            // 点到了纯透明背景空白处（无任何贴纸轮廓命中），直接忽略，不误触抖动
            return;
          }
        }
      }

      handleTileClick(tile);
    },
    [boardTiles, handleTileClick]
  );

  // 教学关第一个可点击且在场食客需要的食材，用于温和光环引导
  const tutorialHighlightUid = useMemo(() => {
    if (week !== 1 || tutorialSeen || tutorialHidden) return null;
    const match = boardTiles.find(
      (t) =>
        t.coveredBy.length === 0 &&
        findTargetCustomerForFood(gameState.activeCustomers, t.foodId, gameState.elapsedMs) !==
          null
    );
    return match?.uid ?? null;
  }, [week, tutorialSeen, tutorialHidden, boardTiles, gameState.activeCustomers, gameState.elapsedMs]);

  const tileByUid = useMemo(() => {
    const map = new Map<string, FoodTile>();
    for (const t of gameState.tiles) map.set(t.uid, t);
    return map;
  }, [gameState.tiles]);

  // 口碑与星级实时预览
  const remainingCount = getRemainingCustomerCount(gameState);
  const unusedToolBonus = calcUnusedToolBonus(gameState.toolsRemaining);
  const previewTotalScore = gameState.score + unusedToolBonus;
  const [twoStarLine, threeStarLine] = gameState.config.starThresholds;
  const maxGauge = Math.max(gameState.benchmarkScore, threeStarLine, previewTotalScore, 1);
  const liveFillPct = Math.min(100, Math.round((gameState.score / maxGauge) * 100));
  const estFillPct = Math.min(100, Math.round((previewTotalScore / maxGauge) * 100));
  const twoTickPct = Math.min(100, Math.round((twoStarLine / maxGauge) * 100));
  const threeTickPct = Math.min(100, Math.round((threeStarLine / maxGauge) * 100));
  const previewStars =
    previewTotalScore >= threeStarLine ? 3 : previewTotalScore >= twoStarLine ? 2 : 1;

  const unlockedSlots = gameState.traySlots.filter((s) => !s.locked);
  const occupiedCount = unlockedSlots.filter((s) => s.tileUid !== null).length;
  const trayTight = occupiedCount >= Math.max(1, unlockedSlots.length - 1);

  const canUndo = canUseTool(gameState, 'undo');
  const canAddTray = canUseTool(gameState, 'addTray');
  const hasLockedTray = gameState.traySlots.some((s) => s.locked);

  const renderCustomerCard = (customer: CustomerOrder | null, slotIndex: number) => {
    if (!customer) {
      return (
        <div
          key={`empty_${slotIndex}`}
          ref={(el) => {
            if (el) customerCardRefs.current.set(slotIndex, el);
            else customerCardRefs.current.delete(slotIndex);
          }}
          className="nm-gb-customer-slot nm-gb-customer-slot--empty"
          data-customer-slot={slotIndex}
        >
          <span className="nm-gb-empty-pill">已结账 · 歇口茶</span>
        </div>
      );
    }

    const unfulfilled = customer.items.filter((i) => !i.fulfilled).length;
    const isAlmostDone = unfulfilled === 1 && customer.items.length >= 2;
    const timedDelivery = isActiveTimedDelivery(customer);
    const remainingMs = timedDelivery
      ? getDeliveryRemainingMs(customer, gameState.elapsedMs)
      : null;
    const remainingSec = remainingMs !== null ? Math.ceil(remainingMs / 1000) : null;
    const totalSec = customer.bonusTimerSec ?? 18;
    const ratio =
      remainingMs !== null ? Math.max(0, Math.min(1, remainingMs / (totalSec * 1000))) : 0;

    // 绿/黄进度环配色（>6s 翠绿，≤6s 暖黄，≤3s 橘红）
    const ringColor =
      remainingSec !== null && remainingSec <= 3
        ? '#ff8a3d'
        : remainingSec !== null && remainingSec <= 6
          ? '#ffd54f'
          : '#5ce69a';

    const ringRadius = 17.5;
    const ringCirc = 2 * Math.PI * ringRadius;
    const ringDashOffset = ringCirc * (1 - ratio);

    const mood: CustomerMood =
      unfulfilled === 0
        ? 'happy'
        : timedDelivery && remainingSec !== null && remainingSec <= 12
          ? 'urgent'
          : 'waiting';

    const standeeUrl = getCustomerStandeeImage(customer.type, customer.avatarId);
    const isCompactOrder = customer.items.length >= 3;
    const cardJelly = Boolean(jellyPulses[`cust_card_${slotIndex}`]);

    return (
      <div
        key={customer.uid}
        ref={(el) => {
          if (el) customerCardRefs.current.set(slotIndex, el);
          else customerCardRefs.current.delete(slotIndex);
        }}
        data-customer-slot={slotIndex}
        data-customer-type={customer.type}
        data-delivery-expired={customer.bonusExpired ? 'true' : 'false'}
        className={[
          'nm-gb-customer-slot',
          cardJelly ? 'nm-gb-jelly' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {/* 漫画尖尾对话气泡 */}
        <div className="nm-gb-comic-bubble-wrap">
          <div
            className={[
              'nm-gb-comic-bubble',
              isAlmostDone ? 'nm-gb-comic-bubble--almost' : '',
              timedDelivery ? 'nm-gb-comic-bubble--delivery' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            title={customer.line}
          >
            {customer.type === 'delivery' ? (
              <span
                className={[
                  'nm-gb-bubble-badge',
                  timedDelivery
                    ? 'nm-gb-bubble-badge--delivery'
                    : 'nm-gb-bubble-badge--expired',
                ].join(' ')}
              >
                {timedDelivery ? '准时 +150' : '超时不判负'}
              </span>
            ) : isAlmostDone ? (
              <span className="nm-gb-bubble-badge">差 1 样换客</span>
            ) : null}
            <span className="nm-gb-comic-text">{customer.line}</span>
            <span className="nm-gb-comic-tail-border" aria-hidden="true" />
            <span className="nm-gb-comic-tail-fill" aria-hidden="true" />
          </div>
        </div>

        {/* 无边框透明人物半身立绘 + 身上叠放订单菜品 */}
        <div className="nm-gb-standee-stage">
          {standeeUrl ? (
            <img
              src={standeeUrl}
              alt={customer.displayName ?? '夜宵食客'}
              draggable={false}
              className={[
                'nm-gb-standee-img',
                mood === 'urgent' ? 'nm-gb-standee-img--urgent' : '',
                mood === 'happy' ? 'nm-gb-standee-img--happy' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          ) : (
            <CustomerAvatar
              type={customer.type}
              avatarId={customer.avatarId}
              mood={mood}
              size={104}
            />
          )}

          {/* 外卖小哥头盔侧 18 秒绿/黄进度环 */}
          {timedDelivery && remainingSec !== null && (
            <div className="nm-gb-delivery-ring-badge">
              <svg
                className="nm-gb-timer-ring"
                viewBox="0 0 42 42"
                aria-hidden="true"
                data-testid={`delivery-ring-${slotIndex}`}
              >
                <circle
                  cx="21"
                  cy="21"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="3.5"
                />
                <circle
                  cx="21"
                  cy="21"
                  r={ringRadius}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringDashOffset}
                  style={{ transition: 'stroke-dashoffset 100ms linear, stroke 200ms ease' }}
                />
              </svg>
              <span
                className={[
                  'nm-gb-timer-num',
                  remainingSec <= 3
                    ? 'nm-gb-timer-num--crit'
                    : remainingSec <= 6
                      ? 'nm-gb-timer-num--warn'
                      : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                data-testid={`delivery-timer-${slotIndex}`}
              >
                {remainingSec}s
              </span>
            </div>
          )}

          {/* 顾客想要的食物：直接放在人物身上 */}
          <div className="nm-gb-body-orders" aria-label="食客订单">
            {customer.items.map((item, itemIdx) => {
              const itemKey = `${slotIndex}_${itemIdx}`;
              const visuallyDone = item.fulfilled && !hiddenCustomerItems[itemKey];
              const itemJelly = Boolean(jellyPulses[`cust_${itemKey}`]);
              const foodName = getFoodMeta(item.foodId)?.shortName ?? item.foodId;

              return (
                <div
                  key={`${customer.uid}_${itemIdx}`}
                  ref={(el) => {
                    if (el) customerItemRefs.current.set(itemKey, el);
                    else customerItemRefs.current.delete(itemKey);
                  }}
                  data-customer-item={itemKey}
                  data-food-id={item.foodId}
                  data-fulfilled={item.fulfilled ? 'true' : 'false'}
                  title={foodName}
                  className={[
                    'nm-gb-order-slot',
                    isCompactOrder ? 'nm-gb-order-slot--compact' : '',
                    visuallyDone ? 'nm-gb-order-slot--done' : '',
                    itemJelly ? 'nm-gb-jelly' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <FoodSticker
                    foodId={item.foodId}
                    size={isCompactOrder ? 31 : 38}
                    compact
                    style={{ opacity: visuallyDone ? 0.85 : 1 }}
                  />
                  {visuallyDone && (
                    <span className="nm-gb-check-badge" aria-label="已上菜">
                      ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const showTutorialBubble =
    week === 1 && !tutorialSeen && !tutorialHidden && gameState.status === 'playing';

  return (
    <div className="nm-gb-root" data-testid="game-board-view" data-week={week}>
      <style>{BOARD_STYLES}</style>

      {/* 顶部区（28%）：摊位背景 + 口碑/星级实时预览 + 2 位在场食客 */}
      <section className="nm-gb-top">
        <StallBackdrop level={stallLevel} mode="game" celebrate={celebrateBackdrop}>
          <div className="nm-gb-top-inner">
            <header className="nm-gb-hud">
              <div className="nm-gb-score-card">
                <div className="nm-gb-score-head">
                  <span className="nm-gb-week-label">第 {week} 周</span>
                  <span className="nm-gb-score-num" data-testid="hud-score">
                    口碑 {gameState.score}
                    {unusedToolBonus > 0 && (
                      <span className="nm-gb-score-est">(预估{previewTotalScore})</span>
                    )}
                  </span>
                  <span className="nm-gb-preview-stars" aria-label={`预计 ${previewStars} 星`}>
                    {[1, 2, 3].map((n) => (
                      <span
                        key={n}
                        className={n <= previewStars ? 'nm-gb-pstar-on' : 'nm-gb-pstar-off'}
                        aria-hidden="true"
                      >
                        ★
                      </span>
                    ))}
                  </span>
                </div>

                <div
                  className="nm-gb-progress-wrap"
                  role="progressbar"
                  aria-valuenow={previewTotalScore}
                  aria-valuemin={0}
                  aria-valuemax={maxGauge}
                  aria-label="口碑星级实时预览"
                >
                  <div className="nm-gb-progress-est" style={{ width: `${estFillPct}%` }} />
                  <div className="nm-gb-progress-live" style={{ width: `${liveFillPct}%` }} />
                  <span className="nm-gb-tick" style={{ left: `${twoTickPct}%` }} title={`2★ ${twoStarLine}`} />
                  <span className="nm-gb-tick" style={{ left: `${threeTickPct}%` }} title={`3★ ${threeStarLine}`} />
                </div>
              </div>

              <div className="nm-gb-hud-right">
                <div className="nm-gb-queue-pill" data-testid="hud-remaining-customers">
                  <span>剩</span>
                  <span>{remainingCount}</span>
                  <span>位</span>
                </div>
                <button
                  type="button"
                  className="nm-gb-icon-btn"
                  aria-label={soundEnabled ? '关闭音效' : '开启音效'}
                  onClick={() => {
                    soundEngine.unlock();
                    onToggleSound();
                  }}
                >
                  {soundEnabled ? '🔊' : '🔇'}
                </button>
                <button
                  type="button"
                  className="nm-gb-icon-btn"
                  aria-label="重开本关"
                  title="重开本关"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    onRestart();
                  }}
                >
                  ↺
                </button>
                <button
                  type="button"
                  className="nm-gb-icon-btn"
                  aria-label="暂停"
                  title="暂停"
                  data-testid="hud-pause-btn"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setPaused(true);
                  }}
                >
                  ⏸
                </button>
              </div>
            </header>

            <div
              className="nm-gb-customers"
              style={{
                gridTemplateColumns: `repeat(${gameState.activeCustomers.length}, minmax(0, 1fr))`,
              }}
            >
              {gameState.activeCustomers.map((customer, slotIndex) =>
                renderCustomerCard(customer, slotIndex)
              )}
            </div>
          </div>
        </StallBackdrop>
      </section>

      {/* 中部区（50%）：多层压盖贴纸摊位盘面 */}
      <section className="nm-gb-mid" aria-label="摊位食材盘面">
        <div ref={matRef} className="nm-gb-mat">
          <div
            ref={boardRef}
            className="nm-gb-board-layer"
            data-testid="game-board-area"
            style={{ width: boardSide, height: boardSide }}
          >
            {boardTiles.map((tile) => {
              const isCovered = tile.coveredBy.length > 0;
              const isUncoveredPop = Boolean(uncoveredPulseUids[tile.uid]);
              const isShaking = blockedShakeUid === tile.uid;
              const isTutorialTarget = tile.uid === tutorialHighlightUid;

              return (
                <div
                  key={tile.uid}
                  ref={(el) => {
                    if (el) tileElRefs.current.set(tile.uid, el);
                    else tileElRefs.current.delete(tile.uid);
                  }}
                  data-tile-uid={tile.uid}
                  data-food-id={tile.foodId}
                  data-layer={tile.layer}
                  data-covered={isCovered ? 'true' : 'false'}
                  className="nm-gb-tile-wrap"
                  style={{
                    left: `${tile.x}%`,
                    top: `${tile.y}%`,
                    zIndex: tile.layer * 10 + (isUncoveredPop ? 5 : 0),
                  }}
                  onClick={isCovered ? (e) => handleTilePointerClick(tile, e) : undefined}
                >
                  <div
                    className={[
                      'nm-gb-tile-inner',
                      isUncoveredPop ? 'nm-gb-tile--uncovered' : '',
                      isShaking ? 'nm-gb-tile--blocked' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <FoodSticker
                      foodId={tile.foodId}
                      size={tileSize}
                      covered={isCovered}
                      rotation={tile.rotation}
                      interactive={!isCovered && gameState.status === 'playing'}
                      highlighted={isTutorialTarget}
                      onClick={!isCovered ? (e) => handleTilePointerClick(tile, e) : undefined}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* W1 教学关极简首次操作气泡引导 */}
          {showTutorialBubble && (
            <div className="nm-gb-tutorial-pill" role="status" data-testid="tutorial-bubble">
              <span aria-hidden="true">💡</span>
              <span>点亮的食物直接上菜，挡路的会暂存空盘</span>
              <button
                type="button"
                className="nm-gb-tutorial-close"
                aria-label="收起提示"
                onClick={() => {
                  soundEngine.playClick();
                  setTutorialHidden(true);
                  onDismissTutorial();
                }}
              >
                ×
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 底部区（22%）：固定 5 个空盘位 + 夜市绝活工具栏 */}
      <section className="nm-gb-bottom" aria-label="空盘暂存与夜市工具栏">
        <div className="nm-gb-tray-section">
          <div className="nm-gb-tray-row" data-testid="tray-row">
            {gameState.traySlots.map((slot) => {
              const occupantTile =
                slot.tileUid && !hiddenTraySlots[slot.index]
                  ? tileByUid.get(slot.tileUid)
                  : ghostTrayTiles[slot.index];
              const trayJelly = Boolean(jellyPulses[`tray_${slot.index}`]);
              const isUnlockFlashing = unlockFlashTrayIdx === slot.index;
              const isChainGlowing = Boolean(chainGlowTrayIdx[slot.index]);

              if (slot.locked) {
                return (
                  <div
                    key={slot.index}
                    ref={(el) => {
                      if (el) traySlotRefs.current.set(slot.index, el);
                      else traySlotRefs.current.delete(slot.index);
                    }}
                    role="button"
                    tabIndex={canAddTray ? 0 : -1}
                    aria-label="锁定空盘位，点击使用临时加盘道具解锁"
                    data-tray-slot={slot.index}
                    data-locked="true"
                    className="nm-gb-tray-slot nm-gb-tray-slot--locked"
                    onClick={handleAddTray}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleAddTray();
                      }
                    }}
                  >
                    <span className="nm-gb-lock-icon" aria-hidden="true">
                      🔒
                    </span>
                    <span className="nm-gb-lock-label">
                      {canAddTray ? '点此加盘' : '加盘解锁'}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={slot.index}
                  ref={(el) => {
                    if (el) traySlotRefs.current.set(slot.index, el);
                    else traySlotRefs.current.delete(slot.index);
                  }}
                  data-tray-slot={slot.index}
                  data-locked="false"
                  data-occupied={slot.tileUid ? 'true' : 'false'}
                  className={[
                    'nm-gb-tray-slot',
                    occupantTile ? 'nm-gb-tray-slot--occupied' : '',
                    trayJelly ? 'nm-gb-jelly' : '',
                    isUnlockFlashing ? 'nm-gb-tray-slot--unlock-flash' : '',
                    isChainGlowing ? 'nm-gb-tray-slot--chain-glow' : '',
                    !occupantTile && trayTight ? 'nm-gb-tray-slot--danger' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {occupantTile ? (
                    <FoodSticker
                      foodId={occupantTile.foodId}
                      size={52}
                      compact
                      rotation={Math.round(occupantTile.rotation * 0.35)}
                      style={{ width: '96%', height: '96%' }}
                    />
                  ) : (
                    <span className="nm-gb-plate-rim" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 免费夜市绝活工具栏 */}
        <div className="nm-gb-toolbar" aria-label="夜市绝活工具栏">
          <button
            type="button"
            className="nm-gb-tool-btn"
            disabled={!canUndo}
            data-testid="tool-undo-btn"
            onClick={handleUndo}
          >
            <span className="nm-gb-tool-text">
              <span className="nm-gb-tool-name">↩ 撤回一步</span>
              <span className="nm-gb-tool-sub">哎呀拿错了</span>
            </span>
            <span
              className={`nm-gb-tool-count ${gameState.toolsRemaining.undo === 0 ? 'nm-gb-tool-count--empty' : ''}`}
            >
              ×{gameState.toolsRemaining.undo}
            </span>
          </button>

          <button
            type="button"
            className="nm-gb-tool-btn nm-gb-tool-btn--add"
            disabled={!canAddTray}
            data-testid="tool-add-tray-btn"
            onClick={handleAddTray}
          >
            <span className="nm-gb-tool-text">
              <span className="nm-gb-tool-name">＋ 临时加盘</span>
              <span className="nm-gb-tool-sub">
                {!hasLockedTray
                  ? week === 1
                    ? '教学全开'
                    : '已开5格'
                  : '解锁第5格'}
              </span>
            </span>
            <span
              className={[
                'nm-gb-tool-count',
                hasLockedTray && gameState.toolsRemaining.addTray > 0
                  ? 'nm-gb-tool-count--cyan'
                  : 'nm-gb-tool-count--empty',
              ].join(' ')}
            >
              {!hasLockedTray ? '全开' : `×${gameState.toolsRemaining.addTray}`}
            </span>
          </button>

          <div className="nm-gb-bonus-chip" title={`结算时每保留 1 次免费工具 +${UNUSED_TOOL_BONUS} 口碑`}>
            省1次
            <br />+{UNUSED_TOOL_BONUS}分
          </div>
        </div>
      </section>

      {/* 飞菜与连锁解套动效层 */}
      <FlyingFoodLayer ref={flyLayerRef} />

      {/* 暂停菜单弹层 */}
      {paused && (
        <div
          className="nm-gb-pause-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nm-pause-title"
          onClick={() => setPaused(false)}
        >
          <div className="nm-gb-pause-card nm-anim-pop-in" onClick={(e) => e.stopPropagation()}>
            <h2 id="nm-pause-title" className="nm-gb-pause-title">
              歇口气 · 第 {week} 周
            </h2>
            <div className="nm-gb-pause-stats">
              <div>
                <strong>
                  {gameState.completedCustomerCount}/{gameState.totalCustomerCount}
                </strong>
                已服务食客
              </div>
              <div>
                <strong>{gameState.score}</strong>
                当前口碑
              </div>
              <div>
                <strong>+{unusedToolBonus}</strong>
                工具结余预估
              </div>
            </div>
            <button
              type="button"
              className="nm-gb-pause-btn-primary"
              onClick={() => {
                soundEngine.playClick();
                setPaused(false);
              }}
            >
              继续出摊
            </button>
            <button
              type="button"
              className="nm-gb-pause-btn-sec"
              onClick={() => {
                soundEngine.playClick();
                setPaused(false);
                onRestart();
              }}
            >
              重新开始本关
            </button>
            <button
              type="button"
              className="nm-gb-pause-btn-sec"
              onClick={() => {
                soundEngine.playClick();
                onToggleSound();
              }}
            >
              {soundEnabled ? '🔊 音效：开启' : '🔇 音效：静音'}
            </button>
            <button
              type="button"
              className="nm-gb-pause-btn-sec"
              onClick={() => {
                soundEngine.playClick();
                setPaused(false);
                onBackHome();
              }}
            >
              返回主界面
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
