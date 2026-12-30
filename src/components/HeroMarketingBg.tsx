import { useEffect, useRef } from "react";

interface FlowStream {
  x: number;
  y: number;
  trail: { x: number; y: number }[];
  speed: number;
  depth: number; // 0.35 (far) -> 1.0 (near)
  width: number;
  hue: "brand" | "sky" | "royal" | "cyan";
  hasSpark: boolean;
  phase: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Flagship 3D-Depth Magnetic Traffic Flow Field for Hero Background.
 * - Dual-pass bloom Bezier silk ribbons flowing upward ("Search Up & grow")
 * - Live synapse arcs between passing foreground conversion sparks
 * - Interactive magnetic cursor swirl + click energy shockwaves
 * - Auto-pauses offscreen via IntersectionObserver for locked 60fps mobile scroll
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
    const waves: Shockwave[] = [];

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
    const onClick = (e: MouseEvent) => {
      if (!visible) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      waves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 12,
        maxRadius: Math.min(w, h) * 0.55,
        alpha: 0.7,
      });
      if (waves.length > 4) waves.shift();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const isMobileInit = window.innerWidth < 768;
    const streamCount = isMobileInit ? 76 : 155;
    const trailLen = isMobileInit ? 11 : 16;
    const hues: FlowStream["hue"][] = ["brand", "sky", "royal", "cyan"];

    const streams: FlowStream[] = Array.from({ length: streamCount }, (_, i) => {
      const depth = 0.32 + ((i * 23) % 100) / 145; // 0.32..1.0
      const x = ((i * 73.13 + 11) % 100) / 100;
      const y = ((i * 41.77 + 23) % 100) / 100;
      return {
        x,
        y,
        trail: [{ x, y }],
        speed: (0.00135 + (i % 6) * 0.00032) * (0.62 + depth * 0.85),
        depth,
        width: 0.9 + depth * 2.1,
        hue: hues[i % 4],
        hasSpark: depth > 0.68 && i % 2 === 0,
        phase: i * 0.37,
      };
    });

    const t0 = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || w === 0 || h === 0) return;

      const time = (now - t0) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.075;
      mouse.y += (mouse.ty - mouse.y) * 0.075;

      ctx.clearRect(0, 0, w, h);

      const mxPx = mouse.x * w;
      const myPx = mouse.y * h;

      // 1. Subtle drifting diagonal blue atmospheric growth bands
      const bandShift = Math.sin(time * 0.35) * w * 0.08;
      const bgGrad = ctx.createLinearGradient(bandShift, h, w + bandShift, 0);
      bgGrad.addColorStop(0, "rgba(31, 107, 255, 0.07)");
      bgGrad.addColorStop(0.35, "rgba(18, 181, 255, 0.04)");
      bgGrad.addColorStop(0.65, "rgba(255, 255, 255, 0)");
      bgGrad.addColorStop(1, "rgba(31, 107, 255, 0.08)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Luminous magnetic pointer halo on desktop
      if (mouse.active && w >= 768) {
        const g = ctx.createRadialGradient(mxPx, myPx, 0, mxPx, myPx, 290);
        g.addColorStop(0, "rgba(18, 181, 255, 0.16)");
        g.addColorStop(0.45, "rgba(31, 107, 255, 0.06)");
        g.addColorStop(1, "rgba(31, 107, 255, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // 3. Update & render click shockwaves
      for (let i = waves.length - 1; i >= 0; i--) {
        const sw = waves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.065 + 4.5;
        sw.alpha *= 0.945;
        if (sw.alpha < 0.02 || sw.radius >= sw.maxRadius) {
          waves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(18, 181, 255, ${(sw.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius * 0.84, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(31, 107, 255, ${(sw.alpha * 0.3).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const activeSparks: { x: number; y: number; alpha: number }[] = [];

      // 4. Update & render multi-depth silky Bezier traffic ribbons
      for (const s of streams) {
        const px = s.x * w;
        const py = s.y * h;

        // Multi-harmonic upward growth highway field (sweeps up & right like "Search Up & grow")
        const fieldAngle =
          -Math.PI * 0.32 +
          Math.sin(s.x * 4.2 + time * 0.82 + s.depth * 2.0) * 0.62 +
          Math.cos(s.y * 3.8 - time * 0.64 + s.phase * 0.2) * 0.44;

        let vx = Math.cos(fieldAngle) * s.speed * 1.7;
        let vy = Math.sin(fieldAngle) * s.speed * 1.7;

        // Magnetic swirl around cursor
        if (mouse.active) {
          const dx = mxPx - px;
          const dy = myPx - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 290 && dist > 1) {
            const pull = (1 - dist / 290) * 0.0036 * s.depth;
            vx += (-dy / dist) * pull + (dx / dist) * pull * 0.22;
            vy += (dx / dist) * pull + (dy / dist) * pull * 0.22;
          }
        }

        // Push streams radially along active click shockwaves
        for (const sw of waves) {
          const dx = px - sw.x;
          const dy = py - sw.y;
          const dist = Math.hypot(dx, dy);
          const ringDiff = Math.abs(dist - sw.radius);
          if (ringDiff < 55 && dist > 1) {
            const push = (1 - ringDiff / 55) * 0.0045 * sw.alpha;
            vx += (dx / dist) * push;
            vy += (dy / dist) * push;
          }
        }

        let nx = s.x + vx;
        let ny = s.y + vy;
        let wrapped = false;

        if (nx > 1.05) {
          nx = -0.05;
          wrapped = true;
        } else if (nx < -0.05) {
          nx = 1.05;
          wrapped = true;
        }
        if (ny < -0.05) {
          ny = 1.05;
          wrapped = true;
        } else if (ny > 1.05) {
          ny = -0.05;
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
        if (s.trail.length < 3) continue;

        const edge =
          Math.sin(Math.min(1, Math.max(0, s.x)) * Math.PI) *
          Math.sin(Math.min(1, Math.max(0, s.y)) * Math.PI);
        // Slightly soften right behind center headline so text contrast stays ultra-crisp
        const cxDist = Math.hypot((s.x - 0.5) * 1.4, (s.y - 0.44) * 1.6);
        const centerSoft = 0.55 + 0.45 * Math.min(1, cxDist / 0.55);
        const alpha = edge * centerSoft * (0.24 + s.depth * 0.56);
        if (alpha <= 0.025) continue;

        const head = s.trail[s.trail.length - 1];
        const tail = s.trail[0];
        const hx = head.x * w;
        const hy = head.y * h;
        const tx = tail.x * w;
        const ty = tail.y * h;

        const rgb =
          s.hue === "sky"
            ? "18, 181, 255"
            : s.hue === "cyan"
              ? "14, 165, 233"
              : s.hue === "royal"
                ? "37, 99, 235"
                : "31, 107, 255";

        // Build smooth quadratic Bezier path through trail points
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        for (let k = 1; k < s.trail.length - 1; k++) {
          const xc = ((s.trail[k].x + s.trail[k + 1].x) * 0.5) * w;
          const yc = ((s.trail[k].y + s.trail[k + 1].y) * 0.5) * h;
          ctx.quadraticCurveTo(s.trail[k].x * w, s.trail[k].y * h, xc, yc);
        }
        ctx.lineTo(hx, hy);

        // Pass A: Soft luminous outer bloom for foreground ribbons
        if (s.depth > 0.6) {
          ctx.strokeStyle = `rgba(18, 181, 255, ${(alpha * 0.16).toFixed(3)})`;
          ctx.lineWidth = s.width * 3.4;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();
        }

        // Pass B: Crisp gradient core filament
        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.45, `rgba(${rgb}, ${(alpha * 0.6).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, ${Math.min(1, alpha * 1.15).toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();

        // Luminous conversion spark head
        if (s.hasSpark) {
          activeSparks.push({ x: hx, y: hy, alpha });

          ctx.beginPath();
          ctx.arc(hx, hy, s.width * 3.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(18, 181, 255, ${(alpha * 0.24).toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(hx, hy, s.width * 1.15, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, alpha * 1.35).toFixed(3)})`;
          ctx.fill();

          // Tiny bright white specular pinpoint
          ctx.beginPath();
          ctx.arc(hx, hy, Math.max(0.9, s.width * 0.45), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`;
          ctx.fill();
        }
      }

      // 5. Electric synapse arcs connecting nearby foreground conversion sparks
      const maxLinkSq = w < 768 ? 5600 : 11000;
      ctx.lineWidth = 1;
      for (let i = 0; i < activeSparks.length; i++) {
        const a = activeSparks[i];
        for (let j = i + 1; j < activeSparks.length; j++) {
          const b = activeSparks[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxLinkSq) {
            const linkA = (1 - dSq / maxLinkSq) * Math.min(a.alpha, b.alpha) * 0.42;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(31, 107, 255, ${linkA.toFixed(3)})`;
            ctx.stroke();
          }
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
      window.removeEventListener("click", onClick);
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
