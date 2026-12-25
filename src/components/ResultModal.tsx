import { soundEngine } from '../audio/soundEngine';
import { getFoodMeta } from '../data/foodsMeta';
import { getStallConfig } from '../data/stallLevels';
import type { FoodId, ScoreBreakdown, StallLevel } from '../types/game';
import { FoodSticker } from './FoodSticker';

/** ResultModal 对外 Props 接口 */
export interface ResultModalProps {
  open: boolean;
  /** 通关或爆盘失败 */
  status: 'won' | 'failed';
  week: number;
  weekTitle?: string;
  /** 通关结算口碑明细（status === 'won' 时传入） */
  scoreBreakdown?: ScoreBreakdown;
  /** 本关新解锁进图鉴的菜品列表 */
  newlyUnlockedFoods?: FoodId[];
  /** 是否刷新历史最高口碑 */
  isNewBestScore?: boolean;
  /** 是否刷新历史最高星级 */
  isNewBestStars?: boolean;
  /** 失败时可选展示的服务进度 */
  servedCustomers?: number;
  totalCustomers?: number;
  currentScore?: number;
  /** 是否有可继续的下一周（W1~W19 为 true，W20 为 false） */
  hasNextWeek?: boolean;
  /** 下一周编号（默认 week + 1） */
  nextWeek?: number;
  /** 是否触发了摊位升级 */
  stallUpgraded?: boolean;
  /** 升级后的摊位等级 */
  newStallLevel?: StallLevel;
  onNextWeek?: (nextWeek: number) => void;
  onRetry: () => void;
  onBackHome: () => void;
  /** 可选：点击查看升级庆典弹窗 */
  onViewUpgrade?: () => void;
  /** 可选：打开营业战报分享卡 */
  onOpenShareCard?: () => void;
}

