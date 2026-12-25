import { useCallback, useEffect, useMemo, useState } from 'react';
import { FOOD_STICKER_IMAGES } from './assets/foods/foodStickers';
import {
  BLOGGER_AVATAR_IMAGE,
  BLOGGER_STANDEE_IMAGE,
  DELIVERY_AVATAR_IMAGE,
  DELIVERY_STANDEE_IMAGE,
  DRUNK_AVATAR_IMAGE,
  DRUNK_STANDEE_IMAGE,
  FOODIE_AVATAR_IMAGE,
  FOODIE_STANDEE_IMAGE,
  NORMAL_AVATAR_IMAGES,
  NORMAL_STANDEE_IMAGES,
  STALL_BACKDROP_IMAGES,
} from './assets/foods/stallsAndAvatars';
import { soundEngine } from './audio/soundEngine';
import { FoodCodexModal } from './components/FoodCodexModal';
import { GameBoardView } from './components/GameBoardView';
import { HomeView, type HomeWeekSummary } from './components/HomeView';
import { ResultModal } from './components/ResultModal';
import { ShareCardModal, type ShareLatestRun } from './components/ShareCardModal';
import { StallUpgradeModal } from './components/StallUpgradeModal';
import { getImplementedWeeks, getWeekConfig } from './data/weeksConfig';
import { AssetGalleryDev } from './pages/AssetGalleryDev';
import {
  getProgressSnapshot,
  isWeekUnlocked,
  syncAudioWithProgress,
  useProgressStore,
} from './store/progressStore';
import type { GameState, RecordClearResult, StallLevel } from './types/game';

type Screen = 'home' | 'game';

interface PendingResult {
  status: 'won' | 'failed';
  week: number;
  weekTitle: string;
  scoreBreakdown?: GameState['finalScore'];
  servedCustomers: number;
  totalCustomers: number;
  currentScore: number;
  clearResult?: RecordClearResult;
}

interface PendingUpgrade {
  previousLevel: StallLevel;
  newLevel: StallLevel;
  totalStars: number;
  afterAction: 'stay_result' | 'next_week' | 'go_home';
  nextWeek?: number;
}

const WEEK_HIGHLIGHT_TAGS: Record<number, string> = {
  1: '新手友好',
  2: '临时加盘',
  3: '外卖小哥',
  4: '颠勺洗牌',
  5: '6层叠放',
  6: '大胃王',
  7: '吆喝叫号',
  8: '7层挑战',
  9: '8层深叠',
  10: '美食博主',
  11: '烤茄子',
  12: '生煎包',
  13: '炒河粉',
  14: '微醺大哥',
  15: '拍黄瓜',
  16: '锅包肉',
  17: '全24图鉴',
  18: '不夜城',
  19: '食神前夜',
  20: '嘉年华',
};

function isDevAssetsRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('dev') === 'assets';
}

