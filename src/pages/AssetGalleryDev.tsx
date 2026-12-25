import { useMemo, useState } from 'react';
import { soundEngine } from '../audio/soundEngine';
import { getCustomerStandeeImage } from '../assets/foods/stallsAndAvatars';
import { CustomerAvatar } from '../components/CustomerAvatar';
import { FoodSticker } from '../components/FoodSticker';
import { StallBackdrop } from '../components/StallBackdrop';
import { FOOD_CATEGORY_LABELS, IMPLEMENTED_FOODS_LIST } from '../data/foodsMeta';
import { STALL_LEVELS } from '../data/stallLevels';
import type { CustomerMood, CustomerType, FoodId, StallLevel } from '../types/game';

interface MockStackedTile {
  uid: string;
  foodId: FoodId;
  /** 百分比中心坐标 (0~100) */
  x: number;
  y: number;
  layer: number;
  rotation: number;
}

const STACK_TEST_LAYOUT: readonly MockStackedTile[] = [
  // 底层（layer 1）
  { uid: 'b1', foodId: 'yangrouchuan', x: 20, y: 28, layer: 1, rotation: -10 },
  { uid: 'b2', foodId: 'choudoufu', x: 46, y: 26, layer: 1, rotation: 6 },
  { uid: 'b3', foodId: 'bingpijiu', x: 74, y: 30, layer: 1, rotation: -6 },
  { uid: 'b4', foodId: 'kaomianjin', x: 22, y: 64, layer: 1, rotation: 9 },
  { uid: 'b5', foodId: 'xiaolongxia', x: 50, y: 68, layer: 1, rotation: -4 },
  { uid: 'b6', foodId: 'ningmengcha', x: 78, y: 66, layer: 1, rotation: 8 },
  // 中层（layer 2，部分错位压盖）
  { uid: 'm1', foodId: 'kaolengmian', x: 33, y: 36, layer: 2, rotation: -7 },
  { uid: 'm2', foodId: 'zhajiliu', x: 61, y: 38, layer: 2, rotation: 10 },
  { uid: 'm3', foodId: 'jianbingguozi', x: 37, y: 62, layer: 2, rotation: 5 },
  { uid: 'm4', foodId: 'bingfen', x: 64, y: 60, layer: 2, rotation: -11 },
  // 顶层（layer 3）
  { uid: 't1', foodId: 'xiaolongxia', x: 49, y: 49, layer: 3, rotation: -5 },
];

const AVATAR_ROSTER: readonly {
  type: CustomerType;
  avatarId: string;
  label: string;
  note: string;
}[] = [
  { type: 'normal', avatarId: 'normal_1', label: '加班打工人', note: '普通 · normal_1' },
  { type: 'normal', avatarId: 'normal_2', label: '丸子头少女', note: '普通 · normal_2' },
  { type: 'normal', avatarId: 'normal_3', label: '胡茬夜市大叔', note: '普通 · normal_3' },
  { type: 'normal', avatarId: 'normal_4', label: '渔夫帽小哥', note: '普通 · normal_4' },
  { type: 'delivery', avatarId: 'delivery_1', label: '外卖小哥', note: '彩蛋 · W3 解锁' },
  { type: 'foodie', avatarId: 'foodie_1', label: '深夜大胃王', note: '彩蛋 · W6 解锁' },
  { type: 'blogger', avatarId: 'blogger_1', label: '探店美食博主', note: '彩蛋 · W10 解锁' },
  { type: 'drunk', avatarId: 'drunk_1', label: '微醺拼单大哥', note: '彩蛋 · W14 解锁' },
];

const MOOD_LIST: readonly { mood: CustomerMood; label: string }[] = [
  { mood: 'waiting', label: '等待' },
  { mood: 'happy', label: '开心' },
  { mood: 'urgent', label: '催单' },
];

