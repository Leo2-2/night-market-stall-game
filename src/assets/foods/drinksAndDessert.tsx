import type { FoodSvgDefinition } from './types';
import { INK_BROWN } from './types';

/**
 * 冰镇大绿棒子啤酒（冰饮类）
 * 剪影锚点：修长细颈玻璃酒瓶 + 瓶口冒胖乎乎白沫云
 * 主色：翡翠绿 #1E9B52 + 奶白泡沫 #FFFDF5 + 暖黄复古斜标
 */
export const bingpijiuSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 顶部冒出的可爱泡沫云 */}
      <circle cx="50" cy="14" r="9" />
      <circle cx="43" cy="19" r="5" />
      <circle cx="57" cy="20" r="5.5" />
      {/* 细瓶颈 */}
      <rect x="43" y="18" width="14" height="22" rx="4" />
      {/* 圆肩胖瓶身 */}
      <path d="M43 35 Q31 41 31 53 L31 82 Q31 89 50 89 Q69 89 69 82 L69 53 Q69 41 57 35 Z" />
    </g>
  ),
  renderArtwork: ({ uid }) => {
    const gradId = `beer-glass-${uid}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#147A3E" />
            <stop offset="32%" stopColor="#26AD5F" />
            <stop offset="72%" stopColor="#1D934E" />
            <stop offset="100%" stopColor="#0E5E2E" />
          </linearGradient>
        </defs>

        {/* 翠绿玻璃瓶身 + 细颈 */}
        <path
          d="M44 19 L56 19 L56 34 Q68 41 68 53 L68 82 Q68 89 50 89 Q32 89 32 82 L32 53 Q32 41 44 34 Z"
          fill={`url(#${gradId})`}
          stroke={INK_BROWN}
          strokeWidth="3"
        />

        {/* 瓶颈金属箔装饰圈 */}
        <rect x="43.5" y="25" width="13" height="6" rx="1.5" fill="#F2CA52" stroke={INK_BROWN} strokeWidth="2" />

        {/* 左侧玻璃纵向大高光（透亮冰镇感） */}
        <path d="M38 50 L38 80" stroke="#9EF2B8" strokeWidth="3.6" opacity="0.65" />
        <path d="M47 22 L47 33" stroke="#9EF2B8" strokeWidth="2" opacity="0.6" />

        {/* 复古大绿棒子啤酒标贴（奶白底 + 暖红黄星徽） */}
        <rect
          x="33.5"
          y="53"
          width="33"
          height="24"
          rx="4"
          fill="#FFF8E6"
          stroke={INK_BROWN}
          strokeWidth="2.4"
        />
        <rect x="35" y="55" width="30" height="7" rx="2" fill="#D9362B" />
        <circle cx="50" cy="68.5" r="5.5" fill="#F5C33B" stroke={INK_BROWN} strokeWidth="1.5" />
        <path d="M50 64.8 L51.1 67.3 L53.8 67.5 L51.7 69.3 L52.3 71.9 L50 70.5 L47.7 71.9 L48.3 69.3 L46.2 67.5 L48.9 67.3 Z" fill="#D9362B" />
        <path d="M37 68.5 L42.5 68.5 M57.5 68.5 L63 68.5" stroke="#1E9B52" strokeWidth="2" />

        {/* 瓶口澎湃白色泡沫云 + 滑落泡泡 */}
        <path
          d="M41 21 C38 17 41 11 46 12 C47 7 55 7 57 12 C62 12 63 19 59 22 C58 28 54 27 52 24 C49 28 45 27 45 22 Z"
          fill="#FFFDF6"
          stroke={INK_BROWN}
          strokeWidth="2.5"
        />
        <circle cx="48" cy="14" r="1.8" fill="#E3F2EC" />
        <circle cx="54" cy="16" r="1.5" fill="#E3F2EC" />
        {/* 飞溅小泡沫珠 */}
        <circle cx="63" cy="11" r="2.2" fill="#FFFDF6" stroke={INK_BROWN} strokeWidth="1.3" />

        {/* 瓶身冰镇冷凝水珠 */}
        <circle cx="62" cy="48" r="2.2" fill="#C9F7E4" stroke="#116938" strokeWidth="1.1" />
        <circle cx="38" cy="44" r="1.7" fill="#C9F7E4" stroke="#116938" strokeWidth="1" />
        <circle cx="61" cy="81" r="1.9" fill="#C9F7E4" stroke="#116938" strokeWidth="1" />
      </g>
    );
  },
};

/**
 * 手打柠檬茶（冰饮类）
 * 剪影锚点：上宽下窄透明大杯 + 穹顶小杯盖 + 向右斜伸粗薄荷青吸管
 * 主色：鲜柠檬黄 #F8DF4A + 薄荷青绿 #35BFA9 + 琥珀茶汤
 */
