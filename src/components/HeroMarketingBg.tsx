import { useEffect, useRef } from "react";

interface FlowStream {
  x: number;
  y: number;
  trail: { x: number; y: number }[];
  speed: number;
  depth: number; // 0.35 (far) -> 1.0 (near)
  width: number;
  hue: "brand" | "sky" | "royal";
  hasSpark: boolean;
}

/**
 * Enhanced 3D-Depth Magnetic Traffic Flow Field for Hero Background.
 * Multi-segment curved light ribbons flowing upward like live search & ad traffic,
 * with magnetic cursor swirl, glowing spark heads, and offscreen auto-pause.
 */
export default function HeroMarketingBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let visible = true;
    let raf = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: false };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.75);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      if (!visible) return;
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = e.clientY / window.innerHeight;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const isMobileInit = window.innerWidth < 768;
    const streamCount = isMobileInit ? 72 : 140;
    const trailLen = isMobileInit ? 6 : 8;
    const hues: FlowStream["hue"][] = ["brand", "sky", "royal"];

    const streams: FlowStream[] = Array.from({ length: streamCount }, (_, i) => {
      const depth = 0.35 + ((i * 19) % 100) / 155; // 0.35..1.0
      const x = ((i * 73.13 + 17) % 100) / 100;
      const y = ((i * 41.77 + 29) % 100) / 100;
      return {
        x,
        y,
        trail: [{ x, y }],
        speed: (0.0012 + (i % 5) * 0.00035) * (0.65 + depth * 0.75),
        depth,
        width: 1.0 + depth * 1.9,
        hue: hues[i % 3],
        hasSpark: depth > 0.72 && i % 3 === 0,
      };
    });

    const t0 = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || w === 0 || h === 0) return;

      const time = (now - t0) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.07;
      mouse.y += (mouse.ty - mouse.y) * 0.07;

      ctx.clearRect(0, 0, w, h);

      const mxPx = mouse.x * w;
      const myPx = mouse.y * h;

      // Subtle luminous cursor field glow on desktop
      if (mouse.active && w >= 768) {
        const g = ctx.createRadialGradient(mxPx, myPx, 0, mxPx, myPx, 240);
        g.addColorStop(0, "rgba(18, 181, 255, 0.11)");
        g.addColorStop(0.55, "rgba(31, 107, 255, 0.04)");
        g.addColorStop(1, "rgba(31, 107, 255, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      for (const s of streams) {
        const px = s.x * w;
        const py = s.y * h;

        // Smooth organic upward-right marketing growth flow vector field
        const fieldAngle =
          -Math.PI * 0.34 +
          Math.sin(s.x * 4.4 + time * 0.75 + s.depth * 1.8) * 0.68 +
          Math.cos(s.y * 3.6 - time * 0.58) * 0.48;

        let vx = Math.cos(fieldAngle) * s.speed * 1.65;
        let vy = Math.sin(fieldAngle) * s.speed * 1.65;

        // Magnetic swirl around pointer
        if (mouse.active) {
          const dx = mxPx - px;
          const dy = myPx - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 260 && dist > 1) {
            const pull = (1 - dist / 260) * 0.0028 * s.depth;
            vx += (-dy / dist) * pull + (dx / dist) * pull * 0.18;
            vy += (dx / dist) * pull + (dy / dist) * pull * 0.18;
          }
        }

        let nx = s.x + vx;
        let ny = s.y + vy;
        let wrapped = false;

        if (nx > 1.04) {
          nx = -0.04;
          wrapped = true;
        } else if (nx < -0.04) {
          nx = 1.04;
          wrapped = true;
        }
        if (ny < -0.04) {
          ny = 1.04;
          wrapped = true;
        } else if (ny > 1.04) {
          ny = -0.04;
          wrapped = true;
        }

        s.x = nx;
        s.y = ny;

        if (wrapped) {
          s.trail = [{ x: nx, y: ny }];
          continue;
        }

        s.trail.push({ x: nx, y: ny });
        if (s.trail.length > trailLen) s.trail.shift();
        if (s.trail.length < 2) continue;

        const edge =
          Math.sin(Math.min(1, Math.max(0, s.x)) * Math.PI) *
          Math.sin(Math.min(1, Math.max(0, s.y)) * Math.PI);
        const alpha = edge * (0.2 + s.depth * 0.44);
        if (alpha <= 0.02) continue;

        const head = s.trail[s.trail.length - 1];
        const tail = s.trail[0];
        const hx = head.x * w;
        const hy = head.y * h;
        const tx = tail.x * w;
        const ty = tail.y * h;

        // Smooth tapered gradient ribbon from transparent tail -> glowing head
        const rgb =
          s.hue === "sky"
            ? "18, 181, 255"
            : s.hue === "royal"
              ? "37, 99, 235"
              : "31, 107, 255";

        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.55, `rgba(${rgb}, ${(alpha * 0.65).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, ${alpha.toFixed(3)})`);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        for (let k = 1; k < s.trail.length; k++) {
          ctx.lineTo(s.trail[k].x * w, s.trail[k].y * h);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();

        // Luminous conversion spark head on foreground streams
        if (s.hasSpark) {
          ctx.beginPath();
          ctx.arc(hx, hy, s.width * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(18, 181, 255, ${(alpha * 0.22).toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(hx, hy, s.width * 1.05, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, alpha * 1.3).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
