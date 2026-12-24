import avatarDelivery1 from './avatars/delivery_1.webp';
import avatarNormal1 from './avatars/normal_1.webp';
import avatarNormal2 from './avatars/normal_2.webp';
import avatarNormal3 from './avatars/normal_3.webp';
import avatarNormal4 from './avatars/normal_4.webp';
import standeeDelivery1 from './standees/delivery_1.webp';
import standeeNormal1 from './standees/normal_1.webp';
import standeeNormal2 from './standees/normal_2.webp';
import standeeNormal3 from './standees/normal_3.webp';
import standeeNormal4 from './standees/normal_4.webp';
import stallLv1Url from './stalls/stall_lv1.webp';
import stallLv2Url from './stalls/stall_lv2.webp';
import type { CustomerType, StallLevel } from '../../types/game';

/** 第一阶段精绘摊位场景 WebP（由 gflow-cli 生成并优化） */
export const STALL_BACKDROP_IMAGES: Partial<Record<StallLevel, string>> = {
  1: stallLv1Url,
  2: stallLv2Url,
};

/** 4 款普通夜宵食客 + 赶时间外卖小哥高精头像 WebP（图鉴/资产预览用） */
export const NORMAL_AVATAR_IMAGES = [
  avatarNormal1,
  avatarNormal2,
  avatarNormal3,
  avatarNormal4,
] as const;

export const DELIVERY_AVATAR_IMAGE = avatarDelivery1;

/** 4 款普通夜宵食客 + 赶时间外卖小哥透明底半身立绘 WebP（局内档口站立用） */
export const NORMAL_STANDEE_IMAGES = [
  standeeNormal1,
  standeeNormal2,
  standeeNormal3,
  standeeNormal4,
] as const;

export const DELIVERY_STANDEE_IMAGE = standeeDelivery1;

/** 按食客类型与 avatarId 获取对应半身立绘 URL */
export function getCustomerStandeeImage(
  type: CustomerType,
  avatarId?: string
): string | undefined {
  if (type === 'delivery') return DELIVERY_STANDEE_IMAGE;
  if (type !== 'normal') return undefined;
  if (!avatarId) return NORMAL_STANDEE_IMAGES[0];
  const m = avatarId.match(/([1-4])$/);
  if (m) return NORMAL_STANDEE_IMAGES[Number(m[1]) - 1];
  let hash = 0;
  for (let i = 0; i < avatarId.length; i += 1) {
    hash = (hash * 31 + avatarId.charCodeAt(i)) >>> 0;
  }
  return NORMAL_STANDEE_IMAGES[hash % 4];
}
