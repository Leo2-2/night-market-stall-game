import type { FoodId } from '../../types/game';
import bingfenUrl from './stickers/bingfen.webp';
import bingpijiuUrl from './stickers/bingpijiu.webp';
import choudoufuUrl from './stickers/choudoufu.webp';
import jianbingguoziUrl from './stickers/jianbingguozi.webp';
import kaolengmianUrl from './stickers/kaolengmian.webp';
import kaomianjinUrl from './stickers/kaomianjin.webp';
import ningmengchaUrl from './stickers/ningmengcha.webp';
import xiaolongxiaUrl from './stickers/xiaolongxia.webp';
import yangrouchuanUrl from './stickers/yangrouchuan.webp';
import zhajiliuUrl from './stickers/zhajiliu.webp';

/** 第一阶段 10 道夜市小吃高精手绘贴纸 WebP 资源映射（由 gflow-cli 生成并精修纯白粗贴纸边） */
export const FOOD_STICKER_IMAGES: Partial<Record<FoodId, string>> = {
  yangrouchuan: yangrouchuanUrl,
  kaomianjin: kaomianjinUrl,
  choudoufu: choudoufuUrl,
  kaolengmian: kaolengmianUrl,
  zhajiliu: zhajiliuUrl,
  xiaolongxia: xiaolongxiaUrl,
  jianbingguozi: jianbingguoziUrl,
  bingpijiu: bingpijiuUrl,
  ningmengcha: ningmengchaUrl,
  bingfen: bingfenUrl,
};

export function getFoodStickerImage(foodId: FoodId): string | undefined {
  return FOOD_STICKER_IMAGES[foodId];
}
