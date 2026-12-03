'use client';

import React, { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './LogoLoop.css';

export interface LogoItem {
  node: React.ReactNode;
  title?: string;
  ariaLabel?: string;
}

export interface LogoLoopApi {
  step: (dir: 'left' | 'right') => void;
}

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  gap?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  draggable?: boolean;
  apiRef?: React.MutableRefObject<LogoLoopApi | null>;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

interface LoopConfig {
  speed: number;
  dirSign: number;
  pauseOnHover: boolean;
  draggable: boolean;
}

interface SeekState {
  from: number;
  delta: number;
  t: number;
  dur: number;
}

interface DragState {
  id: number;
  x: number;
  y: number;
  active: boolean;
  samples: [number, number][];
  anchor: number;
  offset: number;
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 4000;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const fadeMask = (size: number) => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops: string[] = [];
  for (let i = 0; i <= 8; i++) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 8).toFixed(4)}) ${((span * i) / 8).toFixed(2)}%`);
  }
  for (let i = 8; i >= 0; i--) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 8).toFixed(4)}) ${(100 - (span * i) / 8).toFixed(2)}%`);
  }
  return `linear-gradient(to right, ${stops.join(', ')})`;
};

const createEngine = (
  root: HTMLDivElement,
  track: HTMLDivElement,
  config: React.MutableRefObject<LoopConfig>,
  setCopies: (copies: number) => void
) => {
  const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  const st = {
    offset: 0,
    velocity: 0,
    period: 0,
    pitch: 0,
    copies: 3,
    hovered: false,
    focused: false,
    drag: null as DragState | null,
    glide: false,
    suppressUntil: 0,
    pressedAt: -1e9,
    seek: null as SeekState | null,
    visible: typeof IntersectionObserver === 'undefined',
    raf: 0,
    last: 0,
    reduced: !!query?.matches,
    destroyed: false,
  };

  const measure = () => {
    const lists = track.children;
    if (!lists.length) {
      st.period = 0;
      return;
    }

    const prevTransform = track.style.transform;
    track.style.transform = 'none';

    const rootRect = root.getBoundingClientRect();
    const scale = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;
    const firstList = lists[0];
    const secondList = lists[1];

    const a = firstList.getBoundingClientRect();
    const b = secondList ? secondList.getBoundingClientRect() : null;
    st.period = (b ? b.left - a.left : a.width) / scale;

    const itemCount = firstList.children.length || 1;
    st.pitch = st.period / itemCount;

    if (st.period > 0) {
      const viewWidth = root.clientWidth;
      const neededCopies = Math.max(2, Math.ceil(viewWidth / st.period) + 2);
      if (neededCopies !== st.copies) {
        st.copies = neededCopies;
        setCopies(neededCopies);
      }
    }

    track.style.transform = prevTransform;
  };

  const render = () => {
    track.style.transform = `translate3d(${(-st.offset).toFixed(2)}px, 0px, 0px)`;
  };

  const frame = (now: number) => {
    st.raf = 0;
    if (st.destroyed || st.period <= 0) return;

    const cfg = config.current;
    const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;

    const P = st.period;
    const paused = st.focused || (st.hovered && cfg.pauseOnHover);
    const target = st.reduced || paused ? 0 : cfg.speed * cfg.dirSign;
    let busy = false;

    if (st.drag?.active) {
      busy = true;
    } else if (st.seek) {
      st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
      st.offset = st.seek.from + st.seek.delta * easeInOut(st.seek.t);
      st.velocity = 0;
      if (st.seek.t >= 1) st.seek = null;
      busy = true;
    } else {
      const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
      st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
      if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
      if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
      st.offset += st.velocity * dt;
      if (st.velocity !== 0 || target !== 0) busy = true;
    }

    if (!st.seek && !st.drag?.active) {
      st.offset = ((st.offset % P) + P) % P;
    }

    render();
    if (busy && st.visible && !st.destroyed) {
      st.raf = requestAnimationFrame(frame);
    }
  };

  const wake = () => {
    if (st.raf || st.destroyed || !st.visible) return;
    st.last = 0;
    st.raf = requestAnimationFrame(frame);
  };

  const stepByDirection = (dir: 'left' | 'right') => {
    if (st.period <= 0 || st.pitch <= 0) return;
    st.glide = false;
    const delta = dir === 'right' ? st.pitch : -st.pitch;
    st.seek = { from: st.offset, delta, t: 0, dur: 0.45 };
    wake();
  };

  const onEnter = () => {
    st.hovered = true;
    wake();
  };

  const onLeave = () => {
    st.hovered = false;
    wake();
  };

  const onDown = (e: PointerEvent) => {
    st.pressedAt = performance.now();
    if (!config.current.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
    st.drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      active: false,
      samples: [],
      anchor: 0,
      offset: 0,
    };
  };

  const onMove = (e: PointerEvent) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;

    const along = e.clientX - d.x;
    const across = e.clientY - d.y;

    if (!d.active) {
      if (Math.abs(along) < DRAG_THRESHOLD) return wake();
      if (Math.abs(across) > Math.abs(along)) {
        st.drag = null;
        return wake();
      }
      d.active = true;
      d.anchor = along;
      d.offset = st.offset;
      st.seek = null;
      st.glide = false;
      st.velocity = 0;
      try {
        root.setPointerCapture(e.pointerId);
      } catch {}
      root.setAttribute('data-dragging', '');
    }

    const next = d.offset - (along - d.anchor);
    const P = st.period || 1;
    st.offset = ((next % P) + P) % P;
    d.offset += st.offset - next;

    const now = performance.now();
    d.samples.push([now, along]);
    while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
    wake();
  };

  const endDrag = (e: PointerEvent, cancelled: boolean) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!d.active) return;

    root.removeAttribute('data-dragging');
    try {
      root.releasePointerCapture(e.pointerId);
    } catch {}

    const now = performance.now();
    st.suppressUntil = now + 400;

    let v = 0;
    const s = d.samples;
    if (!cancelled && s.length > 1) {
      const [t0, a0] = s[0];
      const [t1, a1] = s[s.length - 1];
      if (t1 > t0 && now - t1 < 80) {
        v = clamp((-(a1 - a0) / (t1 - t0)) * 1000, -MAX_FLING, MAX_FLING);
      }
    }

    st.velocity = v;
    st.glide = Math.abs(v) > 30;
    wake();
  };

  const onUp = (e: PointerEvent) => endDrag(e, false);
  const onCancel = (e: PointerEvent) => endDrag(e, true);

  const onClick = (e: MouseEvent) => {
    if (performance.now() < st.suppressUntil) {
      e.preventDefault();
      e.stopPropagation();
      st.suppressUntil = 0;
    }
  };

  const onDragStart = (e: DragEvent) => {
    if (config.current.draggable) e.preventDefault();
  };

  const onFocusIn = () => {
    if (performance.now() - st.pressedAt < 800) return;
    st.focused = true;
    wake();
  };

  const onFocusOut = (e: FocusEvent) => {
    if (root.contains(e.relatedTarget as Node | null)) return;
    st.focused = false;
    wake();
  };

  const onMotion = () => {
    st.reduced = !!query?.matches;
    wake();
  };

  root.addEventListener('pointerenter', onEnter);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerup', onUp);
  root.addEventListener('pointercancel', onCancel);
  root.addEventListener('lostpointercapture', onCancel);
  root.addEventListener('click', onClick, true);
  root.addEventListener('dragstart', onDragStart);
  root.addEventListener('focusin', onFocusIn);
  root.addEventListener('focusout', onFocusOut);
  query?.addEventListener?.('change', onMotion);

  let resizeObserver: ResizeObserver | null = null;
  const refresh = () => {
    measure();
    if (resizeObserver && track.children[0]) {
      resizeObserver.observe(root);
      resizeObserver.observe(track.children[0]);
    }
    st.last = 0;
    if (st.raf) cancelAnimationFrame(st.raf);
    st.raf = 0;
    if (st.period > 0) frame(performance.now());
  };

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      measure();
      render();
      wake();
    });
  } else {
    window.addEventListener('resize', refresh);
  }

  let intersection: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    intersection = new IntersectionObserver(
      (entries) => {
        st.visible = entries[entries.length - 1].isIntersecting;
        if (st.visible) wake();
      },
      { threshold: 0.1 }
    );
    intersection.observe(root);
  }

  const onVisibility = () => {
    if (!document.hidden) wake();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const destroy = () => {
    st.destroyed = true;
    if (st.raf) cancelAnimationFrame(st.raf);
    root.removeEventListener('pointerenter', onEnter);
    root.removeEventListener('pointerleave', onLeave);
    root.removeEventListener('pointerdown', onDown);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerup', onUp);
    root.removeEventListener('pointercancel', onCancel);
    root.removeEventListener('lostpointercapture', onCancel);
    root.removeEventListener('click', onClick, true);
    root.removeEventListener('dragstart', onDragStart);
    root.removeEventListener('focusin', onFocusIn);
    root.removeEventListener('focusout', onFocusOut);
    window.removeEventListener('resize', refresh);
    document.removeEventListener('visibilitychange', onVisibility);
    query?.removeEventListener?.('change', onMotion);
    resizeObserver?.disconnect();
    intersection?.disconnect();
  };

  return { refresh, wake, stepByDirection, destroy };
};

