import type { CSSProperties, ReactNode } from 'react';
import { STALL_BACKDROP_IMAGES } from '../assets/foods/stallsAndAvatars';
import { getStallConfig } from '../data/stallLevels';
import type { StallLevel } from '../types/game';

/** StallBackdrop 对外固定 Props 接口（与对话 0 契约 100% 兼容） */
export interface StallBackdropProps {
  /** 当前摊位等级（1~5） */
  level: StallLevel;
  /** 展示场景模式：局内顶部档口 / 首页门头 / 弹窗预览 */
  mode?: 'game' | 'home' | 'preview';
  /** 是否开启庆典高光（升级/通关） */
  celebrate?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const BACKDROP_STYLES = `
@keyframes nm-bulb-glow {
  0%, 100% { opacity: 0.45; transform: scale(0.96); }
  50% { opacity: 0.92; transform: scale(1.06); }
}
@keyframes nm-star-twinkle {
  0%, 100% { opacity: 0.3; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.2); }
}
@keyframes nm-steam-rise {
  0% { transform: translateY(8px) scaleX(0.88); opacity: 0; }
  25% { opacity: 0.48; }
  75% { opacity: 0.25; }
  100% { transform: translateY(-28px) scaleX(1.25); opacity: 0; }
}
@keyframes nm-breeze-dot {
  0% { transform: translate(0, 0); opacity: 0; }
  25% { opacity: 0.78; }
  80% { opacity: 0.4; }
  100% { transform: translate(28px, -18px); opacity: 0; }
}
@keyframes nm-celebrate-pulse {
  0%, 100% { opacity: 0.48; transform: scale(0.97); }
  50% { opacity: 0.96; transform: scale(1.04); }
}
@keyframes nm-neon-breathe {
  0%, 100% { opacity: 0.35; transform: scale(0.95); }
  50% { opacity: 0.85; transform: scale(1.06); }
}
@keyframes nm-firework-spark {
  0%, 100% { opacity: 0.25; transform: scale(0.8); }
  45% { opacity: 0.95; transform: scale(1.18); }
}
.nm-sb-bulb-halo {
  transform-box: fill-box;
  transform-origin: center;
  animation: nm-bulb-glow 3.1s ease-in-out infinite;
}
.nm-sb-bulb-halo-alt {
  transform-box: fill-box;
  transform-origin: center;
  animation: nm-bulb-glow 2.6s ease-in-out 0.9s infinite;
}
.nm-sb-star-1 { transform-box: fill-box; transform-origin: center; animation: nm-star-twinkle 2.8s ease-in-out infinite; }
.nm-sb-star-2 { transform-box: fill-box; transform-origin: center; animation: nm-star-twinkle 3.6s ease-in-out 0.9s infinite; }
.nm-sb-star-3 { transform-box: fill-box; transform-origin: center; animation: nm-star-twinkle 4.2s ease-in-out 1.6s infinite; }
.nm-sb-steam-1 { animation: nm-steam-rise 3.5s ease-out infinite; }
.nm-sb-steam-2 { animation: nm-steam-rise 3.5s ease-out 1.2s infinite; }
.nm-sb-steam-3 { animation: nm-steam-rise 3.9s ease-out 2.2s infinite; }
.nm-sb-breeze-1 { animation: nm-breeze-dot 5.8s ease-in-out infinite; }
.nm-sb-breeze-2 { animation: nm-breeze-dot 6.8s ease-in-out 2.1s infinite; }
.nm-sb-celebrate-ring { animation: nm-celebrate-pulse 1.8s ease-in-out infinite; }
.nm-sb-neon-a { transform-box: fill-box; transform-origin: center; animation: nm-neon-breathe 2.9s ease-in-out infinite; }
.nm-sb-neon-b { transform-box: fill-box; transform-origin: center; animation: nm-neon-breathe 3.3s ease-in-out 1.1s infinite; }
.nm-sb-spark-a { transform-box: fill-box; transform-origin: center; animation: nm-firework-spark 2.4s ease-in-out infinite; }
.nm-sb-spark-b { transform-box: fill-box; transform-origin: center; animation: nm-firework-spark 2.8s ease-in-out 0.8s infinite; }
@media (prefers-reduced-motion: reduce) {
  .nm-sb-bulb-halo,
  .nm-sb-bulb-halo-alt,
  .nm-sb-star-1,
  .nm-sb-star-2,
  .nm-sb-star-3,
  .nm-sb-steam-1,
  .nm-sb-steam-2,
  .nm-sb-steam-3,
  .nm-sb-breeze-1,
  .nm-sb-breeze-2,
  .nm-sb-celebrate-ring,
  .nm-sb-neon-a,
  .nm-sb-neon-b,
  .nm-sb-spark-a,
  .nm-sb-spark-b { animation: none; }
}
`;

let backdropStylesInjected = false;
function ensureBackdropStyles() {
  if (backdropStylesInjected || typeof document === 'undefined') return;
  backdropStylesInjected = true;
  if (document.getElementById('nm-stall-backdrop-styles')) return;
  const tag = document.createElement('style');
  tag.id = 'nm-stall-backdrop-styles';
  tag.textContent = BACKDROP_STYLES;
  document.head.appendChild(tag);
}

/** Lv.1~Lv.5 手绘背景之上的微动态暖光/蒸汽/霓虹/烟花氛围粒子层（让插画活起来） */
function LiveAtmosphereOverlay({ level }: { level: StallLevel }) {
  return (
    <svg
      viewBox="0 0 420 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <defs>
        <radialGradient id="nm-live-warm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#FFB74D" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#FFB74D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nm-live-cyan-neon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4DD0E1" stopOpacity="0.52" />
          <stop offset="60%" stopColor="#4DD0E1" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#4DD0E1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nm-live-pink-neon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5E7E" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#FF5E7E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FF5E7E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {level === 1 && (
        <g>
          {/* 单灯泡暖光柔和呼吸 */}
          <circle className="nm-sb-bulb-halo" cx="192" cy="116" r="56" fill="url(#nm-live-warm-glow)" />
          {/* 星空微闪与晚风萤点 */}
          <circle className="nm-sb-star-1" cx="72" cy="30" r="1.8" fill="#FFF4C2" />
          <circle className="nm-sb-star-2" cx="256" cy="24" r="1.6" fill="#E4ECFF" />
          <circle className="nm-sb-star-3" cx="348" cy="40" r="1.5" fill="#FFF3C4" />
          <circle className="nm-sb-breeze-1" cx="110" cy="136" r="2" fill="#FFE28A" />
          <circle className="nm-sb-breeze-2" cx="290" cy="128" r="1.8" fill="#FFD17A" />
          {/* 炭炉升腾白烟 */}
          <g fill="none" stroke="#FFF6E5" strokeWidth="2.8" strokeLinecap="round" opacity="0.55">
            <path className="nm-sb-steam-1" d="M210 144 Q202 132 211 122" />
            <path className="nm-sb-steam-2" d="M222 146 Q230 135 221 124" />
          </g>
        </g>
      )}

