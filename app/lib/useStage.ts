"use client";

import { useEffect, type RefObject } from "react";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

type Options = {
  /** Maps the element's position to a raw progress value between 0 and 1. */
  progress: (rect: DOMRect, viewportHeight: number) => number;
  /** Called with the smoothed progress whenever it changes. */
  onFrame: (p: number, el: HTMLElement) => void;
  /** Share of the remaining distance covered per 60 fps frame. */
  lerp?: number;
};

/**
 * Scroll-linked progress for one "stage". Scrolling itself stays native; only
 * the progress is smoothed (frame-rate independent). The rAF loop sleeps
 * while the stage is off screen, the tab is hidden or the value has settled.
 * Does nothing when the visitor prefers reduced motion.
 */
export function useStage(ref: RefObject<HTMLElement | null>, { progress, onFrame, lerp = 0.18 }: Options) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current = -1;
    let target = 0;
    let raf = 0;
    let last = 0;
    let visible = false;

    const read = () => {
      target = clamp01(progress(el.getBoundingClientRect(), window.innerHeight));
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(now - last, 64) : 16.67;
      last = now;
      if (current < 0) current = target;
      else current += (target - current) * (1 - Math.pow(1 - lerp, dt / 16.67));
      if (Math.abs(target - current) < 0.0004) current = target;
      onFrame(current, el);
      if (current !== target && visible && !document.hidden) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const request = () => {
      read();
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) request();
      },
      { rootMargin: "20% 0px 20% 0px" }
    );
    io.observe(el);

    read();
    current = target;
    onFrame(current, el);

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    document.addEventListener("visibilitychange", request);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      document.removeEventListener("visibilitychange", request);
    };
    // The callbacks are stable by construction (defined at module level or memoised by the caller).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
