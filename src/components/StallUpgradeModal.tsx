import { useEffect, useRef } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { getNextStallConfig, getStallConfig } from '../data/stallLevels';
import type { StallLevel } from '../types/game';
import { StallBackdrop } from './StallBackdrop';

/** StallUpgradeModal 对外 Props 接口 */
export interface StallUpgradeModalProps {
  open: boolean;
  previousLevel: StallLevel;
  newLevel: StallLevel;
  totalStars: number;
  onClose: () => void;
  /** 确认按钮文案（默认 "太棒啦，继续出摊"） */
  confirmLabel?: string;
  /** 打开时是否自动播放升级庆典音效（默认 true） */
  autoPlaySound?: boolean;
}

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  delay: string;
  duration: string;
  drift: string;
  width: number;
  height: number;
  rotation: number;
}

/** 确定性彩带配置（避免每次渲染重新随机抖动） */
const CONFETTI_PIECES: readonly ConfettiPiece[] = [
  { id: 0, left: '6%', color: '#FFD54F', delay: '0s', duration: '2.4s', drift: '18px', width: 8, height: 14, rotation: 24 },
  { id: 1, left: '14%', color: '#FF5E7E', delay: '0.18s', duration: '2.7s', drift: '-14px', width: 7, height: 12, rotation: -32 },
  { id: 2, left: '22%', color: '#4DD0E1', delay: '0.32s', duration: '2.5s', drift: '12px', width: 9, height: 9, rotation: 45 },
  { id: 3, left: '31%', color: '#5CE69A', delay: '0.1s', duration: '2.9s', drift: '-18px', width: 7, height: 13, rotation: -18 },
  { id: 4, left: '40%', color: '#FFB74D', delay: '0.44s', duration: '2.6s', drift: '10px', width: 8, height: 12, rotation: 28 },
  { id: 5, left: '49%', color: '#FFF3C4', delay: '0.06s', duration: '2.3s', drift: '-10px', width: 7, height: 14, rotation: -40 },
  { id: 6, left: '57%', color: '#FF5E7E', delay: '0.28s', duration: '2.8s', drift: '16px', width: 8, height: 11, rotation: 18 },
  { id: 7, left: '66%', color: '#FFD54F', delay: '0.14s', duration: '2.45s', drift: '-15px', width: 9, height: 13, rotation: -22 },
  { id: 8, left: '74%', color: '#4DD0E1', delay: '0.38s', duration: '2.65s', drift: '14px', width: 7, height: 12, rotation: 36 },
  { id: 9, left: '83%', color: '#5CE69A', delay: '0.22s', duration: '2.55s', drift: '-12px', width: 8, height: 10, rotation: -16 },
  { id: 10, left: '91%', color: '#FF8A3D', delay: '0.08s', duration: '2.85s', drift: '-20px', width: 7, height: 14, rotation: 42 },
  { id: 11, left: '18%', color: '#FFE082', delay: '0.7s', duration: '2.5s', drift: '20px', width: 6, height: 11, rotation: -26 },
  { id: 12, left: '36%', color: '#FF85A1', delay: '0.82s', duration: '2.7s', drift: '-12px', width: 8, height: 12, rotation: 30 },
  { id: 13, left: '62%', color: '#7AE7F2', delay: '0.64s', duration: '2.4s', drift: '14px', width: 7, height: 13, rotation: -34 },
  { id: 14, left: '79%', color: '#FFB74D', delay: '0.9s', duration: '2.6s', drift: '-16px', width: 8, height: 11, rotation: 22 },
  { id: 15, left: '46%', color: '#5CE69A', delay: '0.52s', duration: '2.75s', drift: '12px', width: 6, height: 12, rotation: 14 },
] as const;