const RESULT_STYLES = `
.nm-result-overlay {
  position: fixed;
  inset: 0;
  z-index: 1020;
  background: rgba(7, 10, 22, 0.8);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
}

.nm-result-card {
  width: 100%;
  max-width: 396px;
  max-height: min(92dvh, 760px);
  border-radius: 24px;
  background: linear-gradient(180deg, #252d4f 0%, #161b31 100%);
  border: 1.5px solid rgba(255, 213, 79, 0.36);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.68);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 18px 16px 16px;
  gap: 13px;
}

.nm-result-card--failed {
  border-color: rgba(255, 91, 107, 0.42);
  background: linear-gradient(180deg, #2c243c 0%, #16192c 100%);
}

.nm-result-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.nm-result-week-pill {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  color: var(--nm-text-secondary);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.nm-result-title {
  margin: 2px 0 0;
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 0.6px;
  color: #fff6dc;
  text-shadow: 0 0 18px rgba(255, 183, 77, 0.45);
}

.nm-result-title--failed {
  font-size: 21px;
  color: #ffd5da;
  text-shadow: 0 0 16px rgba(255, 91, 107, 0.35);
}

.nm-result-stars {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 4px 0 2px;
}

.nm-result-star {
  font-size: 40px;
  line-height: 1;
  display: inline-block;
  color: rgba(255, 255, 255, 0.18);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
}

.nm-result-star--mid {
  font-size: 48px;
  transform: translateY(-4px);
}

@keyframes nm-star-ignite {
  0% {
    transform: scale(0.25) rotate(-28deg);
    opacity: 0.2;
    color: rgba(255, 255, 255, 0.25);
  }
  58% {
    transform: scale(1.28) rotate(8deg);
    opacity: 1;
    color: #ffe57f;
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
    color: #ffd54f;
  }
}

@keyframes nm-star-ignite-mid {
  0% {
    transform: translateY(-4px) scale(0.25) rotate(-28deg);
    opacity: 0.2;
    color: rgba(255, 255, 255, 0.25);
  }
  58% {
    transform: translateY(-6px) scale(1.32) rotate(6deg);
    opacity: 1;
    color: #ffe57f;
  }
  100% {
    transform: translateY(-4px) scale(1) rotate(0deg);
    opacity: 1;
    color: #ffd54f;
  }
}

.nm-result-star--lit {
  color: #ffd54f;
  text-shadow:
    0 0 18px rgba(255, 213, 79, 0.85),
    0 3px 0 #9e5a10;
  animation: nm-star-ignite 460ms cubic-bezier(0.22, 1.45, 0.36, 1) both;
}

.nm-result-star--mid.nm-result-star--lit {
  animation-name: nm-star-ignite-mid;
}

.nm-result-total-box {
  padding: 11px 12px;
  border-radius: 15px;
  background: rgba(14, 17, 32, 0.58);
  border: 1px solid rgba(255, 213, 79, 0.22);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-result-total-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.nm-result-total-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--nm-text-secondary);
}

.nm-result-total-value {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 26px;
  font-weight: 900;
  color: var(--nm-warm-gold);
  line-height: 1;
}

.nm-result-record-tag {
  padding: 2px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ff9f43);
}

.nm-result-threshold-bar {
  position: relative;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: visible;
  margin-top: 2px;
}

.nm-result-threshold-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a3d 0%, #ffd54f 100%);
  box-shadow: 0 0 10px rgba(255, 213, 79, 0.5);
  transition: width 460ms ease;
}

.nm-result-threshold-tick {
  position: absolute;
  top: -3px;
  width: 2px;
  height: 14px;
  border-radius: 2px;
  background: rgba(255, 248, 235, 0.8);
  transform: translateX(-50%);
}

.nm-result-threshold-legend {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--nm-text-muted);
}

.nm-result-breakdown {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nm-result-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.nm-result-row-label {
  color: var(--nm-text-secondary);
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.nm-result-row-val {
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--nm-text-primary);
}

.nm-result-row-val--zero {
  color: var(--nm-text-muted);
  font-weight: 600;
}

.nm-result-row-val--bonus {
  color: var(--nm-neon-green);
}

.nm-result-special-note {
  margin-top: -2px;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(255, 213, 79, 0.08);
  border: 1px dashed rgba(255, 213, 79, 0.24);
  font-size: 10.5px;
  line-height: 1.4;
  color: #ffe7a8;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: space-between;
}

.nm-result-finale-pill {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  box-shadow: 0 3px 10px rgba(255, 183, 77, 0.35);
}

.nm-result-finale-pill--grand {
  background: linear-gradient(135deg, #fff3a1 0%, #ffd54f 52%, #ff8a3d 100%);
  box-shadow: 0 0 18px rgba(255, 213, 79, 0.55);
}

.nm-result-unlock-box {
  padding: 10px 12px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.14), rgba(255, 183, 77, 0.12));
  border: 1px solid rgba(77, 208, 225, 0.36);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-result-unlock-title {
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  color: #9df0fa;
  display: flex;
  align-items: center;
  gap: 5px;
}

.nm-result-unlock-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.nm-result-unlock-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 9px 4px 4px;
  border-radius: 999px;
  background: rgba(14, 17, 32, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-size: 12px;
  font-weight: 700;
  color: var(--nm-text-primary);
}

.nm-result-upgrade-banner {
  padding: 9px 12px;
  border-radius: 13px;
  border: 1px solid rgba(255, 213, 79, 0.5);
  background: linear-gradient(135deg, rgba(255, 183, 77, 0.24), rgba(255, 94, 126, 0.2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 1.4;
  font-weight: 800;
  color: #fff3d1;
}

.nm-result-upgrade-btn {
  flex-shrink: 0;
  padding: 4px 9px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #ffe082, #ffb74d);
  color: #2b1608;
  font-size: 11px;
  font-weight: 900;
}

.nm-result-fail-hero {
  font-size: 46px;
  line-height: 1;
  padding: 4px 0;
}

.nm-result-fail-desc {
  margin: 0;
  text-align: center;
  font-size: 13px;
  line-height: 1.55;
  color: var(--nm-text-secondary);
}

.nm-result-fail-stats {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(14, 17, 32, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.nm-result-fail-stat-val {
  display: block;
  font-size: 18px;
  font-weight: 900;
  color: var(--nm-warm-amber);
}

.nm-result-fail-stat-label {
  font-size: 11px;
  color: var(--nm-text-muted);
}

.nm-result-fail-tip {
  padding: 9px 11px;
  border-radius: 12px;
  background: rgba(255, 183, 77, 0.1);
  border: 1px solid rgba(255, 183, 77, 0.24);
  font-size: 11px;
  line-height: 1.5;
  color: #ffe2b3;
}

.nm-result-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

.nm-result-btn-primary {
  width: 100%;
  height: 45px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff9f43 0%, #ff6b4a 55%, #ff5e7e 100%);
  color: #fff9f0;
  font-size: 15px;
  font-weight: 900;
  box-shadow:
    0 4px 0 #a3322a,
    0 8px 20px rgba(255, 94, 126, 0.32);
}

.nm-result-btn-primary:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #a3322a;
}

.nm-result-sub-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.nm-result-btn-secondary {
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(255, 248, 235, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: var(--nm-text-primary);
  font-size: 13px;
  font-weight: 700;
}

.nm-result-btn-secondary:active {
  transform: scale(0.97);
}

.nm-result-btn-share {
  width: 100%;
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(77, 208, 225, 0.45);
  background: linear-gradient(135deg, rgba(77, 208, 225, 0.2), rgba(255, 183, 77, 0.16));
  color: #e6fcff;
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.nm-result-btn-share:active {
  transform: scale(0.98);
}
`;

