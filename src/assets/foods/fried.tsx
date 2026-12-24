import type { FoodSvgDefinition } from './types';
import { INK_BROWN } from './types';

/**
 * 臭豆腐（铁板/炸物类）
 * 剪影锚点：敞口浅纸碗里堆放 3~4 块炭黑小方块（全套唯一的黑红绿撞色主角）
 * 主色：炭黑紫灰 #332D38 + 鲜红辣酱 #F24333 + 翠绿葱花 #5FD160
 */
export const choudoufuSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 顶部凸出的三块黑豆腐方块 */}
      <rect x="20" y="24" width="28" height="24" rx="5" transform="rotate(-8 34 36)" />
      <rect x="49" y="22" width="29" height="24" rx="5" transform="rotate(7 63 34)" />
      <rect x="34" y="34" width="32" height="26" rx="5" />
      {/* 敞口纸碗梯形轮廓 */}
      <path d="M12 49 L88 49 L77 83 Q50 88 23 83 Z" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 纸碗内壁暗面 */}
      <path
        d="M14 50 Q50 43 86 50 L84 57 Q50 63 16 57 Z"
        fill="#D6B28B"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />

      {/* 后排左侧黑臭豆腐块 */}
      <g transform="rotate(-9 34 36)">
        <rect x="20" y="25" width="27" height="23" rx="4.5" fill="#2E2933" stroke={INK_BROWN} strokeWidth="2.8" />
        <path d="M23 30 L43 30" stroke="#5A5263" strokeWidth="2.6" opacity="0.8" />
        {/* 炸酥气泡孔 */}
        <circle cx="28" cy="36" r="1.8" fill="#1E1A22" />
        <circle cx="38" cy="40" r="1.4" fill="#1E1A22" />
        {/* 红辣酱浇头 */}
        <path d="M26 27 Q34 32 41 28 Q39 36 33 35 Q28 36 26 27 Z" fill="#F03D2E" stroke={INK_BROWN} strokeWidth="1.2" />
      </g>

      {/* 后排右侧黑臭豆腐块 */}
      <g transform="rotate(8 64 35)">
        <rect x="51" y="23" width="27" height="23" rx="4.5" fill="#393240" stroke={INK_BROWN} strokeWidth="2.8" />
        <path d="M54 28 L74 28" stroke="#685F73" strokeWidth="2.4" opacity="0.8" />
        <circle cx="70" cy="36" r="1.8" fill="#211C26" />
        <circle cx="59" cy="40" r="1.4" fill="#211C26" />
        <path d="M57 25 Q64 32 72 27 Q70 34 64 34 Q59 34 57 25 Z" fill="#F03D2E" stroke={INK_BROWN} strokeWidth="1.2" />
      </g>

      {/* 前排居中C位爆汁臭豆腐 */}
      <rect x="33" y="34" width="34" height="26" rx="5" fill="#2B2530" stroke={INK_BROWN} strokeWidth="2.9" />
      <path d="M36 39 L63 39" stroke="#594F63" strokeWidth="2.8" opacity="0.8" />
      {/* 表面微凹爆汁口 + 浓红辣油 */}
      <ellipse cx="50" cy="41" rx="11" ry="4.8" fill="#F24333" stroke={INK_BROWN} strokeWidth="1.5" />
      <path d="M44 45 L46 53 M54 45 L53 51" stroke="#F24333" strokeWidth="2.8" opacity="0.95" />
      <circle cx="47" cy="40" r="1.7" fill="#FFE6B5" />
      <circle cx="54" cy="42" r="1.4" fill="#FFE6B5" />

      {/* 蒜蓉与翠绿香葱碎（视觉超高对比） */}
      <rect x="39" y="37" width="4.2" height="2.4" rx="1" transform="rotate(-22 41 38)" fill="#62D45E" stroke={INK_BROWN} strokeWidth="0.9" />
      <rect x="55" y="35" width="4.5" height="2.4" rx="1" transform="rotate(18 57 36)" fill="#62D45E" stroke={INK_BROWN} strokeWidth="0.9" />
      <rect x="28" y="31" width="3.8" height="2.2" rx="1" transform="rotate(25 30 32)" fill="#62D45E" stroke={INK_BROWN} strokeWidth="0.8" />
      <rect x="64" y="29" width="3.8" height="2.2" rx="1" transform="rotate(-15 66 30)" fill="#62D45E" stroke={INK_BROWN} strokeWidth="0.8" />
      <circle cx="49" cy="39" r="1.7" fill="#FFF2C2" />
      <circle cx="51" cy="45" r="1.4" fill="#FFF2C2" />

      {/* 敞口条纹牛皮纸碗主体 */}
      <path
        d="M13 51 Q50 58 87 51 L76 82 Q50 88 24 82 Z"
        fill="#F3E5CE"
        stroke={INK_BROWN}
        strokeWidth="3"
      />
      {/* 碗身经典红橘装饰条纹 */}
      <path
        d="M18 65 Q50 71 82 65 L79 74 Q50 80 21 74 Z"
        fill="#E94E3D"
        stroke={INK_BROWN}
        strokeWidth="1.6"
      />
      {/* 碗口高光与纸折阴影 */}
      <path d="M18 55 Q48 61 78 55" stroke="#FFFFFF" strokeWidth="2.2" fill="none" opacity="0.7" />
      <path d="M24 81 Q50 86 76 81" stroke="#C5AA87" strokeWidth="2" fill="none" opacity="0.6" />
    </g>
  ),
};