const UPGRADE_STYLES = `
.nm-upgrade-overlay {
  position: fixed;
  inset: 0;
  z-index: 65;
  background: rgba(6, 9, 20, 0.84);
  backdrop-filter: blur(7px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  overflow: hidden;
}

.nm-upgrade-confetti-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

@keyframes nm-confetti-fall {
  0% {
    transform: translate3d(0, -10vh, 0) rotate(0deg);
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  85% {
    opacity: 0.95;
  }
  100% {
    transform: translate3d(var(--nm-drift, 12px), 108vh, 0) rotate(540deg);
    opacity: 0;
  }
}

.nm-upgrade-confetti {
  position: absolute;
  top: -16px;
  border-radius: 2px;
  animation: nm-confetti-fall linear infinite;
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.25);
}

.nm-upgrade-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 404px;
  max-height: min(92dvh, 720px);
  overflow-y: auto;
  border-radius: 24px;
  padding: 20px 15px 16px;
  background:
    radial-gradient(circle at 50% 0%, rgba(255, 213, 79, 0.24), transparent 55%),
    linear-gradient(180deg, #272e54 0%, #161a30 100%);
  border: 2px solid rgba(255, 213, 79, 0.62);
  box-shadow:
    0 0 42px rgba(255, 183, 77, 0.26),
    0 24px 64px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.nm-upgrade-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.nm-upgrade-kicker {
  padding: 3px 11px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  box-shadow: 0 4px 12px rgba(255, 183, 77, 0.35);
}

.nm-upgrade-title {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
  color: #fff6dc;
  text-shadow:
    0 2px 0 #5b2810,
    0 0 22px rgba(255, 213, 79, 0.65);
}

.nm-upgrade-lv-pill {
  font-size: 13px;
  font-weight: 800;
  color: var(--nm-warm-gold);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.nm-upgrade-compare {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 7px;
}

.nm-upgrade-stage-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.nm-upgrade-preview-frame {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  background: #14182b;
}

.nm-upgrade-preview-frame--old {
  filter: brightness(0.8) saturate(0.75);
}

.nm-upgrade-preview-frame--new {
  border-color: rgba(255, 213, 79, 0.85);
  box-shadow:
    0 0 0 2px rgba(255, 183, 77, 0.25),
    0 8px 20px rgba(255, 183, 77, 0.24);
}

.nm-upgrade-preview-tag {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 3;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 800;
  background: rgba(14, 17, 32, 0.78);
  color: var(--nm-text-secondary);
}

.nm-upgrade-preview-tag--new {
  background: linear-gradient(135deg, #ffe082, #ff9f43);
  color: #2b1608;
}

.nm-upgrade-sign {
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 6px;
  z-index: 3;
  text-align: center;
  padding: 2px 4px;
  border-radius: 6px;
  background: rgba(14, 17, 32, 0.74);
  font-size: 10px;
  font-weight: 800;
  color: #fff6dc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nm-upgrade-stage-name {
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nm-upgrade-stage-name--new {
  color: var(--nm-warm-gold);
  font-weight: 800;
}

@keyframes nm-arrow-pulse {
  0%, 100% {
    transform: translateX(0);
    opacity: 0.85;
  }
  50% {
    transform: translateX(3px);
    opacity: 1;
  }
}

.nm-upgrade-arrow {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: rgba(255, 213, 79, 0.18);
  border: 1px solid rgba(255, 213, 79, 0.55);
  color: var(--nm-warm-gold);
  font-size: 13px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  animation: nm-arrow-pulse 1.1s ease-in-out infinite;
  margin-bottom: 18px;
}

.nm-upgrade-desc-box {
  padding: 11px 12px;
  border-radius: 14px;
  background: rgba(14, 17, 32, 0.58);
  border: 1px solid rgba(255, 213, 79, 0.24);
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-align: center;
}

.nm-upgrade-new-name {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  color: #fff6dc;
}

.nm-upgrade-desc-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--nm-text-secondary);
}

.nm-upgrade-next-hint {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--nm-neon-cyan);
  font-weight: 700;
}

.nm-upgrade-confirm {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ffd54f 0%, #ff9f43 52%, #ff5e7e 100%);
  color: #2b1608;
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 0.4px;
  box-shadow:
    0 4px 0 #a35a12,
    0 10px 24px rgba(255, 183, 77, 0.36);
}

.nm-upgrade-confirm:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #a35a12;
}
`;

