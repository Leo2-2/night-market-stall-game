import type { FoodSvgDefinition } from './types';
import { INK_BROWN } from './types';

/**
 * 麻辣小龙虾（硬菜/卤煮类）
 * 剪影锚点：圆盘上趴着一只张开一对夸张大钳子与弯触须的大红小龙虾
 * 主色：爆辣正红 #DF2B20 + 暖橙虾光 #FF9447 + 爽口青白盘 #EAF4F2
 */
export const xiaolongxiaSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 衬底大圆盘 */}
      <ellipse cx="50" cy="57" rx="37" ry="30" />
      {/* 顶部张开的一对大钳子 */}
      <path d="M18 32 C12 20 26 11 36 22 C40 27 36 36 29 37 Z" />
      <path d="M82 32 C88 20 74 11 64 22 C60 27 64 36 71 37 Z" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 清爽浅青白圆盘（完美衬托大红虾体） */}
      <ellipse cx="50" cy="57" rx="37" ry="29" fill="#EDF6F5" stroke={INK_BROWN} strokeWidth="3" />
      <ellipse cx="50" cy="56" rx="30" ry="22.5" fill="#D5ECEA" stroke="#7BA6A3" strokeWidth="1.6" />
      {/* 盘底红油一圈光晕 */}
      <ellipse cx="50" cy="58" rx="22" ry="15" fill="#E96B3D" opacity="0.28" />

      {/* 翠绿香菜点缀（撞色增鲜） */}
      <circle cx="24" cy="60" r="4.5" fill="#5CC45A" stroke={INK_BROWN} strokeWidth="1.6" />
      <circle cx="77" cy="62" r="4.2" fill="#5CC45A" stroke={INK_BROWN} strokeWidth="1.6" />
      <circle cx="30" cy="67" r="3.2" fill="#46A845" stroke={INK_BROWN} strokeWidth="1.3" />

      {/* 左右虾腿（小短爪对称） */}
      <g stroke={INK_BROWN} strokeWidth="4.2" fill="none">
        <path d="M35 49 L23 51" />
        <path d="M34 56 L22 60" />
        <path d="M36 63 L26 69" />
        <path d="M65 49 L77 51" />
        <path d="M66 56 L78 60" />
        <path d="M64 63 L74 69" />
      </g>
      <g stroke="#E33A28" strokeWidth="2" fill="none">
        <path d="M35 49 L23 51" />
        <path d="M34 56 L22 60" />
        <path d="M36 63 L26 69" />
        <path d="M65 49 L77 51" />
        <path d="M66 56 L78 60" />
        <path d="M64 63 L74 69" />
      </g>

      {/* 钳臂连接 */}
      <path d="M39 42 L31 35" stroke={INK_BROWN} strokeWidth="7" />
      <path d="M39 42 L31 35" stroke="#DF2E22" strokeWidth="3.6" />
      <path d="M61 42 L69 35" stroke={INK_BROWN} strokeWidth="7" />
      <path d="M61 42 L69 35" stroke="#DF2E22" strokeWidth="3.6" />

      {/* 左大钳（夸张开口剪影感极强！） */}
      <path
        d="M32 37 C22 39 14 29 18 20 C20 15 26 15 29 21 L26 27 L33 23 C37 26 37 33 32 37 Z"
        fill="#E02B1F"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M21 24 Q22 20 25 21" stroke="#FFAA66" strokeWidth="2" fill="none" />

      {/* 右大钳 */}
      <path
        d="M68 37 C78 39 86 29 82 20 C80 15 74 15 71 21 L74 27 L67 23 C63 26 63 33 68 37 Z"
        fill="#E02B1F"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      <path d="M79 24 Q78 20 75 21" stroke="#FFAA66" strokeWidth="2" fill="none" />

      {/* 弯弯长触须 */}
      <path d="M45 33 Q36 22 29 14" stroke={INK_BROWN} strokeWidth="2.2" fill="none" />
      <path d="M55 33 Q64 22 71 14" stroke={INK_BROWN} strokeWidth="2.2" fill="none" />

      {/* 虾尾扇（三瓣红尾） */}
      <ellipse cx="42" cy="76" rx="6.5" ry="4.5" transform="rotate(-24 42 76)" fill="#C62218" stroke={INK_BROWN} strokeWidth="2.4" />
      <ellipse cx="58" cy="76" rx="6.5" ry="4.5" transform="rotate(24 58 76)" fill="#C62218" stroke={INK_BROWN} strokeWidth="2.4" />
      <ellipse cx="50" cy="78" rx="6" ry="5" fill="#DF2B20" stroke={INK_BROWN} strokeWidth="2.4" />

      {/* 分节虾身（下到上叠出 Q 弹虾背） */}
      <rect x="38" y="64" width="24" height="10" rx="5" fill="#D1261C" stroke={INK_BROWN} strokeWidth="2.6" />
      <rect x="36" y="56" width="28" height="10.5" rx="5" fill="#DF2B20" stroke={INK_BROWN} strokeWidth="2.6" />
      <rect x="35" y="48" width="30" height="10.5" rx="5" fill="#EC392A" stroke={INK_BROWN} strokeWidth="2.6" />

      {/* 虾头胸甲 */}
      <path
        d="M36 52 C34 38 40 29 50 28 C60 29 66 38 64 52 Q50 56 36 52 Z"
        fill="#E52D21"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      {/* 油亮暖橙反光 */}
      <path d="M42 36 Q47 32 53 34" stroke="#FFA564" strokeWidth="2.6" fill="none" />
      <path d="M41 53 Q50 51 58 53" stroke="#FF8D4F" strokeWidth="1.9" fill="none" opacity="0.85" />
      <path d="M42 61 Q50 59 57 61" stroke="#FF8D4F" strokeWidth="1.8" fill="none" opacity="0.8" />

      {/* 可爱黑亮豆豆眼 */}
      <circle cx="43.5" cy="34" r="2.6" fill={INK_BROWN} />
      <circle cx="56.5" cy="34" r="2.6" fill={INK_BROWN} />
      <circle cx="42.7" cy="33.2" r="0.9" fill="#FFFFFF" />
      <circle cx="55.7" cy="33.2" r="0.9" fill="#FFFFFF" />

      {/* 干辣椒小点缀 */}
      <circle cx="24" cy="48" r="2" fill="#FFF080" opacity="0.9" />
      <circle cx="76" cy="49" r="1.8" fill="#FFF080" opacity="0.9" />
    </g>
  ),
};

