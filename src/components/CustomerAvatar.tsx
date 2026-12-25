import { useId, type CSSProperties } from 'react';
import {
  BLOGGER_AVATAR_IMAGE,
  DELIVERY_AVATAR_IMAGE,
  DRUNK_AVATAR_IMAGE,
  FOODIE_AVATAR_IMAGE,
  NORMAL_AVATAR_IMAGES,
} from '../assets/foods/stallsAndAvatars';
import type { CustomerMood, CustomerType } from '../types/game';

/** CustomerAvatar 对外固定 Props 接口（与对话 0 契约 100% 兼容） */
export interface CustomerAvatarProps {
  /** 食客类型（普通 + 4 类特殊食客） */
  type: CustomerType;
  /** 头像变体 ID（如 'normal_1'..'normal_4'、'delivery_1'） */
  avatarId?: string;
  /** 表情状态：等待 / 开心结账 / 催单焦急 */
  mood?: CustomerMood;
  /** 渲染尺寸（px），默认 56 */
  size?: number;
  className?: string;
  style?: CSSProperties;
  /** 可选无障碍标签 */
  label?: string;
}

const INK = '#3A2318';

const AVATAR_STYLES = `
@keyframes nm-avatar-urgent {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-4.5deg); }
  75% { transform: rotate(4.5deg); }
}
@keyframes nm-avatar-happy {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-2px) scale(1.04); }
}
.nm-avatar-urgent {
  animation: nm-avatar-urgent 0.72s ease-in-out infinite;
}
.nm-avatar-happy {
  animation: nm-avatar-happy 1.2s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .nm-avatar-urgent,
  .nm-avatar-happy { animation: none; }
}
`;

let avatarStylesInjected = false;
function ensureAvatarStyles() {
  if (avatarStylesInjected || typeof document === 'undefined') return;
  avatarStylesInjected = true;
  if (document.getElementById('nm-customer-avatar-styles')) return;
  const tag = document.createElement('style');
  tag.id = 'nm-customer-avatar-styles';
  tag.textContent = AVATAR_STYLES;
  document.head.appendChild(tag);
}

/** 将普通食客 avatarId 稳定映射到 0~3 */
function resolveNormalIndex(avatarId?: string): 0 | 1 | 2 | 3 {
  if (!avatarId) return 0;
  const m = avatarId.match(/([1-4])$/);
  if (m) return (Number(m[1]) - 1) as 0 | 1 | 2 | 3;
  let hash = 0;
  for (let i = 0; i < avatarId.length; i++) {
    hash = (hash * 31 + avatarId.charCodeAt(i)) >>> 0;
  }
  return (hash % 4) as 0 | 1 | 2 | 3;
}

const DEFAULT_TITLES: Record<CustomerType, string> = {
  normal: '夜宵食客',
  delivery: '赶时间外卖小哥',
  foodie: '深夜大胃王',
  blogger: '探店美食博主',
  drunk: '微醺拼单大哥',
};