function getVictoryTitle(stars: 1 | 2 | 3): string {
  if (stars === 3) return '夜市食神！';
  if (stars === 2) return '好评如潮！';
  return '顺利收摊！';
}

/**
 * 结算弹窗（含通关 1~3 星点亮动画与明细 / 爆盘失败幽默提示）
 */
export function ResultModal({
  open,
  status,
  week,
  weekTitle,
  scoreBreakdown,
  newlyUnlockedFoods = [],
  isNewBestScore = false,
  isNewBestStars = false,
  servedCustomers,
  totalCustomers,
  currentScore,
  hasNextWeek = false,
  nextWeek,
  stallUpgraded = false,
  newStallLevel,
  onNextWeek,
  onRetry,
  onBackHome,
  onViewUpgrade,
  onOpenShareCard,
}: ResultModalProps) {
  if (!open) return null;

  const targetNextWeek = nextWeek ?? week + 1;
  const label = weekTitle ?? `第 ${week} 周`;

  if (status === 'failed') {
    return (
      <div className="nm-result-overlay" role="dialog" aria-modal="true" aria-labelledby="nm-result-fail-title">
        <style>{RESULT_STYLES}</style>
        <div className="nm-result-card nm-result-card--failed nm-anim-pop-in">
          <div className="nm-result-header">
            <span className="nm-result-week-pill">{label}</span>
            <div className="nm-result-fail-hero" aria-hidden="true">
              🍽️💥
            </div>
            <h2 id="nm-result-fail-title" className="nm-result-title nm-result-title--failed">
              盘子堆满啦，差点就爆单！
            </h2>
          </div>

          <p className="nm-result-fail-desc">
            食客们还在嗷嗷待哺，这波就差临门一脚腾出空盘！
          </p>

          {(servedCustomers !== undefined || currentScore !== undefined) && (
            <div className="nm-result-fail-stats">
              {servedCustomers !== undefined && (
                <div>
                  <span className="nm-result-fail-stat-val">
                    {servedCustomers}
                    {totalCustomers ? `/${totalCustomers}` : ''}
                  </span>
                  <span className="nm-result-fail-stat-label">已服务食客</span>
                </div>
              )}
              {currentScore !== undefined && (
                <div>
                  <span className="nm-result-fail-stat-val">{currentScore}</span>
                  <span className="nm-result-fail-stat-label">当前口碑</span>
                </div>
              )}
            </div>
          )}

          <div className="nm-result-fail-tip">
            {week >= 7
              ? '小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能连飞空盘解套；别忘了善用「颠勺洗牌」「吆喝叫号」「临时加盘」与「撤回一步」！'
              : week >= 4
                ? '小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能连飞空盘解套；关键时刻别忘了用「颠勺洗牌」「临时加盘」和「撤回一步」！'
                : '小贴士：先盯住「只差 1 样」的食客凑单换客，新客进场常能一口气连飞空盘解套；关键时刻别忘了用「临时加盘」和「撤回一步」！'}
          </div>

          <div className="nm-result-actions">
            <button
              type="button"
              className="nm-result-btn-primary"
              data-testid="result-retry-btn"
              onClick={() => {
                soundEngine.playClick();
                onRetry();
              }}
            >
              一键重开
            </button>
            <button
              type="button"
              className="nm-result-btn-secondary"
              data-testid="result-home-btn"
              onClick={() => {
                soundEngine.playClick();
                onBackHome();
              }}
            >
              回主界面
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 通关模式
  const breakdown: ScoreBreakdown = scoreBreakdown ?? {
    baseServe: 0,
    speedBonus: 0,
    comboBonus: 0,
    specialBonus: 0,
    unusedToolBonus: 0,
    total: 0,
    benchmarkScore: 1000,
    starThresholds: [650, 850],
    stars: 1,
  };

  const [twoStarLine, threeStarLine] = breakdown.starThresholds;
  const maxGauge = Math.max(breakdown.benchmarkScore, threeStarLine, breakdown.total, 1);
  const fillPct = Math.min(100, Math.max(0, Math.round((breakdown.total / maxGauge) * 100)));
  const twoTickPct = Math.min(100, Math.max(0, Math.round((twoStarLine / maxGauge) * 100)));
  const threeTickPct = Math.min(100, Math.max(0, Math.round((threeStarLine / maxGauge) * 100)));

  const nextStarHint =
    breakdown.stars === 3
      ? '已揽获满分 3 星！'
      : breakdown.stars === 2
        ? `距离 3 星还差 ${Math.max(0, threeStarLine - breakdown.total)} 口碑`
        : `距离 2 星还差 ${Math.max(0, twoStarLine - breakdown.total)} 口碑`;

  const breakdownRows: {
    key: string;
    label: string;
    icon: string;
    value: number;
    highlight?: boolean;
  }[] = [
    { key: 'base', label: '基础出餐分', icon: '🍲', value: breakdown.baseServe },
    { key: 'speed', label: '极速热乎奖', icon: '⚡', value: breakdown.speedBonus, highlight: true },
    { key: 'combo', label: '连击 / 连锁解套', icon: '🔥', value: breakdown.comboBonus, highlight: true },
    { key: 'special', label: '彩蛋食客加成', icon: '🎁', value: breakdown.specialBonus, highlight: true },
    { key: 'unused', label: '未用工具结余分', icon: '🧰', value: breakdown.unusedToolBonus, highlight: true },
  ];

  const upgradedStallName =
    stallUpgraded && newStallLevel ? getStallConfig(newStallLevel).name : undefined;
  const isW20GrandSlam = !hasNextWeek && week >= 20;
  const isPhase2Half1Finale = !hasNextWeek && week >= 10 && week < 20;

  return (
    <div className="nm-result-overlay" role="dialog" aria-modal="true" aria-labelledby="nm-result-win-title">
      <style>{RESULT_STYLES}</style>
      <div className="nm-result-card nm-anim-pop-in">
        <div className="nm-result-header">
          <span className="nm-result-week-pill">{label}</span>
          {isW20GrandSlam && (
            <span
              className="nm-result-finale-pill nm-result-finale-pill--grand"
              data-testid="result-w20-grand-slam"
            >
              🏆 W1~W20 全城夜市嘉年华 · 大满贯达成！
            </span>
          )}
          {isPhase2Half1Finale && (
            <span className="nm-result-finale-pill">🎊 W1~W10 全十周制霸达成！</span>
          )}
          <h2 id="nm-result-win-title" className="nm-result-title">
            {getVictoryTitle(breakdown.stars)}
          </h2>
          <div
            className="nm-result-stars"
            aria-label={`获得 ${breakdown.stars} 颗星`}
            data-testid="result-stars"
          >
            {([1, 2, 3] as const).map((starNum, idx) => {
              const lit = starNum <= breakdown.stars;
              const isMid = starNum === 2;
              return (
                <span
                  key={starNum}
                  className={[
                    'nm-result-star',
                    isMid ? 'nm-result-star--mid' : '',
                    lit ? 'nm-result-star--lit' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={lit ? { animationDelay: `${idx * 220}ms` } : undefined}
                  aria-hidden="true"
                >
                  ★
                </span>
              );
            })}
          </div>
        </div>

        {/* 总口碑与星级刻度 */}
        <div className="nm-result-total-box">
          <div className="nm-result-total-row">
            <span className="nm-result-total-label">本关最终口碑</span>
            <span className="nm-result-total-value">
              <span>{breakdown.total}</span>
              {(isNewBestScore || isNewBestStars) && (
                <span className="nm-result-record-tag">
                  {isNewBestStars ? '新星级' : '新纪录'}
                </span>
              )}
            </span>
          </div>

          <div className="nm-result-threshold-bar">
            <div className="nm-result-threshold-fill" style={{ width: `${fillPct}%` }} />
            <span
              className="nm-result-threshold-tick"
              style={{ left: `${twoTickPct}%` }}
              title={`2星线 ${twoStarLine}`}
            />
            <span
              className="nm-result-threshold-tick"
              style={{ left: `${threeTickPct}%` }}
              title={`3星线 ${threeStarLine}`}
            />
          </div>

          <div className="nm-result-threshold-legend">
            <span>2★ {twoStarLine}</span>
            <span>{nextStarHint}</span>
            <span>3★ {threeStarLine}</span>
          </div>
        </div>

        {/* 逐项口碑明细 */}
        <div className="nm-result-breakdown" aria-label="口碑得分明细">
          {breakdownRows.map((row) => (
            <div key={row.key}>
              <div
                className="nm-result-row"
                data-testid={row.key === 'special' ? 'result-special-bonus' : undefined}
              >
                <span className="nm-result-row-label">
                  <span aria-hidden="true">{row.icon}</span>
                  <span>{row.label}</span>
                </span>
                <span
                  className={[
                    'nm-result-row-val',
                    row.value === 0
                      ? 'nm-result-row-val--zero'
                      : row.highlight
                        ? 'nm-result-row-val--bonus'
                        : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  +{row.value}
                </span>
              </div>
              {row.key === 'special' && (week >= 3 || breakdown.specialBonus > 0) && (
                <div className="nm-result-special-note" data-testid="result-special-bonus-note">
                  <span>🛵 外卖小哥 +150</span>
                  {week >= 6 && <span>🍖 大胃王 +180</span>}
                  {week >= 10 && <span>📸 探店博主 +200</span>}
                  {week >= 14 && <span>🍺 微醺大哥 +140</span>}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 本关新解锁菜品提示 */}
        {newlyUnlockedFoods.length > 0 && (
          <div className="nm-result-unlock-box" data-testid="result-new-foods">
            <h3 className="nm-result-unlock-title">
              <span aria-hidden="true">✨</span>
              <span>新解锁美食图鉴（+{newlyUnlockedFoods.length}）</span>
            </h3>
            <div className="nm-result-unlock-list">
              {newlyUnlockedFoods.map((foodId) => {
                const meta = getFoodMeta(foodId);
                return (
                  <div key={foodId} className="nm-result-unlock-chip">
                    <FoodSticker foodId={foodId} size={30} compact />
                    <span>{meta?.name ?? foodId}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 摊位星级升级提示 */}
        {stallUpgraded && (
          <div className="nm-result-upgrade-banner">
            <span>
              🎉 累计星数达标！{upgradedStallName ? `解锁「${upgradedStallName}」` : '摊位焕新升级！'}
            </span>
            {onViewUpgrade && (
              <button
                type="button"
                className="nm-result-upgrade-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onViewUpgrade();
                }}
              >
                看新摊位
              </button>
            )}
          </div>
        )}

        {/* 操作按钮 */}
        <div className="nm-result-actions">
          {hasNextWeek && onNextWeek ? (
            <>
              <button
                type="button"
                className="nm-result-btn-primary"
                data-testid="result-next-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onNextWeek(targetNextWeek);
                }}
              >
                下一周（第 {targetNextWeek} 周）
              </button>
              <div className="nm-result-sub-btns">
                <button
                  type="button"
                  className="nm-result-btn-secondary"
                  data-testid="result-retry-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    onRetry();
                  }}
                >
                  {breakdown.stars === 3 ? '再刷口碑' : '重玩冲三星'}
                </button>
                <button
                  type="button"
                  className="nm-result-btn-secondary"
                  data-testid="result-home-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    onBackHome();
                  }}
                >
                  回主界面
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                className="nm-result-btn-primary"
                data-testid="result-home-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onBackHome();
                }}
              >
                {isW20GrandSlam
                  ? 'W1~W20 完美收官 · 返回主界面'
                  : isPhase2Half1Finale
                    ? 'W1~W10 完美收官 · 返回主界面'
                    : '回主界面'}
              </button>
              <button
                type="button"
                className="nm-result-btn-secondary"
                data-testid="result-retry-btn"
                onClick={() => {
                  soundEngine.playClick();
                  onRetry();
                }}
              >
                {breakdown.stars === 3 ? '再刷口碑' : '重玩冲三星'}
              </button>
            </>
          )}
          {onOpenShareCard && (
            <button
              type="button"
              className="nm-result-btn-share"
              data-testid="result-share-btn"
              onClick={() => {
                soundEngine.playClick();
                onOpenShareCard();
              }}
            >
              <span aria-hidden="true">📸</span>
              <span>生成营业战报</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
