import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import type { FoodId } from '../types/game';
import { FoodSticker } from './FoodSticker';

export interface Point2D {
  x: number;
  y: number;
}

export interface LaunchFoodOptions {
  foodId: FoodId;
  from: Point2D;
  to: Point2D;
  /** 贴纸视觉尺寸（px，默认 54） */
  size?: number;
  /** 飞行持续时间（ms，默认 205） */
  durationMs?: number;
  /** 延迟起飞时间（ms，连锁解套按 120ms 阶梯） */
  delayMs?: number;
  /** 抛物线弧高（px，默认根据距离自适应） */
  arcHeight?: number;
  /** 起始微旋转角度 */
  startRotation?: number;
  /** 是否属于连锁解套飞行（附带炫彩光晕） */
  isChain?: boolean;
  /** 起飞时回调 */
  onStart?: () => void;
  /** 落位瞬间回调（可用于触发目标槽位果冻缩放） */
  onLand?: () => void;
}

export type ToastTone = 'chain' | 'score' | 'special' | 'unlock' | 'info' | 'combo';

export interface SpawnToastOptions {
  text: string;
  subText?: string;
  x: number;
  y: number;
  tone?: ToastTone;
  delayMs?: number;
  durationMs?: number;
}

export interface SpawnBurstOptions {
  x: number;
  y: number;
  color?: string;
  count?: number;
  delayMs?: number;
}

export interface FlyingFoodLayerHandle {
  /** 发射一道沿平滑抛物线飞行的美食贴纸 */
  launchFood: (options: LaunchFoodOptions) => void;
  /** 弹出炫彩飘字（连锁解套 / 口碑 / 彩蛋 / 解锁第5盘） */
  spawnToast: (options: SpawnToastOptions) => void;
  /** 在目标位置迸发暖光小火花/星芒粒子 */
  spawnBurst: (options: SpawnBurstOptions) => void;
  /** 立即清空所有飞行物与定时器（切关/重开时调用） */
  clear: () => void;
}

interface ActiveFlight {
  id: number;
  foodId: FoodId;
  from: Point2D;
  to: Point2D;
  size: number;
  durationMs: number;
  arcHeight: number;
  startRotation: number;
  isChain: boolean;
  onLand?: () => void;
}

interface ActiveToast {
  id: number;
  text: string;
  subText?: string;
  x: number;
  y: number;
  tone: ToastTone;
  durationMs: number;
}

interface ActiveBurst {
  id: number;
  x: number;
  y: number;
  color: string;
  particles: { angle: number; dist: number; size: number; color: string }[];
}