/** 二期预留特殊食客矢量表情层 */
function FallbackMoodFace({ mood, mustache = false }: { mood: CustomerMood; mustache?: boolean }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="33" cy="60" rx="5" ry="3" fill="#FF7A8A" opacity={mood === 'happy' ? 0.72 : 0.42} />
      <ellipse cx="67" cy="60" rx="5" ry="3" fill="#FF7A8A" opacity={mood === 'happy' ? 0.72 : 0.42} />
      {mood === 'waiting' && (
        <g>
          <circle cx="40" cy="54" r="3.4" fill={INK} />
          <circle cx="60" cy="54" r="3.4" fill={INK} />
          <circle cx="38.8" cy="52.8" r="1.2" fill="#FFF" />
          <circle cx="58.8" cy="52.8" r="1.2" fill="#FFF" />
          <path d="M45 66 Q50 70.5 55 66" stroke={INK} strokeWidth="2.6" fill="none" />
        </g>
      )}
      {mood === 'happy' && (
        <g>
          <path d="M34.5 55 Q40 48.5 45.5 55" stroke={INK} strokeWidth="3.2" fill="none" />
          <path d="M54.5 55 Q60 48.5 65.5 55" stroke={INK} strokeWidth="3.2" fill="none" />
          <path d="M41.5 64 Q50 76 58.5 64 Z" fill="#E85A5A" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {mood === 'urgent' && (
        <g>
          <path d="M33 48 L45 44 M67 48 L55 44" stroke={INK} strokeWidth="2.8" fill="none" />
          <circle cx="40" cy="54.5" r="4" fill="#FFF" stroke={INK} strokeWidth="2" />
          <circle cx="60" cy="54.5" r="4" fill="#FFF" stroke={INK} strokeWidth="2" />
          <circle cx="40.5" cy="54.5" r="1.8" fill={INK} />
          <circle cx="59.5" cy="54.5" r="1.8" fill={INK} />
          <path d="M43 68 Q46.5 64 50 67.5 Q53.5 71 57 66" stroke={INK} strokeWidth="2.6" fill="none" />
        </g>
      )}
      {mustache && (
        <path d="M42 63 Q46 59 50 62 Q54 59 58 63 Q54 64.5 50 63 Q46 64.5 42 63 Z" fill={INK} opacity="0.78" />
      )}
    </g>
  );
}

/**
 * 搞怪可爱的夜宵食客与特殊彩蛋食客头像组件。
 * - 4 款普通食客 + 外卖小哥 + 深夜大胃王 + 探店美食博主 + 微醺拼单大哥均优先采用高精 WebP 肖像，配合动态表情状态环、情绪角标与动效；
 * - 若特定肖像暂未加载或为 undefined，自动保留精致矢量头像作安全降级。
 */
export function CustomerAvatar({
  type,
  avatarId,
  mood = 'waiting',
  size = 56,
  className = '',
  style,
  label,
}: CustomerAvatarProps) {
  ensureAvatarStyles();
  const rawId = useId();
  const clipId = `nm-av-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const portraitUrl =
    type === 'normal'
      ? NORMAL_AVATAR_IMAGES[resolveNormalIndex(avatarId)]
      : type === 'delivery'
        ? DELIVERY_AVATAR_IMAGE
        : type === 'foodie'
          ? FOODIE_AVATAR_IMAGE
          : type === 'blogger'
            ? BLOGGER_AVATAR_IMAGE
            : type === 'drunk'
              ? DRUNK_AVATAR_IMAGE
              : undefined;

  const ringColor =
    mood === 'urgent'
      ? '#FF5B6B'
      : mood === 'happy'
        ? '#5CE69A'
        : type === 'delivery'
          ? '#FFD026'
          : type === 'foodie'
            ? '#FF8A3D'
            : type === 'blogger'
              ? '#FF76A4'
              : type === 'drunk'
                ? '#FFC14D'
                : '#FFF8EB';

  const moodClass =
    mood === 'urgent' ? 'nm-avatar-urgent' : mood === 'happy' ? 'nm-avatar-happy' : '';

  const fallbackBg =
    type === 'foodie' ? '#E86F51' : type === 'blogger' ? '#D85B83' : '#5D82B0';

  const outerStyle: CSSProperties = {
    width: size,
    height: size,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    flexShrink: 0,
    ...style,
  };

  const portraitFilter =
    mood === 'happy'
      ? 'brightness(1.07) saturate(1.12)'
      : mood === 'urgent'
        ? 'contrast(1.06) saturate(1.08)'
        : undefined;

  return (
    <div
      role="img"
      aria-label={label ?? DEFAULT_TITLES[type]}
      data-customer-type={type}
      data-avatar-id={avatarId}
      data-customer-mood={mood}
      className={`${moodClass} ${className}`.trim()}
      style={outerStyle}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        overflow="visible"
        aria-hidden="true"
        style={{
          display: 'block',
          filter:
            mood === 'urgent'
              ? 'drop-shadow(0 0 7px rgba(255, 91, 107, 0.55)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.48))'
              : mood === 'happy'
                ? 'drop-shadow(0 0 7px rgba(92, 230, 154, 0.5)) drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))'
                : 'drop-shadow(0 4px 8px rgba(7, 10, 22, 0.45))',
        }}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="50" cy="50" r="42" />
          </clipPath>
        </defs>

        {/* 外层贴纸状态环底板 */}
        <circle cx="50" cy="50" r="45.5" fill={ringColor} />
        <circle cx="50" cy="50" r="42" fill={portraitUrl ? '#2B3152' : fallbackBg} />

        {/* 头像主体 */}
        <g clipPath={`url(#${clipId})`}>
          {portraitUrl ? (
            <image
              href={portraitUrl}
              x="7"
              y="7"
              width="86"
              height="86"
              preserveAspectRatio="xMidYMid slice"
              style={{ filter: portraitFilter }}
            />
          ) : (
            <g strokeLinejoin="round" strokeLinecap="round">
              {type === 'foodie' && (
                <g>
                  <path d="M14 95 Q50 72 86 95 Z" fill="#E86F51" stroke={INK} strokeWidth="2.8" />
                  <circle cx="50" cy="55" r="25" fill="#FFDCBD" stroke={INK} strokeWidth="2.8" />
                  <path d="M25 46 C26 25 74 25 75 46 Z" fill="#3D2622" stroke={INK} strokeWidth="2.6" />
                  <path d="M24 38 Q50 31 76 38 L76 45 Q50 38 24 45 Z" fill="#D9362B" stroke={INK} strokeWidth="2" />
                  <FallbackMoodFace mood={mood} />
                </g>
              )}
              {type === 'blogger' && (
                <g>
                  <path d="M20 95 Q50 73 80 95 Z" fill="#F26B9A" stroke={INK} strokeWidth="2.8" />
                  <circle cx="50" cy="56" r="23" fill="#FFE7D4" stroke={INK} strokeWidth="2.8" />
                  <path d="M25 50 C25 27 75 27 75 50 C68 38 32 38 25 50 Z" fill="#4A2C32" stroke={INK} strokeWidth="2.6" />
                  <ellipse cx="48" cy="27" rx="23" ry="10" transform="rotate(-10 48 27)" fill="#E04365" stroke={INK} strokeWidth="2.6" />
                  <FallbackMoodFace mood={mood} />
                </g>
              )}
              {type === 'drunk' && (
                <g>
                  <path d="M18 95 Q50 73 82 95 Z" fill="#DDE6F2" stroke={INK} strokeWidth="2.8" />
                  <path d="M47 80 L53 80 L58 95 L44 95 Z" fill="#D9453B" stroke={INK} strokeWidth="2" />
                  <circle cx="50" cy="54" r="24" fill="#F8CCB0" stroke={INK} strokeWidth="2.8" />
                  <path d="M26 48 C27 25 73 25 74 48 C65 37 35 37 26 48 Z" fill="#3B3135" stroke={INK} strokeWidth="2.6" />
                  <FallbackMoodFace mood={mood} mustache />
                </g>
              )}
            </g>
          )}

          {/* 情绪氛围柔光叠层（让同一张高精头像在 3 种 mood 下区分度立竿见影） */}
          {mood === 'urgent' && (
            <rect x="8" y="8" width="84" height="84" fill="rgba(255, 70, 88, 0.14)" />
          )}
          {mood === 'happy' && (
            <rect x="8" y="8" width="84" height="84" fill="rgba(255, 224, 110, 0.1)" />
          )}
        </g>

        {/* 深棕手绘内线 + 外圈状态亮环 */}
        <circle cx="50" cy="50" r="42.4" fill="none" stroke={INK} strokeWidth="2.6" />
        <circle cx="50" cy="50" r="46" fill="none" stroke={ringColor} strokeWidth="3.6" />

        {/* 外卖小哥专属右上闪电快送角标 */}
        {type === 'delivery' && (
          <g transform="translate(82, 18)">
            <circle r="11.5" fill="#FFD026" stroke={INK} strokeWidth="2.2" />
            <path d="M1.2 -6.2 L-4.2 1 L0.6 1 L-1.6 6.8 L4.8 -1 L0 -1 Z" fill="#D9362B" />
          </g>
        )}

        {/* 深夜大胃王专属右上饭碗/星火角标 */}
        {type === 'foodie' && (
          <g transform="translate(82, 18)">
            <circle r="11.5" fill="#FF8A3D" stroke={INK} strokeWidth="2.2" />
            <path d="M-5.5 -0.5 H5.5 C5.2 3.8 2.8 5.5 0 5.5 C-2.8 5.5 -5.2 3.8 -5.5 -0.5 Z" fill="#FFF8EB" stroke={INK} strokeWidth="1.3" />
            <path d="M-2 -5 L-1 -2 M2 -5 L1 -2" stroke="#FFF8EB" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* 探店美食博主专属右上相机打卡角标 */}
        {type === 'blogger' && (
          <g transform="translate(82, 18)">
            <circle r="11.5" fill="#FF76A4" stroke={INK} strokeWidth="2.2" />
            <rect x="-5.8" y="-3.4" width="11.6" height="8" rx="2" fill="#FFF8EB" stroke={INK} strokeWidth="1.2" />
            <path d="M-2.6 -3.4 L-1.5 -5.4 H1.5 L2.6 -3.4 Z" fill="#FFF8EB" stroke={INK} strokeWidth="1.1" />
            <circle cx="0" cy="0.6" r="2.3" fill="#FF5E7E" stroke={INK} strokeWidth="1" />
          </g>
        )}

        {/* 微醺拼单大哥专属右上琥珀酒杯角标 */}
        {type === 'drunk' && (
          <g transform="translate(82, 18)">
            <circle r="11.5" fill="#FFC14D" stroke={INK} strokeWidth="2.2" />
            <path
              d="M-4.2 -5.2 H4.2 L3.4 -0.4 C3.0 1.9 1.6 3.0 0 3.0 C-1.6 3.0 -3.0 1.9 -3.4 -0.4 Z"
              fill="#FFF8EB"
              stroke={INK}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M-3.1 -1.8 H3.1 L2.7 -0.3 C2.4 1.3 1.3 2.2 0 2.2 C-1.3 2.2 -2.4 1.3 -2.7 -0.3 Z"
              fill="#E86F2C"
            />
            <path d="M0 3.0 V6.2 M-3.2 6.2 H3.2" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* 开心结账状态：金星喜悦徽章 + 左上小闪星 */}
        {mood === 'happy' && (
          <g>
            <g transform="translate(80, 80)">
              <circle r="11.5" fill="#5CE69A" stroke={INK} strokeWidth="2.2" />
              <path
                d="M0 -5.6 L1.7 -1.7 L5.8 -1.2 L2.8 1.6 L3.6 5.6 L0 3.5 L-3.6 5.6 L-2.8 1.6 L-5.8 -1.2 L-1.7 -1.7 Z"
                fill="#FFFDF2"
              />
            </g>
            <path
              d="M17 18 L19.2 12 L21.4 18 L27 20.2 L21.4 22.4 L19.2 28 L17 22.4 L11 20.2 Z"
              fill="#FFD54F"
              stroke={INK}
              strokeWidth="1.4"
            />
          </g>
        )}

        {/* 催单焦急状态：冷汗滴 + 红色感叹号催单标 */}
        {mood === 'urgent' && (
          <g>
            <path
              d="M18 16 C23 23 24 28 19 31 C14 28 14 23 18 16 Z"
              fill="#63D2FF"
              stroke="#1E6091"
              strokeWidth="2"
            />
            <g transform="translate(80, 80)">
              <circle r="11.5" fill="#FF5B6B" stroke={INK} strokeWidth="2.2" />
              <rect x="-2" y="-6" width="4" height="7.2" rx="1.8" fill="#FFFFFF" />
              <circle cx="0" cy="4.4" r="2.2" fill="#FFFFFF" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
