import { useEffect, useMemo, useRef, useState } from 'react';
import { FOOD_STICKER_IMAGES } from '../assets/foods/foodStickers';
import { STALL_BACKDROP_IMAGES } from '../assets/foods/stallsAndAvatars';
import { soundEngine } from '../audio/soundEngine';
import { IMPLEMENTED_FOODS_LIST, getFoodMeta } from '../data/foodsMeta';
import { MAX_STALL_STARS, getStallProgressInfo } from '../data/stallLevels';
import {
  getRecommendedWeek,
  getTopSoldFoods,
  getTotalSoldCount,
} from '../store/progressStore';
import type { FoodId, PlayerProgress } from '../types/game';

/** 单关结算带入战报的即时战绩 */
export interface ShareLatestRun {
  week: number;
  weekTitle?: string;
  stars: 1 | 2 | 3;
  score: number;
}

/** ShareCardModal 对外 Props 接口 */
export interface ShareCardModalProps {
  open: boolean;
  progress: PlayerProgress;
  latestRun?: ShareLatestRun;
  onClose: () => void;
}

const TOTAL_WEEKS_COUNT = 20;
const MAX_TOTAL_STARS = TOTAL_WEEKS_COUNT * 3;
const CANVAS_WIDTH = 720;
const CANVAS_HEIGHT = 1280;

const SHARE_STYLES = `
.nm-share-overlay {
  position: fixed;
  inset: 0;
  z-index: 1050;
  background: rgba(6, 9, 20, 0.86);
  backdrop-filter: blur(7px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.nm-share-panel {
  width: 100%;
  max-width: 412px;
  max-height: min(94dvh, 820px);
  border-radius: 22px;
  background: linear-gradient(180deg, #22294a 0%, #14182d 100%);
  border: 1.5px solid rgba(255, 213, 79, 0.42);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.nm-share-header {
  flex: 0 0 auto;
  padding: 12px 14px 10px;
  border-bottom: 1px solid rgba(255, 248, 235, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.nm-share-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.nm-share-title {
  margin: 0;
  font-size: 16px;
  font-weight: 900;
  color: #fff6dc;
  display: flex;
  align-items: center;
  gap: 6px;
}

.nm-share-subtitle {
  margin: 0;
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-share-close {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  color: var(--nm-text-primary);
  font-size: 16px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nm-share-preview-area {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 14px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  overflow-y: auto;
}

.nm-share-canvas-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: min(100%, 272px);
  max-height: min(56dvh, 484px);
  aspect-ratio: 9 / 16;
  border-radius: 16px;
  overflow: hidden;
  border: 1.5px solid rgba(255, 213, 79, 0.45);
  background: #101426;
  box-shadow:
    0 12px 32px rgba(0, 0, 0, 0.55),
    0 0 24px rgba(255, 183, 77, 0.18);
}

.nm-share-canvas {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.nm-share-feedback {
  min-height: 20px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--nm-neon-green);
  text-align: center;
}

.nm-share-feedback--hint {
  color: var(--nm-text-muted);
  font-weight: 600;
}

.nm-share-footer {
  flex: 0 0 auto;
  padding: 10px 14px 14px;
  border-top: 1px solid rgba(255, 248, 235, 0.08);
  background: rgba(14, 17, 32, 0.72);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.nm-share-btn {
  height: 42px;
  padding: 0 10px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  white-space: nowrap;
  transition: transform 120ms ease;
}

.nm-share-btn:active {
  transform: scale(0.97);
}

.nm-share-btn--download {
  border: none;
  background: linear-gradient(135deg, #ff9f43 0%, #ff6b4a 58%, #ff5e7e 100%);
  color: #fff9f0;
  box-shadow:
    0 4px 0 #a3322a,
    0 8px 18px rgba(255, 94, 126, 0.3);
}

.nm-share-btn--copy {
  border: 1px solid rgba(77, 208, 225, 0.45);
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.22), rgba(40, 48, 82, 0.92));
  color: #e6fcff;
}
`;

