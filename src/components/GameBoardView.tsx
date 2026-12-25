import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { getCustomerStandeeImage } from '../assets/foods/stallsAndAvatars';
import { soundEngine } from '../audio/soundEngine';
import { getFoodMeta } from '../data/foodsMeta';
import {
  BOARD_LOGICAL_HEIGHT,
  BOARD_LOGICAL_WIDTH,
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

.nm-gb-customers--triple {
  gap: 3px;
  padding: 0;
  margin: 0 -4px;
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

.nm-gb-customer-slot--selectable {
  cursor: pointer;
  border-radius: 14px;
  outline: 2px solid rgba(77, 208, 225, 0.92);
  outline-offset: -1px;
  background: radial-gradient(circle at 50% 62%, rgba(77, 208, 225, 0.24) 0%, rgba(18, 32, 52, 0.14) 76%);
  box-shadow: 0 0 18px rgba(77, 208, 225, 0.45), inset 0 0 12px rgba(77, 208, 225, 0.22);
  transition: transform 140ms ease, box-shadow 160ms ease;
}

.nm-gb-customer-slot--selectable:active {
  transform: scale(0.97);
}

.nm-gb-select-prompt-pill {
  position: absolute;
  top: 52%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 9;
  padding: 4px 9px;
  border-radius: 999px;
  background: linear-gradient(135deg, #4dd0e1, #26c6da);
  color: #0b2229;
  font-size: 10.5px;
  font-weight: 900;
  border: 1.5px solid #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55), 0 0 12px rgba(77, 208, 225, 0.78);
  white-space: nowrap;
  pointer-events: none;
  animation: nm-pop-in 200ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-customers--triple .nm-gb-select-prompt-pill {
  padding: 3px 7px;
  font-size: 9.5px;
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

.nm-gb-customers--triple .nm-gb-empty-pill {
  padding: 4px 7px;
  font-size: 9.5px;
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

.nm-gb-comic-bubble--foodie {
  background: #fff5e8;
  border-color: #6b2e0e;
  box-shadow: 0 3px 0 #6b2e0e, 0 0 12px rgba(255, 138, 61, 0.42);
}

.nm-gb-comic-bubble--blogger {
  background: #fff4f8;
  border-color: #5c2238;
  box-shadow: 0 3px 0 #5c2238, 0 0 12px rgba(255, 118, 164, 0.4);
}

.nm-gb-comic-bubble--drunk {
  background: #fff6df;
  border-color: #7a4112;
  box-shadow: 0 3px 0 #7a4112, 0 0 14px rgba(255, 193, 77, 0.5);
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

.nm-gb-comic-bubble--foodie .nm-gb-comic-tail-fill {
  border-top-color: #fff5e8;
}

.nm-gb-comic-bubble--blogger .nm-gb-comic-tail-fill {
  border-top-color: #fff4f8;
}

.nm-gb-comic-bubble--drunk .nm-gb-comic-tail-border {
  border-top-color: #7a4112;
}

.nm-gb-comic-bubble--drunk .nm-gb-comic-tail-fill {
  border-top-color: #fff6df;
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

.nm-gb-bubble-badge--foodie {
  background: linear-gradient(135deg, #ffb469, #ff7a29);
  color: #2b1204;
}

.nm-gb-bubble-badge--blogger {
  background: linear-gradient(135deg, #ff9ec2, #ff6b9d);
  color: #2b0e1a;
}

.nm-gb-bubble-badge--drunk {
  background: linear-gradient(135deg, #ffe39b, #ffc14d);
  color: #421f04;
  border-color: #7a4112;
}

.nm-gb-bubble-badge--drunk-extra {
  background: linear-gradient(135deg, #ffbd59, #ff8533);
  color: #2e1102;
  border-color: #7a4112;
  box-shadow: 0 0 8px rgba(255, 165, 64, 0.62), 0 1px 3px rgba(0, 0, 0, 0.35);
}

.nm-gb-bubble-badge--broken {
  background: #e1e5f2;
  color: #464d66;
  border-color: #6b728e;
}

.nm-gb-bubble-badge--expired {
  background: #d9def0;
  color: #2c334d;
}

.nm-gb-customers--triple .nm-gb-comic-bubble-wrap {
  max-width: 100%;
  margin-bottom: 4px;
}

.nm-gb-customers--triple .nm-gb-comic-bubble {
  padding: 4px 6px 5px;
  font-size: 9.5px;
  line-height: 1.22;
  border-radius: 12px;
  border-width: 2px;
}

.nm-gb-customers--triple .nm-gb-bubble-badge {
  right: 4px;
  top: -9px;
  padding: 1px 5px;
  font-size: 8px;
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

.nm-gb-customers--triple .nm-gb-standee-stage {
  height: clamp(108px, 16.5vh, 148px);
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

.nm-gb-customers--triple .nm-gb-delivery-ring-badge {
  width: 34px;
  height: 34px;
  top: 0;
  right: 2px;
}

.nm-gb-customers--triple .nm-gb-timer-ring {
  width: 34px;
  height: 34px;
}

.nm-gb-customers--triple .nm-gb-timer-num {
  font-size: 9.5px;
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

.nm-gb-body-orders--multi {
  max-width: 170px;
  flex-wrap: wrap;
}

.nm-gb-customers--triple .nm-gb-body-orders {
  gap: 2px;
  padding: 2px;
  border-radius: 10px;
  bottom: 4px;
  max-width: 100%;
}

.nm-gb-customers--triple .nm-gb-body-orders--multi {
  max-width: 100%;
}

.nm-gb-order-slot {
  position: relative;
  width: 58px;
  height: 58px;
  border-radius: 13px;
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

@keyframes nm-strict-breath {
  0%, 100% {
    border-color: #ff85b3;
    box-shadow: 0 0 6px rgba(255, 118, 164, 0.55), inset 0 0 5px rgba(255, 213, 79, 0.25);
    transform: scale(1);
  }
  50% {
    border-color: #ffd54f;
    box-shadow: 0 0 14px rgba(255, 213, 79, 0.92), inset 0 0 8px rgba(255, 118, 164, 0.45);
    transform: scale(1.06);
  }
}

.nm-gb-order-slot--strict-next {
  border-style: solid;
  border-width: 2px;
  border-color: #ffd54f;
  background: rgba(255, 118, 164, 0.24);
  animation: nm-strict-breath 1.25s ease-in-out infinite;
}

.nm-gb-order-slot--compact {
  width: 52px;
  height: 52px;
  border-radius: 11px;
}

.nm-gb-order-slot--multi {
  width: 46px;
  height: 46px;
  border-radius: 10px;
}

.nm-gb-customers--triple .nm-gb-order-slot {
  width: clamp(44px, 11.8vw, 54px);
  height: clamp(44px, 11.8vw, 54px);
  border-radius: 10px;
}

.nm-gb-customers--triple .nm-gb-order-slot--compact {
  width: clamp(36px, 9.7vw, 45px);
  height: clamp(36px, 9.7vw, 45px);
  border-radius: 9px;
}

.nm-gb-customers--triple .nm-gb-order-slot--multi {
  width: clamp(35px, 9.4vw, 43px);
  height: clamp(35px, 9.4vw, 43px);
  border-radius: 8px;
}

.nm-gb-order-seq {
  position: absolute;
  left: -4px;
  top: -5px;
  z-index: 2;
  min-width: 15px;
  height: 15px;
  padding: 0 2px;
  border-radius: 999px;
  background: #ff5e8e;
  color: #fffdf8;
  border: 1.5px solid #2b1608;
  font-size: 10px;
  font-weight: 900;
  line-height: 12px;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
  pointer-events: none;
}

.nm-gb-order-seq--next {
  background: #ffd54f;
  color: #2b1608;
}

.nm-gb-order-seq--done {
  background: #5ce69a;
  color: #0e2418;
}

.nm-gb-order-seq--broken {
  background: #7b839e;
  color: #f0f2fa;
  border-color: #23283d;
}

.nm-gb-customers--triple .nm-gb-order-seq {
  left: -3px;
  top: -4px;
  min-width: 13px;
  height: 13px;
  font-size: 8.5px;
  line-height: 10px;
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

.nm-gb-customers--triple .nm-gb-check-badge {
  right: -3px;
  bottom: -3px;
  width: 13px;
  height: 13px;
  font-size: 8.5px;
}

/* ====== 中部区：紧致压缩边框及背景占位，让杂乱食物群贴满框内无多余上下空位 ====== */
.nm-gb-mid {
  flex: 0 0 auto;
  min-height: 0;
  position: relative;
  z-index: 4;
  padding: 5px 12px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #171b2d;
  overflow: hidden;
}

.nm-gb-mat {
  position: relative;
  width: min(100%, 396px, calc(clamp(216px, 33.5vh, 268px) * 100 / 68));
  aspect-ratio: 100 / 68;
  max-height: clamp(216px, 33.5vh, 268px);
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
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
    inset 0 8px 20px rgba(0, 0, 0, 0.44),
    inset 0 0 0 4px rgba(255, 244, 224, 0.032),
    0 5px 16px rgba(6, 9, 20, 0.4);
  overflow: hidden;
}

.nm-gb-board-layer {
  position: relative;
  flex: 0 0 auto;
}

@keyframes nm-wok-toss-mat {
  0% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
  18% { transform: translate3d(-4px, -6px, 0) rotate(-1.5deg) scale(1.015); }
  38% { transform: translate3d(5px, -8px, 0) rotate(1.7deg) scale(1.025); }
  58% { transform: translate3d(-4px, 3px, 0) rotate(-1.1deg) scale(0.99); }
  78% { transform: translate3d(3px, -3px, 0) rotate(0.7deg) scale(1.008); }
  100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
}

@keyframes nm-wok-toss-board {
  0% { transform: scale(1) rotate(0deg); }
  28% { transform: scale(1.04) translateY(-4px) rotate(-1.2deg); }
  62% { transform: scale(0.97) translateY(2px) rotate(1deg); }
  100% { transform: scale(1) rotate(0deg); }
}

.nm-gb-mat--shuffling {
  animation: nm-wok-toss-mat 420ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
  border-color: rgba(255, 183, 77, 0.72);
  box-shadow:
    inset 0 8px 20px rgba(0, 0, 0, 0.44),
    0 0 22px rgba(255, 148, 64, 0.56);
}

.nm-gb-board--shuffling {
  animation: nm-wok-toss-board 420ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-callnext-banner {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 8px;
  margin: 0 auto;
  z-index: 250;
  width: fit-content;
  max-width: calc(100% - 16px);
  padding: 5px 7px 5px 10px;
  border-radius: 999px;
  background: rgba(12, 24, 38, 0.92);
  border: 1.5px solid rgba(77, 208, 225, 0.85);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55), 0 0 14px rgba(77, 208, 225, 0.32);
  color: #e4fbff;
  font-size: 10.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  animation: nm-pop-in 200ms cubic-bezier(0.22, 1.35, 0.36, 1) both;
}

.nm-gb-callnext-cancel {
  border: none;
  border-radius: 999px;
  padding: 2px 8px;
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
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

.nm-gb-toolbar--quad {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
  width: 100%;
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
  transition: transform 110ms ease, opacity 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
}

.nm-gb-toolbar--quad .nm-gb-tool-btn {
  height: 44px;
  padding: 4px 6px;
  border-radius: 11px;
  flex-direction: column;
  align-items: stretch;
  justify-content: space-between;
  gap: 2px;
}

.nm-gb-tool-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  width: 100%;
}

.nm-gb-tool-icon {
  font-size: 13px;
  line-height: 1;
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

.nm-gb-tool-btn--shuffle {
  border-color: rgba(255, 138, 61, 0.56);
  background: linear-gradient(135deg, rgba(84, 48, 34, 0.96), rgba(44, 30, 48, 0.96));
}

.nm-gb-tool-btn--callnext {
  border-color: rgba(77, 208, 225, 0.56);
  background: linear-gradient(135deg, rgba(32, 58, 92, 0.96), rgba(24, 34, 62, 0.96));
}

.nm-gb-tool-btn--selecting {
  border-color: #4dd0e1;
  box-shadow: 0 0 0 2px rgba(77, 208, 225, 0.45), 0 0 14px rgba(77, 208, 225, 0.55);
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

.nm-gb-toolbar--quad .nm-gb-tool-name {
  font-size: 10.5px;
  font-weight: 800;
  line-height: 1.15;
  text-align: center;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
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

.nm-gb-toolbar--quad .nm-gb-tool-count {
  min-width: 20px;
  height: 16px;
  padding: 0 4px;
  font-size: 9.5px;
}

.nm-gb-tool-count--orange {
  background: #ffab5e;
  color: #2b1204;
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

.nm-gb-bonus-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 800;
  color: var(--nm-neon-green);
  line-height: 1.15;
}

/* 暂停弹层 */
.nm-gb-pause-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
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

const CIRCLED_NUMS = ['①', '②', '③', '④', '⑤'] as const;
function toCircledNumber(n: number): string {
  return CIRCLED_NUMS[n - 1] ?? String(n);
}

interface TurnCoordinates {
  startPt?: Point2D;
  startRotation?: number;
  trayPoints: Map<number, Point2D>;
  customerCardPoints: Map<number, Point2D>;
  customerItemPoints: Map<string, Point2D>;
  boardCenter: Point2D;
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
  const [matSize, setMatSize] = useState({ width: 380, height: 258 });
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
  const [shufflingMat, setShufflingMat] = useState(false);
  const [selectingCallNext, setSelectingCallNext] = useState(false);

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
    setShufflingMat(false);
    setSelectingCallNext(false);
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

  const canCallNext = canUseTool(gameState, 'callNext');

  // Esc、暂停或叫号工具不可用时自动退出「轻选客模式」
  useEffect(() => {
    if (!selectingCallNext) return;
    if (paused || !canCallNext) {
      setSelectingCallNext(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectingCallNext(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectingCallNext, paused, canCallNext]);

  // 采样动效所需起终点坐标（需在状态更新前采集）
  const captureTurnCoordinates = useCallback(
    (startPt?: Point2D, startRotation?: number): TurnCoordinates => {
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

      const boardCenter = getCenterPoint(boardRef.current) ?? {
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.45,
      };

      return {
        startPt,
        startRotation,
        trayPoints,
        customerCardPoints,
        customerItemPoints,
        boardCenter,
      };
    },
    [gameState.activeCustomers]
  );

  // 统一事件动效与终局结算管线（CLICK_TILE 与 USE_TOOL('callNext') 共同复用）
  const processTurnEvents = useCallback(
    (prevState: GameState, nextState: GameState, coords: TurnCoordinates) => {
      const events = nextState.lastEvents;
      const startPt = coords.startPt ?? coords.boardCenter;
      const startRotation = coords.startRotation ?? 0;
      let maxFlyEndMs = 220;

      // 1. 直接飞菜事件 / 暂存空盘事件 / 解锁压盖事件
      for (const evt of events) {
        if (evt.type === 'tile_to_customer' && !evt.isChain) {
          const itemHideKey = `${evt.customerUid}_${evt.itemIndex}`;
          const itemPosKey = `${evt.customerSlotIndex}_${evt.itemIndex}`;
          const toPt =
            coords.customerItemPoints.get(itemPosKey) ??
            coords.customerCardPoints.get(evt.customerSlotIndex) ??
            { x: window.innerWidth / 2, y: 120 };

          soundEngine.playServe(evt.combo);

          setHiddenCustomerItems((prev) => ({ ...prev, [itemHideKey]: true }));
          flyLayerRef.current?.launchFood({
            foodId: evt.foodId,
            from: startPt,
            to: toPt,
            size: 60,
            durationMs: 205,
            startRotation,
            onLand: () => {
              setHiddenCustomerItems((prev) => {
                const copy = { ...prev };
                delete copy[itemHideKey];
                return copy;
              });
              triggerJelly(`cust_${itemHideKey}`);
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
          const toPt = coords.trayPoints.get(evt.trayIndex) ?? {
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
            startRotation,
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
      }

      // 2. 探店美食博主乱序温和提示（直接上菜或连锁上菜破序均触发）
      const brokenEvents = events.filter(
        (e): e is Extract<(typeof events)[number], { type: 'blogger_order_broken' }> =>
          e.type === 'blogger_order_broken'
      );
      for (const evt of brokenEvents) {
        const cPt = coords.customerCardPoints.get(evt.slotIndex) ?? {
          x: window.innerWidth / 2,
          y: 120,
        };
        flyLayerRef.current?.spawnToast({
          text: '乱序啦 · 仍可继续出餐',
          x: cPt.x,
          y: Math.max(86, cPt.y - 12),
          tone: 'info',
          delayMs: 140,
          durationMs: 1280,
        });
      }

      // 3. 空盘连锁解套多米诺演出（按 120ms 阶梯依次飞出 + 递增五声音阶 + 炫彩飘字）
      const chainEvents = events.filter(
        (e): e is Extract<(typeof events)[number], { type: 'tile_to_customer' }> =>
          e.type === 'tile_to_customer' && e.isChain
      );

      if (chainEvents.length > 0) {
        const pendingGhosts: Record<number, FoodTile> = {};
        const hiddenChainKeys: Record<string, boolean> = {};
        for (const evt of chainEvents) {
          hiddenChainKeys[`${evt.customerUid}_${evt.itemIndex}`] = true;
          const idx = evt.fromTrayIndex;
          if (idx === undefined) continue;
          const prevTile = prevState.tiles.find((t) => t.uid === evt.tileUid);
          if (prevTile) pendingGhosts[idx] = prevTile;
        }
        if (Object.keys(pendingGhosts).length > 0) {
          setGhostTrayTiles((prev) => ({ ...prev, ...pendingGhosts }));
        }
        if (Object.keys(hiddenChainKeys).length > 0) {
          setHiddenCustomerItems((prev) => ({ ...prev, ...hiddenChainKeys }));
        }

        flyLayerRef.current?.spawnToast({
          text: `连锁解套 ×${chainEvents.length}！`,
          subText: chainEvents.length >= 2 ? '多米诺爆单爽翻天~' : '空盘秒腾位！',
          x: coords.boardCenter.x,
          y: coords.boardCenter.y - 28,
          tone: 'chain',
          delayMs: 165,
          durationMs: 1080,
        });

        chainEvents.forEach((evt, idx) => {
          const delayMs = 190 + idx * 120;
          const fromTrayIdx = evt.fromTrayIndex ?? 0;
          const itemHideKey = `${evt.customerUid}_${evt.itemIndex}`;
          const samePrevCustomer =
            prevState.activeCustomers[evt.customerSlotIndex]?.uid === evt.customerUid;
          const fromPt = coords.trayPoints.get(fromTrayIdx) ?? {
            x: window.innerWidth / 2,
            y: window.innerHeight - 110,
          };
          const toPt =
            (samePrevCustomer
              ? coords.customerItemPoints.get(`${evt.customerSlotIndex}_${evt.itemIndex}`)
              : undefined) ??
            coords.customerCardPoints.get(evt.customerSlotIndex) ?? {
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
              setHiddenCustomerItems((prev) => {
                if (!(itemHideKey in prev)) return prev;
                const copy = { ...prev };
                delete copy[itemHideKey];
                return copy;
              });
              triggerJelly(`cust_card_${evt.customerSlotIndex}`);
              triggerJelly(`cust_${itemHideKey}`);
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

      // 4. 微醺拼单大哥追单演出（播放酒杯碰响 + 卡片果冻弹跳 + 惊喜飘字）
      const extraItemEvents = events.filter(
        (e): e is Extract<(typeof events)[number], { type: 'customer_extra_item' }> =>
          e.type === 'customer_extra_item'
      );
      const extraCustomerUids = new Set<string>();
      extraItemEvents.forEach((evt, idx) => {
        extraCustomerUids.add(evt.customerUid);
        const evtIndex = events.indexOf(evt);
        let preLandingMs = 205 + idx * 120;
        for (let i = evtIndex - 1; i >= 0; i -= 1) {
          const prevEvt = events[i];
          if (prevEvt.type === 'tile_to_customer' && prevEvt.customerUid === evt.customerUid) {
            if (prevEvt.isChain) {
              const chainIdx = chainEvents.indexOf(prevEvt);
              preLandingMs = 190 + Math.max(0, chainIdx) * 120 + 215;
            } else {
              preLandingMs = 205;
            }
            break;
          }
        }
        const cPt = coords.customerCardPoints.get(evt.slotIndex) ?? {
          x: window.innerWidth / 2,
          y: 120,
        };
        scheduleFx(() => {
          soundEngine.playDrunkExtra();
          triggerJelly(`cust_card_${evt.slotIndex}`);
        }, preLandingMs);
        flyLayerRef.current?.spawnToast({
          text: '老板再来一份！',
          subText: '微醺追单 · 补齐 +140',
          x: cPt.x,
          y: Math.max(76, cPt.y - 28),
          tone: 'special',
          delayMs: preLandingMs,
          durationMs: 1240,
        });
        maxFlyEndMs = Math.max(maxFlyEndMs, preLandingMs + 260);
      });

      // 5. 食客结账离场口碑飘字与特殊食客音效（与 playCustomerComplete 去重，不叠播）
      const completedEvents = events.filter(
        (e): e is Extract<(typeof events)[number], { type: 'customer_completed' }> =>
          e.type === 'customer_completed'
      );
      completedEvents.forEach((evt, idx) => {
        const extraOffset = extraCustomerUids.has(evt.customerUid) ? 240 : 0;
        const delayMs =
          240 + idx * 140 + (chainEvents.length > 0 && idx > 0 ? 180 : 0) + extraOffset;
        const cPt = coords.customerCardPoints.get(evt.slotIndex) ?? {
          x: window.innerWidth / 2,
          y: 120,
        };
        const subParts: string[] = [];
        if (evt.speedBonus >= 50) subParts.push(`极速+${evt.speedBonus}`);
        else if (evt.speedBonus > 0) subParts.push(`热乎+${evt.speedBonus}`);
        if (evt.specialBonus > 0) {
          if (evt.customerType === 'delivery') subParts.push(`准时达+${evt.specialBonus}`);
          else if (evt.customerType === 'foodie') subParts.push(`大胃王+${evt.specialBonus}`);
          else if (evt.customerType === 'blogger') subParts.push(`完美顺序+${evt.specialBonus}`);
          else if (evt.customerType === 'drunk') subParts.push(`微醺 +${evt.specialBonus}`);
          else subParts.push(`彩蛋+${evt.specialBonus}`);
        }

        scheduleFx(() => {
          if (evt.customerType === 'foodie') {
            soundEngine.playFoodieComplete();
          } else if (evt.customerType === 'blogger' && evt.specialBonus > 0) {
            soundEngine.playBloggerPerfect();
          } else if (evt.customerType === 'drunk') {
            soundEngine.playDrunkComplete();
          } else {
            soundEngine.playCustomerComplete();
          }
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
        maxFlyEndMs = Math.max(maxFlyEndMs, delayMs + 220);
      });

      // 6. 通关 / 爆盘失败（留出最后一道飞菜落位收尾时间）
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
    [scheduleFx, triggerJelly, sessionKey, onGameWon, onGameFailed]
  );

  // 核心点击食材交互 + 抛物线飞菜 + 统一事件演出管线
  const handleTileClick = useCallback(
    (tile: FoodTile) => {
      if (paused || gameState.status !== 'playing') return;
      if (selectingCallNext) {
        setSelectingCallNext(false);
      }
      soundEngine.unlock();

      // 被压盖食材轻抖提示（绝不触发误操作）
      if (tile.coveredBy.length > 0) {
        soundEngine.playClick();
        setBlockedShakeUid(null);
        window.requestAnimationFrame(() => setBlockedShakeUid(tile.uid));
        scheduleFx(() => setBlockedShakeUid((cur) => (cur === tile.uid ? null : cur)), 240);
        return;
      }

      const startPt =
        getCenterPoint(tileElRefs.current.get(tile.uid)) ??
        getCenterPoint(boardRef.current) ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      const coords = captureTurnCoordinates(startPt, tile.rotation);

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

      processTurnEvents(gameState, nextState, coords);
    },
    [
      paused,
      gameState,
      selectingCallNext,
      captureTurnCoordinates,
      getCurrentElapsedMs,
      week,
      tutorialSeen,
      tutorialHidden,
      onDismissTutorial,
      scheduleFx,
      processTurnEvents,
    ]
  );

  // 使用免费工具：撤回一步
  const handleUndo = useCallback(() => {
    if (paused || !canUseTool(gameState, 'undo')) return;
    setSelectingCallNext(false);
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
    setSelectingCallNext(false);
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

  // 使用免费工具：颠勺洗牌（~420ms 颠勺抖动 + 锅气音效 + 飘字）
  const handleShuffle = useCallback(() => {
    if (paused || !canUseTool(gameState, 'shuffle')) return;
    setSelectingCallNext(false);
    soundEngine.unlock();
    const nextState = gameReducer(gameState, { type: 'USE_TOOL', tool: 'shuffle' });
    if (nextState === gameState) return;

    soundEngine.playShuffle();
    setGameState(nextState);
    setShufflingMat(false);
    window.requestAnimationFrame(() => {
      setShufflingMat(true);
      scheduleFx(() => setShufflingMat(false), 430);
    });

    const boardPt = getCenterPoint(boardRef.current);
    if (boardPt) {
      flyLayerRef.current?.spawnBurst({
        x: boardPt.x,
        y: boardPt.y,
        color: '#FF9F43',
        count: 10,
      });
      flyLayerRef.current?.spawnToast({
        text: '热锅颠一颠！',
        x: boardPt.x,
        y: boardPt.y - 24,
        tone: 'special',
        durationMs: 920,
      });
    }
  }, [paused, gameState, scheduleFx]);

  // 执行吆喝叫号（支持指定客户或自动选最卡客户）并接入统一事件动效管线
  const executeCallNext = useCallback(
    (targetCustomerUid?: string) => {
      if (paused || !canUseTool(gameState, 'callNext')) {
        setSelectingCallNext(false);
        return;
      }
      soundEngine.unlock();
      const coords = captureTurnCoordinates();
      const nextState = gameReducer(gameState, {
        type: 'USE_TOOL',
        tool: 'callNext',
        targetCustomerUid,
      });
      setSelectingCallNext(false);
      if (nextState === gameState) return;

      soundEngine.playCallNext();
      setGameState(nextState);

      const calledEvt = nextState.lastEvents.find(
        (e): e is Extract<(typeof nextState.lastEvents)[number], { type: 'customer_called_next' }> =>
          e.type === 'customer_called_next'
      );
      const slotIdx = calledEvt?.slotIndex ?? 0;
      const cPt = coords.customerCardPoints.get(slotIdx) ?? coords.boardCenter;
      triggerJelly(`cust_card_${slotIdx}`);
      flyLayerRef.current?.spawnToast({
        text: '下位先来！',
        x: cPt.x,
        y: Math.max(74, cPt.y - 24),
        tone: 'unlock',
        durationMs: 900,
      });

      processTurnEvents(gameState, nextState, coords);
    },
    [paused, gameState, captureTurnCoordinates, triggerJelly, processTurnEvents]
  );

  // 点击底部「吆喝叫号」按钮：首次进入轻选客模式，再点一次自动换走最卡顾客
  const handleCallNextButtonClick = useCallback(() => {
    if (paused || !canUseTool(gameState, 'callNext')) return;
    soundEngine.unlock();
    if (!selectingCallNext) {
      soundEngine.playClick();
      setSelectingCallNext(true);
      return;
    }
    executeCallNext(undefined);
  }, [paused, gameState, selectingCallNext, executeCallNext]);

  // 严格按 BOARD_LOGICAL_WIDTH × BOARD_LOGICAL_HEIGHT (100×68) 等比缩放，确保屏幕所见叠层与引擎 100% 一致
  const { boardPxWidth, boardPxHeight, tileSize } = useMemo(() => {
    const innerW = Math.max(200, matSize.width - 8);
    const innerH = Math.max(136, matSize.height - 8);
    const unitScale = Math.min(
      innerW / BOARD_LOGICAL_WIDTH,
      innerH / BOARD_LOGICAL_HEIGHT
    );
    return {
      boardPxWidth: Math.round(unitScale * BOARD_LOGICAL_WIDTH),
      boardPxHeight: Math.round(unitScale * BOARD_LOGICAL_HEIGHT),
      tileSize: Math.round(unitScale * TILE_VISUAL_SIZE),
    };
  }, [matSize.width, matSize.height]);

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
          const boardX = ((event.clientX - rect.left) / rect.width) * BOARD_LOGICAL_WIDTH;
          const boardY = ((event.clientY - rect.top) / rect.height) * BOARD_LOGICAL_HEIGHT;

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
  const canShuffle = canUseTool(gameState, 'shuffle');
  const hasLockedTray = gameState.traySlots.some((s) => s.locked);
  const isTripleCustomers = gameState.activeCustomers.length >= 3;
  const hasQuadTools =
    week >= 4 ||
    gameState.config.tools.shuffle > 0 ||
    gameState.config.tools.callNext > 0;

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

    const ringRadius = isTripleCustomers ? 14 : 17.5;
    const ringCirc = 2 * Math.PI * ringRadius;
    const ringDashOffset = ringCirc * (1 - ratio);

    const mood: CustomerMood =
      unfulfilled === 0
        ? 'happy'
        : timedDelivery && remainingSec !== null && remainingSec <= 12
          ? 'urgent'
          : 'waiting';

    const standeeUrl = getCustomerStandeeImage(customer.type, customer.avatarId);
    const isMultiRowOrder = customer.items.length >= 4;
    const isCompactOrder = customer.items.length >= 3;
    const cardJelly = Boolean(jellyPulses[`cust_card_${slotIndex}`]);

    const isBlogger = customer.type === 'blogger';
    const isDrunk = customer.type === 'drunk';
    const isBloggerStrictActive =
      isBlogger && Boolean(customer.orderedStrict) && !customer.strictOrderBroken;
    const nextStrictItemIdx = isBloggerStrictActive
      ? customer.items.findIndex((i) => !i.fulfilled)
      : -1;
    const isSelectableTarget = selectingCallNext && canCallNext;

    const stickerSize = isTripleCustomers
      ? isMultiRowOrder
        ? 42
        : isCompactOrder
          ? 44
          : 52
      : isMultiRowOrder
        ? 44
        : isCompactOrder
          ? 50
          : 56;

    return (
      <div
        key={customer.uid}
        ref={(el) => {
          if (el) customerCardRefs.current.set(slotIndex, el);
          else customerCardRefs.current.delete(slotIndex);
        }}
        role={isSelectableTarget ? 'button' : undefined}
        tabIndex={isSelectableTarget ? 0 : undefined}
        aria-label={isSelectableTarget ? `换走 ${customer.displayName ?? '该食客'}` : undefined}
        data-customer-slot={slotIndex}
        data-customer-uid={customer.uid}
        data-customer-type={customer.type}
        data-delivery-expired={customer.bonusExpired ? 'true' : 'false'}
        data-strict-broken={customer.strictOrderBroken ? 'true' : 'false'}
        data-extra-triggered={customer.extraItemTriggered ? 'true' : 'false'}
        className={[
          'nm-gb-customer-slot',
          cardJelly ? 'nm-gb-jelly' : '',
          isSelectableTarget ? 'nm-gb-customer-slot--selectable' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={
          isSelectableTarget
            ? () => executeCallNext(customer.uid)
            : undefined
        }
        onKeyDown={
          isSelectableTarget
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  executeCallNext(customer.uid);
                }
              }
            : undefined
        }
      >
        {/* 叫号选客模式提示徽标 */}
        {isSelectableTarget && (
          <span className="nm-gb-select-prompt-pill" data-testid={`call-next-target-${slotIndex}`}>
            点此换走
          </span>
        )}

        {/* 漫画尖尾对话气泡 */}
        <div className="nm-gb-comic-bubble-wrap">
          <div
            className={[
              'nm-gb-comic-bubble',
              isAlmostDone ? 'nm-gb-comic-bubble--almost' : '',
              timedDelivery ? 'nm-gb-comic-bubble--delivery' : '',
              customer.type === 'foodie' ? 'nm-gb-comic-bubble--foodie' : '',
              isBlogger ? 'nm-gb-comic-bubble--blogger' : '',
              isDrunk ? 'nm-gb-comic-bubble--drunk' : '',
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
            ) : customer.type === 'foodie' ? (
              <span className="nm-gb-bubble-badge nm-gb-bubble-badge--foodie">
                大胃王 +180
              </span>
            ) : isBlogger ? (
              <span
                className={[
                  'nm-gb-bubble-badge',
                  customer.strictOrderBroken
                    ? 'nm-gb-bubble-badge--broken'
                    : 'nm-gb-bubble-badge--blogger',
                ].join(' ')}
              >
                {customer.strictOrderBroken ? '已乱序' : '顺序 +200'}
              </span>
            ) : isDrunk ? (
              <span
                className={[
                  'nm-gb-bubble-badge',
                  customer.extraItemTriggered
                    ? 'nm-gb-bubble-badge--drunk-extra'
                    : 'nm-gb-bubble-badge--drunk',
                ].join(' ')}
              >
                {customer.extraItemTriggered ? '加菜 +140' : '微醺 +140'}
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
              size={isTripleCustomers ? 84 : 104}
            />
          )}

          {/* 外卖小哥头盔侧 18 秒绿/黄进度环 */}
          {timedDelivery && remainingSec !== null && (
            <div className="nm-gb-delivery-ring-badge">
              <svg
                className="nm-gb-timer-ring"
                viewBox={isTripleCustomers ? '0 0 34 34' : '0 0 42 42'}
                aria-hidden="true"
                data-testid={`delivery-ring-${slotIndex}`}
              >
                <circle
                  cx={isTripleCustomers ? 17 : 21}
                  cy={isTripleCustomers ? 17 : 21}
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth={isTripleCustomers ? '3' : '3.5'}
                />
                <circle
                  cx={isTripleCustomers ? 17 : 21}
                  cy={isTripleCustomers ? 17 : 21}
                  r={ringRadius}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth={isTripleCustomers ? '3' : '3.5'}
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
          <div
            className={[
              'nm-gb-body-orders',
              isMultiRowOrder ? 'nm-gb-body-orders--multi' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label="食客订单"
          >
            {customer.items.map((item, itemIdx) => {
              const itemPosKey = `${slotIndex}_${itemIdx}`;
              const itemHideKey = `${customer.uid}_${itemIdx}`;
              const visuallyDone = item.fulfilled && !hiddenCustomerItems[itemHideKey];
              const itemJelly = Boolean(jellyPulses[`cust_${itemHideKey}`]);
              const isStrictNext = itemIdx === nextStrictItemIdx && !visuallyDone;
              const showOrderBadge = isBlogger || item.orderIndex !== undefined;
              const seqNum = item.orderIndex ?? itemIdx + 1;
              const foodName = getFoodMeta(item.foodId)?.shortName ?? item.foodId;

              return (
                <div
                  key={`${customer.uid}_${itemIdx}`}
                  ref={(el) => {
                    if (el) customerItemRefs.current.set(itemPosKey, el);
                    else customerItemRefs.current.delete(itemPosKey);
                  }}
                  data-customer-item={itemPosKey}
                  data-food-id={item.foodId}
                  data-fulfilled={item.fulfilled ? 'true' : 'false'}
                  data-strict-next={isStrictNext ? 'true' : 'false'}
                  title={foodName}
                  className={[
                    'nm-gb-order-slot',
                    isMultiRowOrder
                      ? 'nm-gb-order-slot--multi'
                      : isCompactOrder
                        ? 'nm-gb-order-slot--compact'
                        : '',
                    visuallyDone ? 'nm-gb-order-slot--done' : '',
                    isStrictNext ? 'nm-gb-order-slot--strict-next' : '',
                    itemJelly ? 'nm-gb-jelly' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {showOrderBadge && (
                    <span
                      className={[
                        'nm-gb-order-seq',
                        visuallyDone
                          ? 'nm-gb-order-seq--done'
                          : customer.strictOrderBroken
                            ? 'nm-gb-order-seq--broken'
                            : isStrictNext
                              ? 'nm-gb-order-seq--next'
                              : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-label={`第 ${seqNum} 顺位`}
                    >
                      {toCircledNumber(seqNum)}
                    </span>
                  )}
                  <FoodSticker
                    foodId={item.foodId}
                    size={stickerSize}
                    compact
                    style={{ width: '96%', height: '96%', opacity: visuallyDone ? 0.85 : 1 }}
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
              className={[
                'nm-gb-customers',
                isTripleCustomers ? 'nm-gb-customers--triple' : '',
              ]
                .filter(Boolean)
                .join(' ')}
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
        <div
          ref={matRef}
          className={[
            'nm-gb-mat',
            shufflingMat ? 'nm-gb-mat--shuffling' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <div
            ref={boardRef}
            className={[
              'nm-gb-board-layer',
              shufflingMat ? 'nm-gb-board--shuffling' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            data-testid="game-board-area"
            style={{ width: boardPxWidth, height: boardPxHeight }}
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
                    left: `${(tile.x / BOARD_LOGICAL_WIDTH) * 100}%`,
                    top: `${(tile.y / BOARD_LOGICAL_HEIGHT) * 100}%`,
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

          {/* 吆喝叫号轻选客提示条 */}
          {selectingCallNext && (
            <div className="nm-gb-callnext-banner" role="status" data-testid="callnext-select-banner">
              <span>📣 点上方食客换走，或再点【叫号】自动换</span>
              <button
                type="button"
                className="nm-gb-callnext-cancel"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectingCallNext(false);
                }}
              >
                取消
              </button>
            </div>
          )}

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

        {/* 免费夜市绝活工具栏（W1~W3 为双工具，W4~W20 切换为紧凑 4 格工具栏） */}
        {hasQuadTools ? (
          <>
            <div className="nm-gb-toolbar nm-gb-toolbar--quad" aria-label="夜市绝活工具栏">
              <button
                type="button"
                className="nm-gb-tool-btn"
                disabled={!canUndo}
                data-testid="tool-undo-btn"
                onClick={handleUndo}
              >
                <span className="nm-gb-tool-top">
                  <span className="nm-gb-tool-icon" aria-hidden="true">↩</span>
                  <span
                    className={`nm-gb-tool-count ${gameState.toolsRemaining.undo === 0 ? 'nm-gb-tool-count--empty' : ''}`}
                  >
                    ×{gameState.toolsRemaining.undo}
                  </span>
                </span>
                <span className="nm-gb-tool-name">撤回一步</span>
              </button>

              <button
                type="button"
                className="nm-gb-tool-btn nm-gb-tool-btn--add"
                disabled={!canAddTray}
                data-testid="tool-add-tray-btn"
                onClick={handleAddTray}
              >
                <span className="nm-gb-tool-top">
                  <span className="nm-gb-tool-icon" aria-hidden="true">＋</span>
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
                </span>
                <span className="nm-gb-tool-name">临时加盘</span>
              </button>

              <button
                type="button"
                className="nm-gb-tool-btn nm-gb-tool-btn--shuffle"
                disabled={!canShuffle}
                data-testid="tool-shuffle-btn"
                onClick={handleShuffle}
              >
                <span className="nm-gb-tool-top">
                  <span className="nm-gb-tool-icon" aria-hidden="true">🍳</span>
                  <span
                    className={[
                      'nm-gb-tool-count',
                      gameState.toolsRemaining.shuffle > 0
                        ? 'nm-gb-tool-count--orange'
                        : 'nm-gb-tool-count--empty',
                    ].join(' ')}
                  >
                    ×{gameState.toolsRemaining.shuffle}
                  </span>
                </span>
                <span className="nm-gb-tool-name">颠勺洗牌</span>
              </button>

              <button
                type="button"
                className={[
                  'nm-gb-tool-btn nm-gb-tool-btn--callnext',
                  selectingCallNext ? 'nm-gb-tool-btn--selecting' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={!canCallNext}
                data-testid="tool-call-next-btn"
                onClick={handleCallNextButtonClick}
              >
                <span className="nm-gb-tool-top">
                  <span className="nm-gb-tool-icon" aria-hidden="true">📣</span>
                  <span
                    className={[
                      'nm-gb-tool-count',
                      gameState.toolsRemaining.callNext > 0
                        ? 'nm-gb-tool-count--cyan'
                        : 'nm-gb-tool-count--empty',
                    ].join(' ')}
                  >
                    ×{gameState.toolsRemaining.callNext}
                  </span>
                </span>
                <span className="nm-gb-tool-name">
                  {selectingCallNext ? '再点自动换' : '吆喝叫号'}
                </span>
              </button>
            </div>
            <div
              className="nm-gb-bonus-strip"
              title={`结算时每保留 1 次免费工具 +${UNUSED_TOOL_BONUS} 口碑`}
            >
              <span>🧰 每省 1 次免费工具，收摊额外 +{UNUSED_TOOL_BONUS} 口碑</span>
            </div>
          </>
        ) : (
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
        )}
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
