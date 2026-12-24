import { useId } from 'react';
import type { FoodId } from '../../types/game';
import { kaomianjinSvg, yangrouchuanSvg } from './bbq';
import { jianbingguoziSvg, xiaolongxiaSvg } from './dishAndStaple';
import { bingfenSvg, bingpijiuSvg, ningmengchaSvg } from './drinksAndDessert';
import { choudoufuSvg, kaolengmianSvg, zhajiliuSvg } from './fried';
import type { FoodSvgDefinition } from './types';
import {
  STICKER_BORDER_WIDTH,
  STICKER_BORDER_WIDTH_COMPACT,
  STICKER_WHITE,
} from './types';

/** 第一阶段 10 道夜市小吃精细 SVG 贴纸映射表（预留扩展至 24 道） */
export const FOOD_SVG_MAP: Partial<Record<FoodId, FoodSvgDefinition>> = {
  yangrouchuan: yangrouchuanSvg,
  kaomianjin: kaomianjinSvg,
  choudoufu: choudoufuSvg,
  kaolengmian: kaolengmianSvg,
  zhajiliu: zhajiliuSvg,
  xiaolongxia: xiaolongxiaSvg,
  jianbingguozi: jianbingguoziSvg,
  bingpijiu: bingpijiuSvg,
  ningmengcha: ningmengchaSvg,
  bingfen: bingfenSvg,
};

export function hasFoodSvg(foodId: FoodId): boolean {
  return Object.prototype.hasOwnProperty.call(FOOD_SVG_MAP, foodId);
}

export interface FoodSvgGraphicProps {
  foodId: FoodId;
  size: number;
  compact?: boolean;
  silhouette?: boolean;
}

/**
 * 统一渲染带「纯白粗模切贴纸边 + 深棕手绘内线」的美食 SVG 图形。
 * 采用双层矢量（底层白边轮廓 + 上层手绘插画），规避移动端滤镜兼容问题与锯齿。
 */
export function FoodSvgGraphic({
  foodId,
  size,
  compact = false,
  silhouette = false,
}: FoodSvgGraphicProps) {
  const rawId = useId();
  const safeUid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const def = FOOD_SVG_MAP[foodId];

  if (!def) {
    return null;
  }

  const borderWidth = compact ? STICKER_BORDER_WIDTH_COMPACT : STICKER_BORDER_WIDTH;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {silhouette ? (
        <g>
          {/* 外圈弱白轮廓暗示 + 深靛蓝真实食物剪影 */}
          {def.renderSilhouette('rgba(255, 248, 235, 0.22)', borderWidth + 1.2)}
          {def.renderSilhouette('#212842', Math.max(0, borderWidth - 5.2))}
          {/* 中央神秘问号 */}
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fontSize="30"
            fontWeight="900"
            fill="rgba(255, 213, 79, 0.78)"
            stroke="#161b30"
            strokeWidth="2.5"
            paintOrder="stroke"
          >
            ?
          </text>
        </g>
      ) : (
        <g>
          {/* 第一层：纯白粗贴纸模切边（无内部白缝） */}
          {def.renderSilhouette(STICKER_WHITE, borderWidth)}
          {/* 第二层：深棕手绘内线 + 高辨识度插画主体 */}
          {def.renderArtwork({ compact, uid: safeUid })}
        </g>
      )}
    </svg>
  );
}