interface ShareSnapshotMetrics {
  stallLevel: number;
  stallName: string;
  signboardText: string;
  atmosphereDesc: string;
  isFoodGod: boolean;
  totalStars: number;
  clearedWeeksCount: number;
  unlockedFoodsCount: number;
  totalImplementedFoods: number;
  totalSold: number;
  bestWeekScore: number;
  recommendedWeek: number;
  topFoods: { foodId: FoodId; count: number }[];
}

function collectShareMetrics(
  progress: PlayerProgress,
  latestRun?: ShareLatestRun
): ShareSnapshotMetrics {
  const stallInfo = getStallProgressInfo(progress.totalStars);
  const validFoodIds = new Set<string>(IMPLEMENTED_FOODS_LIST.map((f) => f.id));

  let clearedWeeksCount = 0;
  let bestWeekScore = 0;
  for (const rec of Object.values(progress.weekRecords)) {
    if (rec && rec.cleared) {
      clearedWeeksCount += 1;
    }
    if (rec && rec.bestScore > bestWeekScore) {
      bestWeekScore = rec.bestScore;
    }
  }
  if (latestRun && latestRun.score > bestWeekScore) {
    bestWeekScore = latestRun.score;
  }

  const unlockedFoodsCount = progress.unlockedFoods.filter((id) =>
    validFoodIds.has(id)
  ).length;

  return {
    stallLevel: stallInfo.current.level,
    stallName: stallInfo.current.name,
    signboardText: stallInfo.current.signboardText,
    atmosphereDesc: stallInfo.current.atmosphereDesc,
    isFoodGod: progress.totalStars >= MAX_STALL_STARS,
    totalStars: progress.totalStars,
    clearedWeeksCount,
    unlockedFoodsCount,
    totalImplementedFoods: IMPLEMENTED_FOODS_LIST.length,
    totalSold: getTotalSoldCount(progress),
    bestWeekScore,
    recommendedWeek: getRecommendedWeek(progress, TOTAL_WEEKS_COUNT),
    topFoods: getTopSoldFoods(progress, 3),
  };
}

function getManifestoCopy(metrics: ShareSnapshotMetrics): string {
  if (metrics.clearedWeeksCount >= TOTAL_WEEKS_COUNT) {
    return '“霓虹不灭、炉火常旺，20 周全城夜市大满贯收官！”';
  }
  if (metrics.isFoodGod) {
    return '“全城排号都要等这一口，夜市食神今晚继续爆单！”';
  }
  if (metrics.totalSold > 0) {
    return '“炭火滋啦响，烦恼全下肚！今晚来我摊上整两串？”';
  }
  return '“小三轮已到位，灯串已亮起，今晚准时开摊迎客！”';
}

/**
 * 生成可一键复制分享到微信/社群的营业战报纯文本
 */
export function buildShareSummaryText(
  progress: PlayerProgress,
  latestRun?: ShareLatestRun
): string {
  const m = collectShareMetrics(progress, latestRun);
  const titleBadge = m.isFoodGod ? ' 🏆【夜市食神】' : '';
  const lines: string[] = [
    `🏮《夜宵出摊啦！》夜宵出摊营业战报`,
    `🛒 摊位等级：Lv.${m.stallLevel} ${m.stallName}${titleBadge}`,
  ];

  if (latestRun) {
    const weekLabel = latestRun.weekTitle ?? `第 ${latestRun.week} 周`;
    const starText = '★'.repeat(latestRun.stars) + '☆'.repeat(3 - latestRun.stars);
    lines.push(
      `🎯 本关战绩：${weekLabel}｜${starText}｜${latestRun.score} 口碑`
    );
  }

  lines.push(
    `⭐ 累计星数：${m.totalStars}/${MAX_TOTAL_STARS} ★`,
    `📅 通关周数：${m.clearedWeeksCount}/${TOTAL_WEEKS_COUNT} 周`,
    `🍢 美食图鉴：${m.unlockedFoodsCount}/${m.totalImplementedFoods} 道`,
    `🔥 累计售出：${m.totalSold} 份`,
    `🏅 最高单关口碑：${m.bestWeekScore}`
  );

  if (m.topFoods.length > 0) {
    const topStr = m.topFoods
      .map((item, idx) => {
        const name = getFoodMeta(item.foodId)?.name ?? item.foodId;
        return `${idx + 1}.${name}(${item.count}份)`;
      })
      .join(' · ');
    lines.push(`🥢 招牌热卖 TOP3：${topStr}`);
  } else {
    lines.push(`🥢 招牌热卖：锅铲已热，准备开张爆单！`);
  }

  lines.push(getManifestoCopy(m));
  return lines.join('\n');
}

