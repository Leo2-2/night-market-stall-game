import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react';
import { FoodSvgGraphic, hasFoodSvg } from '../assets/foods';
import { getFoodStickerImage } from '../assets/foods/foodStickers';
import { getFoodMeta } from '../data/foodsMeta';
import type { FoodId } from '../types/game';

/** FoodSticker 对外固定 Props 接口（与对话 0 契约 100% 兼容） */
export interface FoodStickerProps {
  foodId: FoodId;
  /** 贴纸渲染尺寸（px），默认 64 */
  size?: number;
  /** 是否处于被上层压盖态（约 45% 压暗 + 降饱和但轮廓清晰） */
  covered?: boolean;
  /** 微旋转角度（-12 ~ +12） */
  rotation?: number;
  /** 小尺寸托盘/订单槽紧凑模式 */
  compact?: boolean;
  /** 图鉴未解锁剪影态 */
  silhouette?: boolean;
  /** 高亮提示态（如教学引导或当前急需菜品） */
  highlighted?: boolean;
  /** 是否启用悬浮/按下微弹交互 */
  interactive?: boolean;
  /** 禁用点击 */
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
  className?: string;
  style?: CSSProperties;
  'data-testid'?: string;
}

const STICKER_STYLES = `
.nm-fs-root {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.nm-fs-inner {
  width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 150ms cubic-bezier(0.22, 1.4, 0.36, 1), filter 200ms ease;
  will-change: transform;
}
.nm-fs-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.nm-fs-interactive:hover .nm-fs-inner {
  transform: scale(1.08) translateY(-2px);
}
.nm-fs-interactive:active .nm-fs-inner {
  transform: scale(0.92) translateY(1px);
  transition-duration: 90ms;
}
.nm-fs-interactive:focus-visible .nm-fs-inner {
  transform: scale(1.06);
  filter: brightness(1.08) drop-shadow(0 0 8px rgba(255, 213, 79, 0.85));
}
.nm-fs-glow-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2.5px solid rgba(255, 213, 79, 0.88);
  box-shadow: 0 0 14px rgba(255, 183, 77, 0.7), inset 0 0 8px rgba(255, 213, 79, 0.35);
  pointer-events: none;
  animation: nm-fs-pulse 1.25s ease-in-out infinite;
}
@keyframes nm-fs-pulse {
  0%, 100% { transform: scale(0.96); opacity: 0.7; }
  50% { transform: scale(1.06); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .nm-fs-glow-ring { animation: none; }
  .nm-fs-inner { transition: none; }
}
`;

let stickerStylesInjected = false;
function ensureStickerStyles() {
  if (stickerStylesInjected || typeof document === 'undefined') return;
  stickerStylesInjected = true;
  if (document.getElementById('nm-food-sticker-styles')) return;
  const tag = document.createElement('style');
  tag.id = 'nm-food-sticker-styles';
  tag.textContent = STICKER_STYLES;
  document.head.appendChild(tag);
}

/**
 * 夜市小吃手绘粗白边贴纸组件。
 * - 第一阶段 10 道菜优先渲染由 gflow-cli 生成并精修圆润纯白粗模切边的高清 WebP 贴纸；
 * - 未解锁剪影态自动基于真实贴纸轮廓生成深靛蓝剪影 + 神秘问号；
 * - 第二阶段尚未实装的菜品自动优雅降级为带白粗边的占位贴纸。
 */
