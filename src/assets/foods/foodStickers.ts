import type { FoodId } from '../../types/game';
import bingfenUrl from './stickers/bingfen.webp';
import bingpijiuUrl from './stickers/bingpijiu.webp';
import choudoufuUrl from './stickers/choudoufu.webp';
import guandongzhuUrl from './stickers/guandongzhu.webp';
import jianbingguoziUrl from './stickers/jianbingguozi.webp';
import kaodianfenchangUrl from './stickers/kaodianfenchang.webp';
import kaolengmianUrl from './stickers/kaolengmian.webp';
import kaomianjinUrl from './stickers/kaomianjin.webp';
import kaoshenghaoUrl from './stickers/kaoshenghao.webp';
import langyatudouUrl from './stickers/langyatudou.webp';
import ningmengchaUrl from './stickers/ningmengcha.webp';
import roujiamoUrl from './stickers/roujiamo.webp';
import suanmeitangUrl from './stickers/suanmeitang.webp';
import tiebanyouyuUrl from './stickers/tiebanyouyu.webp';
import xiaolongxiaUrl from './stickers/xiaolongxia.webp';
import yangrouchuanUrl from './stickers/yangrouchuan.webp';
import zhajiliuUrl from './stickers/zhajiliu.webp';

/** 全部 17 道已实装夜市小吃高精手绘贴纸 WebP 资源映射（由 gflow-cli 生成并精修纯白粗贴纸边） */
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
  tiebanyouyu: tiebanyouyuUrl,
  langyatudou: langyatudouUrl,
  kaoshenghao: kaoshenghaoUrl,
  roujiamo: roujiamoUrl,
  kaodianfenchang: kaodianfenchangUrl,
  guandongzhu: guandongzhuUrl,
  suanmeitang: suanmeitangUrl,
};

export function getFoodStickerImage(foodId: FoodId): string | undefined {
  return FOOD_STICKER_IMAGES[foodId];
}
