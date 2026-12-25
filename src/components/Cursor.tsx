import { useEffect, useRef } from "react";

/** Custom dot + trailing ring cursor (fine pointers only). Sleeps automatically when idle. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      raf = 0,
      grow = false;

    const tick = () => {
      raf = 0;
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (dot.current) dot.current.style.transform = `translate3d(${x - 4}px,${y - 4}px,0)`;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx - 18}px,${ry - 18}px,0) scale(${grow ? 1.65 : 1})`;
        ring.current.style.background = grow ? "rgba(31,107,255,.12)" : "transparent";
      }
      if (Math.abs(x - rx) > 0.25 || Math.abs(y - ry) > 0.25) {
        raf = requestAnimationFrame(tick);
      }
    };

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      grow = !!(e.target as HTMLElement)?.closest?.("a,button,[data-cursor]");
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-navy will-change-transform [@media(pointer:fine)]:block"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 rounded-full border border-brand/70 transition-[background] duration-200 will-change-transform [@media(pointer:fine)]:block"
      />
    </>
  );
}
