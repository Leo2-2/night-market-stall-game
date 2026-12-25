import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { FOOD_CATEGORY_LABELS, IMPLEMENTED_FOODS_LIST } from '../data/foodsMeta';
import type { FoodCategory, FoodId } from '../types/game';
import { FoodSticker } from './FoodSticker';

/** FoodCodexModal 对外 Props 接口 */
export interface FoodCodexModalProps {
  open: boolean;
  unlockedFoods: FoodId[];
  soldCounts: Partial<Record<FoodId, number>>;
  onClose: () => void;
  /** 可选：点击未解锁卡片时跳转对应周数 */
  onGoToWeek?: (week: number) => void;
  /** 可选：判断目标周数是否已解锁，未解锁时禁用直达按钮 */
  isWeekUnlocked?: (week: number) => boolean;
}

type CodexFilter = 'all' | 'unlocked' | 'locked';
type CategoryFilter = 'all' | FoodCategory;

const CATEGORY_TABS: readonly { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'bbq', label: FOOD_CATEGORY_LABELS.bbq },
  { key: 'fried', label: FOOD_CATEGORY_LABELS.fried },
  { key: 'dish', label: FOOD_CATEGORY_LABELS.dish },
  { key: 'staple', label: FOOD_CATEGORY_LABELS.staple },
  { key: 'drink', label: FOOD_CATEGORY_LABELS.drink },
  { key: 'dessert', label: FOOD_CATEGORY_LABELS.dessert },
] as const;

const CODEX_STYLES = `
.nm-codex-overlay {
  position: fixed;
  inset: 0;
  z-index: 1010;
  background: rgba(7, 10, 22, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
}

.nm-codex-panel {
  width: 100%;
  max-width: 428px;
  max-height: min(90dvh, 780px);
  border-radius: 22px;
  background: linear-gradient(180deg, #212847 0%, #15192e 100%);
  border: 1.5px solid rgba(255, 183, 77, 0.32);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.nm-codex-header {
  flex: 0 0 auto;
  padding: 14px 14px 12px;
  background: linear-gradient(180deg, rgba(255, 183, 77, 0.14), rgba(255, 183, 77, 0));
  border-bottom: 1px solid rgba(255, 248, 235, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nm-codex-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.nm-codex-title {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
  color: var(--nm-text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.nm-codex-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
}

.nm-codex-close {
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

.nm-codex-stats-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--nm-text-secondary);
}

.nm-codex-progress-track {
  flex: 1 1 auto;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.nm-codex-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #4dd0e1, #ffd54f);
  transition: width 280ms ease;
}

.nm-codex-filters {
  display: flex;
  gap: 6px;
}

.nm-codex-filter-btn {
  flex: 1 1 0;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: var(--nm-text-secondary);
  font-size: 11px;
  font-weight: 700;
  transition: all 140ms ease;
}

.nm-codex-filter-btn--active {
  border-color: rgba(77, 208, 225, 0.55);
  background: rgba(77, 208, 225, 0.2);
  color: #e8fdff;
}

.nm-codex-cat-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  width: 100%;
}

.nm-codex-cat-btn {
  flex: 0 0 auto;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: var(--nm-text-secondary);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  transition: all 140ms ease;
}

.nm-codex-cat-btn--active {
  border-color: rgba(255, 213, 79, 0.7);
  background: rgba(255, 183, 77, 0.22);
  color: #ffe8a3;
}

.nm-codex-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 12px 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 183, 77, 0.3) transparent;
}

.nm-codex-scroll::-webkit-scrollbar {
  width: 4px;
}

.nm-codex-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 183, 77, 0.32);
  border-radius: 999px;
}

.nm-codex-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.nm-codex-card {
  position: relative;
  padding: 10px 9px 10px;
  border-radius: 15px;
  border: 1px solid rgba(255, 248, 235, 0.14);
  background: linear-gradient(160deg, rgba(40, 48, 82, 0.9), rgba(25, 31, 54, 0.95));
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  transition: transform 140ms ease, border-color 160ms ease;
}

.nm-codex-card--unlocked:active {
  transform: scale(0.97);
}

.nm-codex-card--locked {
  background: rgba(20, 24, 42, 0.76);
  border-style: dashed;
  border-color: rgba(201, 207, 232, 0.18);
}

.nm-codex-cat-pill {
  position: absolute;
  top: 7px;
  left: 7px;
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 248, 235, 0.85);
  background: rgba(14, 17, 32, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.nm-codex-sold-pill {
  position: absolute;
  top: 7px;
  right: 7px;
  padding: 1px 5px;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 800;
  color: #163022;
  background: var(--nm-neon-green);
}

.nm-codex-sticker-wrap {
  margin-top: 12px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nm-codex-name {
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  color: var(--nm-text-primary);
  line-height: 1.25;
}

.nm-codex-name--locked {
  color: var(--nm-text-muted);
}

.nm-codex-flavor {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  color: #fff3d6;
  border: 1px solid rgba(255, 255, 255, 0.22);
}

.nm-codex-caption {
  margin: 0;
  font-size: 11px;
  line-height: 1.45;
  color: var(--nm-text-secondary);
}

.nm-codex-unlock-tip {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  color: #aeb6d8;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
}

.nm-codex-go-btn {
  margin-top: 2px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 183, 77, 0.4);
  background: rgba(255, 183, 77, 0.14);
  color: var(--nm-warm-gold);
  font-size: 10px;
  font-weight: 800;
}

.nm-codex-go-btn:disabled {
  border-color: rgba(201, 207, 232, 0.18);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(174, 182, 216, 0.65);
  cursor: not-allowed;
}

.nm-codex-empty {
  padding: 32px 16px;
  text-align: center;
  font-size: 13px;
  color: var(--nm-text-muted);
}

.nm-codex-footer {
  flex: 0 0 auto;
  padding: 9px 14px;
  border-top: 1px solid rgba(255, 248, 235, 0.08);
  text-align: center;
  font-size: 11px;
  color: var(--nm-text-muted);
  background: rgba(14, 17, 32, 0.72);
}
`;