/**
 * 煎饼果子（主食/煎饼类）
 * 剪影锚点：大敞口扇形/三角蛋卷（顶部露出波浪生菜叶与金脆薄脆）
 * 主色：暖米麦黄 #E6C07B + 鲜翠生菜 #66C452 + 橘金薄脆 #F59E2B
 */
export const jianbingguoziSvg: FoodSvgDefinition = {
  renderSilhouette: (color, strokeWidth) => (
    <g
      fill={color}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* 顶部探出的生菜叶波浪 */}
      <path d="M16 37 C16 20 33 14 44 21 C54 11 72 15 74 28 C84 27 87 38 78 44 L22 44 Z" />
      {/* 醒目扇形煎饼主体 */}
      <path d="M13 38 L87 38 L58 84 Q50 90 42 84 Z" />
    </g>
  ),
  renderArtwork: () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 顶部鲜绿波浪生菜叶（从折口冒出） */}
      <path
        d="M17 42 C14 31 24 22 33 27 C36 16 52 15 57 25 C67 18 82 26 78 40 Z"
        fill="#66C452"
        stroke={INK_BROWN}
        strokeWidth="2.8"
      />
      {/* 生菜叶脉高光 */}
      <path d="M27 36 Q32 28 38 26 M48 33 Q52 24 59 24 M65 36 Q68 30 72 30" stroke="#A8EC8D" strokeWidth="2.1" fill="none" />

      {/* 酥脆金黄薄脆（夹在饼口露出角） */}
      <path
        d="M31 39 L38 23 L66 25 L68 41 Z"
        fill="#F69F2C"
        stroke={INK_BROWN}
        strokeWidth="2.6"
      />
      <path d="M40 28 L61 29 M41 34 L59 35" stroke="#FFE394" strokeWidth="2" opacity="0.85" />
      {/* 甜面酱一抹深棕光泽 */}
      <path d="M39 39 Q50 32 62 39" stroke="#7A3617" strokeWidth="4.5" fill="none" />

      {/* 煎饼左折角外层 */}
      <path
        d="M14 39 L53 45 L46 84 Q42 85 38 80 Z"
        fill="#DCAB5C"
        stroke={INK_BROWN}
        strokeWidth="3"
      />
      {/* 煎饼右折角叠加层（形成经典三角扇袋） */}
      <path
        d="M86 39 L28 45 L42 83 Q50 88 57 82 Z"
        fill="#EDD08C"
        stroke={INK_BROWN}
        strokeWidth="3"
      />

      {/* 饼皮嫩黄鸡蛋斑块 */}
      <path d="M48 48 Q62 47 71 54 Q63 63 51 60 Z" fill="#F9DB6D" opacity="0.8" />
      <path d="M38 56 Q48 64 56 68 Q46 72 41 66 Z" fill="#F7CF55" opacity="0.7" />
      {/* 饼皮高光 */}
      <path d="M41 48 L74 44" stroke="#FFF4D2" strokeWidth="2.2" opacity="0.75" />

      {/* 标志性黑芝麻 + 翠绿葱花碎（一眼秒认煎饼果子！） */}
      <circle cx="48" cy="52" r="1.4" fill={INK_BROWN} />
      <circle cx="62" cy="51" r="1.4" fill={INK_BROWN} />
      <circle cx="56" cy="59" r="1.4" fill={INK_BROWN} />
      <circle cx="46" cy="65" r="1.4" fill={INK_BROWN} />
      <circle cx="52" cy="73" r="1.3" fill={INK_BROWN} />
      <circle cx="66" cy="46" r="1.2" fill={INK_BROWN} />

      <rect x="52" y="54" width="4.2" height="2.2" rx="1" transform="rotate(-18 54 55)" fill="#52BA59" stroke={INK_BROWN} strokeWidth="0.7" />
      <rect x="61" y="57" width="3.8" height="2" rx="1" transform="rotate(24 63 58)" fill="#52BA59" stroke={INK_BROWN} strokeWidth="0.7" />
      <rect x="44" y="60" width="3.8" height="2" rx="1" transform="rotate(-28 46 61)" fill="#52BA59" stroke={INK_BROWN} strokeWidth="0.7" />

      {/* 底部半包纸套（防烫手烟火细节） */}
      <path
        d="M36 69 Q50 74 64 69 L57 82 Q50 88 43 82 Z"
        fill="#FFF8EC"
        stroke={INK_BROWN}
        strokeWidth="2.5"
      />
      <path d="M40 75 Q50 79 60 75" stroke="#E05D44" strokeWidth="2.2" fill="none" />
    </g>
  ),
};
