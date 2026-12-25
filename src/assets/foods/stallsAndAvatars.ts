import avatarBlogger1 from './avatars/blogger_1.webp';
import avatarDelivery1 from './avatars/delivery_1.webp';
import avatarDrunk1 from './avatars/drunk_1.webp';
import avatarFoodie1 from './avatars/foodie_1.webp';
import avatarNormal1 from './avatars/normal_1.webp';
import avatarNormal2 from './avatars/normal_2.webp';
import avatarNormal3 from './avatars/normal_3.webp';
import avatarNormal4 from './avatars/normal_4.webp';
import standeeBlogger1 from './standees/blogger_1.webp';
import standeeDelivery1 from './standees/delivery_1.webp';
import standeeDrunk1 from './standees/drunk_1.webp';
import standeeFoodie1 from './standees/foodie_1.webp';
import standeeNormal1 from './standees/normal_1.webp';
import standeeNormal2 from './standees/normal_2.webp';
import standeeNormal3 from './standees/normal_3.webp';
import standeeNormal4 from './standees/normal_4.webp';
import stallLv1Url from './stalls/stall_lv1.webp';
import stallLv2Url from './stalls/stall_lv2.webp';
import stallLv3Url from './stalls/stall_lv3.webp';
import stallLv4Url from './stalls/stall_lv4.webp';
import stallLv5Url from './stalls/stall_lv5.webp';
import type { CustomerType, StallLevel } from '../../types/game';

/** 全 5 阶精绘摊位场景 WebP（由 gflow-cli 生成并优化） */
export const STALL_BACKDROP_IMAGES: Partial<Record<StallLevel, string>> = {
  1: stallLv1Url,
  2: stallLv2Url,
  3: stallLv3Url,
  4: stallLv4Url,
  5: stallLv5Url,
};

/** 8 款食客（4 普通夜宵食客 + 4 类特殊食客：外卖小哥/大胃王/美食博主/微醺大哥）高精头像 WebP */
export const NORMAL_AVATAR_IMAGES = [
  avatarNormal1,
  avatarNormal2,
  avatarNormal3,
  avatarNormal4,
] as const;

export const DELIVERY_AVATAR_IMAGE = avatarDelivery1;
export const FOODIE_AVATAR_IMAGE = avatarFoodie1;
export const BLOGGER_AVATAR_IMAGE = avatarBlogger1;
export const DRUNK_AVATAR_IMAGE = avatarDrunk1;

/** 8 款食客（4 普通夜宵食客 + 4 类特殊食客）透明底半身立绘 WebP（局内档口站立用） */
export const NORMAL_STANDEE_IMAGES = [
  standeeNormal1,
  standeeNormal2,
  standeeNormal3,
  standeeNormal4,
] as const;

export const DELIVERY_STANDEE_IMAGE = standeeDelivery1;
export const FOODIE_STANDEE_IMAGE = standeeFoodie1;
export const BLOGGER_STANDEE_IMAGE = standeeBlogger1;
export const DRUNK_STANDEE_IMAGE = standeeDrunk1;

/** 按食客类型与 avatarId 获取对应半身立绘 URL */
export function getCustomerStandeeImage(
  type: CustomerType,
  avatarId?: string
): string | undefined {
  if (type === 'delivery') return DELIVERY_STANDEE_IMAGE;
  if (type === 'foodie') return FOODIE_STANDEE_IMAGE;
  if (type === 'blogger') return BLOGGER_STANDEE_IMAGE;
  if (type === 'drunk') return DRUNK_STANDEE_IMAGE;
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