export function FoodSticker({
  foodId,
  size = 64,
  covered = false,
  rotation = 0,
  compact = false,
  silhouette = false,
  highlighted = false,
  interactive = false,
  disabled = false,
  onClick,
  className = '',
  style,
  'data-testid': testId,
}: FoodStickerProps) {
  ensureStickerStyles();

  const meta = getFoodMeta(foodId);
  const stickerImgUrl = getFoodStickerImage(foodId);
  const svgAvailable = hasFoodSvg(foodId);
  const canInteract = Boolean(interactive && !disabled && !covered && !silhouette);
  const isClickable = Boolean(onClick && !disabled && !covered);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isClickable || !onClick) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick(event as unknown as MouseEvent<HTMLDivElement>);
    }
  };

  // 压盖态：约 54% 压暗 + 降饱和 + 贴地弱阴影，明确退居下层且轮廓依然清晰
  // 高亮可点态：102% 明亮饱满 + 双层立体悬浮投影，一眼分辨位于顶层可点击
  const filterValue = silhouette
    ? 'drop-shadow(0 3px 6px rgba(6, 9, 20, 0.55))'
    : covered
      ? 'brightness(0.46) saturate(0.62) drop-shadow(0 1px 2px rgba(6, 9, 20, 0.35))'
      : compact
        ? 'brightness(1) drop-shadow(0 2px 4px rgba(6, 9, 20, 0.36))'
        : highlighted
          ? 'brightness(1.06) saturate(1.06) drop-shadow(0 0 8px rgba(255, 213, 79, 0.72)) drop-shadow(0 7px 10px rgba(5, 8, 20, 0.58))'
          : 'brightness(1.02) saturate(1.04) drop-shadow(0 6px 8px rgba(5, 8, 20, 0.58)) drop-shadow(0 2px 3px rgba(5, 8, 20, 0.4))';

  const rootStyle: CSSProperties = {
    width: size,
    height: size,
    transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined,
    cursor: isClickable || canInteract ? 'pointer' : 'default',
    opacity: disabled && !covered ? 0.65 : 1,
    ...style,
  };

  const innerStyle: CSSProperties = {
    filter: filterValue,
    position: 'relative',
  };

  const renderGraphic = () => {
    if (stickerImgUrl) {
      if (silhouette) {
        // 基于真实贴纸外轮廓做 CSS mask 剪影，保留清晰白雾微边 + 中央神秘问号
        const maskStyle: CSSProperties = {
          width: '100%',
          height: '100%',
          backgroundColor: '#222945',
          WebkitMaskImage: `url(${stickerImgUrl})`,
          maskImage: `url(${stickerImgUrl})`,
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          filter: 'drop-shadow(0 0 1.5px rgba(255, 248, 235, 0.4))',
        };
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }} aria-hidden="true">
            <div style={maskStyle} />
            <span
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: Math.max(14, Math.round(size * 0.34)),
                fontWeight: 900,
                color: 'rgba(255, 213, 79, 0.82)',
                textShadow: '0 2px 4px rgba(10, 14, 28, 0.9)',
                pointerEvents: 'none',
              }}
            >
              ?
            </span>
          </div>
        );
      }

      return (
        <img
          src={stickerImgUrl}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="nm-fs-img"
        />
      );
    }

    if (svgAvailable) {
      return (
        <FoodSvgGraphic
          foodId={foodId}
          size={size}
          compact={compact}
          silhouette={silhouette}
        />
      );
    }

    /* 第二阶段未实装菜品的美观降级占位 */
    return (
      <div
        style={{
          width: Math.round(size * 0.88),
          height: Math.round(size * 0.88),
          borderRadius: Math.round(size * 0.26),
          background: silhouette ? '#212842' : (meta?.primaryColor ?? '#5f6f91'),
          border: `${compact ? 2.5 : 3.5}px solid ${silhouette ? 'rgba(255,255,255,0.22)' : '#FFFFFF'}`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: silhouette ? 'rgba(255,213,79,0.78)' : '#FFF8EB',
          fontSize: Math.max(10, Math.round(size * (compact ? 0.26 : 0.21))),
          fontWeight: 800,
          boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.25)',
        }}
      >
        {silhouette ? '?' : (meta?.shortName ?? foodId).slice(0, compact ? 2 : 3)}
      </div>
    );
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-label={silhouette ? '未解锁美食' : (meta?.name ?? foodId)}
      aria-disabled={disabled || covered ? true : undefined}
      data-food-id={foodId}
      data-covered={covered ? 'true' : 'false'}
      data-testid={testId}
      className={`nm-fs-root ${canInteract ? 'nm-fs-interactive' : ''} ${className}`.trim()}
      style={rootStyle}
      onClick={disabled || covered ? undefined : onClick}
      onKeyDown={handleKeyDown}
    >
      {highlighted && !covered && !silhouette && <span className="nm-fs-glow-ring" aria-hidden="true" />}
      <div className="nm-fs-inner" style={innerStyle}>
        {renderGraphic()}
      </div>
    </div>
  );
}