/** 容错加载图片，单张失败或非浏览器环境时返回 null 而不阻塞绘制 */
function loadImageSafe(src?: string): Promise<HTMLImageElement | null> {
  if (!src || typeof Image === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    let settled = false;
    const finish = (result: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };
    const timer = window.setTimeout(() => finish(null), 4000);
    img.onload = () => {
      window.clearTimeout(timer);
      finish(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      finish(null);
    };
    img.src = src;
  });
}

function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawClippedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number
): void {
  let out = text;
  if (ctx.measureText(out).width <= maxWidth) {
    ctx.fillText(out, x, y);
    return;
  }
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  ctx.fillText(`${out}…`, x, y);
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
): void {
  const iw = img.naturalWidth || img.width || dw;
  const ih = img.naturalHeight || img.height || dh;
  const scale = Math.max(dw / iw, dh / ih);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawContainImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
): void {
  const iw = img.naturalWidth || img.width || dw;
  const ih = img.naturalHeight || img.height || dh;
  const scale = Math.min(dw / iw, dh / ih);
  const rw = iw * scale;
  const rh = ih * scale;
  const rx = dx + (dw - rw) / 2;
  const ry = dy + (dh - rh) / 2;
  ctx.drawImage(img, rx, ry, rw, rh);
}

interface LoadedPosterAssets {
  stallImg: HTMLImageElement | null;
  foodImgs: Partial<Record<FoodId, HTMLImageElement | null>>;
}