const LAYER_STYLES = `
.nm-fly-layer {
  position: fixed;
  inset: 0;
  z-index: 45;
  pointer-events: none;
  overflow: hidden;
}

.nm-fly-item {
  position: fixed;
  left: 0;
  top: 0;
  will-change: transform, opacity;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nm-fly-item--chain::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 224, 130, 0.72) 0%, rgba(77, 208, 225, 0.35) 52%, transparent 74%);
  z-index: -1;
  filter: blur(2px);
}

.nm-fly-toast {
  position: fixed;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
  pointer-events: none;
  text-align: center;
  animation: nm-toast-float var(--nm-toast-dur, 960ms) cubic-bezier(0.2, 0.9, 0.25, 1) forwards;
}

.nm-fly-toast-main {
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.4px;
  padding: 2px 9px;
  border-radius: 999px;
}

.nm-fly-toast-sub {
  font-size: 11px;
  font-weight: 800;
  color: #fff6dc;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.85);
}

.nm-fly-toast--score .nm-fly-toast-main {
  font-size: 18px;
  color: #ffe082;
  text-shadow: 0 2px 0 #5b2e0c, 0 4px 12px rgba(0, 0, 0, 0.65);
}

.nm-fly-toast--combo .nm-fly-toast-main {
  font-size: 15px;
  color: #7df3b3;
  background: rgba(14, 24, 28, 0.68);
  border: 1px solid rgba(92, 230, 154, 0.52);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
}

.nm-fly-toast--chain .nm-fly-toast-main {
  font-size: 20px;
  color: #fff9e6;
  background: linear-gradient(135deg, #ff7b54 0%, #ff5e7e 52%, #ffd54f 100%);
  border: 2px solid #fff6d6;
  box-shadow: 0 0 20px rgba(255, 183, 77, 0.78), 0 6px 14px rgba(0, 0, 0, 0.45);
  text-shadow: 0 2px 0 rgba(90, 26, 20, 0.85);
}

.nm-fly-toast--special .nm-fly-toast-main {
  font-size: 16px;
  color: #2b1608;
  background: linear-gradient(135deg, #ffe082 0%, #ffb74d 100%);
  border: 1.5px solid #fff9e6;
  box-shadow: 0 0 16px rgba(255, 213, 79, 0.7), 0 4px 10px rgba(0, 0, 0, 0.4);
}

.nm-fly-toast--unlock .nm-fly-toast-main {
  font-size: 15px;
  color: #e6fbff;
  background: linear-gradient(135deg, #2196f3 0%, #4dd0e1 100%);
  border: 1.5px solid #ffffff;
  box-shadow: 0 0 16px rgba(77, 208, 225, 0.75);
}

.nm-fly-toast--info .nm-fly-toast-main {
  font-size: 13px;
  color: #fff0d1;
  background: rgba(20, 24, 43, 0.86);
  border: 1px solid rgba(255, 183, 77, 0.42);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
}

@keyframes nm-toast-float {
  0% {
    opacity: 0;
    transform: translate(-50%, -25%) scale(0.55);
  }
  16% {
    opacity: 1;
    transform: translate(-50%, -68%) scale(1.16);
  }
  30% {
    opacity: 1;
    transform: translate(-50%, -82%) scale(1);
  }
  76% {
    opacity: 1;
    transform: translate(-50%, -115%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -148%) scale(0.92);
  }
}

.nm-fly-burst {
  position: fixed;
  width: 0;
  height: 0;
  pointer-events: none;
}

.nm-fly-spark {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50%;
  pointer-events: none;
  animation: nm-spark-pop 420ms cubic-bezier(0.18, 0.85, 0.25, 1) forwards;
}

@keyframes nm-spark-pop {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) translate3d(0, 0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(var(--nm-sx), var(--nm-sy), 0) scale(0.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nm-fly-toast {
    animation-duration: 300ms !important;
  }
  .nm-fly-spark {
    display: none;
  }
}
`;