/**
 * 摊位升级庆典弹窗（展示彩带动画与新旧摊位蜕变对比）
 */
export function StallUpgradeModal({
  open,
  previousLevel,
  newLevel,
  totalStars,
  onClose,
  confirmLabel = '太棒啦，继续出摊',
  autoPlaySound = true,
}: StallUpgradeModalProps) {
  const prevOpenRef = useRef(false);

  useEffect(() => {
    if (open && !prevOpenRef.current && autoPlaySound) {
      soundEngine.unlock();
      soundEngine.playUpgrade();
    }
    prevOpenRef.current = open;
  }, [open, autoPlaySound]);

  if (!open) return null;

  const oldCfg = getStallConfig(previousLevel);
  const newCfg = getStallConfig(newLevel);
  const nextCfg = getNextStallConfig(newLevel);

  return (
    <div
      className="nm-upgrade-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nm-upgrade-title"
      data-testid="stall-upgrade-modal"
    >
      <style>{UPGRADE_STYLES}</style>

      {/* 彩带庆典层 */}
      <div className="nm-upgrade-confetti-layer" aria-hidden="true">
        {CONFETTI_PIECES.map((piece) => (
          <span
            key={piece.id}
            className="nm-upgrade-confetti"
            style={{
              left: piece.left,
              width: piece.width,
              height: piece.height,
              background: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              transform: `rotate(${piece.rotation}deg)`,
              ['--nm-drift' as string]: piece.drift,
            }}
          />
        ))}
      </div>

      <div className="nm-upgrade-card nm-anim-pop-in">
        <div className="nm-upgrade-header">
          <span className="nm-upgrade-kicker">累计 {totalStars} ★ 达成</span>
          <h2 id="nm-upgrade-title" className="nm-upgrade-title">
            摊位焕新升级！
          </h2>
          <div className="nm-upgrade-lv-pill">
            <span>Lv.{oldCfg.level}</span>
            <span aria-hidden="true">→</span>
            <span>Lv.{newCfg.level}</span>
          </div>
        </div>

        {/* 新旧摊位蜕变对比 */}
        <div className="nm-upgrade-compare">
          <div className="nm-upgrade-stage-box">
            <div className="nm-upgrade-preview-frame nm-upgrade-preview-frame--old">
              <span className="nm-upgrade-preview-tag">旧摊位</span>
              <StallBackdrop level={oldCfg.level} mode="preview" style={{ minHeight: 102, height: 102 }} />
              <span className="nm-upgrade-sign">{oldCfg.signboardText}</span>
            </div>
            <span className="nm-upgrade-stage-name">{oldCfg.shortName}</span>
          </div>

          <span className="nm-upgrade-arrow" aria-hidden="true">
            →
          </span>

          <div className="nm-upgrade-stage-box">
            <div className="nm-upgrade-preview-frame nm-upgrade-preview-frame--new">
              <span className="nm-upgrade-preview-tag nm-upgrade-preview-tag--new">新外观</span>
              <StallBackdrop
                level={newCfg.level}
                mode="preview"
                celebrate
                style={{ minHeight: 102, height: 102 }}
              />
              <span className="nm-upgrade-sign">{newCfg.signboardText}</span>
            </div>
            <span className="nm-upgrade-stage-name nm-upgrade-stage-name--new">
              {newCfg.shortName}
            </span>
          </div>
        </div>

        {/* 新摊位氛围介绍 */}
        <div className="nm-upgrade-desc-box">
          <h3 className="nm-upgrade-new-name">{newCfg.name}</h3>
          <p className="nm-upgrade-desc-text">{newCfg.atmosphereDesc}</p>
          <p className="nm-upgrade-next-hint">
            {nextCfg
              ? `下一站：累计 ${nextCfg.requiredStars} ★ 解锁「${nextCfg.name}」`
              : '🎉 已解锁最高阶「全城爆火网红大排档」！'}
          </p>
        </div>

        <button
          type="button"
          className="nm-upgrade-confirm"
          data-testid="stall-upgrade-close-btn"
          onClick={() => {
            soundEngine.playClick();
            onClose();
          }}
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