/**
 * 烤冷面（铁板/炸物类）
 * 剪影锚点：平放扁长浅方盒 + 金黄圆卷切段 + 右上角斜伸双齿小竹签
 * 主色：灿烂蛋黄 #F5C542 + 酸甜橘红酱 #C94A2A
 */
export const kaolengmianSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 右上突出双齿小竹签 */}
      <path d="M62 43 L86 15" strokeWidth={strokeWidth + 2} />
      {/* 扁长浅餐盒外轮廓 */}
      <rect x="11" y="39" width="76" height="39" rx="10" />
      {/* 顶部微露蛋皮卷弧度 */}
      <rect x="16" y="31" width="60" height="22" rx="10" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 斜插小竹签（在餐盒后侧探出） */}
      <path d="M62 44 L86 15" stroke={INK_BROWN} strokeWidth="6" />
      <path d="M62 44 L86 15" stroke="#E5BA7A" strokeWidth="3" />
      <path d="M84 18 L89 12" stroke={INK_BROWN} strokeWidth="2.2" />

      {/* 白色泡沫/环保餐盒底托 */}
      <path
        d="M11 45 L87 45 L83 74 Q82 79 75 79 L23 79 Q16 79 15 74 Z"
        fill="#FFF7E8"
        stroke={INK_BROWN}
        strokeWidth="3"
      />
      <path
        d="M15 58 L83 58 L81 73 Q80 76 74 76 L24 76 Q18 76 17 73 Z"
        fill="#E9DEC8"
      />

      {/* 三段金黄切块烤冷面卷（横排整齐） */}
      {/* 左段 */}
      <rect x="16" y="33" width="21" height="27" rx="6" fill="#F7C948" stroke={INK_BROWN} strokeWidth="2.8" />
      <ellipse cx="26.5" cy="48" rx="7.2" ry="5.5" fill="#F09A3E" stroke={INK_BROWN} strokeWidth="2" />
      <ellipse cx="26.5" cy="48" rx="3.8" ry="2.8" fill="#E85A4F" />
      <circle cx="24" cy="47" r="1.2" fill="#FFF7E2" />
      {/* 中段 */}
      <rect x="37" y="31" width="22" height="29" rx="6" fill="#F9D056" stroke={INK_BROWN} strokeWidth="2.8" />
      <ellipse cx="48" cy="47" rx="7.5" ry="5.8" fill="#F09A3E" stroke={INK_BROWN} strokeWidth="2" />
      <ellipse cx="48" cy="47" rx="4" ry="3" fill="#E85A4F" />
      <circle cx="46" cy="46" r="1.2" fill="#FFF7E2" />
      {/* 右段 */}
      <rect x="59" y="33" width="21" height="27" rx="6" fill="#F4C240" stroke={INK_BROWN} strokeWidth="2.8" />
      <ellipse cx="69.5" cy="48" rx="7.2" ry="5.5" fill="#F09A3E" stroke={INK_BROWN} strokeWidth="2" />
      <ellipse cx="69.5" cy="48" rx="3.8" ry="2.8" fill="#E85A4F" />
      <circle cx="67" cy="47" r="1.2" fill="#FFF7E2" />

      {/* 顶部波浪酸甜红酱淋线 */}
      <path
        d="M19 37 Q26 42 32 36 Q39 32 45 38 Q52 43 59 37 Q66 32 75 38"
        fill="none"
        stroke="#C84628"
        strokeWidth="3.2"
      />
      {/* 沙拉/蛋液金亮高光 */}
      <path
        d="M22 35 Q28 33 34 35 M43 34 Q49 32 54 34"
        fill="none"
        stroke="#FFF4BF"
        strokeWidth="2"
      />

      {/* 翠绿香菜/小葱碎 + 黑芝麻 */}
      <rect x="23" y="36" width="4" height="2.2" rx="1" transform="rotate(-18 25 37)" fill="#52BA59" stroke={INK_BROWN} strokeWidth="0.8" />
      <rect x="46" y="34" width="4.4" height="2.3" rx="1" transform="rotate(20 48 35)" fill="#52BA59" stroke={INK_BROWN} strokeWidth="0.8" />
      <rect x="67" y="36" width="4" height="2.2" rx="1" transform="rotate(-25 69 37)" fill="#52BA59" stroke={INK_BROWN} strokeWidth="0.8" />
      <circle cx="32" cy="41" r="1.2" fill={INK_BROWN} />
      <circle cx="54" cy="40" r="1.2" fill={INK_BROWN} />
      <circle cx="72" cy="42" r="1.2" fill={INK_BROWN} />

      {/* 盒沿红线小装饰 */}
      <path d="M22 68 L76 68" stroke="#E06D53" strokeWidth="2.4" opacity="0.7" />
      <path d="M35 64 L63 64" stroke="#E06D53" strokeWidth="2" opacity="0.45" />
    </g>
  ),
};

