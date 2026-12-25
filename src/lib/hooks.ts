import { useCallback, useEffect, useRef, useState } from "react";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Fires once (or toggles) when the element enters the viewport. */
export function useInView<T extends Element>(threshold = 0.12, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return [ref, inView] as const;
}

/**
 * ZERO-RE-RENDER scroll animation hook (60/120fps GPU-composited).
 * Calls `onProgress(smoothProgress)` directly in rAF without React setState!
 * Automatically sleeps when the section is offscreen or scroll settles.
 */
export function useDirectScroll<T extends HTMLElement>(
  compute: (r: DOMRect, vh: number) => number,
  onProgress: (p: number) => void,
  damping = 0.14,
) {
  const ref = useRef<T>(null);
  const computeRef = useRef(compute);
  const callbackRef = useRef(onProgress);
  computeRef.current = compute;
  callbackRef.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let visible = true;
    let target = computeRef.current(el.getBoundingClientRect(), window.innerHeight);
    let current = target;
    callbackRef.current(current);

    const step = () => {
      raf = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.0004) {
        current = target;
        callbackRef.current(current);
        return;
      }
      current += diff * damping;
      callbackRef.current(current);
      raf = requestAnimationFrame(step);
    };

    const onScroll = () => {
      if (!visible) return;
      target = computeRef.current(el.getBoundingClientRect(), window.innerHeight);
      if (!raf) raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onScroll();
      },
      { rootMargin: "280px 0px" },
    );
    io.observe(el);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [damping]);

  return ref;
}

/**
 * Viewport-gated scroll value hook for components that need discrete state updates (e.g. step index).
 * Quantizes updates to avoid unnecessary React re-renders.
 */
export function useScrollValue<T extends HTMLElement>(
  compute: (r: DOMRect, vh: number) => number,
) {
  const ref = useRef<T>(null);
  const [value, setValue] = useState(0);
  const fn = useRef(compute);
  fn.current = compute;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let visible = true;
    let target = fn.current(el.getBoundingClientRect(), window.innerHeight);
    let current = target;
    setValue(current);

    const step = () => {
      raf = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.002) {
        current = target;
        setValue((prev) => (Math.abs(prev - current) < 0.003 ? prev : current));
        return;
      }
      current += diff * 0.2;
      setValue((prev) => (Math.abs(prev - current) < 0.004 ? prev : current));
      raf = requestAnimationFrame(step);
    };

    const onScroll = () => {
      if (!visible) return;
      target = fn.current(el.getBoundingClientRect(), window.innerHeight);
      if (!raf) raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onScroll();
      },
      { rootMargin: "220px 0px" },
    );
    io.observe(el);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return [ref, value] as const;
}

/** 0 -> 1 progress through a tall sticky wrapper. */
export const stickyProgress = (r: DOMRect, vh: number) =>
  clamp(-r.top / Math.max(r.height - vh, 1));

/** 0 -> 1 while an element travels from bottom of viewport to top. */
export const viewProgress = (r: DOMRect, vh: number) =>
  clamp((vh - r.top) / (vh + r.height));

export function useCountUp(target: number, active: boolean, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = clamp((t - t0) / duration);
      setN(Math.round(target * easeOut(p)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return n;
}

export function useIsDesktop(bp = 1024) {
  const get = useCallback(() => (typeof window === "undefined" ? true : window.innerWidth >= bp), [bp]);
  const [d, setD] = useState(get);
  useEffect(() => {
    const on = () => setD(get());
    window.addEventListener("resize", on, { passive: true });
    return () => window.removeEventListener("resize", on);
  }, [get]);
  return d;
}