/**
 * 美食图鉴弹窗（展示全 24 道国民夜市小吃，支持状态与分类组合筛选）
 */
export function FoodCodexModal({
  open,
  unlockedFoods,
  soldCounts,
  onClose,
  onGoToWeek,
  isWeekUnlocked,
}: FoodCodexModalProps) {
  const [filter, setFilter] = useState<CodexFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const unlockedSet = useMemo(() => new Set<string>(unlockedFoods), [unlockedFoods]);

  const totalCount = IMPLEMENTED_FOODS_LIST.length;
  const unlockedCount = useMemo(
    () => IMPLEMENTED_FOODS_LIST.filter((f) => unlockedSet.has(f.id)).length,
    [unlockedSet]
  );
  const lockedCount = totalCount - unlockedCount;
  const progressPercent = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  const totalSold = useMemo(
    () =>
      IMPLEMENTED_FOODS_LIST.reduce((sum, food) => {
        const count = soldCounts[food.id] ?? 0;
        return sum + (count > 0 ? count : 0);
      }, 0),
    [soldCounts]
  );

  const visibleFoods = useMemo(() => {
    return IMPLEMENTED_FOODS_LIST.filter((food) => {
      if (filter === 'unlocked' && !unlockedSet.has(food.id)) return false;
      if (filter === 'locked' && unlockedSet.has(food.id)) return false;
      if (categoryFilter !== 'all' && food.category !== categoryFilter) return false;
      return true;
    });
  }, [filter, categoryFilter, unlockedSet]);

  if (!open) return null;

  const handleClose = () => {
    soundEngine.playClick();
    onClose();
  };

  return (
    <div
      className="nm-codex-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nm-codex-title"
      onClick={handleClose}
    >
      <style>{CODEX_STYLES}</style>
      <div
        className="nm-codex-panel nm-anim-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="nm-codex-header">
          <div className="nm-codex-top-row">
            <h2 id="nm-codex-title" className="nm-codex-title">
              <span>夜市美食图鉴</span>
              <span className="nm-codex-badge">
                {unlockedCount}/{totalCount}
              </span>
            </h2>
            <button
              type="button"
              className="nm-codex-close"
              aria-label="关闭图鉴"
              onClick={handleClose}
            >
              ×
            </button>
          </div>

          <div className="nm-codex-stats-row">
            <span>收集 {progressPercent}%</span>
            <div className="nm-codex-progress-track">
              <div
                className="nm-codex-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span>累计售出 {totalSold} 份</span>
          </div>

          <div className="nm-codex-filters" role="tablist" aria-label="图鉴筛选">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={[
                'nm-codex-filter-btn',
                filter === 'all' ? 'nm-codex-filter-btn--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => {
                soundEngine.playClick();
                setFilter('all');
              }}
            >
              全部 ({totalCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'unlocked'}
              className={[
                'nm-codex-filter-btn',
                filter === 'unlocked' ? 'nm-codex-filter-btn--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => {
                soundEngine.playClick();
                setFilter('unlocked');
              }}
            >
              已解锁 ({unlockedCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'locked'}
              className={[
                'nm-codex-filter-btn',
                filter === 'locked' ? 'nm-codex-filter-btn--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => {
                soundEngine.playClick();
                setFilter('locked');
              }}
            >
              未解锁 ({lockedCount})
            </button>
          </div>

          <div
            className="nm-codex-cat-filters"
            role="tablist"
            aria-label="菜品分类筛选"
            data-testid="codex-category-filters"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = categoryFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`codex-cat-${tab.key}`}
                  className={[
                    'nm-codex-cat-btn',
                    active ? 'nm-codex-cat-btn--active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => {
                    soundEngine.playClick();
                    setCategoryFilter(tab.key);
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="nm-codex-scroll">
          {visibleFoods.length === 0 ? (
            <div className="nm-codex-empty">
              {categoryFilter !== 'all'
                ? '该分类下暂无符合当前解锁状态的美食卡片'
                : filter === 'unlocked'
                  ? '还没点亮任何美食卡片，快去出摊通关解锁吧！'
                  : `太强啦！当前 ${totalCount} 道美食图鉴已全部集齐！`}
            </div>
          ) : (
            <div className="nm-codex-grid">
              {visibleFoods.map((food) => {
                const isUnlocked = unlockedSet.has(food.id);
                const sold = soldCounts[food.id] ?? 0;

                return (
                  <article
                    key={food.id}
                    data-testid={`codex-card-${food.id}`}
                    className={[
                      'nm-codex-card',
                      isUnlocked ? 'nm-codex-card--unlocked' : 'nm-codex-card--locked',
                    ].join(' ')}
                    onClick={() => {
                      if (isUnlocked) {
                        soundEngine.playPick();
                      }
                    }}
                  >
                    <span className="nm-codex-cat-pill">
                      {FOOD_CATEGORY_LABELS[food.category]}
                    </span>

                    {isUnlocked && (
                      <span className="nm-codex-sold-pill">已售 {sold}</span>
                    )}

                    <div className="nm-codex-sticker-wrap">
                      <FoodSticker
                        foodId={food.id}
                        size={62}
                        silhouette={!isUnlocked}
                        rotation={isUnlocked ? 0 : 0}
                      />
                    </div>

                    {isUnlocked ? (
                      <>
                        <h3 className="nm-codex-name">{food.name}</h3>
                        <span
                          className="nm-codex-flavor"
                          style={{
                            background: `${food.primaryColor}38`,
                            borderColor: `${food.primaryColor}99`,
                          }}
                        >
                          {food.flavorTag}
                        </span>
                        <p className="nm-codex-caption">{food.caption}</p>
                      </>
                    ) : (
                      <>
                        <h3 className="nm-codex-name nm-codex-name--locked">神秘小吃</h3>
                        <p className="nm-codex-unlock-tip">
                          第 {food.unlockWeek} 周首通解锁
                        </p>
                        {onGoToWeek && (() => {
                          const canGo = isWeekUnlocked ? isWeekUnlocked(food.unlockWeek) : true;
                          return (
                            <button
                              type="button"
                              className="nm-codex-go-btn"
                              disabled={!canGo}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (!canGo) return;
                                soundEngine.playClick();
                                onGoToWeek(food.unlockWeek);
                              }}
                            >
                              {canGo
                                ? `去第 ${food.unlockWeek} 周`
                                : `🔒 需先通第 ${food.unlockWeek - 1} 周`}
                            </button>
                          );
                        })()}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <footer className="nm-codex-footer">
          {unlockedCount >= totalCount
            ? `🎉 太强啦！${totalCount} 道国民夜市小吃图鉴已全部集齐！`
            : `${totalCount} 道国民夜市小吃图鉴已全部收录`}
        </footer>
      </div>
    </div>
  );
}