/**
 * 炸鸡柳（铁板/炸物类）
 * 剪影锚点：牛皮纸袋口扇形爆炸探出 5 根金黄酥脆鸡柳条
 * 主色：暖牛皮纸棕 #C98E55 + 灿金脆皮 #F8C952
 */
export const zhajiliuSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 5 根扇形探出鸡柳 */}
      <rect x="20" y="21" width="13" height="36" rx="6" transform="rotate(-24 26 39)" />
      <rect x="33" y="13" width="13" height="38" rx="6" transform="rotate(-10 39 32)" />
      <rect x="45" y="11" width="13" height="40" rx="6" transform="rotate(3 51 31)" />
      <rect x="57" y="15" width="13" height="38" rx="6" transform="rotate(14 63 34)" />
      <rect x="67" y="24" width="13" height="34" rx="6" transform="rotate(28 73 41)" />
      {/* 下方牛皮纸袋 */}
      <path d="M21 44 L79 44 L74 86 Q50 90 26 86 Z" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 袋口后内壁暗棕 */}
      <path d="M22 44 L78 44 L74 56 L26 56 Z" fill="#8C592C" stroke={INK_BROWN} strokeWidth="2.6" />

      {/* 5 根金黄炸鸡柳（错落高光、微弯更自然） */}
      {/* 第 1 根（最左） */}
      <g transform="rotate(-24 28 40)">
        <rect x="22" y="19" width="12.5" height="36" rx="5.8" fill="#E8A234" stroke={INK_BROWN} strokeWidth="2.7" />
        <path d="M26 24 L26 42" stroke="#FFE082" strokeWidth="2.2" />
        <circle cx="30" cy="30" r="1.2" fill="#C96F1A" />
      </g>
      {/* 第 5 根（最右） */}
      <g transform="rotate(27 72 41)">
        <rect x="66" y="22" width="12.5" height="35" rx="5.8" fill="#E49B2F" stroke={INK_BROWN} strokeWidth="2.7" />
        <path d="M70 27 L70 43" stroke="#FFE082" strokeWidth="2.2" />
        <circle cx="74" cy="34" r="1.2" fill="#C96F1A" />
      </g>
      {/* 第 2 根 */}
      <g transform="rotate(-10 39 33)">
        <rect x="33" y="14" width="13" height="38" rx="6" fill="#F4BA3C" stroke={INK_BROWN} strokeWidth="2.7" />
        <path d="M37 20 L37 39" stroke="#FFF0A8" strokeWidth="2.3" />
        <circle cx="42" cy="26" r="1.3" fill="#C26A18" />
        <circle cx="40" cy="35" r="1.2" fill="#F03D2E" />
      </g>
      {/* 第 4 根 */}
      <g transform="rotate(14 61 35)">
        <rect x="55" y="16" width="13" height="38" rx="6" fill="#F2B436" stroke={INK_BROWN} strokeWidth="2.7" />
        <path d="M59 22 L59 41" stroke="#FFF0A8" strokeWidth="2.3" />
        <circle cx="64" cy="29" r="1.3" fill="#C26A18" />
      </g>
      {/* 第 3 根（居中最高C位） */}
      <g transform="rotate(2 50 31)">
        <rect x="43.5" y="11" width="13.5" height="41" rx="6.2" fill="#FACB4B" stroke={INK_BROWN} strokeWidth="2.8" />
        <path d="M48 17 L48 39" stroke="#FFF6C8" strokeWidth="2.5" />
        <circle cx="53" cy="23" r="1.3" fill="#C26A18" />
        <circle cx="52" cy="34" r="1.2" fill="#F03D2E" />
        <circle cx="49" cy="40" r="1.1" fill="#C26A18" />
      </g>

      {/* 牛皮纸袋主体（波浪微锯齿上缘） */}
      <path
        d="M20 46 L27 42 L34 47 L42 42 L50 47 L58 42 L66 47 L73 42 L80 46 L74 86 Q50 90 26 86 Z"
        fill="#CE9358"
        stroke={INK_BROWN}
        strokeWidth="3"
      />
      {/* 左侧纸折柔和暗面 */}
      <path d="M22 49 L27 84 Q34 86 40 86 L36 49 Z" fill="#B57B44" opacity="0.45" />
      {/* 纸袋中央圆形暖红小吃印章 */}
      <circle cx="50" cy="66" r="11.5" fill="#E84E3C" stroke={INK_BROWN} strokeWidth="2.2" />
      <circle cx="50" cy="66" r="8.2" fill="none" stroke="#FFE9BD" strokeWidth="1.4" strokeDasharray="3 2" />
      <path d="M45 66 Q50 61 55 66 Q50 71 45 66 Z" fill="#FFE9BD" />
      {/* 袋身竖向折纹与高光 */}
      <path d="M68 52 L64 81" stroke="#E5B682" strokeWidth="2.2" opacity="0.65" />
    </g>
  ),
};
