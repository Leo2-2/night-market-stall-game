/**
 * 拟声音效引擎固定接口契约（与对话 0 契约 100% 兼容）
 * 纯 Web Audio API 零外链合成，支持移动端首次点击解锁 AudioContext。
 */
export interface SoundEngine {
  /** 在用户首次手势交互时解锁移动端 AudioContext */
  unlock(): void;
  /** 获取当前静音状态 */
  isMuted(): boolean;
  /** 设置静音状态 */
  setMuted(muted: boolean): void;
  /** 通用 UI 按钮轻响 */
  playClick(): void;
  /** 点选食材清脆木质“哒”声 */
  playPick(): void;
  /** 放入空盘轻微瓷盘“叮”声 */
  playToTray(): void;
  /** 直接上菜欢快叮咚音（combo 越高音阶越高） */
  playServe(combo?: number): void;
  /** 新客进场空盘连锁解套递增五声音阶 */
  playChainServe(chainStep: number): void;
  /** 食客满意结账提示音 */
  playCustomerComplete(): void;
  /** 解锁第 5 个空盘位提示音 */
  playUnlockTray(): void;
  /** 撤回一步轻柔提示音 */
  playUndo(): void;
  /** 颠勺洗牌预留音效（锅铲沙沙翻炒） */
  playShuffle(): void;
  /** 吆喝叫号预留音效（清亮双音叮咚） */
  playCallNext(): void;
  /** 深夜大胃王完单豪爽音效 */
  playFoodieComplete(): void;
  /** 探店美食博主完美顺序打卡音效 */
  playBloggerPerfect(): void;
  /** 微醺拼单大哥追单音效（清脆玻璃酒杯轻碰+爽朗上扬双音） */
  playDrunkExtra(): void;
  /** 微醺拼单大哥完单音效（温暖干杯双击+微醺大三和弦） */
  playDrunkComplete(): void;
  /** 外卖小哥倒计时超时转普通客柔和提示音 */
  playTimerExpired(): void;
  /** 过关收摊收银“叮铃”+欢呼和弦 */
  playWin(): void;
  /** 爆盘遗憾短音 */
  playFail(): void;
  /** 摊位升级庆典音 */
  playUpgrade(): void;
  /** 预留：开关背景 Lo-Fi 节拍音乐 */
  setMusicEnabled(enabled: boolean): void;
  /** 预留：读取背景音乐开关状态 */
  isMusicEnabled(): boolean;
}

/** 温暖明亮的中国五声音阶频率表（C5 → E6） */
const PENTATONIC_SCALE = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66,// D6
  1318.51,// E6
];

type AudioCtxConstructor = typeof AudioContext;

function getAudioContextCtor(): AudioCtxConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: AudioCtxConstructor;
    webkitAudioContext?: AudioCtxConstructor;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