      {level === 2 && (
        <g>
          {/* 串灯交错呼吸暖光晕 */}
          <circle className="nm-sb-bulb-halo" cx="54" cy="42" r="24" fill="url(#nm-live-warm-glow)" />
          <circle className="nm-sb-bulb-halo-alt" cx="128" cy="24" r="26" fill="url(#nm-live-warm-glow)" />
          <circle className="nm-sb-bulb-halo" cx="292" cy="24" r="26" fill="url(#nm-live-warm-glow)" />
          <circle className="nm-sb-bulb-halo-alt" cx="366" cy="44" r="24" fill="url(#nm-live-warm-glow)" />
          <circle className="nm-sb-bulb-halo" cx="210" cy="138" r="64" fill="url(#nm-live-warm-glow)" opacity="0.5" />
          {/* 夜市热闹白烟上升 */}
          <g fill="none" stroke="#FFF6E5" strokeWidth="3" strokeLinecap="round" opacity="0.55">
            <path className="nm-sb-steam-1" d="M206 140 Q198 126 208 114" />
            <path className="nm-sb-steam-2" d="M224 142 Q232 128 222 116" />
            <path className="nm-sb-steam-3" d="M190 144 Q183 132 192 120" strokeWidth="2.2" />
          </g>
          <circle className="nm-sb-breeze-1" cx="88" cy="118" r="2" fill="#FFE599" />
          <circle className="nm-sb-breeze-2" cx="322" cy="112" r="2" fill="#4DD0E1" />
        </g>
      )}