export default function App() {
  const devAssets = useMemo(() => isDevAssetsRoute(), []);
  const {
    progress,
    recordWeekClear,
    toggleSoundEnabled,
    setTutorialSeen,
    resetProgress,
  } = useProgressStore();

  const [screen, setScreen] = useState<Screen>('home');
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const [sessionKey, setSessionKey] = useState<number>(1);
  const [codexOpen, setCodexOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareLatestRun, setShareLatestRun] = useState<ShareLatestRun | undefined>(undefined);
  const [resultData, setResultData] = useState<PendingResult | null>(null);
  const [upgradeModal, setUpgradeModal] = useState<PendingUpgrade | null>(null);
  const [upgradeSeenForResult, setUpgradeSeenForResult] = useState(false);

  // 初始化同步本地音效偏好，并静默预加载/解码全部 45 张手绘 WebP 美术资产（防止飞菜与换客首帧闪白）
  useEffect(() => {
    syncAudioWithProgress(progress);
    const assetUrls = Array.from(
      new Set(
        [
          ...Object.values(FOOD_STICKER_IMAGES),
          ...Object.values(STALL_BACKDROP_IMAGES),
          ...NORMAL_AVATAR_IMAGES,
          DELIVERY_AVATAR_IMAGE,
          FOODIE_AVATAR_IMAGE,
          BLOGGER_AVATAR_IMAGE,
          DRUNK_AVATAR_IMAGE,
          ...NORMAL_STANDEE_IMAGES,
          DELIVERY_STANDEE_IMAGE,
          FOODIE_STANDEE_IMAGE,
          BLOGGER_STANDEE_IMAGE,
          DRUNK_STANDEE_IMAGE,
        ].filter((u): u is string => Boolean(u))
      )
    );

    for (const url of assetUrls) {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      if (typeof img.decode === 'function') {
        void img.decode().catch(() => {});
      }
    }
    // 仅在首次挂载时执行一次，后续音效由 store 方法主动同步
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const homeWeeks = useMemo<HomeWeekSummary[]>(
    () =>
      getImplementedWeeks().map((cfg) => ({
        week: cfg.week,
        title: cfg.title,
        subtitle: cfg.subtitle,
        highlightTag: WEEK_HIGHLIGHT_TAGS[cfg.week],
        implemented: cfg.implemented !== false,
        maxStars: 3,
      })),
    []
  );

  const handleStartWeek = useCallback((week: number) => {
    if (!getWeekConfig(week)) return;
    if (!isWeekUnlocked(getProgressSnapshot(), week)) return;
    soundEngine.unlock();
    setActiveWeek(week);
    setSessionKey((k) => k + 1);
    setResultData(null);
    setUpgradeModal(null);
    setUpgradeSeenForResult(false);
    setCodexOpen(false);
    setShareOpen(false);
    setShareLatestRun(undefined);
    setScreen('game');
  }, []);

  const handleRestart = useCallback(() => {
    setResultData(null);
    setUpgradeModal(null);
    setUpgradeSeenForResult(false);
    setShareOpen(false);
    setShareLatestRun(undefined);
    setSessionKey((k) => k + 1);
  }, []);

  const handleBackHome = useCallback(() => {
    setResultData(null);
    setUpgradeModal(null);
    setUpgradeSeenForResult(false);
    setShareOpen(false);
    setShareLatestRun(undefined);
    setScreen('home');
  }, []);

  const handleGameWon = useCallback(
    (finalState: GameState) => {
      const cfg = getWeekConfig(finalState.week);
      const breakdown = finalState.finalScore;
      const clearResult = breakdown
        ? recordWeekClear({
            week: finalState.week,
            stars: breakdown.stars,
            score: breakdown.total,
            unlockFoods: cfg?.unlockFoods,
            servedCountsByFood: finalState.servedCountsByFood,
          })
        : undefined;

      setUpgradeSeenForResult(false);
      setResultData({
        status: 'won',
        week: finalState.week,
        weekTitle: cfg?.title ?? `第 ${finalState.week} 周`,
        scoreBreakdown: breakdown,
        servedCustomers: finalState.completedCustomerCount,
        totalCustomers: finalState.totalCustomerCount,
        currentScore: breakdown?.total ?? finalState.score,
        clearResult,
      });
    },
    [recordWeekClear]
  );

  const handleGameFailed = useCallback((failedState: GameState) => {
    const cfg = getWeekConfig(failedState.week);
    setUpgradeSeenForResult(false);
    setResultData({
      status: 'failed',
      week: failedState.week,
      weekTitle: cfg?.title ?? `第 ${failedState.week} 周`,
      servedCustomers: failedState.completedCustomerCount,
      totalCustomers: failedState.totalCustomerCount,
      currentScore: failedState.score,
    });
  }, []);

  const openUpgradeIfNeeded = useCallback(
    (afterAction: PendingUpgrade['afterAction'], nextWeek?: number) => {
      const clear = resultData?.clearResult;
      if (clear?.stallUpgraded && !upgradeSeenForResult) {
        setUpgradeSeenForResult(true);
        setUpgradeModal({
          previousLevel: clear.previousStallLevel,
          newLevel: clear.newStallLevel,
          totalStars: clear.progress.totalStars,
          afterAction,
          nextWeek,
        });
        return true;
      }
      return false;
    },
    [resultData, upgradeSeenForResult]
  );

  const handleResultNextWeek = useCallback(
    (nextWeek: number) => {
      if (openUpgradeIfNeeded('next_week', nextWeek)) return;
      handleStartWeek(nextWeek);
    },
    [openUpgradeIfNeeded, handleStartWeek]
  );

  const handleResultBackHome = useCallback(() => {
    if (openUpgradeIfNeeded('go_home')) return;
    handleBackHome();
  }, [openUpgradeIfNeeded, handleBackHome]);

  const handleResultViewUpgrade = useCallback(() => {
    const clear = resultData?.clearResult;
    if (!clear?.stallUpgraded) return;
    setUpgradeSeenForResult(true);
    setUpgradeModal({
      previousLevel: clear.previousStallLevel,
      newLevel: clear.newStallLevel,
      totalStars: clear.progress.totalStars,
      afterAction: 'stay_result',
    });
  }, [resultData]);

  const handleCloseUpgrade = useCallback(() => {
    const pending = upgradeModal;
    setUpgradeModal(null);
    if (!pending) return;
    if (pending.afterAction === 'next_week' && pending.nextWeek) {
      handleStartWeek(pending.nextWeek);
    } else if (pending.afterAction === 'go_home') {
      handleBackHome();
    }
  }, [upgradeModal, handleStartWeek, handleBackHome]);

  const handleGoToWeekFromCodex = useCallback(
    (week: number) => {
      if (!getWeekConfig(week)) return;
      handleStartWeek(week);
    },
    [handleStartWeek]
  );

  const handleDismissTutorial = useCallback(() => {
    setTutorialSeen(true);
  }, [setTutorialSeen]);

  const handleToggleSound = useCallback(() => {
    const next = toggleSoundEnabled();
    if (next.soundEnabled) {
      soundEngine.unlock();
      soundEngine.playClick();
    }
  }, [toggleSoundEnabled]);

  // URL 参数 ?dev=assets 时渲染美术与音效资产预览页
  if (devAssets) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <AssetGalleryDev />
        <a
          href={window.location.pathname}
          style={{
            position: 'fixed',
            right: 16,
            bottom: 16,
            zIndex: 80,
            padding: '8px 14px',
            borderRadius: 999,
            background: 'linear-gradient(135deg, #ff9f43, #ff5e7e)',
            color: '#fff9f0',
            fontSize: 12,
            fontWeight: 800,
            textDecoration: 'none',
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.5)',
          }}
        >
          ← 返回游戏
        </a>
      </div>
    );
  }

  const hasNextWeek = Boolean(
    resultData && resultData.status === 'won' && getWeekConfig(resultData.week + 1)
  );

  return (
    <div className="nm-viewport">
      <main className="nm-stage">
        {screen === 'home' ? (
          <HomeView
            progress={progress}
            weeks={homeWeeks}
            initialSelectedWeek={activeWeek}
            onStartWeek={handleStartWeek}
            onOpenCodex={() => setCodexOpen(true)}
            onOpenShareCard={() => {
              setShareLatestRun(undefined);
              setShareOpen(true);
            }}
            onToggleSound={handleToggleSound}
            onResetProgress={() => {
              resetProgress({ preserveAudio: true });
              setActiveWeek(1);
              setShareOpen(false);
              setShareLatestRun(undefined);
            }}
          />
        ) : (
          <GameBoardView
            week={activeWeek}
            sessionKey={sessionKey}
            stallLevel={progress.currentStallLevel}
            soundEnabled={progress.soundEnabled}
            tutorialSeen={progress.tutorialSeen}
            onToggleSound={handleToggleSound}
            onDismissTutorial={handleDismissTutorial}
            onBackHome={handleBackHome}
            onRestart={handleRestart}
            onGameWon={handleGameWon}
            onGameFailed={handleGameFailed}
          />
        )}
      </main>

      <FoodCodexModal
        open={codexOpen}
        unlockedFoods={progress.unlockedFoods}
        soldCounts={progress.soldCounts}
        onClose={() => setCodexOpen(false)}
        onGoToWeek={handleGoToWeekFromCodex}
        isWeekUnlocked={(week) => isWeekUnlocked(progress, week)}
      />

      <ResultModal
        open={Boolean(resultData) && !upgradeModal}
        status={resultData?.status ?? 'won'}
        week={resultData?.week ?? activeWeek}
        weekTitle={resultData?.weekTitle}
        scoreBreakdown={resultData?.scoreBreakdown}
        newlyUnlockedFoods={resultData?.clearResult?.newlyUnlockedFoods}
        isNewBestScore={resultData?.clearResult?.isNewBestScore}
        isNewBestStars={resultData?.clearResult?.isNewBestStars}
        servedCustomers={resultData?.servedCustomers}
        totalCustomers={resultData?.totalCustomers}
        currentScore={resultData?.currentScore}
        hasNextWeek={hasNextWeek}
        nextWeek={resultData ? resultData.week + 1 : undefined}
        stallUpgraded={resultData?.clearResult?.stallUpgraded}
        newStallLevel={resultData?.clearResult?.newStallLevel}
        onNextWeek={handleResultNextWeek}
        onRetry={handleRestart}
        onBackHome={handleResultBackHome}
        onViewUpgrade={handleResultViewUpgrade}
        onOpenShareCard={
          resultData?.status === 'won' && resultData.scoreBreakdown
            ? () => {
                setShareLatestRun({
                  week: resultData.week,
                  weekTitle: resultData.weekTitle,
                  stars: resultData.scoreBreakdown!.stars,
                  score: resultData.scoreBreakdown!.total,
                });
                setShareOpen(true);
              }
            : undefined
        }
      />

      <StallUpgradeModal
        open={Boolean(upgradeModal)}
        previousLevel={upgradeModal?.previousLevel ?? 1}
        newLevel={upgradeModal?.newLevel ?? 2}
        totalStars={upgradeModal?.totalStars ?? progress.totalStars}
        onClose={handleCloseUpgrade}
        confirmLabel={
          upgradeModal?.afterAction === 'next_week'
            ? `去第 ${upgradeModal.nextWeek} 周营业！`
            : upgradeModal?.afterAction === 'go_home'
              ? '回主界面看看新摊位！'
              : '太棒啦，继续查看结算'
        }
      />

      <ShareCardModal
        open={shareOpen}
        progress={progress}
        latestRun={shareLatestRun}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}
