import type { ReactNode } from 'react';

/** 单道美食贴纸 SVG 绘制渲染参数 */
export interface FoodSvgRenderProps {
  /** 紧凑小尺寸托盘模式（略微加粗白边保证小图辨识度） */
  compact?: boolean;
  /** 本次渲染实例唯一安全 ID 前缀（供 gradient/clipPath 使用，避免同页重名） */
  uid: string;
}

/** 单道美食贴纸的矢量定义 */
export interface FoodSvgDefinition {
  /**
   * 决定贴纸最外轮廓的纯白模切底座（也可直接复用于未解锁黑剪影态）。
   * fill/stroke 颜色由参数控制，保证正常态白粗边与图鉴剪影 100% 吻合。
   */
  renderSilhouette: (color: string, strokeWidth: number) => ReactNode;
  /** 深棕手绘内线 + 饱满色块 + 烟火气细节的完整插画层 */
  renderArtwork: (props: FoodSvgRenderProps) => ReactNode;
}

/** 统一深棕手绘内线色（对齐 GDD 7.1） */
export const INK_BROWN = '#3A2318';
/** 贴纸模切纯白边色 */
export const STICKER_WHITE = '#FFFFFF';
/** 默认外扩白边粗细（100x100 viewBox 下约合 64px 时的 3~3.5px 视觉边宽） */
export const STICKER_BORDER_WIDTH = 9.5;
/** 紧凑小尺寸（托盘图标）白边粗细 */
export const STICKER_BORDER_WIDTH_COMPACT = 11.5;