export const ningmengchaSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 向右斜伸粗吸管 */}
      <path d="M53 33 L68 11" strokeWidth={strokeWidth + 4} />
      {/* 杯盖与穹顶凸边 */}
      <rect x="24" y="29" width="52" height="10" rx="5" />
      {/* 上宽下窄透明高杯 */}
      <path d="M27 36 L73 36 L65 86 Q50 90 35 86 Z" />
    </g>
  ),
  renderArtwork: ({ uid }) => {
    const teaGradId = `lemon-tea-${uid}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <linearGradient id={teaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE657" />
            <stop offset="55%" stopColor="#F5B42F" />
            <stop offset="100%" stopColor="#D67C22" />
          </linearGradient>
        </defs>

        {/* 薄荷青粗吸管（穿透杯盖入茶） */}
        <path d="M53 34 L69 11" stroke={INK_BROWN} strokeWidth="9.5" />
        <path d="M53 34 L69 11" stroke="#36C2AD" strokeWidth="5.2" />
        <path d="M55 29 L67 13" stroke="#9DF0E2" strokeWidth="1.7" opacity="0.85" />

        {/* 杯内隐约吸管 */}
        <path d="M52 38 L44 80" stroke="#289A88" strokeWidth="4.2" opacity="0.35" />

        {/* 透明高杯主体 */}
        <path
          d="M27 37 L73 37 L65 86 Q50 90 35 86 Z"
          fill="#FFFDF2"
          stroke={INK_BROWN}
          strokeWidth="3"
        />
        {/* 琥珀柠檬茶汤液体 */}
        <path
          d="M29 44 Q50 40 71 44 L64 84 Q50 88 36 84 Z"
          fill={`url(#${teaGradId})`}
        />
        {/* 液面高光 */}
        <path d="M31 44 Q50 41 69 44" stroke="#FFF9CC" strokeWidth="2.4" fill="none" />

        {/* 晶莹斜放方冰块 */}
        <g opacity="0.88">
          <rect x="33" y="48" width="13" height="12" rx="2.5" transform="rotate(-14 39 54)" fill="#E6FBFF" stroke="#75BFC9" strokeWidth="1.4" />
          <rect x="52" y="49" width="12" height="11" rx="2.5" transform="rotate(16 58 54)" fill="#E6FBFF" stroke="#75BFC9" strokeWidth="1.4" />
          <rect x="42" y="65" width="12" height="11" rx="2.5" transform="rotate(-8 48 70)" fill="#D9F6FC" stroke="#75BFC9" strokeWidth="1.3" />
        </g>

        {/* 超高辨识度鲜黄柠檬圆片 + 青柠角 */}
        <g transform="rotate(-18 44 63)">
          <circle cx="44" cy="63" r="10.5" fill="#FDE047" stroke={INK_BROWN} strokeWidth="2" />
          <circle cx="44" cy="63" r="8" fill="#FFF2A6" />
          <path d="M44 55 L44 71 M36 63 L52 63 M38.5 57.5 L49.5 68.5 M49.5 57.5 L38.5 68.5" stroke="#F4BD26" strokeWidth="1.5" />
        </g>
        <g transform="rotate(24 58 72)">
          <circle cx="58" cy="72" r="8.2" fill="#5CC45A" stroke={INK_BROWN} strokeWidth="1.9" />
          <circle cx="58" cy="72" r="6" fill="#C9F2A8" />
          <path d="M58 66 L58 78 M52 72 L64 72" stroke="#5CC45A" strokeWidth="1.3" />
        </g>

        {/* 杯壁左侧玻璃高光条 */}
        <path d="M32 45 L37 79" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" />

        {/* 杯盖外环与密封边 */}
        <rect x="23.5" y="30" width="53" height="9" rx="4.5" fill="#FFFDF5" stroke={INK_BROWN} strokeWidth="2.8" />
        <path d="M28 33 L72 33" stroke="#E0F7F4" strokeWidth="2" opacity="0.8" />

        {/* 小小薄荷叶从杯口露角 */}
        <path d="M39 30 Q33 21 43 22 Q46 27 39 30 Z" fill="#46C96E" stroke={INK_BROWN} strokeWidth="1.8" />
      </g>
    );
  },
};

/**
 * 红糖冰粉（甜品/冰碗类）
 * 剪影锚点：矮胖半圆白瓷大碗 + 右上斜插银/暖白小甜品勺 + 顶鼓晶莹果冻堆
 * 主色：白瓷碗 #FFFBF2 + 琥珀红糖 #A94B24 + 粉红山楂碎 #FF6E8E
 */