export const LogoLoop = memo<LogoLoopProps>(
  ({
    logos,
    speed = 55,
    direction = 'left',
    gap = 24,
    pauseOnHover = true,
    fadeOut = true,
    fadeOutWidth = 0.05,
    draggable = true,
    apiRef,
    ariaLabel = 'Layanan Ambulans',
    className,
    style,
  }) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<ReturnType<typeof createEngine> | null>(null);
    const [copies, setCopies] = useState(3);

    const config = useRef<LoopConfig>({
      speed,
      dirSign: direction === 'right' ? -1 : 1,
      pauseOnHover,
      draggable,
    });
    config.current = {
      speed,
      dirSign: direction === 'right' ? -1 : 1,
      pauseOnHover,
      draggable,
    };

    useIsomorphicLayoutEffect(() => {
      const engine = createEngine(
        rootRef.current as HTMLDivElement,
        trackRef.current as HTMLDivElement,
        config,
        setCopies
      );
      engineRef.current = engine;
      if (apiRef) {
        apiRef.current = { step: engine.stepByDirection };
      }
      return () => {
        if (apiRef) apiRef.current = null;
        engine.destroy();
        engineRef.current = null;
      };
    }, []);

    useIsomorphicLayoutEffect(() => {
      engineRef.current?.refresh();
    }, [copies, logos, gap]);

    useEffect(() => {
      engineRef.current?.wake();
    });

    const lists = useMemo(
      () =>
        Array.from({ length: copies }, (_, copyIndex) => (
          <ul
            className="logoloop__list"
            key={copyIndex}
            role="list"
            aria-hidden={copyIndex === 0 ? undefined : true}
          >
            {logos.map((item, itemIndex) => (
              <li className="logoloop__item" key={`${copyIndex}-${itemIndex}`} role="listitem">
                <div className="logoloop__content">
                  <span className="logoloop__node" aria-label={item.ariaLabel ?? item.title}>
                    {item.node}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )),
      [copies, logos]
    );

    const mask = fadeOut ? fadeMask(fadeOutWidth) : undefined;

    const containerStyle = {
      '--logoloop-gap': `${gap}px`,
      ...(mask && { WebkitMaskImage: mask, maskImage: mask }),
      ...style,
    } as React.CSSProperties;

    return (
      <div
        ref={rootRef}
        className={['logoloop', className].filter(Boolean).join(' ')}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
        data-draggable={draggable ? '' : undefined}
      >
        <div className="logoloop__track" ref={trackRef}>
          {lists}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';

export default LogoLoop;