class WebAudioSoundEngine implements SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private musicEnabled = false;
  private musicTimer: ReturnType<typeof setInterval> | null = null;
  private musicStep = 0;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const Ctor = getAudioContextCtor();
        if (!Ctor) return null;
        this.ctx = new Ctor();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.4);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /** 播放单个带柔和包络的合成音符（防爆音 click/pop） */
  private playTone(
    ctx: AudioContext,
    {
      freq,
      endFreq,
      type = 'sine',
      gain = 0.16,
      attack = 0.005,
      duration = 0.16,
      delay = 0,
    }: {
      freq: number;
      endFreq?: number;
      type?: OscillatorType;
      gain?: number;
      attack?: number;
      duration?: number;
      delay?: number;
    }
  ): void {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freq), start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
    }

    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(gain, start + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  /** 播放滤波噪点（模拟木头敲击、锅铲沙沙、收银机卡扣等质感） */
  private playNoise(
    ctx: AudioContext,
    {
      filterType = 'bandpass',
      freq = 1600,
      q = 3,
      gain = 0.12,
      duration = 0.04,
      delay = 0,
    }: {
      filterType?: BiquadFilterType;
      freq?: number;
      q?: number;
      gain?: number;
      duration?: number;
      delay?: number;
    }
  ): void {
    const start = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, start);
    filter.Q.setValueAtTime(q, start);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(gain, start + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    src.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);
    src.start(start);
    src.stop(start + duration + 0.02);
  }

  unlock(): void {
    try {
      if (!this.ctx) {
        const Ctor = getAudioContextCtor();
        if (!Ctor) return;
        this.ctx = new Ctor();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      // 播放极短静音帧，兼容 iOS Safari / 微信 WebView 首次交互激活音频通道
      const silent = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = silent;
      src.connect(this.ctx.destination);
      src.start(0);
    } catch {
      // 忽略无音频环境异常
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopMusicLoop();
    } else if (this.musicEnabled) {
      this.startMusicLoop();
    }
  }

  playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, { freq: 720, endFreq: 490, type: 'triangle', gain: 0.11, duration: 0.05 });
    this.playNoise(ctx, { filterType: 'highpass', freq: 2200, q: 1.5, gain: 0.04, duration: 0.02 });
  }

  /** 点选食材：清脆木质/竹筷“哒”声 */
  playPick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, { freq: 920, endFreq: 360, type: 'triangle', gain: 0.18, attack: 0.002, duration: 0.055 });
    this.playTone(ctx, { freq: 460, endFreq: 260, type: 'sine', gain: 0.12, attack: 0.002, duration: 0.045 });
    this.playNoise(ctx, { filterType: 'bandpass', freq: 1950, q: 4.5, gain: 0.11, duration: 0.022 });
  }

  /** 放入空盘：轻微瓷盘“叮”声 */
  playToTray(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 双高频纯净泛音模拟小陶瓷碟轻碰
    this.playTone(ctx, { freq: 1568, endFreq: 1530, type: 'sine', gain: 0.11, attack: 0.002, duration: 0.16 });
    this.playTone(ctx, { freq: 2349, endFreq: 2300, type: 'sine', gain: 0.055, attack: 0.002, duration: 0.11 });
    this.playNoise(ctx, { filterType: 'highpass', freq: 3400, q: 1.8, gain: 0.05, duration: 0.015 });
  }

  /** 直接上菜：欢快叮咚音（随 combo 沿着五声音阶递增） */
  playServe(combo = 1): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const idx = Math.min(PENTATONIC_SCALE.length - 1, Math.max(0, combo - 1));
    const root = PENTATONIC_SCALE[idx];
    // 叮 - 咚（温和马林巴质感）
    this.playTone(ctx, { freq: root, type: 'triangle', gain: 0.16, attack: 0.004, duration: 0.17 });
    this.playTone(ctx, { freq: root * 2, type: 'sine', gain: 0.05, attack: 0.003, duration: 0.1 });
    this.playTone(ctx, { freq: root * 1.25, type: 'sine', gain: 0.12, attack: 0.004, duration: 0.22, delay: 0.055 });
  }

  /** 新客进场空盘连锁解套：逐阶飙升的五声音阶叮咚连音 */
  playChainServe(chainStep: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const idx = Math.min(PENTATONIC_SCALE.length - 1, Math.max(0, chainStep - 1));
    const base = PENTATONIC_SCALE[idx];
    this.playTone(ctx, { freq: base, type: 'triangle', gain: 0.17, attack: 0.003, duration: 0.2 });
    this.playTone(ctx, { freq: base * 1.5, type: 'sine', gain: 0.11, attack: 0.003, duration: 0.24, delay: 0.045 });
    // 连击越高叠加清亮八度泛音闪光
    if (chainStep >= 2) {
      this.playTone(ctx, { freq: base * 2, type: 'sine', gain: 0.065, attack: 0.003, duration: 0.16, delay: 0.07 });
    }
  }

  /** 食客满意结账提示音 */
  playCustomerComplete(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        type: i === notes.length - 1 ? 'sine' : 'triangle',
        gain: 0.11,
        duration: i === notes.length - 1 ? 0.34 : 0.16,
        delay: i * 0.048,
      });
    });
  }

  /** 解锁第 5 个空盘位提示音 */
  playUnlockTray(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 清脆塑料卡扣咔哒 + 明亮上行五度叮铃
    this.playNoise(ctx, { filterType: 'bandpass', freq: 1400, q: 2.5, gain: 0.12, duration: 0.03 });
    this.playTone(ctx, { freq: 783.99, type: 'triangle', gain: 0.15, duration: 0.18, delay: 0.03 });
    this.playTone(ctx, { freq: 1174.66, type: 'sine', gain: 0.13, duration: 0.24, delay: 0.09 });
    this.playTone(ctx, { freq: 1567.98, type: 'sine', gain: 0.11, duration: 0.36, delay: 0.15 });
  }

  /** 撤回一步轻柔下行提示 */
  playUndo(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, { freq: 659.25, endFreq: 493.88, type: 'triangle', gain: 0.12, duration: 0.11 });
    this.playTone(ctx, { freq: 523.25, endFreq: 392.0, type: 'sine', gain: 0.08, duration: 0.12, delay: 0.05 });
  }

  /** 颠勺洗牌：清脆铁锅颠勺翻炒沙沙声 + 锅铲金属轻响 */
  playShuffle(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 1. 三连锅气颠勺沙沙翻炒声（由低到高扫频过滤噪点）
    [
      { delay: 0, freq: 1450, gain: 0.14, duration: 0.085 },
      { delay: 0.095, freq: 1920, gain: 0.16, duration: 0.09 },
      { delay: 0.195, freq: 2350, gain: 0.13, duration: 0.095 },
    ].forEach((burst) => {
      this.playNoise(ctx, {
        filterType: 'bandpass',
        freq: burst.freq,
        q: 1.9,
        gain: burst.gain,
        duration: burst.duration,
        delay: burst.delay,
      });
    });
    // 2. 锅铲轻磕铁锅边缘的清脆金属泛音
    this.playTone(ctx, { freq: 1380, endFreq: 1310, type: 'triangle', gain: 0.09, attack: 0.002, duration: 0.11, delay: 0.06 });
    this.playTone(ctx, { freq: 2620, endFreq: 2480, type: 'sine', gain: 0.055, attack: 0.002, duration: 0.09, delay: 0.065 });
    // 3. 落锅收尾上扬音
    this.playTone(ctx, { freq: 523.25, endFreq: 783.99, type: 'triangle', gain: 0.1, attack: 0.004, duration: 0.16, delay: 0.23 });
  }

  /** 吆喝叫号：清亮铜铃双响 */
  playCallNext(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 第一声清亮铜铃“叮”
    this.playTone(ctx, { freq: 987.77, type: 'sine', gain: 0.14, attack: 0.002, duration: 0.22 });
    this.playTone(ctx, { freq: 1975.53, type: 'sine', gain: 0.055, attack: 0.002, duration: 0.14 });
    this.playNoise(ctx, { filterType: 'highpass', freq: 3800, q: 1.2, gain: 0.04, duration: 0.014 });
    // 第二声上扬回响“咚~”
    this.playTone(ctx, { freq: 1318.51, type: 'sine', gain: 0.15, attack: 0.002, duration: 0.34, delay: 0.11 });
    this.playTone(ctx, { freq: 2637.02, type: 'sine', gain: 0.06, attack: 0.002, duration: 0.2, delay: 0.112 });
  }

  /** 深夜大胃王完单：豪爽温暖低音 + 大满贯欢快和弦 */
  playFoodieComplete(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 1. 满足鼓掌/落桌温暖低音锤击
    this.playTone(ctx, { freq: 196.0, endFreq: 130.81, type: 'triangle', gain: 0.2, attack: 0.004, duration: 0.22 });
    this.playTone(ctx, { freq: 261.63, type: 'sine', gain: 0.12, attack: 0.005, duration: 0.24, delay: 0.02 });
    // 2. 豪爽大满贯四连上行和弦（C5-E5-G5-C6）
    const slamChord = [523.25, 659.25, 783.99, 1046.5];
    slamChord.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        type: i === slamChord.length - 1 ? 'sine' : 'triangle',
        gain: i === slamChord.length - 1 ? 0.14 : 0.11,
        attack: 0.004,
        duration: i === slamChord.length - 1 ? 0.42 : 0.2,
        delay: 0.06 + i * 0.048,
      });
    });
    // 3. 饱满五度叠音尾韵
    this.playTone(ctx, { freq: 1567.98, type: 'sine', gain: 0.06, attack: 0.005, duration: 0.36, delay: 0.22 });
  }

  /** 探店美食博主完美顺序打卡：快门轻响 + 晶莹五声上升琶音 */
  playBloggerPerfect(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 1. 咔嚓清脆拍照快门双机械声
    this.playNoise(ctx, { filterType: 'highpass', freq: 2800, q: 1.8, gain: 0.13, duration: 0.02 });
    this.playNoise(ctx, { filterType: 'bandpass', freq: 4200, q: 2.2, gain: 0.1, duration: 0.018, delay: 0.038 });
    // 2. 晶莹五声音阶上升琶音（E5-G5-A5-C6-E6）
    const sparkle = [659.25, 783.99, 880.0, 1046.5, 1318.51];
    sparkle.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        type: 'sine',
        gain: i === sparkle.length - 1 ? 0.13 : 0.1,
        attack: 0.003,
        duration: i === sparkle.length - 1 ? 0.42 : 0.18,
        delay: 0.075 + i * 0.052,
      });
      if (i >= 2) {
        this.playTone(ctx, {
          freq: f * 2,
          type: 'sine',
          gain: 0.038,
          attack: 0.003,
          duration: 0.14,
          delay: 0.08 + i * 0.052,
        });
      }
    });
  }

  /** 微醺拼单大哥追单：清脆玻璃酒杯轻碰 + 爽朗上扬双音 */
  playDrunkExtra(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 1. 清脆玻璃酒杯轻碰（高频清透双泛音 + 极短玻璃质感瞬态）
    this.playNoise(ctx, { filterType: 'highpass', freq: 4200, q: 1.4, gain: 0.045, duration: 0.012 });
    this.playTone(ctx, { freq: 2489.02, endFreq: 2460, type: 'sine', gain: 0.11, attack: 0.001, duration: 0.22 });
    this.playTone(ctx, { freq: 3729.31, endFreq: 3690, type: 'sine', gain: 0.05, attack: 0.001, duration: 0.14 });
    // 2. 爽朗上扬双音（D5 -> A5）
    this.playTone(ctx, { freq: 587.33, type: 'triangle', gain: 0.14, attack: 0.003, duration: 0.14, delay: 0.07 });
    this.playTone(ctx, { freq: 880.0, type: 'sine', gain: 0.15, attack: 0.003, duration: 0.26, delay: 0.145 });
  }

  /** 微醺拼单大哥完单：温暖干杯双击 + 微醺大三和弦 */
  playDrunkComplete(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 1. 温暖干杯双击（两次清脆玻璃轻碰）
    [
      { delay: 0, base: 1975.53, overtone: 2959.96 },
      { delay: 0.095, base: 2217.46, overtone: 3322.44 },
    ].forEach((clink) => {
      this.playNoise(ctx, { filterType: 'highpass', freq: 3800, q: 1.3, gain: 0.04, duration: 0.012, delay: clink.delay });
      this.playTone(ctx, { freq: clink.base, type: 'sine', gain: 0.1, attack: 0.001, duration: 0.18, delay: clink.delay });
      this.playTone(ctx, { freq: clink.overtone, type: 'sine', gain: 0.045, attack: 0.001, duration: 0.12, delay: clink.delay });
    });
    // 2. 微醺大三和弦（暖厚 C4 托底 + C5-E5-G5-C6 柔和琶音）
    this.playTone(ctx, { freq: 261.63, type: 'sine', gain: 0.1, attack: 0.008, duration: 0.42, delay: 0.17 });
    const warmChord = [523.25, 659.25, 783.99, 1046.5];
    warmChord.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        type: i === warmChord.length - 1 ? 'sine' : 'triangle',
        gain: i === warmChord.length - 1 ? 0.12 : 0.1,
        attack: 0.006,
        duration: i === warmChord.length - 1 ? 0.46 : 0.3,
        delay: 0.18 + i * 0.042,
      });
    });
  }

  /** 外卖小哥超时转普通客：温和不刺耳双音提醒 */
  playTimerExpired(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(ctx, { freq: 392, endFreq: 349.23, type: 'sine', gain: 0.11, duration: 0.18 });
    this.playTone(ctx, { freq: 329.63, endFreq: 293.66, type: 'sine', gain: 0.1, duration: 0.24, delay: 0.12 });
  }

  /** 过关收摊：收银机“叮铃” + 欢呼大九和弦 */
  playWin(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // 1. 机械抽屉咔哒
    this.playNoise(ctx, { filterType: 'bandpass', freq: 1200, q: 2, gain: 0.14, duration: 0.045 });
    // 2. 经典收银铃清脆双泛音“叮铃——”
    this.playTone(ctx, { freq: 2093, type: 'sine', gain: 0.14, attack: 0.002, duration: 0.65, delay: 0.03 });
    this.playTone(ctx, { freq: 3135.96, type: 'sine', gain: 0.075, attack: 0.002, duration: 0.5, delay: 0.035 });
    // 3. 欢呼温暖和弦琶音（C5-E5-G5-B5-D6-C6）
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
    chord.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        type: 'triangle',
        gain: 0.1,
        duration: 0.45 + i * 0.04,
        delay: 0.14 + i * 0.065,
      });
    });
  }

  /** 爆盘遗憾短音（温柔喜剧下行，不刺耳） */
  playFail(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        endFreq: f * 0.94,
        type: 'triangle',
        gain: 0.13,
        duration: i === notes.length - 1 ? 0.36 : 0.15,
        delay: i * 0.11,
      });
    });
  }

  /** 摊位升级庆典音 */
  playUpgrade(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    fanfare.forEach((f, i) => {
      this.playTone(ctx, {
        freq: f,
        type: i >= 3 ? 'sine' : 'triangle',
        gain: i === fanfare.length - 1 ? 0.14 : 0.11,
        duration: i === fanfare.length - 1 ? 0.65 : 0.22,
        delay: i * 0.075,
      });
    });
    // 顶部烟花小铃闪光
    this.playNoise(ctx, { filterType: 'highpass', freq: 4200, q: 1, gain: 0.05, duration: 0.18, delay: 0.42 });
  }

  private startMusicLoop(): void {
    if (this.musicTimer || this.muted || !this.musicEnabled) return;
    if (typeof window === 'undefined') return;
    // 轻快复古夜市五声 Lo-Fi 拨弦脉冲（极轻柔背景音量）
    const melody = [261.63, 0, 329.63, 392.0, 329.63, 0, 293.66, 261.63];
    this.musicTimer = setInterval(() => {
      if (this.muted || !this.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const note = melody[this.musicStep % melody.length];
      if (note > 0) {
        this.playTone(ctx, { freq: note, type: 'sine', gain: 0.024, attack: 0.02, duration: 0.36 });
      }
      if (this.musicStep % 2 === 0) {
        this.playTone(ctx, { freq: 130.81, type: 'sine', gain: 0.02, attack: 0.01, duration: 0.25 });
      }
      this.musicStep += 1;
    }, 360);
  }

  private stopMusicLoop(): void {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled && !this.muted) {
      this.unlock();
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  isMusicEnabled(): boolean {
    return this.musicEnabled;
  }
}

/** 全局单例音效引擎 */
export const soundEngine: SoundEngine = new WebAudioSoundEngine();