/** 简易遮挡计算：仅用于预览页密集叠放交互模拟 */
function computeCoveredSet(tiles: MockStackedTile[], tileSizePx: number): Set<string> {
  const boardW = 352;
  const boardH = 260;
  const hitRadius = tileSizePx * 0.68;
  const covered = new Set<string>();

  for (const lower of tiles) {
    const lx = (lower.x / 100) * boardW;
    const ly = (lower.y / 100) * boardH;
    for (const upper of tiles) {
      if (upper.layer <= lower.layer) continue;
      const ux = (upper.x / 100) * boardW;
      const uy = (upper.y / 100) * boardH;
      if (Math.hypot(ux - lx, uy - ly) < hitRadius) {
        covered.add(lower.uid);
        break;
      }
    }
  }
  return covered;
}

/**
 * 独立美术与音效资产开发预览页（可由对话 4 在 ?dev=assets 时挂载）。
 */
export function AssetGalleryDev() {
  const [muted, setMuted] = useState(soundEngine.isMuted());
  const [musicOn, setMusicOn] = useState(soundEngine.isMusicEnabled());
  const [stackSize, setStackSize] = useState<56 | 64 | 72>(64);
  const [removedUids, setRemovedUids] = useState<string[]>([]);
  const [stallMode, setStallMode] = useState<'game' | 'home' | 'preview'>('preview');
  const [celebrate, setCelebrate] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<StallLevel>(1);
  const [lastSoundLabel, setLastSoundLabel] = useState('点击任意按钮解锁并试听音效');

  const remainingTiles = useMemo(
    () => STACK_TEST_LAYOUT.filter((t) => !removedUids.includes(t.uid)),
    [removedUids]
  );

  const coveredSet = useMemo(
    () => computeCoveredSet(remainingTiles, stackSize),
    [remainingTiles, stackSize]
  );

  const runSound = (label: string, fn: () => void) => {
    soundEngine.unlock();
    fn();
    setLastSoundLabel(label);
  };

  const toggleMute = () => {
    const next = !muted;
    soundEngine.setMuted(next);
    setMuted(next);
    if (!next) {
      soundEngine.unlock();
      soundEngine.playClick();
      setLastSoundLabel('已解除静音');
    } else {
      setLastSoundLabel('已静音');
    }
  };

  const toggleMusic = () => {
    const next = !musicOn;
    soundEngine.setMusicEnabled(next);
    setMusicOn(next);
    setLastSoundLabel(next ? '已开启 Lo-Fi 背景节拍' : '已关闭 Lo-Fi 背景节拍');
  };

  const cardStyle: React.CSSProperties = {
    background: 'rgba(28, 34, 58, 0.92)',
    border: '1px solid rgba(255, 248, 235, 0.14)',
    borderRadius: 16,
    padding: 16,
    boxShadow: '0 8px 24px rgba(5, 8, 20, 0.4)',
  };

  const pillBtn = (active: boolean): React.CSSProperties => ({
    padding: '6px 12px',
    borderRadius: 999,
    border: active ? '1.5px solid #FFD54F' : '1px solid rgba(255,248,235,0.2)',
    background: active ? 'rgba(255, 183, 77, 0.22)' : 'rgba(20, 24, 43, 0.72)',
    color: active ? '#FFE082' : '#C9CFE8',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  });

  return (
    <div
      style={{
        minHeight: '100dvh',
        height: '100dvh',
        overflowY: 'auto',
        background: 'linear-gradient(180deg, #101528 0%, #161b32 45%, #121629 100%)',
        color: '#FFF8EB',
        padding: '20px 16px 64px',
        fontFamily: 'var(--nm-font-sans)',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* 顶部标题栏 */}
        <header
          style={{
            ...cardStyle,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            borderColor: 'rgba(255, 183, 77, 0.35)',
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 22, color: '#FFD54F', letterSpacing: 1 }}>
              《夜宵出摊啦！》美术与音效资产预览
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#C9CFE8' }}>
              第二阶段完整版：{IMPLEMENTED_FOODS_LIST.length} 道美食贴纸 · Lv.1~5 全阶手绘摊位 · 8 位食客头像与透明半身立绘 · Web Audio 拟声音效
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={toggleMute} style={pillBtn(!muted)}>
              {muted ? '🔇 已静音' : '🔊 音效开启'}
            </button>
            <button type="button" onClick={toggleMusic} style={pillBtn(musicOn)}>
              {musicOn ? '🎵 节拍播放中' : '🎵 Lo-Fi 节拍'}
            </button>
          </div>
        </header>

        {/* 1. 全部 24 张美食贴纸对比 */}
        <section style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontSize: 16, color: '#FFB74D' }}>
              1. 全部 {IMPLEMENTED_FOODS_LIST.length} 道夜市小吃贴纸（正常态 vs 压盖态 vs 紧凑图标 vs 图鉴剪影）
            </h2>
            <span style={{ fontSize: 11, color: '#8A92B8' }}>
              悬停/点击正常贴纸体验微弹与木质“哒”声
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(172px, 1fr))',
              gap: 12,
            }}
          >
            {IMPLEMENTED_FOODS_LIST.map((food) => (
              <div
                key={food.id}
                style={{
                  background: 'rgba(17, 21, 38, 0.8)',
                  borderRadius: 14,
                  padding: 12,
                  border: '1px solid rgba(255,248,235,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800 }}>{food.shortName}</div>
                    <div style={{ fontSize: 10, color: '#9DA6CC' }}>
                      {FOOD_CATEGORY_LABELS[food.category]} · W{food.unlockWeek}
                    </div>
                  </div>
                  <span
                    title={food.primaryColor}
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: food.primaryColor,
                      border: '2px solid #FFF',
                    }}
                  />
                </div>

                {/* 正常态 vs 压盖态 */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-around',
                    background: 'radial-gradient(circle, #383340 0%, #26293B 100%)',
                    borderRadius: 12,
                    padding: '10px 6px',
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <FoodSticker
                      foodId={food.id}
                      size={64}
                      interactive
                      onClick={() => runSound(`点选「${food.shortName}」`, () => soundEngine.playPick())}
                    />
                    <div style={{ fontSize: 10, color: '#5CE69A', marginTop: 4 }}>高亮可点</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <FoodSticker foodId={food.id} size={64} covered />
                    <div style={{ fontSize: 10, color: '#8A92B8', marginTop: 4 }}>压盖 45%</div>
                  </div>
                </div>

                {/* 紧凑模式 & 剪影 */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FoodSticker foodId={food.id} size={34} compact />
                    <span style={{ fontSize: 10, color: '#C9CFE8' }}>托盘 34px</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FoodSticker foodId={food.id} size={38} silhouette />
                    <span style={{ fontSize: 10, color: '#8A92B8' }}>剪影</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 密集叠放辨识度实战测试 */}
        <section style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 16, color: '#FFB74D' }}>
                2. 手机尺寸密集叠放辨识度测试（含微旋转 -12°~+12°）
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 11, color: '#9DA6CC' }}>
                点击顶层高亮贴纸可将其移走，测试下层压盖态解锁效果 · 剩余 {remainingTiles.length}/{STACK_TEST_LAYOUT.length} 个
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              {([56, 64, 72] as const).map((sz) => (
                <button key={sz} type="button" onClick={() => setStackSize(sz)} style={pillBtn(stackSize === sz)}>
                  {sz}px
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setRemovedUids([]);
                  runSound('重置测试盘面', () => soundEngine.playUndo());
                }}
                style={{ ...pillBtn(false), borderColor: '#4DD0E1', color: '#4DD0E1' }}
              >
                重置盘面
              </button>
            </div>
          </div>

          <div
            style={{
              width: '100%',
              maxWidth: 380,
              height: 260,
              margin: '0 auto',
              position: 'relative',
              borderRadius: 18,
              background:
                'radial-gradient(circle at 50% 45%, #3C3540 0%, #2B2D3F 72%, #222536 100%)',
              border: '2px solid rgba(255, 183, 77, 0.22)',
              boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.42)',
              overflow: 'hidden',
            }}
          >
            {[...remainingTiles]
              .sort((a, b) => a.layer - b.layer)
              .map((tile) => {
                const isCovered = coveredSet.has(tile.uid);
                return (
                  <div
                    key={tile.uid}
                    style={{
                      position: 'absolute',
                      left: `${tile.x}%`,
                      top: `${tile.y}%`,
                      transform: 'translate(-50%, -50%)',
                      zIndex: tile.layer * 10,
                    }}
                  >
                    <FoodSticker
                      foodId={tile.foodId}
                      size={stackSize}
                      covered={isCovered}
                      rotation={tile.rotation}
                      interactive={!isCovered}
                      highlighted={tile.uid === 't1' && !isCovered}
                      onClick={() => {
                        setRemovedUids((prev) => [...prev, tile.uid]);
                        runSound('移走顶层食材，解锁下层', () => soundEngine.playServe(tile.layer));
                      }}
                    />
                  </div>
                );
              })}
            {remainingTiles.length === 0 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFD54F',
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                全部清盘啦！点“重置盘面”再试一次
              </div>
            )}
          </div>
        </section>

        {/* 3. 摊位场景预览 */}
        <section style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontSize: 16, color: '#FFB74D' }}>
              3. 全 5 阶摊位场景（Lv.1 ~ Lv.5 手绘场景 + 实时动态氛围粒子）
            </h2>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(['game', 'home', 'preview'] as const).map((m) => (
                <button key={m} type="button" onClick={() => setStallMode(m)} style={pillBtn(stallMode === m)}>
                  {m}
                </button>
              ))}
              <button type="button" onClick={() => setCelebrate((v) => !v)} style={pillBtn(celebrate)}>
                {celebrate ? '✨ 庆典开' : '✨ 庆典关'}
              </button>
            </div>
          </div>

          {/* 单张大视野切换 */}
          <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,248,235,0.16)', marginBottom: 12 }}>
            <StallBackdrop
              level={selectedLevel}
              mode={stallMode}
              celebrate={celebrate}
              style={{ height: stallMode === 'game' ? 190 : 210 }}
            >
              <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div
                  style={{
                    background: 'rgba(15, 19, 36, 0.72)',
                    padding: '4px 10px',
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#FFE082',
                  }}
                >
                  Lv.{selectedLevel} · {STALL_LEVELS[selectedLevel - 1].name}
                </div>
              </div>
            </StallBackdrop>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 10 }}>
            {STALL_LEVELS.map((st) => (
              <button
                key={st.level}
                type="button"
                onClick={() => {
                  setSelectedLevel(st.level);
                  runSound(`切换至 Lv.${st.level} ${st.shortName}`, () => soundEngine.playClick());
                }}
                style={{
                  padding: 0,
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: selectedLevel === st.level ? '2px solid #FFD54F' : '1px solid rgba(255,248,235,0.16)',
                  background: '#161b30',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <StallBackdrop level={st.level} mode="preview" style={{ minHeight: 92 }} />
                <div style={{ padding: '6px 8px' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#FFF8EB' }}>
                    Lv.{st.level} {st.shortName}
                  </div>
                  <div style={{ fontSize: 10, color: '#9DA6CC' }}>
                    {st.requiredStars}★ 解锁 {st.visualImplemented ? '· 精绘' : '· 占位'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. 食客头像与半身立绘对照矩阵 */}
        <section style={cardStyle}>
          <h2 style={{ margin: '0 0 12px', fontSize: 16, color: '#FFB74D' }}>
            4. 食客头像与透明半身立绘对照矩阵（等待 / 开心结账 / 催单焦急 + 档口立绘）
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(228px, 1fr))', gap: 12 }}>
            {AVATAR_ROSTER.map((av) => {
              const standeeUrl = getCustomerStandeeImage(av.type, av.avatarId);
              const isSpecial = av.type !== 'normal';
              return (
                <div
                  key={av.avatarId}
                  style={{
                    background: 'rgba(17, 21, 38, 0.82)',
                    borderRadius: 14,
                    padding: 12,
                    border: isSpecial
                      ? '1.5px solid rgba(255, 208, 38, 0.55)'
                      : '1px solid rgba(255,248,235,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, fontWeight: 800 }}>{av.label}</span>
                    <span style={{ fontSize: 10, color: isSpecial ? '#FFD54F' : '#8A92B8' }}>
                      {av.note}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                    {MOOD_LIST.map((m) => (
                      <div key={m.mood} style={{ textAlign: 'center' }}>
                        <CustomerAvatar
                          type={av.type}
                          avatarId={av.avatarId}
                          mood={m.mood}
                          size={50}
                        />
                        <div style={{ fontSize: 10, color: '#C9CFE8', marginTop: 4 }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      height: 118,
                      borderRadius: 10,
                      background: 'radial-gradient(circle at 50% 60%, #2c3558 0%, #171b30 100%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      paddingTop: 6,
                    }}
                  >
                    {standeeUrl ? (
                      <img
                        src={standeeUrl}
                        alt={av.label}
                        draggable={false}
                        style={{ height: 110, width: 'auto', objectFit: 'contain', display: 'block' }}
                      />
                    ) : (
                      <span style={{ fontSize: 11, color: '#8A92B8', alignSelf: 'center' }}>
                        二期下半程立绘预留
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Web Audio API 拟声音效试听台 */}
        <section style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontSize: 16, color: '#FFB74D' }}>
              5. Web Audio API 零外链拟声音效试听台
            </h2>
            <span style={{ fontSize: 11, color: '#5CE69A' }}>最近播放：{lastSoundLabel}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {[
              { label: 'UI 轻点', fn: () => soundEngine.playClick() },
              { label: '点选木“哒”', fn: () => soundEngine.playPick() },
              { label: '入盘瓷“叮”', fn: () => soundEngine.playToTray() },
              { label: '食客结账', fn: () => soundEngine.playCustomerComplete() },
              { label: '解锁第5盘', fn: () => soundEngine.playUnlockTray() },
              { label: '撤回一步', fn: () => soundEngine.playUndo() },
              { label: '颠勺洗牌', fn: () => soundEngine.playShuffle() },
              { label: '吆喝叫号', fn: () => soundEngine.playCallNext() },
              { label: '大胃王完单', fn: () => soundEngine.playFoodieComplete() },
              { label: '博主完美打卡', fn: () => soundEngine.playBloggerPerfect() },
              { label: '微醺追单', fn: () => soundEngine.playDrunkExtra() },
              { label: '微醺完单', fn: () => soundEngine.playDrunkComplete() },
              { label: '超时转普通', fn: () => soundEngine.playTimerExpired() },
              { label: '通关收银+欢呼', fn: () => soundEngine.playWin() },
              { label: '爆盘遗憾', fn: () => soundEngine.playFail() },
              { label: '摊位升级庆典', fn: () => soundEngine.playUpgrade() },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => runSound(item.label, item.fn)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  border: '1px solid rgba(255, 183, 77, 0.35)',
                  background: 'rgba(255, 183, 77, 0.14)',
                  color: '#FFF8EB',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ▶ {item.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 12, color: '#C9CFE8', minWidth: 96 }}>直接上菜 Combo：</span>
            {[1, 2, 3, 4, 5, 6].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => runSound(`上菜 Combo ×${c}`, () => soundEngine.playServe(c))}
                style={pillBtn(false)}
              >
                ×{c}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#C9CFE8', minWidth: 96 }}>连锁解套五声音阶：</span>
            {[1, 2, 3, 4, 5].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => runSound(`连锁解套第 ${step} 连`, () => soundEngine.playChainServe(step))}
                style={{ ...pillBtn(false), borderColor: 'rgba(92,230,154,0.45)', color: '#5CE69A' }}
              >
                连击 {step}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                runSound('一键试听 4 连连锁解套', () => {
                  [1, 2, 3, 4].forEach((s, i) => {
                    window.setTimeout(() => soundEngine.playChainServe(s), i * 130);
                  });
                });
              }}
              style={{ ...pillBtn(true), marginLeft: 4 }}
            >
              ▶ 一键 4 连
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AssetGalleryDev;
