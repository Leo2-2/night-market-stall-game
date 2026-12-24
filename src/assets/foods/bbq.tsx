import type { FoodSvgDefinition } from './types';
import { INK_BROWN } from './types';

/**
 * 羊肉串（烧烤串类）
 * 剪影锚点：左下→右上斜向细长签子 + 5 块肥瘦交替凹凸烤肉块
 * 主色：焦褐暗红 #B84A27 + 奶黄肥肉 #F6D29B + 亮金孜然粒
 */
export const yangrouchuanSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 斜向主竹签（双签并束感更厚实稳重） */}
      <path d="M13 87 L87 13" strokeWidth={strokeWidth + 3.2} />
      {/* 5 块不规则烤肉外轮廓 */}
      <path d="M26 62 L39 49 L49 59 L36 72 Z" />
      <path d="M35 53 L47 41 L57 51 L45 63 Z" />
      <path d="M44 43 L56 31 L67 42 L55 54 Z" />
      <path d="M53 34 L64 23 L74 33 L63 44 Z" />
      <path d="M62 24 L74 12 L84 22 L72 34 Z" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 手柄竹签（底部偏粗木色，右上尖端） */}
      <path
        d="M13 87 L86 14"
        stroke={INK_BROWN}
        strokeWidth="6.4"
      />
      <path
        d="M13 87 L86 14"
        stroke="#E4B879"
        strokeWidth="3.2"
      />
      {/* 签子尾部碳烤微焦 */}
      <path
        d="M13 87 L21 79"
        stroke="#8B5E34"
        strokeWidth="3.2"
      />

      {/* 肉块 1：左下瘦肉（焦褐暗红） */}
      <path
        d="M24 62 Q27 56 36 51 Q41 49 46 54 L49 59 Q46 66 37 72 Q30 74 26 68 Z"
        fill="#A63F22"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M29 63 Q34 57 41 55" stroke="#D96E42" strokeWidth="2.2" fill="none" opacity="0.85" />
      <path d="M33 68 Q39 65 44 60" stroke="#6E2414" strokeWidth="2" fill="none" opacity="0.7" />

      {/* 肉块 2：肥肉油块（奶黄焦边） */}
      <path
        d="M35 52 Q40 44 48 41 Q54 41 57 47 Q57 54 50 61 Q43 64 37 59 Z"
        fill="#F6D092"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M40 50 Q45 45 51 45" stroke="#FFF4D8" strokeWidth="2.2" fill="none" />
      <path d="M43 58 Q49 56 53 51" stroke="#C67B35" strokeWidth="2" fill="none" opacity="0.75" />

      {/* 肉块 3：大块厚瘦肉 */}
      <path
        d="M43 42 Q49 34 58 31 Q64 31 68 38 Q68 45 60 52 Q52 56 46 50 Z"
        fill="#BA4826"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M49 41 Q55 35 62 35" stroke="#E87A48" strokeWidth="2.4" fill="none" opacity="0.85" />
      <path d="M51 49 Q57 47 63 42" stroke="#6D2212" strokeWidth="2.1" fill="none" opacity="0.75" />

      {/* 肉块 4：焦香肥瘦相间 */}
      <path
        d="M54 32 Q59 25 66 23 Q72 24 75 30 Q74 37 67 42 Q60 44 55 38 Z"
        fill="#E9A35B"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M58 30 Q64 26 69 27" stroke="#FFE9BE" strokeWidth="2" fill="none" />
      <path d="M59 38 Q66 37 70 32" stroke="#9B3C1B" strokeWidth="2" fill="none" opacity="0.7" />

      {/* 肉块 5：顶块脆焦瘦肉 */}
      <path
        d="M62 23 Q67 16 74 14 Q81 14 84 20 Q83 27 76 32 Q69 34 64 29 Z"
        fill="#9F3B1F"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M67 21 Q72 17 78 18" stroke="#DE6F3F" strokeWidth="2.2" fill="none" />

      {/* 孜然粒（金黄椭圆）与红辣椒碎 */}
      <ellipse cx="34" cy="60" rx="2.1" ry="1.1" transform="rotate(-30 34 60)" fill="#F9C74F" stroke={INK_BROWN} strokeWidth="0.9" />
      <ellipse cx="44" cy="54" rx="2" ry="1" transform="rotate(20 44 54)" fill="#F9C74F" stroke={INK_BROWN} strokeWidth="0.9" />
      <ellipse cx="56" cy="44" rx="2.2" ry="1.1" transform="rotate(-40 56 44)" fill="#F9C74F" stroke={INK_BROWN} strokeWidth="0.9" />
      <ellipse cx="66" cy="31" rx="2" ry="1" transform="rotate(35 66 31)" fill="#F9C74F" stroke={INK_BROWN} strokeWidth="0.9" />
      <ellipse cx="73" cy="23" rx="2" ry="1" transform="rotate(-15 73 23)" fill="#F9C74F" stroke={INK_BROWN} strokeWidth="0.9" />

      {/* 鲜红辣椒碎与芝麻粒 */}
      <circle cx="40" cy="64" r="1.7" fill="#F03E2E" />
      <circle cx="52" cy="37" r="1.8" fill="#F03E2E" />
      <circle cx="62" cy="46" r="1.5" fill="#F03E2E" />
      <circle cx="77" cy="26" r="1.6" fill="#F03E2E" />
      <circle cx="48" cy="47" r="1.3" fill="#FFF7E2" />
      <circle cx="59" cy="41" r="1.3" fill="#FFF7E2" />
      <circle cx="69" cy="20" r="1.3" fill="#FFF7E2" />
    </g>
  ),
};

