import { useEffect, useRef } from "react";

interface SignalNode {
  ribbon: number;
  t: number;
  speed: number;
  label?: string;
}

const LABELS = ["#1 SEO", "+340%", "MAP PACK", "6.2x ROAS", "AI PICK"];

/**
 * Real-time 3D Perspective Marketing Growth Wave & Conversion Signal Engine.
 * Zero video bytes, instant mobile paint, cursor-reactive 3D tilt, auto-pauses offscreen.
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
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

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
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    // 9 layered 3D perspective rising marketing growth ribbons
    const ribbonCount = 9;
    const signals: SignalNode[] = Array.from({ length: 14 }, (_, i) => ({
      ribbon: i % ribbonCount,
      t: (i * 0.17) % 1,
      speed: 0.055 + (i % 4) * 0.014,
      label: i < LABELS.length ? LABELS[i] : undefined,
    }));

    // Evaluate 3D point on an upward-sweeping marketing growth ribbon
    const projectPoint = (t: number, rIdx: number, time: number, mx: number, my: number) => {
      const depth = rIdx / (ribbonCount - 1); // 0 = front, 1 = far
      const z = 0.65 + depth * 2.1; // perspective depth
      const spreadX = (t - 0.5) * 2.6;

      // Upward exponential-like growth curve + fluid marketing wave harmonics
      const growthLift = Math.pow(t, 1.55) * 0.95 - 0.42;
      const wave1 = Math.sin(t * 5.2 - time * 1.15 + rIdx * 0.65) * (0.14 + depth * 0.06);
      const wave2 = Math.cos(t * 2.8 + time * 0.7 - rIdx * 0.4) * 0.07;
      const ribbonOffset = (depth - 0.5) * 0.62;

      const y3d = -(growthLift + wave1 + wave2 + ribbonOffset);
      const x3d = spreadX + Math.sin(time * 0.45 + rIdx) * 0.06;

      // Subtle 3D camera tilt from pointer
      const tiltX = x3d + mx * (0.18 * (1.2 - depth * 0.5));
      const tiltY = y3d + my * (0.12 * (1.2 - depth * 0.5));

      const fov = Math.min(w, h) * 0.95;
      const sx = w * 0.5 + (tiltX / z) * fov * (w > 768 ? 1.18 : 1.0);
      const sy = h * 0.58 + (tiltY / z) * fov * 0.85;
      return { sx, sy, depth, scale: 1 / z };
    };

    const t0 = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || w === 0 || h === 0) return;

      const time = (now - t0) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const isMobile = w < 640;
      const steps = isMobile ? 34 : 56;

      // 1. Subtle 3D perspective horizon grid lines (marketing analytics floor)
      ctx.save();
      ctx.strokeStyle = "rgba(31, 107, 255, 0.055)";
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        const yPos = h * (0.58 + g * 0.085);
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(w, yPos);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Draw 3D rising growth ribbons (back-to-front for crisp depth layering)
      for (let r = ribbonCount - 1; r >= 0; r--) {
        const depth = r / (ribbonCount - 1);
        const pts: { sx: number; sy: number; scale: number }[] = [];

        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          pts.push(projectPoint(t, r, time, mouse.x, mouse.y));
        }

        // Soft translucent blue growth area under front ribbons
        if (r === 0 || r === 2 || r === 4) {
          const areaGrad = ctx.createLinearGradient(0, h * 0.25, 0, h);
          areaGrad.addColorStop(0, `rgba(18, 181, 255, ${(0.095 - depth * 0.05).toFixed(3)})`);
          areaGrad.addColorStop(0.55, `rgba(31, 107, 255, ${(0.045 - depth * 0.025).toFixed(3)})`);
          areaGrad.addColorStop(1, "rgba(31, 107, 255, 0)");

          ctx.beginPath();
          ctx.moveTo(pts[0].sx, h);
          for (let i = 0; i < pts.length; i++) {
            ctx.lineTo(pts[i].sx, pts[i].sy);
          }
          ctx.lineTo(pts[pts.length - 1].sx, h);
          ctx.closePath();
          ctx.fillStyle = areaGrad;
          ctx.fill();
        }

        // Glowing 3D growth curve stroke
        const lineGrad = ctx.createLinearGradient(0, 0, w, 0);
        const alpha = 0.34 - depth * 0.22;
        lineGrad.addColorStop(0, `rgba(31, 107, 255, ${(alpha * 0.25).toFixed(3)})`);
        lineGrad.addColorStop(0.35, `rgba(31, 107, 255, ${alpha.toFixed(3)})`);
        lineGrad.addColorStop(0.75, `rgba(18, 181, 255, ${(alpha * 1.15).toFixed(3)})`);
        lineGrad.addColorStop(1, `rgba(14, 165, 233, ${(alpha * 0.3).toFixed(3)})`);

        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i].sx, pts[i].sy);
          else ctx.lineTo(pts[i].sx, pts[i].sy);
        }
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = Math.max(1, (1 - depth) * 2.4 + 0.7);
        ctx.stroke();
      }

      // 3. Streaming conversion pulses & floating marketing telemetry tags along the 3D curves
      for (const sig of signals) {
        const curT = (sig.t + time * sig.speed) % 1;
        const pt = projectPoint(curT, sig.ribbon, time, mouse.x, mouse.y);
        const edgeFade = Math.sin(curT * Math.PI);
        const a = edgeFade * (0.85 - pt.depth * 0.5);
        if (a <= 0.03) continue;

        const radius = Math.max(2.2, 4.4 * pt.scale);

        // Outer pulse halo
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, radius * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(18, 181, 255, ${(a * 0.16).toFixed(3)})`;
        ctx.fill();

        // Core bright node
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(31, 107, 255, ${(a * 0.9).toFixed(3)})`;
        ctx.fill();

        // Subtle floating marketing KPI tag on desktop & front ribbons (away from center headline)
        if (sig.label && !isMobile && pt.depth < 0.55 && (curT < 0.28 || curT > 0.72)) {
          ctx.save();
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          const tw = ctx.measureText(sig.label).width;
          const px = pt.sx + 10;
          const py = pt.sy - 14;
          const bw = tw + 14;
          const bh = 20;

          ctx.fillStyle = `rgba(255, 255, 255, ${(a * 0.82).toFixed(3)})`;
          ctx.strokeStyle = `rgba(31, 107, 255, ${(a * 0.28).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(px, py, bw, bh, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = `rgba(10, 26, 60, ${(a * 0.85).toFixed(3)})`;
          ctx.fillText(sig.label, px + 7, py + 13.5);
          ctx.restore();
        }
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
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