/** 单个抛物线飞菜元素（Web Animations API 采样二次贝塞尔轨迹） */
function FlyingStickerNode({
  flight,
  onFinished,
}: {
  flight: ActiveFlight;
  onFinished: (id: number) => void;
}) {
  const elRef = useRef<HTMLDivElement | null>(null);
  const onLandRef = useRef(flight.onLand);
  onLandRef.current = flight.onLand;
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof el.animate !== 'function') {
      const doneTimer = window.setTimeout(() => {
        onLandRef.current?.();
        onFinishedRef.current(flight.id);
      }, 40);
      return () => window.clearTimeout(doneTimer);
    }

    const { from, to, size, durationMs, arcHeight, startRotation } = flight;
    const half = size / 2;
    const midX = (from.x + to.x) / 2;
    // 控制点向上拱起，形成轻盈抛物线
    const ctrlY = Math.min(from.y, to.y) - arcHeight;

    const keyframes: Keyframe[] = [];
    const steps = 8;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const inv = 1 - t;
      const x = inv * inv * from.x + 2 * inv * t * midX + t * t * to.x - half;
      const y = inv * inv * from.y + 2 * inv * t * ctrlY + t * t * to.y - half;

      // 起飞微放大、落位前略收敛（配合落位后目标槽位 1.2 → 0.92 → 1.0 果冻缩放）
      const scale =
        t < 0.28
          ? 0.96 + (t / 0.28) * 0.22
          : 1.18 - ((t - 0.28) / 0.72) * 0.36;
      const rot = startRotation * (1 - t);
      const opacity = t > 0.88 ? 1 - ((t - 0.88) / 0.12) * 0.18 : 1;

      keyframes.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`,
        opacity,
        offset: t,
      });
    }

    const animation = el.animate(keyframes, {
      duration: durationMs,
      easing: 'cubic-bezier(0.24, 0.72, 0.32, 1)',
      fill: 'forwards',
    });

    let finished = false;
    const finishOnce = () => {
      if (finished) return;
      finished = true;
      onLandRef.current?.();
      onFinishedRef.current(flight.id);
    };

    animation.onfinish = finishOnce;
    const backupTimer = window.setTimeout(finishOnce, durationMs + 60);

    return () => {
      window.clearTimeout(backupTimer);
      animation.cancel();
    };
  }, [flight]);

  return (
    <div
      ref={elRef}
      data-flying-food-id={flight.foodId}
      className={`nm-fly-item ${flight.isChain ? 'nm-fly-item--chain' : ''}`}
      style={{
        width: flight.size,
        height: flight.size,
        transform: `translate3d(${flight.from.x - flight.size / 2}px, ${flight.from.y - flight.size / 2}px, 0)`,
      }}
    >
      <FoodSticker foodId={flight.foodId} size={flight.size} compact />
    </div>
  );
}

/**
 * 全局爽感动效层（飞菜抛物线 / 连锁解套飘字 / 落位光斑粒子）。
 * 独立于盘面排版之外，pointer-events: none 绝不拦截玩家连点操作。
 */
export const FlyingFoodLayer = forwardRef<FlyingFoodLayerHandle>(
  function FlyingFoodLayer(_props, ref) {
    const [flights, setFlights] = useState<ActiveFlight[]>([]);
    const [toasts, setToasts] = useState<ActiveToast[]>([]);
    const [bursts, setBursts] = useState<ActiveBurst[]>([]);

    const idCounterRef = useRef(1);
    const timersRef = useRef<Set<number>>(new Set());
    const mountedRef = useRef(true);

    const scheduleTimer = useCallback((fn: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        timersRef.current.delete(id);
        if (mountedRef.current) {
          fn();
        }
      }, delayMs);
      timersRef.current.add(id);
      return id;
    }, []);

    useEffect(() => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
        for (const t of timersRef.current) {
          window.clearTimeout(t);
        }
        timersRef.current.clear();
      };
    }, []);

    const removeFlight = useCallback((id: number) => {
      setFlights((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const launchFood = useCallback(
      (options: LaunchFoodOptions) => {
        const execute = () => {
          if (!mountedRef.current) return;
          options.onStart?.();
          const dist = Math.hypot(
            options.to.x - options.from.x,
            options.to.y - options.from.y
          );
          const id = idCounterRef.current++;
          const flight: ActiveFlight = {
            id,
            foodId: options.foodId,
            from: options.from,
            to: options.to,
            size: options.size ?? 54,
            durationMs: options.durationMs ?? 205,
            arcHeight: options.arcHeight ?? Math.min(92, Math.max(38, dist * 0.24)),
            startRotation: options.startRotation ?? 0,
            isChain: Boolean(options.isChain),
            onLand: options.onLand,
          };
          setFlights((prev) => [...prev, flight]);
        };

        if (options.delayMs && options.delayMs > 0) {
          scheduleTimer(execute, options.delayMs);
        } else {
          execute();
        }
      },
      [scheduleTimer]
    );

    const spawnToast = useCallback(
      (options: SpawnToastOptions) => {
        const execute = () => {
          if (!mountedRef.current) return;
          const id = idCounterRef.current++;
          const durationMs = options.durationMs ?? 960;
          const stageRect =
            typeof document !== 'undefined'
              ? document.querySelector('.nm-stage')?.getBoundingClientRect()
              : undefined;
          const minBound = stageRect ? stageRect.left : 0;
          const maxBound =
            stageRect
              ? stageRect.right
              : typeof window !== 'undefined'
                ? window.innerWidth
                : 390;
          // 优先相对 .nm-stage 舞台做安全边界夹紧，同时兼容手机全屏与 PC 9:16 居中展示
          const pad = Math.min(96, Math.max(66, Math.round(options.text.length * 8.5 + 14)));
          const safeX = Math.max(minBound + pad, Math.min(maxBound - pad, options.x));
          const toast: ActiveToast = {
            id,
            text: options.text,
            subText: options.subText,
            x: safeX,
            y: options.y,
            tone: options.tone ?? 'score',
            durationMs,
          };
          setToasts((prev) => [...prev, toast]);
          scheduleTimer(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
          }, durationMs + 60);
        };

        if (options.delayMs && options.delayMs > 0) {
          scheduleTimer(execute, options.delayMs);
        } else {
          execute();
        }
      },
      [scheduleTimer]
    );

    const spawnBurst = useCallback(
      (options: SpawnBurstOptions) => {
        const execute = () => {
          if (!mountedRef.current) return;
          const id = idCounterRef.current++;
          const count = options.count ?? 8;
          const baseColor = options.color ?? '#FFD54F';
          const palette = [baseColor, '#FFF6DC', '#FF8A3D', '#4DD0E1'];
          const particles = Array.from({ length: count }, (_, idx) => ({
            angle: (Math.PI * 2 * idx) / count + (idx % 2 === 0 ? 0.12 : -0.1),
            dist: 24 + (idx % 3) * 12,
            size: 5 + (idx % 2) * 3,
            color: palette[idx % palette.length],
          }));
          const burst: ActiveBurst = { id, x: options.x, y: options.y, color: baseColor, particles };
          setBursts((prev) => [...prev, burst]);
          scheduleTimer(() => {
            setBursts((prev) => prev.filter((b) => b.id !== id));
          }, 480);
        };

        if (options.delayMs && options.delayMs > 0) {
          scheduleTimer(execute, options.delayMs);
        } else {
          execute();
        }
      },
      [scheduleTimer]
    );

    const clear = useCallback(() => {
      for (const t of timersRef.current) {
        window.clearTimeout(t);
      }
      timersRef.current.clear();
      setFlights([]);
      setToasts([]);
      setBursts([]);
    }, []);

    useImperativeHandle(ref, () => ({ launchFood, spawnToast, spawnBurst, clear }), [
      launchFood,
      spawnToast,
      spawnBurst,
      clear,
    ]);

    return (
      <div className="nm-fly-layer" aria-hidden="true">
        <style>{LAYER_STYLES}</style>

        {bursts.map((burst) => (
          <div key={burst.id} className="nm-fly-burst" style={{ left: burst.x, top: burst.y }}>
            {burst.particles.map((p, idx) => (
              <span
                key={idx}
                className="nm-fly-spark"
                style={{
                  width: p.size,
                  height: p.size,
                  background: p.color,
                  boxShadow: `0 0 8px ${p.color}`,
                  ['--nm-sx' as string]: `${Math.cos(p.angle) * p.dist}px`,
                  ['--nm-sy' as string]: `${Math.sin(p.angle) * p.dist}px`,
                }}
              />
            ))}
          </div>
        ))}

        {flights.map((flight) => (
          <FlyingStickerNode
            key={flight.id}
            flight={flight}
            onFinished={removeFlight}
          />
        ))}

        {toasts.map((toast) => (
          <div
            key={toast.id}
            data-floating-text={toast.text}
            className={`nm-fly-toast nm-fly-toast--${toast.tone}`}
            style={{
              left: toast.x,
              top: toast.y,
              ['--nm-toast-dur' as string]: `${toast.durationMs}ms`,
            }}
          >
            <span className="nm-fly-toast-main">{toast.text}</span>
            {toast.subText && <span className="nm-fly-toast-sub">{toast.subText}</span>}
          </div>
        ))}
      </div>
    );
  }
);