      {level === 3 && (
        <g>
          {/* 餐车暖灯串与亮窗光晕 */}
          <circle className="nm-sb-bulb-halo" cx="218" cy="122" r="60" fill="url(#nm-live-warm-glow)" opacity="0.55" />
          <circle className="nm-sb-bulb-halo-alt" cx="164" cy="112" r="22" fill="url(#nm-live-warm-glow)" />
          <circle className="nm-sb-bulb-halo" cx="304" cy="114" r="22" fill="url(#nm-live-warm-glow)" />
          {/* 铁板滋啦白烟脉冲 */}
          <g fill="none" stroke="#FFF8EA" strokeWidth="3" strokeLinecap="round" opacity="0.62">
            <path className="nm-sb-steam-1" d="M268 142 Q260 128 270 116" />
            <path className="nm-sb-steam-2" d="M282 144 Q290 130 280 118" />
            <path className="nm-sb-steam-3" d="M275 136 Q268 122 277 108" strokeWidth="2.2" />
          </g>
          <circle className="nm-sb-star-1" cx="84" cy="24" r="1.7" fill="#FFF3C4" />
          <circle className="nm-sb-star-2" cx="332" cy="28" r="1.6" fill="#DCE8FF" />
          <circle className="nm-sb-breeze-1" cx="98" cy="134" r="2" fill="#FFD57A" />
          <circle className="nm-sb-breeze-2" cx="348" cy="128" r="2" fill="#80DEEA" />
        </g>
      )}

      {level === 4 && (
        <g>
          {/* 霓虹青粉双色呼吸光晕 */}
          <circle className="nm-sb-neon-a" cx="132" cy="78" r="34" fill="url(#nm-live-cyan-neon)" />
          <circle className="nm-sb-neon-b" cx="292" cy="76" r="36" fill="url(#nm-live-pink-neon)" />
          <circle className="nm-sb-bulb-halo" cx="212" cy="82" r="30" fill="url(#nm-live-warm-glow)" opacity="0.65" />
          <circle className="nm-sb-bulb-halo-alt" cx="68" cy="34" r="22" fill="url(#nm-live-warm-glow)" />
          {/* 烧烤架与展示柜热气 */}
          <g fill="none" stroke="#FFF6E5" strokeWidth="2.8" strokeLinecap="round" opacity="0.58">
            <path className="nm-sb-steam-1" d="M138 148 Q130 134 140 120" />
            <path className="nm-sb-steam-2" d="M158 150 Q166 136 156 122" />
            <path className="nm-sb-steam-3" d="M174 148 Q168 135 176 124" strokeWidth="2.2" />
          </g>
          <circle className="nm-sb-star-1" cx="214" cy="22" r="1.8" fill="#FFE699" />
          <circle className="nm-sb-star-2" cx="364" cy="30" r="1.6" fill="#FF8DA6" />
          <circle className="nm-sb-breeze-1" cx="84" cy="116" r="2" fill="#4DD0E1" />
          <circle className="nm-sb-breeze-2" cx="348" cy="118" r="2" fill="#FF5E7E" />
        </g>
      )}

      {level === 5 && (
        <g>
          {/* 庆典烟花星火闪烁（左右夜空角落） */}
          <g className="nm-sb-spark-a">
            <circle cx="52" cy="38" r="28" fill="url(#nm-live-warm-glow)" opacity="0.55" />
            <circle cx="48" cy="34" r="2.2" fill="#FFE082" />
            <circle cx="64" cy="46" r="1.8" fill="#FF8A80" />
            <circle cx="38" cy="50" r="1.6" fill="#FFF3C4" />
          </g>
          <g className="nm-sb-spark-b">
            <circle cx="372" cy="36" r="30" fill="url(#nm-live-pink-neon)" opacity="0.52" />
            <circle cx="368" cy="32" r="2.2" fill="#FF9EBB" />
            <circle cx="384" cy="44" r="1.8" fill="#FFE082" />
            <circle cx="354" cy="48" r="1.6" fill="#FFF3C4" />
          </g>
          {/* 牌楼灯笼暖光与全场烟火升腾 */}
          <circle className="nm-sb-bulb-halo" cx="210" cy="108" r="68" fill="url(#nm-live-warm-glow)" opacity="0.48" />
          <g fill="none" stroke="#FFF6E5" strokeWidth="2.8" strokeLinecap="round" opacity="0.56">
            <path className="nm-sb-steam-1" d="M74 156 Q66 142 76 128" />
            <path className="nm-sb-steam-2" d="M352 156 Q360 142 350 128" />
            <path className="nm-sb-steam-3" d="M112 152 Q105 140 114 128" strokeWidth="2.2" />
          </g>
          <circle className="nm-sb-star-1" cx="152" cy="24" r="1.7" fill="#FFF4C2" />
          <circle className="nm-sb-star-2" cx="268" cy="22" r="1.7" fill="#FFD54F" />
          <circle className="nm-sb-star-3" cx="210" cy="16" r="1.5" fill="#E4ECFF" />
        </g>
      )}
    </svg>
  );
}