export const bingfenSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 右上角露出的小勺柄 */}
      <path d="M62 42 L81 18" strokeWidth={strokeWidth + 3} />
      {/* 顶鼓果冻堆 */}
      <ellipse cx="50" cy="40" rx="33" ry="15" />
      {/* 矮胖圆碗轮廓与圈足 */}
      <path d="M13 43 C13 73 27 83 37 84 L37 88 L63 88 L63 84 C73 83 87 73 87 43 Z" />
    </g>
  ),
  renderArtwork: ({ uid }) => {
    const jellyId = `bingfen-jelly-${uid}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <radialGradient id={jellyId} cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#E69A52" />
            <stop offset="60%" stopColor="#B85626" />
            <stop offset="100%" stopColor="#7D2F14" />
          </radialGradient>
        </defs>

        {/* 小勺柄（白瓷/奶银质感） */}
        <path d="M61 42 L81 18" stroke={INK_BROWN} strokeWidth="7.8" />
        <path d="M61 42 L81 18" stroke="#E8EEF2" strokeWidth="3.8" />
        <circle cx="81" cy="18" r="2.6" fill="#FFFFFF" stroke={INK_BROWN} strokeWidth="1.5" />

        {/* 碗后沿与琥珀冰粉果冻池 */}
        <ellipse cx="50" cy="43" rx="36" ry="14" fill="#FFF8EE" stroke={INK_BROWN} strokeWidth="3" />
        <ellipse cx="50" cy="43" rx="31" ry="10.8" fill={`url(#${jellyId})`} stroke={INK_BROWN} strokeWidth="2" />

        {/* 半透明冰粉冻块 + Q 弹反光 */}
        <rect x="27" y="34" width="14" height="10" rx="3" transform="rotate(-12 34 39)" fill="#F7C78C" opacity="0.72" stroke="#8F3F1B" strokeWidth="1.2" />
        <rect x="44" y="30" width="15" height="11" rx="3.5" transform="rotate(8 51 35)" fill="#FCDAB0" opacity="0.78" stroke="#8F3F1B" strokeWidth="1.2" />
        <rect x="57" y="35" width="13" height="10" rx="3" transform="rotate(15 63 40)" fill="#F2B979" opacity="0.7" stroke="#8F3F1B" strokeWidth="1.2" />

        {/* 高辨识度粉红山楂碎、紫棕葡萄干、嫩白小圆子与白芝麻 */}
        <circle cx="38" cy="39" r="3.4" fill="#FF6E8E" stroke={INK_BROWN} strokeWidth="1.3" />
        <circle cx="51" cy="43" r="3.2" fill="#FF6E8E" stroke={INK_BROWN} strokeWidth="1.3" />
        <circle cx="62" cy="41" r="2.8" fill="#FF8AA4" stroke={INK_BROWN} strokeWidth="1.2" />

        {/* 软糯白圆子 */}
        <circle cx="44" cy="34" r="3.1" fill="#FFFDF6" stroke={INK_BROWN} strokeWidth="1.3" />
        <circle cx="56" cy="33" r="3" fill="#FFFDF6" stroke={INK_BROWN} strokeWidth="1.3" />

        {/* 深紫葡萄干 + 翠绿西瓜丁/薄荷粒 */}
        <ellipse cx="33" cy="44" rx="2.6" ry="1.8" transform="rotate(-20 33 44)" fill="#582C4D" />
        <ellipse cx="67" cy="45" rx="2.5" ry="1.7" transform="rotate(18 67 45)" fill="#582C4D" />
        <circle cx="47" cy="38" r="1.3" fill="#FFF6DC" />
        <circle cx="58" cy="39" r="1.3" fill="#FFF6DC" />
        <circle cx="41" cy="45" r="1.3" fill="#FFF6DC" />

        {/* 白瓷半圆大碗前壁 */}
        <path
          d="M14 43 Q50 57 86 43 C86 73 72 82 62 83 L38 83 C28 82 14 73 14 43 Z"
          fill="#FFFBF2"
          stroke={INK_BROWN}
          strokeWidth="3"
        />
        {/* 碗足 */}
        <rect x="36" y="81" width="28" height="7" rx="3" fill="#EFE4D2" stroke={INK_BROWN} strokeWidth="2.6" />

        {/* 碗身粉红与暖青手绘小花边（甜品感一眼区分） */}
        <path
          d="M17 57 Q50 69 83 57"
          fill="none"
          stroke="#FF758F"
          strokeWidth="3.2"
        />
        <path
          d="M21 66 Q50 75 79 66"
          fill="none"
          stroke="#F4A261"
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
        {/* 瓷碗左上月牙高光 */}
        <path d="M23 51 C24 62 28 70 34 74" stroke="#FFFFFF" strokeWidth="3.5" fill="none" opacity="0.9" />
      </g>
    );
  },
};