/**
 * 烤面筋（烧烤串类）
 * 剪影锚点：粗胖波浪螺旋大串（与细方羊肉串形成强烈粗圆对比）
 * 主色：暖橘酱黄 #DE7A1A + 深红辣油 #8F3412
 */
export const kaomianjinSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 偏竖粗竹签 */}
      <path d="M22 86 L79 14" strokeWidth={strokeWidth + 3.2} />
      {/* 螺旋面筋胖墩波浪轮廓 */}
      <path d="M25 66 C20 56 31 44 37 47 C36 37 45 27 52 31 C52 21 63 14 70 21 C76 26 73 36 67 39 C68 48 59 57 52 55 C52 64 41 73 33 70 Z" />
      <ellipse cx="49" cy="47" rx="15" ry="26" transform="rotate(38 49 47)" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 底部露出木竹签 */}
      <path d="M20 88 L81 12" stroke={INK_BROWN} strokeWidth="6.4" />
      <path d="M20 88 L81 12" stroke="#E5B97B" strokeWidth="3.2" />

      {/* 螺旋烤面筋 6 圈层叠（左下到右上） */}
      <g transform="rotate(38 50 48)">
        {/* 主体底层暗酱 */}
        <rect
          x="36"
          y="22"
          width="28"
          height="50"
          rx="12"
          fill="#9E3B14"
          stroke={INK_BROWN}
          strokeWidth="2.8"
        />
        {/* 螺旋卷片 1（顶） */}
        <path
          d="M35 28 Q50 18 65 25 Q68 31 63 35 Q49 29 35 36 Q31 32 35 28 Z"
          fill="#E58B20"
          stroke={INK_BROWN}
          strokeWidth="2.6"
        />
        <path d="M40 27 Q51 22 60 27" stroke="#FFD175" strokeWidth="2.2" fill="none" />
        {/* 螺旋卷片 2 */}
        <path
          d="M34 38 Q50 28 66 36 Q69 42 63 46 Q49 39 35 46 Q30 42 34 38 Z"
          fill="#D46C16"
          stroke={INK_BROWN}
          strokeWidth="2.6"
        />
        <path d="M39 37 Q50 32 61 37" stroke="#FFC45E" strokeWidth="2.2" fill="none" />
        {/* 螺旋卷片 3 */}
        <path
          d="M34 48 Q50 38 66 46 Q69 52 63 56 Q49 49 35 56 Q30 52 34 48 Z"
          fill="#E88F22"
          stroke={INK_BROWN}
          strokeWidth="2.6"
        />
        <path d="M39 47 Q50 42 61 47" stroke="#FFD983" strokeWidth="2.2" fill="none" />
        {/* 螺旋卷片 4 */}
        <path
          d="M34 58 Q50 48 66 56 Q69 62 63 66 Q49 59 35 66 Q30 62 34 58 Z"
          fill="#CE6114"
          stroke={INK_BROWN}
          strokeWidth="2.6"
        />
        <path d="M39 57 Q50 52 61 57" stroke="#FFB954" strokeWidth="2.1" fill="none" />
        {/* 螺旋卷片 5（底） */}
        <path
          d="M36 67 Q50 59 64 66 Q65 72 58 75 Q46 76 38 72 Z"
          fill="#DF7A1B"
          stroke={INK_BROWN}
          strokeWidth="2.6"
        />

        {/* 亮红油辣酱高光点缀 */}
        <path d="M44 26 Q47 32 45 36" stroke="#C82F1D" strokeWidth="2.2" fill="none" opacity="0.8" />
        <path d="M56 38 Q59 45 56 50" stroke="#C82F1D" strokeWidth="2.2" fill="none" opacity="0.8" />
        <path d="M43 52 Q46 58 44 63" stroke="#C82F1D" strokeWidth="2.2" fill="none" opacity="0.8" />

        {/* 白芝麻粒与葱花碎 */}
        <ellipse cx="47" cy="27" rx="1.6" ry="0.9" fill="#FFF7E2" />
        <ellipse cx="56" cy="36" rx="1.6" ry="0.9" fill="#FFF7E2" />
        <ellipse cx="43" cy="46" rx="1.6" ry="0.9" fill="#FFF7E2" />
        <ellipse cx="54" cy="56" rx="1.6" ry="0.9" fill="#FFF7E2" />
        <ellipse cx="48" cy="67" rx="1.5" ry="0.9" fill="#FFF7E2" />
        <circle cx="58" cy="47" r="1.7" fill="#5CB85C" />
        <circle cx="42" cy="36" r="1.5" fill="#5CB85C" />
        <circle cx="53" cy="64" r="1.5" fill="#5CB85C" />
      </g>

      {/* 右上微签尖高光 */}
      <circle cx="77" cy="17" r="1.4" fill="#FFF4DC" opacity="0.8" />
    </g>
  ),
};