function renderPosterCanvas(
  ctx: CanvasRenderingContext2D,
  metrics: ShareSnapshotMetrics,
  latestRun: ShareLatestRun | undefined,
  assets: LoadedPosterAssets
): void {
  const fontFamily =
    '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';

  // 1. 暖夜霓虹渐变底色
  const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  bgGrad.addColorStop(0, '#14182b');
  bgGrad.addColorStop(0.45, '#1d2444');
  bgGrad.addColorStop(1, '#0d1020');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // 暖色氛围光晕
  const warmGlow = ctx.createRadialGradient(360, 220, 20, 360, 220, 380);
  warmGlow.addColorStop(0, 'rgba(255, 183, 77, 0.28)');
  warmGlow.addColorStop(0.55, 'rgba(255, 94, 126, 0.12)');
  warmGlow.addColorStop(1, 'rgba(20, 24, 43, 0)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 620);

  const bottomGlow = ctx.createRadialGradient(360, 1080, 20, 360, 1080, 340);
  bottomGlow.addColorStop(0, 'rgba(77, 208, 225, 0.14)');
  bottomGlow.addColorStop(1, 'rgba(13, 16, 32, 0)');
  ctx.fillStyle = bottomGlow;
  ctx.fillRect(0, 740, CANVAS_WIDTH, 540);

  // 外框霓虹描边
  traceRoundedRect(ctx, 18, 18, CANVAS_WIDTH - 36, CANVAS_HEIGHT - 36, 28);
  ctx.strokeStyle = 'rgba(255, 213, 79, 0.34)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 顶部灯串装饰线与串灯
  ctx.beginPath();
  ctx.moveTo(28, 36);
  ctx.quadraticCurveTo(360, 72, CANVAS_WIDTH - 28, 36);
  ctx.strokeStyle = 'rgba(255, 232, 163, 0.38)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const bulbColors = ['#ffd54f', '#ff8a3d', '#ff5e7e', '#4dd0e1'];
  for (let i = 0; i < 9; i += 1) {
    const t = (i + 1) / 10;
    const bx = 28 + (CANVAS_WIDTH - 56) * t;
    const by = (1 - t) * (1 - t) * 36 + 2 * (1 - t) * t * 72 + t * t * 36;
    const color = bulbColors[i % bulbColors.length];
    ctx.save();
    ctx.beginPath();
    ctx.arc(bx, by + 6, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.restore();
  }

  // 2. 顶部主标题区
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 20px ${fontFamily}`;
  ctx.fillStyle = '#ffd54f';
  ctx.fillText('✦ 暖夜霓虹 · 烟火夜市大排档 ✦', CANVAS_WIDTH / 2, 86);

  ctx.save();
  ctx.font = `900 42px ${fontFamily}`;
  ctx.fillStyle = '#fff6dc';
  ctx.shadowColor = 'rgba(255, 183, 77, 0.6)';
  ctx.shadowBlur = 18;
  ctx.fillText('《夜宵出摊啦！》', CANVAS_WIDTH / 2, 134);
  ctx.restore();

  ctx.font = `800 24px ${fontFamily}`;
  ctx.fillStyle = '#7eeaf7';
  ctx.fillText('夜宵出摊营业战报', CANVAS_WIDTH / 2, 174);

  // 3. 当前摊位背景卡片区
  const stallX = 40;
  const stallY = 204;
  const stallW = CANVAS_WIDTH - 80;
  const stallH = 248;

  ctx.save();
  traceRoundedRect(ctx, stallX, stallY, stallW, stallH, 24);
  ctx.clip();

  const stallCardGrad = ctx.createLinearGradient(stallX, stallY, stallX, stallY + stallH);
  stallCardGrad.addColorStop(0, '#2a335a');
  stallCardGrad.addColorStop(1, '#181e36');
  ctx.fillStyle = stallCardGrad;
  ctx.fillRect(stallX, stallY, stallW, stallH);

  if (assets.stallImg) {
    ctx.save();
    ctx.globalAlpha = 0.72;
    drawCoverImage(ctx, assets.stallImg, stallX, stallY, stallW, stallH);
    ctx.restore();
  }

  const scrimGrad = ctx.createLinearGradient(stallX, stallY, stallX, stallY + stallH);
  scrimGrad.addColorStop(0, 'rgba(14, 17, 32, 0.25)');
  scrimGrad.addColorStop(0.55, 'rgba(14, 17, 32, 0.56)');
  scrimGrad.addColorStop(1, 'rgba(14, 17, 32, 0.92)');
  ctx.fillStyle = scrimGrad;
  ctx.fillRect(stallX, stallY, stallW, stallH);
  ctx.restore();

  traceRoundedRect(ctx, stallX, stallY, stallW, stallH, 24);
  ctx.strokeStyle = 'rgba(255, 213, 79, 0.6)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Lv 徽章
  traceRoundedRect(ctx, stallX + 20, stallY + 20, 88, 34, 17);
  const lvGrad = ctx.createLinearGradient(stallX + 20, stallY + 20, stallX + 108, stallY + 54);
  lvGrad.addColorStop(0, '#ffe082');
  lvGrad.addColorStop(1, '#ffb74d');
  ctx.fillStyle = lvGrad;
  ctx.fill();
  ctx.font = `900 18px ${fontFamily}`;
  ctx.fillStyle = '#2b1608';
  ctx.textAlign = 'center';
  ctx.fillText(`Lv.${metrics.stallLevel}`, stallX + 64, stallY + 37);

  // 摊位称号与招牌描述
  ctx.textAlign = 'left';
  ctx.font = `900 28px ${fontFamily}`;
  ctx.fillStyle = '#fff8eb';
  drawClippedText(ctx, metrics.stallName, stallX + 22, stallY + 186, stallW - 44);

  ctx.font = `600 17px ${fontFamily}`;
  ctx.fillStyle = '#ffd59a';
  drawClippedText(
    ctx,
    `招牌「${metrics.signboardText}」· ${metrics.atmosphereDesc}`,
    stallX + 22,
    stallY + 220,
    stallW - 44
  );

  // 满 30★ 夜市食神金印章
  if (metrics.isFoodGod) {
    ctx.save();
    ctx.translate(stallX + stallW - 76, stallY + 64);
    ctx.rotate(-0.18);
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 213, 79, 0.22)';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffd54f';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255, 246, 220, 0.85)';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = `900 15px ${fontFamily}`;
    ctx.fillStyle = '#ffe57f';
    ctx.fillText('夜市食神', 0, -7);
    ctx.font = `800 12px ${fontFamily}`;
    ctx.fillStyle = '#fff8eb';
    ctx.fillText('30★ 认证', 0, 13);
    ctx.restore();
  }

  // 4. 4 项核心战绩卡 (2x2)
  const statCards: { label: string; value: string; accent: string; sub: string }[] = [
    {
      label: '累计星数',
      value: `${metrics.totalStars}/${MAX_TOTAL_STARS} ★`,
      accent: '#ffd54f',
      sub: metrics.isFoodGod ? '已达满级食神门槛' : '全 20 周满星冲刺',
    },
    {
      label: '通关周数',
      value: `${metrics.clearedWeeksCount}/${TOTAL_WEEKS_COUNT} 周`,
      accent: '#5ce69a',
      sub:
        metrics.clearedWeeksCount >= TOTAL_WEEKS_COUNT
          ? '全城嘉年华大满贯'
          : `推荐挑战第 ${metrics.recommendedWeek} 周`,
    },
    {
      label: '美食图鉴',
      value: `${metrics.unlockedFoodsCount}/${metrics.totalImplementedFoods} 道`,
      accent: '#4dd0e1',
      sub:
        metrics.unlockedFoodsCount >= metrics.totalImplementedFoods
          ? '国民夜市小吃全集齐'
          : '持续出摊解锁新菜',
    },
    {
      label: '总售出份数',
      value: `${metrics.totalSold} 份`,
      accent: '#ff8a3d',
      sub: '每一份都热乎出锅',
    },
  ];

  const cardW = 310;
  const cardH = 104;
  const cardGap = 20;
  const gridStartY = 472;

  statCards.forEach((card, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 40 + col * (cardW + cardGap);
    const cy = gridStartY + row * (cardH + 16);

    traceRoundedRect(ctx, cx, cy, cardW, cardH, 18);
    ctx.fillStyle = 'rgba(28, 35, 62, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 248, 235, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = `700 17px ${fontFamily}`;
    ctx.fillStyle = '#c9cfe8';
    ctx.fillText(card.label, cx + 18, cy + 28);

    ctx.font = `900 30px ${fontFamily}`;
    ctx.fillStyle = card.accent;
    ctx.fillText(card.value, cx + 18, cy + 64);

    ctx.font = `600 13px ${fontFamily}`;
    ctx.fillStyle = '#8a92b8';
    drawClippedText(ctx, card.sub, cx + 18, cy + 89, cardW - 36);
  });

  // 5. 本关战绩 / 最高单关口碑展示区
  const runY = 716;
  const runW = CANVAS_WIDTH - 80;
  const runH = 114;

  traceRoundedRect(ctx, 40, runY, runW, runH, 20);
  const runGrad = ctx.createLinearGradient(40, runY, 40 + runW, runY + runH);
  runGrad.addColorStop(0, 'rgba(64, 50, 86, 0.92)');
  runGrad.addColorStop(1, 'rgba(34, 42, 74, 0.92)');
  ctx.fillStyle = runGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 183, 77, 0.42)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (latestRun) {
    const runWeekLabel = latestRun.weekTitle ?? `第 ${latestRun.week} 周`;
    ctx.textAlign = 'left';
    ctx.font = `700 16px ${fontFamily}`;
    ctx.fillStyle = '#ffe082';
    drawClippedText(ctx, `🎯 本关战绩 · ${runWeekLabel}`, 62, runY + 32, 390);

    const starText = '★'.repeat(latestRun.stars) + '☆'.repeat(3 - latestRun.stars);
    ctx.font = `900 28px ${fontFamily}`;
    ctx.fillStyle = '#ffd54f';
    ctx.fillText(`${starText}  ${latestRun.score} 口碑`, 62, runY + 74);

    ctx.textAlign = 'right';
    ctx.font = `700 15px ${fontFamily}`;
    ctx.fillStyle = '#c9cfe8';
    ctx.fillText('全档最高单关', 40 + runW - 22, runY + 34);
    ctx.font = `900 26px ${fontFamily}`;
    ctx.fillStyle = '#5ce69a';
    ctx.fillText(`${metrics.bestWeekScore}`, 40 + runW - 22, runY + 74);
  } else {
    ctx.textAlign = 'left';
    ctx.font = `700 17px ${fontFamily}`;
    ctx.fillStyle = '#c9cfe8';
    ctx.fillText('🏅 全档最高单关口碑', 62, runY + 34);
    ctx.font = `900 34px ${fontFamily}`;
    ctx.fillStyle = '#ffd54f';
    ctx.fillText(
      metrics.bestWeekScore > 0 ? `${metrics.bestWeekScore} 口碑` : '待出摊创纪录',
      62,
      runY + 76
    );

    ctx.textAlign = 'right';
    ctx.font = `700 15px ${fontFamily}`;
    ctx.fillStyle = '#8a92b8';
    ctx.fillText('当前营业进度', 40 + runW - 22, runY + 34);
    ctx.font = `800 22px ${fontFamily}`;
    ctx.fillStyle = '#7eeaf7';
    ctx.fillText(
      metrics.clearedWeeksCount >= TOTAL_WEEKS_COUNT
        ? 'W1~W20 制霸'
        : `可挑战第 ${metrics.recommendedWeek} 周`,
      40 + runW - 22,
      runY + 76
    );
  }

  // 6. 热卖招牌菜 Top 3 贴纸展示区
  const topY = 852;
  const topW = CANVAS_WIDTH - 80;
  const topH = 278;

  traceRoundedRect(ctx, 40, topY, topW, topH, 22);
  ctx.fillStyle = 'rgba(22, 27, 49, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(77, 208, 225, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = `800 20px ${fontFamily}`;
  ctx.fillStyle = '#fff8eb';
  ctx.fillText('🔥 热卖招牌菜 TOP 3', 62, topY + 34);

  ctx.textAlign = 'right';
  ctx.font = `600 15px ${fontFamily}`;
  ctx.fillStyle = '#8a92b8';
  ctx.fillText('摊主销量榜', 40 + topW - 22, topY + 34);

  if (metrics.topFoods.length === 0) {
    traceRoundedRect(ctx, 64, topY + 62, topW - 48, 192, 16);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fill();
    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = 'rgba(255, 213, 79, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.font = `800 24px ${fontFamily}`;
    ctx.fillStyle = '#ffd59a';
    ctx.fillText('🍢 招牌热卖榜虚位以待', CANVAS_WIDTH / 2, topY + 140);
    ctx.font = `600 17px ${fontFamily}`;
    ctx.fillStyle = '#aeb6d8';
    ctx.fillText('快去开张出摊，卖出你的第一份国民夜市小吃！', CANVAS_WIDTH / 2, topY + 184);
  } else {
    const slotGap = 16;
    const innerW = topW - 44;
    const slotW = (innerW - slotGap * 2) / 3;
    const slotH = 198;
    const medals = ['🥇 TOP 1', '🥈 TOP 2', '🥉 TOP 3'];
    const rankColors = ['#ffd54f', '#d7e3fc', '#ffb076'];

    for (let i = 0; i < 3; i += 1) {
      const sx = 62 + i * (slotW + slotGap);
      const sy = topY + 60;
      const entry = metrics.topFoods[i];

      traceRoundedRect(ctx, sx, sy, slotW, slotH, 16);
      ctx.fillStyle = entry ? 'rgba(38, 46, 80, 0.94)' : 'rgba(255, 255, 255, 0.03)';
      ctx.fill();
      ctx.strokeStyle = entry
        ? 'rgba(255, 213, 79, 0.28)'
        : 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = `800 15px ${fontFamily}`;
      ctx.fillStyle = rankColors[i];
      ctx.fillText(medals[i], sx + slotW / 2, sy + 24);

      if (!entry) {
        ctx.font = `700 16px ${fontFamily}`;
        ctx.fillStyle = '#6f779e';
        ctx.fillText('虚位以待', sx + slotW / 2, sy + 112);
        continue;
      }

      const meta = getFoodMeta(entry.foodId);
      const img = assets.foodImgs[entry.foodId] ?? null;

      ctx.beginPath();
      ctx.arc(sx + slotW / 2, sy + 88, 46, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 248, 235, 0.08)';
      ctx.fill();

      if (img) {
        drawContainImage(ctx, img, sx + slotW / 2 - 44, sy + 44, 88, 88);
      } else {
        ctx.beginPath();
        ctx.arc(sx + slotW / 2, sy + 88, 34, 0, Math.PI * 2);
        ctx.fillStyle = meta?.primaryColor ?? '#ffb74d';
        ctx.fill();
        ctx.font = `800 15px ${fontFamily}`;
        ctx.fillStyle = '#fff8eb';
        ctx.fillText(meta?.shortName ?? entry.foodId, sx + slotW / 2, sy + 88);
      }

      ctx.font = `800 19px ${fontFamily}`;
      ctx.fillStyle = '#fff8eb';
      drawClippedText(ctx, meta?.name ?? entry.foodId, sx + slotW / 2, sy + 154, slotW - 18);

      ctx.font = `800 16px ${fontFamily}`;
      ctx.fillStyle = '#5ce69a';
      ctx.fillText(`已售 ${entry.count} 份`, sx + slotW / 2, sy + 180);
    }
  }

  // 7. 底部宣言与分享角标
  ctx.textAlign = 'center';
  ctx.font = `700 19px ${fontFamily}`;
  ctx.fillStyle = '#ffe2b3';
  drawClippedText(ctx, getManifestoCopy(metrics), CANVAS_WIDTH / 2, 1172, CANVAS_WIDTH - 88);

  traceRoundedRect(ctx, 180, 1202, 360, 38, 19);
  ctx.fillStyle = 'rgba(255, 213, 79, 0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 213, 79, 0.36)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = `700 16px ${fontFamily}`;
  ctx.fillStyle = '#ffd54f';
  ctx.fillText('夜宵出摊啦 · 9:16 营业纪念战报', CANVAS_WIDTH / 2, 1221);
}

/**
 * 营业战报生成与分享弹窗（720×1280 暖夜霓虹 Canvas 海报 + 下载 PNG + 一键复制文字）
 */
export function ShareCardModal({
  open,
  progress,
  latestRun,
  onClose,
}: ShareCardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  const metrics = useMemo(
    () => collectShareMetrics(progress, latestRun),
    [progress, latestRun]
  );

  useEffect(() => {
    if (!open) {
      setFeedback('');
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let cancelled = false;
    const initialAssets: LoadedPosterAssets = {
      stallImg: null,
      foodImgs: {},
    };

    // 先同步绘制一帧保证首帧立即可见
    renderPosterCanvas(ctx, metrics, latestRun, initialAssets);

    const stallUrl =
      STALL_BACKDROP_IMAGES[metrics.stallLevel as 1 | 2 | 3 | 4 | 5];
    const foodIds = metrics.topFoods.map((item) => item.foodId);

    void Promise.all([
      loadImageSafe(stallUrl),
      Promise.all(
        foodIds.map(async (foodId) => ({
          foodId,
          img: await loadImageSafe(FOOD_STICKER_IMAGES[foodId]),
        }))
      ),
    ]).then(([stallImg, foodPairs]) => {
      if (cancelled || !ctx) return;
      const foodImgs: Partial<Record<FoodId, HTMLImageElement | null>> = {};
      for (const pair of foodPairs) {
        foodImgs[pair.foodId] = pair.img;
      }
      renderPosterCanvas(ctx, metrics, latestRun, { stallImg, foodImgs });
    });

    return () => {
      cancelled = true;
    };
  }, [open, metrics, latestRun]);

  if (!open) return null;

  const handleClose = () => {
    soundEngine.playClick();
    onClose();
  };

  const handleDownloadPng = () => {
    soundEngine.playClick();
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const suffix = latestRun ? `W${latestRun.week}` : `Lv${metrics.stallLevel}`;
      link.download = `夜宵出摊营业战报_${suffix}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setFeedback('战报 PNG 已开始下载！');
    } catch {
      setFeedback('当前环境不支持直接导出 PNG，可长按或截图保存战报。');
    }
  };

  const handleCopySummary = async () => {
    soundEngine.playClick();
    const text = buildShareSummaryText(progress, latestRun);
    let copied = false;

    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', 'true');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setFeedback(
      copied
        ? '已复制战报文字，快去微信晒出你的夜市战绩！'
        : '未能自动写入剪贴板，请尝试下载战报图片分享。'
    );
  };

  return (
    <div
      className="nm-share-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nm-share-title"
      onClick={handleClose}
    >
      <style>{SHARE_STYLES}</style>
      <div
        className="nm-share-panel nm-anim-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="nm-share-header">
          <div className="nm-share-title-wrap">
            <h2 id="nm-share-title" className="nm-share-title">
              <span aria-hidden="true">📸</span>
              <span>夜宵出摊营业战报</span>
            </h2>
            <p className="nm-share-subtitle">
              720×1280 高清竖版海报 · 支持保存图片与复制文字
            </p>
          </div>
          <button
            type="button"
            className="nm-share-close"
            aria-label="关闭营业战报"
            data-testid="share-close-btn"
            onClick={handleClose}
          >
            ×
          </button>
        </header>

        <div className="nm-share-preview-area">
          <div className="nm-share-canvas-frame">
            <canvas
              ref={canvasRef}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              className="nm-share-canvas"
              data-testid="share-card-canvas"
            />
          </div>
          <div
            className={[
              'nm-share-feedback',
              feedback ? '' : 'nm-share-feedback--hint',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-live="polite"
          >
            {feedback || `Lv.${metrics.stallLevel} ${metrics.stallName} · ${metrics.totalStars}/${MAX_TOTAL_STARS} ★`}
          </div>
        </div>

        <footer className="nm-share-footer">
          <button
            type="button"
            className="nm-share-btn nm-share-btn--download"
            data-testid="share-download-btn"
            onClick={handleDownloadPng}
          >
            <span aria-hidden="true">⬇️</span>
            <span>保存战报 PNG</span>
          </button>

          <button
            type="button"
            className="nm-share-btn nm-share-btn--copy"
            data-testid="share-copy-btn"
            onClick={() => {
              void handleCopySummary();
            }}
          >
            <span aria-hidden="true">📋</span>
            <span>复制战报文字</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
