import { beforeEach, describe, expect, it } from 'vitest';
import {
  createDefaultProgress,
  getRecommendedWeek,
  getTopSoldFoods,
  isWeekUnlocked,
  recordWeekClear,
  resetProgress,
  sanitizeProgress,
} from '../progressStore';

describe('progressStore sequential week unlock', () => {
  beforeEach(() => {
    resetProgress();
  });

  it('unlocks only week 1 on a fresh save', () => {
    const progress = createDefaultProgress();
    expect(isWeekUnlocked(progress, 0)).toBe(false);
    expect(isWeekUnlocked(progress, 1)).toBe(true);
    for (let week = 2; week <= 20; week += 1) {
      expect(isWeekUnlocked(progress, week)).toBe(false);
    }
  });

  it('unlocks next week immediately after clearing previous week with 1 star', () => {
    const res1 = recordWeekClear({ week: 1, stars: 1, score: 800 });
    expect(isWeekUnlocked(res1.progress, 1)).toBe(true);
    expect(isWeekUnlocked(res1.progress, 2)).toBe(true);
    expect(isWeekUnlocked(res1.progress, 3)).toBe(false);

    const res2 = recordWeekClear({ week: 2, stars: 2, score: 1500 });
    expect(isWeekUnlocked(res2.progress, 3)).toBe(true);
    expect(isWeekUnlocked(res2.progress, 4)).toBe(false);
  });

  it('does not unlock next week if previous week record has 0 stars', () => {
    const sanitized = sanitizeProgress({
      weekRecords: {
        1: { week: 1, cleared: true, bestStars: 0, bestScore: 500, clearCount: 1 },
      },
    });
    expect(sanitized.weekRecords[1]?.cleared).toBe(false);
    expect(isWeekUnlocked(sanitized, 2)).toBe(false);
  });

  it('re-locks weeks 2..20 after resetProgress', () => {
    recordWeekClear({ week: 1, stars: 1, score: 900 });
    const reset = resetProgress({ preserveAudio: true });
    expect(isWeekUnlocked(reset, 1)).toBe(true);
    expect(isWeekUnlocked(reset, 2)).toBe(false);
    expect(isWeekUnlocked(reset, 20)).toBe(false);
  });

  it('rejects out-of-range weeks (<1 or >20) even after clearing week 20 with 3 stars', () => {
    let progress = createDefaultProgress();
    for (let week = 1; week <= 20; week += 1) {
      progress = recordWeekClear({ week, stars: 3, score: 3000 + week * 100 }).progress;
    }
    expect(isWeekUnlocked(progress, 20)).toBe(true);
    expect(isWeekUnlocked(progress, 21)).toBe(false);
    expect(isWeekUnlocked(progress, 0)).toBe(false);
  });
});

describe('progressStore W11~W20 recommendation & top sold foods', () => {
  beforeEach(() => {
    resetProgress();
  });

  it('defaults getRecommendedWeek maxImplementedWeek to 20 while respecting explicit limits', () => {
    const progress = createDefaultProgress();
    expect(getRecommendedWeek(progress)).toBe(1);

    for (let week = 1; week <= 10; week += 1) {
      recordWeekClear({ week, stars: 2, score: 1000 + week * 100 });
    }
    const afterW10 = recordWeekClear({ week: 10, stars: 3, score: 3000 }).progress;
    expect(getRecommendedWeek(afterW10)).toBe(11);
    expect(getRecommendedWeek(afterW10, 10)).toBe(10);

    let afterW20 = afterW10;
    for (let week = 11; week <= 20; week += 1) {
      afterW20 = recordWeekClear({ week, stars: 3, score: 4000 + week * 100 }).progress;
    }
    expect(getRecommendedWeek(afterW20)).toBe(20);
  });

  it('returns top sold foods sorted descending with stable IMPLEMENTED_FOOD_IDS tie-breaker', () => {
    const progress = createDefaultProgress();
    progress.soldCounts = {
      yangrouchuan: 12,
      kaomianjin: 18,
      choudoufu: 12,
      bingfen: 0,
      luyabo: 18,
      guobaorou: -5,
    };

    expect(getTopSoldFoods(progress)).toEqual([
      { foodId: 'kaomianjin', count: 18 },
      { foodId: 'luyabo', count: 18 },
      { foodId: 'yangrouchuan', count: 12 },
    ]);

    expect(getTopSoldFoods(progress, 5)).toEqual([
      { foodId: 'kaomianjin', count: 18 },
      { foodId: 'luyabo', count: 18 },
      { foodId: 'yangrouchuan', count: 12 },
      { foodId: 'choudoufu', count: 12 },
    ]);

    expect(getTopSoldFoods(progress, 0)).toEqual([]);
  });
});