/** Lv.3~Lv.5 美观降级占位场景（为第二阶段平滑升级预留） */
function UpgradedPlaceholderScene({ level }: { level: 3 | 4 | 5 }) {
  const cfg = getStallConfig(level);
  const bgTop = level === 3 ? '#1A243B' : level === 4 ? '#1B1530' : '#24182F';
  const bgBot = level === 3 ? '#3B2F37' : level === 4 ? '#381C3E' : '#42252A';

  return (
    <svg
      viewBox="0 0 420 220"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id={`nm-lv${level}-sky`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBot} />
        </linearGradient>
        <radialGradient id={`nm-lv${level}-glow`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={cfg.themeColor} stopOpacity="0.4" />
          <stop offset="60%" stopColor={cfg.accentColor} stopOpacity="0.14" />
          <stop offset="100%" stopColor={cfg.themeColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="420" height="220" fill={`url(#nm-lv${level}-sky)`} />
      <g>
        <circle className="nm-sb-star-1" cx="56" cy="24" r="1.8" fill="#FFE8A3" />
        <circle className="nm-sb-star-2" cx="164" cy="18" r="1.5" fill="#DCE4FF" />
        <circle className="nm-sb-star-3" cx="318" cy="26" r="1.8" fill="#FFD77A" />
      </g>
      <rect width="420" height="220" fill={`url(#nm-lv${level}-glow)`} />

      <rect x="0" y="180" width="420" height="40" fill="#1D192B" />
      <path d="M0 180 L420 180" stroke={cfg.themeColor} strokeWidth="2" opacity="0.55" />

      {level === 3 && (
        <g transform="translate(86, 62)">
          <rect x="0" y="24" width="248" height="94" rx="18" fill="#3D5263" stroke="#1E2B38" strokeWidth="3" />
          <rect x="18" y="42" width="154" height="46" rx="8" fill="#FFE29E" opacity="0.88" stroke="#5E3C24" strokeWidth="2.5" />
          <rect x="0" y="76" width="248" height="10" fill={cfg.themeColor} opacity="0.88" />
          <circle cx="52" cy="118" r="20" fill="#232533" stroke="#8C99A8" strokeWidth="4" />
          <circle cx="198" cy="118" r="20" fill="#232533" stroke="#8C99A8" strokeWidth="4" />
          <g fill="none" stroke="#FFF4DC" strokeWidth="3" strokeLinecap="round">
            <path className="nm-sb-steam-1" d="M62 22 Q54 10 64 0" />
            <path className="nm-sb-steam-2" d="M98 20 Q106 8 96 -2" />
          </g>
        </g>
      )}

      {level === 4 && (
        <g>
          <rect x="64" y="34" width="292" height="46" rx="10" fill="#261433" stroke={cfg.themeColor} strokeWidth="3.5" />
          <rect x="74" y="42" width="272" height="30" rx="6" fill="none" stroke={cfg.accentColor} strokeWidth="2" opacity="0.85" />
          <circle cx="110" cy="126" r="26" fill={cfg.themeColor} opacity="0.16" />
          <circle cx="310" cy="126" r="26" fill={cfg.accentColor} opacity="0.16" />
          <path d="M40 162 L380 162" stroke={cfg.themeColor} strokeWidth="3" strokeDasharray="10 8" opacity="0.65" />
          <rect x="52" y="148" width="6" height="34" fill="#6E7A94" />
          <rect x="208" y="148" width="6" height="34" fill="#6E7A94" />
          <rect x="362" y="148" width="6" height="34" fill="#6E7A94" />
        </g>
      )}

      {level === 5 && (
        <g>
          <g stroke={cfg.themeColor} strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
            <line x1="76" y1="36" x2="76" y2="18" />
            <line x1="76" y1="36" x2="90" y2="26" />
            <line x1="76" y1="36" x2="62" y2="26" />
            <line x1="76" y1="36" x2="88" y2="48" />
            <line x1="76" y1="36" x2="64" y2="48" />
          </g>
          <g stroke={cfg.accentColor} strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
            <line x1="346" y1="44" x2="346" y2="26" />
            <line x1="346" y1="44" x2="360" y2="34" />
            <line x1="346" y1="44" x2="332" y2="34" />
            <line x1="346" y1="44" x2="358" y2="56" />
            <line x1="346" y1="44" x2="334" y2="56" />
          </g>
          <path d="M40 94 Q210 52 380 94 L394 180 L26 180 Z" fill="#3A1D2E" stroke={cfg.themeColor} strokeWidth="3.2" />
          <rect x="86" y="76" width="248" height="40" rx="10" fill="#591C32" stroke="#FFE082" strokeWidth="3" />
          <circle cx="144" cy="148" r="20" fill="#FFD54F" opacity="0.22" />
          <circle cx="276" cy="148" r="20" fill="#FF5E7E" opacity="0.22" />
        </g>
      )}
    </svg>
  );
}

/**
 * 夜市摊位背景场景组件。
 * - Lv.1：街边小三轮推车（手绘插画 + 灯泡呼吸暖光、炭炉蒸汽、晚风萤点）
 * - Lv.2：折叠桌串灯小吃摊（手绘插画 + 串灯呼吸脉冲、条纹遮阳棚、蓝桌红凳）
 * - Lv.3：复古铁皮移动餐车（手绘插画 + 车窗暖光、铁板滋啦白烟脉冲）
 * - Lv.4：霓虹招牌人气档口（手绘插画 + 霓虹青粉双色呼吸光晕、烧烤热气）
 * - Lv.5：全城爆火网红大排档（手绘插画 + 庆典烟花星火闪烁、牌楼暖光与全场烟火）
 */
export function StallBackdrop({
  level,
  mode = 'game',
  celebrate = false,
  className = '',
  style,
  children,
}: StallBackdropProps) {
  ensureBackdropStyles();
  const cfg = getStallConfig(level);
  const backdropImgUrl = STALL_BACKDROP_IMAGES[level];

  const mergedStyle: CSSProperties = {
    position: 'relative',
    width: '100%',
    height: mode === 'game' ? '100%' : undefined,
    minHeight: mode === 'preview' ? 140 : mode === 'home' ? 176 : undefined,
    borderBottom: `2px solid ${cfg.themeColor}77`,
    boxShadow: celebrate ? `inset 0 0 42px ${cfg.themeColor}66` : undefined,
    overflow: 'hidden',
    backgroundColor: '#14182b',
    ...style,
  };

  return (
    <div
      data-stall-level={level}
      data-stall-mode={mode}
      className={className}
      style={mergedStyle}
    >
      {/* Lv.1 ~ Lv.5 精绘手绘插画背景 + 轻量动态氛围光影 */}
      {backdropImgUrl ? (
        <>
          <img
            src={backdropImgUrl}
            alt=""
            aria-hidden="true"
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: mode === 'game' ? 'center 62%' : 'center 52%',
              display: 'block',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          />
          <LiveAtmosphereOverlay level={level} />
        </>
      ) : (
        <UpgradedPlaceholderScene level={level as 3 | 4 | 5} />
      )}

      {/* 庆典/升级高光层 */}
      {celebrate && (
        <div
          aria-hidden="true"
          className="nm-sb-celebrate-ring"
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 45%, ${cfg.themeColor}4a 0%, transparent 66%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      {/* 柔和暗角渐变，确保局内顶栏文字与食客头像清晰易读 */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            mode === 'game'
              ? 'linear-gradient(180deg, rgba(12,15,29,0.56) 0%, rgba(12,15,29,0.16) 45%, rgba(12,15,29,0.44) 100%)'
              : 'linear-gradient(180deg, rgba(12,15,29,0.34) 0%, rgba(12,15,29,0.06) 55%, rgba(12,15,29,0.42) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* 前景内容插槽 */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%' }}>
        {children}
      </div>
    </div>
  );
}
