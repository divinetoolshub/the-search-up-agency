import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight, AtSign, Star } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";
import { Reveal, Words } from "./Reveal";
import { useInView } from "../lib/hooks";
import Shape, { type ShapeKind } from "./Shape";
import Logo from "./Logo";

const INSTAGRAM_URL =
  "https://www.instagram.com/the.searchup?hvrq=MTZrMnh4endyMHRvMw%3D%3D&utm_source=qr";

const socials = [
  { i: <FacebookIcon size={18} />, l: "Facebook", href: "#top", external: false },
  { i: <InstagramIcon size={18} />, l: "Instagram", href: INSTAGRAM_URL, external: true },
  { i: <AtSign size={18} />, l: "Email", href: "mailto:hello@thesearchup.com", external: false },
  { i: <LinkedinIcon size={18} />, l: "LinkedIn", href: "#top", external: false },
  { i: <YoutubeIcon size={18} />, l: "YouTube", href: "#top", external: false },
  { i: <Star size={18} fill="currentColor" />, l: "Reviews", href: "#stories", external: false },
];

const pile: { k: ShapeKind | "disc"; c: string; s: number; x: number; r: number }[] = [
  { k: "hex", c: "#10b981", s: 70, x: 1, r: 0 },
  { k: "tri", c: "#0a1a3c", s: 62, x: 6, r: 14 },
  { k: "ring", c: "#0a1a3c", s: 56, x: 13, r: 0 },
  { k: "circle", c: "#f43f7a", s: 56, x: 19, r: 0 },
  { k: "square", c: "#f43f7a", s: 52, x: 25, r: 8 },
  { k: "circle", c: "#7c3aed", s: 78, x: 31, r: 0 },
  { k: "circle", c: "#ff7a3d", s: 74, x: 40, r: 0 },
  { k: "star", c: "#ffd23f", s: 56, x: 47, r: 0 },
  { k: "circle", c: "#1f6bff", s: 66, x: 54, r: 0 },
  { k: "tri", c: "#1f6bff", s: 60, x: 61, r: 90 },
  { k: "circle", c: "#12b5ff", s: 70, x: 68, r: 0 },
  { k: "star", c: "#ff7a3d", s: 52, x: 75, r: 12 },
  { k: "circle", c: "#ff7a3d", s: 60, x: 82, r: 0 },
  { k: "hex", c: "#7c3aed", s: 58, x: 89, r: 0 },
  { k: "circle", c: "#ffd23f", s: 48, x: 95, r: 0 },
];

const kindCls: Record<string, string> = {
  circle: "rounded-full",
  square: "rounded-[22%]",
  tri: "clip-tri",
  star: "clip-star",
  hex: "clip-hex",
  ring: "rounded-full border-[8px]",
};

const PARTICLE_COLORS = ["#1f6bff", "#12b5ff", "#f43f7a", "#ff7a3d", "#10b981", "#7c3aed", "#ffd23f"];

const footerServiceLinks = [
  { label: "SEO & Map Pack", path: "/services/seo" },
  { label: "Paid Ads", path: "/services/paid-ads" },
  { label: "Social Media", path: "/services/social-media" },
  { label: "Content Marketing", path: "/services/content" },
  { label: "Web Design", path: "/services/web-design" },
  { label: "Branding", path: "/services/branding" },
];

const footerCompanyLinks = [
  { label: "About Us", path: "/about" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Pricing Plans", path: "/pricing" },
  { label: "Free Audit", path: "/contact" },
];

export default function Footer({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordWrapRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shapeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, nx: 0, ny: 0, active: false });

  const word = "The Search Up.";

  // Zero-React-re-render physics engine: drives particles + wordmark 3D tilt + per-letter magnetism + bottom shapes at 60/120fps
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let isVisible = false;
    let letterCenters: { x: number; y: number }[] = [];

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: "160px 0px" },
    );
    io.observe(stage);

    interface Particle {
      x: number;
      y: number;
      ox: number;
      oy: number;
      vx: number;
      vy: number;
      r: number;
      color: string;
      phase: number;
    }

    let particles: Particle[] = [];

    const cacheLetterCenters = () => {
      const stageRect = stage.getBoundingClientRect();
      letterCenters = letterRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0 };
        const r = el.getBoundingClientRect();
        return {
          x: r.left - stageRect.left + r.width * 0.5,
          y: r.top - stageRect.top + r.height * 0.5,
        };
      });
    };

    const initParticles = () => {
      const count = w < 640 ? 28 : 56;
      particles = Array.from({ length: count }, (_, i) => {
        const px = Math.random() * w;
        const py = Math.random() * h;
        return {
          x: px,
          y: py,
          ox: px,
          oy: py,
          vx: 0,
          vy: 0,
          r: 2.5 + (i % 5) * 1.1,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = stage.clientWidth;
      h = stage.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
      cacheLetterCenters();
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let smoothNx = 0;
    let smoothNy = 0;

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!isVisible) return;

      ctx.clearRect(0, 0, w, h);
      const ptr = pointerRef.current;

      // Smoothly interpolate wordmark 3D tilt
      const targetNx = ptr.active ? ptr.nx : 0;
      const targetNy = ptr.active ? ptr.ny : 0;
      smoothNx += (targetNx - smoothNx) * 0.12;
      smoothNy += (targetNy - smoothNy) * 0.12;

      if (wordWrapRef.current) {
        wordWrapRef.current.style.transform = `perspective(1100px) rotateX(${(-smoothNy * 5.5).toFixed(2)}deg) rotateY(${(smoothNx * 6.5).toFixed(2)}deg) translate3d(${(smoothNx * 14).toFixed(1)}px, ${(smoothNy * 8).toFixed(1)}px, 0)`;
      }

      // Per-letter magnetic motion (direct DOM transform, zero React re-renders)
      const lRadius = 210;
      for (let i = 0; i < letterRefs.current.length; i++) {
        const el = letterRefs.current[i];
        const center = letterCenters[i];
        if (!el || !center) continue;
        if (ptr.active) {
          const dx = center.x - ptr.x;
          const dy = center.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < lRadius) {
            const s = Math.pow(1 - dist / lRadius, 1.45);
            const px = (dx / (dist || 1)) * s * 16;
            const py = -s * 24 + (dy / (dist || 1)) * s * 9;
            const rot = (dx / lRadius) * s * 13;
            const sc = 1 + s * 0.13;
            el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
            continue;
          }
        }
        el.style.transform = "translate3d(0,0,0) rotate(0deg) scale(1)";
      }

      // Bottom shapes magnetic bounce
      for (let i = 0; i < pile.length; i++) {
        const el = shapeRefs.current[i];
        if (!el) continue;
        const s = pile[i];
        if (ptr.active) {
          const shapeX = (s.x / 100) * w + s.s * 0.5;
          const shapeY = h - s.s * 0.4;
          const dx = shapeX - ptr.x;
          const dy = shapeY - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const f = Math.pow(1 - dist / 220, 1.4);
            const sx = (dx / (dist || 1)) * f * 26;
            const sy = -f * 24;
            const srot = s.r + (dx > 0 ? 1 : -1) * f * 22;
            el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) rotate(${srot.toFixed(1)}deg)`;
            continue;
          }
        }
        el.style.transform = `translate3d(0,0,0) rotate(${s.r}deg)`;
      }

      // Cursor aura
      if (ptr.active) {
        const g = ctx.createRadialGradient(ptr.x, ptr.y, 4, ptr.x, ptr.y, 180);
        g.addColorStop(0, "rgba(31, 107, 255, 0.13)");
        g.addColorStop(0.5, "rgba(18, 181, 255, 0.05)");
        g.addColorStop(1, "rgba(18, 181, 255, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const radius = 165;
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const targetX = pt.ox + Math.sin(t * 0.0009 + pt.phase) * 16;
        const targetY = pt.oy + Math.cos(t * 0.0008 + pt.phase * 1.3) * 13;

        pt.vx += (targetX - pt.x) * 0.025;
        pt.vy += (targetY - pt.y) * 0.025;

        if (ptr.active) {
          const dx = pt.x - ptr.x;
          const dy = pt.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * 3.6;
            const nx = dx / dist;
            const ny = dy / dist;
            pt.vx += nx * force - ny * force * 0.35;
            pt.vy += ny * force + nx * force * 0.35;
          }
        }

        pt.vx *= 0.86;
        pt.vy *= 0.86;
        pt.x += pt.vx;
        pt.y += pt.vy;

        if (ptr.active) {
          const dCursor = Math.hypot(pt.x - ptr.x, pt.y - ptr.y);
          if (dCursor < 145) {
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(ptr.x, ptr.y);
            ctx.strokeStyle = `rgba(31, 107, 255, ${(1 - dCursor / 145) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = 0.68;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = {
      x,
      y,
      nx: (x / rect.width - 0.5) * 2,
      ny: (y / rect.height - 0.5) * 2,
      active: true,
    };
  };

  const handleStageLeave = () => {
    pointerRef.current = { x: -9999, y: -9999, nx: 0, ny: 0, active: false };
  };

  const go = (path: string) => {
    if (onNavigate) onNavigate(path);
  };

  let globalCharIdx = 0;

  return (
    <footer id="contact" className="relative overflow-hidden bg-white">
      {/* CTA */}
      <div className="px-4 pt-24 sm:px-8">
        <div className="relative mx-auto max-w-[1300px] overflow-hidden rounded-[2.5rem] bg-navy px-6 py-16 text-center text-white sm:px-14 sm:py-24">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand/45 blur-[80px]" />
          <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-sky/35 blur-[80px]" />
          <Reveal variant="blur" className="relative font-mono text-xs uppercase tracking-[0.3em] text-sky">
            Let's talk growth
          </Reveal>
          <Words
            text={"Ready to *Search_Up?"}
            accentClass="text-sky"
            className="relative mt-4 text-[clamp(2.6rem,7vw,6.4rem)] font-black leading-[0.98] tracking-[-0.045em]"
          />
          <Reveal delay={260} className="relative mx-auto mt-6 max-w-xl text-lg text-white/65">
            <p>Get a free 30-minute audit of your website, ads and search presence. No pitch deck — just a clear plan.</p>
          </Reveal>
          <Reveal delay={380} className="relative mt-10 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => go("/contact")}
              className="group inline-flex items-center gap-3 rounded-full bg-sky py-2 pl-8 pr-2 text-lg font-bold text-navy transition hover:-translate-y-1 hover:bg-white"
            >
              Book my free audit
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-sky transition group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
            </button>
          </Reveal>
        </div>
      </div>

      {/* links + socials */}
      <div className="mx-auto mt-20 grid max-w-[1300px] gap-12 px-4 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <Reveal>
          <button type="button" onClick={() => go("/")} aria-label="Home">
            <Logo className="h-14" />
          </button>
          <p className="mt-5 max-w-xs text-navy/60">
            Search, social, ads, content, web and brand — one team, one plan, one monthly report.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-navy/45">Services</div>
          <ul className="mt-4 space-y-2.5">
            {footerServiceLinks.map((x) => (
              <li key={x.path}>
                <a
                  href={x.path}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                      e.preventDefault();
                      go(x.path);
                    }
                  }}
                  className="font-semibold text-navy/80 transition hover:text-brand"
                >
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200}>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-navy/45">Company</div>
          <ul className="mt-4 space-y-2.5">
            {footerCompanyLinks.map((x) => (
              <li key={x.path}>
                <a
                  href={x.path}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                      e.preventDefault();
                      go(x.path);
                    }
                  }}
                  className="font-semibold text-navy/80 transition hover:text-brand"
                >
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={300}>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-navy/45">Contact</div>
          <ul className="mt-4 space-y-2.5">
            <li className="font-semibold text-navy/80">
              <a href="mailto:hello@thesearchup.com" className="hover:text-brand">hello@thesearchup.com</a>
            </li>
            <li className="font-semibold text-navy/80">
              <a href="tel:+12409421284" className="hover:text-brand">+1 (240) 942-1284</a>
            </li>
            <li className="font-semibold text-navy/80">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                @the.searchup
              </a>
            </li>
            <li className="font-semibold text-navy/80">Mon–Fri · 9–6</li>
          </ul>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1300px] flex-wrap gap-3 px-4 sm:px-8">
        {socials.map((s, i) => (
          <Reveal key={s.l} variant="scale" delay={i * 60}>
            <a
              href={s.href}
              target={s.external ? "_blank" : undefined}
              rel={s.external ? "noopener noreferrer" : undefined}
              aria-label={s.l}
              className="grid h-14 w-14 place-items-center rounded-full bg-mist transition hover:-translate-y-1.5 hover:bg-brand hover:text-white"
            >
              {s.i}
            </a>
          </Reveal>
        ))}
      </div>

      {/* Interactive Cursor-Reactive Stage */}
      <div
        ref={(node) => {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
          stageRef.current = node;
        }}
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        className={`relative mt-16 overflow-hidden px-4 pb-44 pt-10 text-center sm:px-8 ${inView ? "in" : ""}`}
      >
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        <Shape kind="square" color="#ffd23f" size={44} className="left-[18%] top-[6%] hidden sm:block" rotate={14} />
        <Shape kind="tri" color="#10b981" size={44} className="left-[34%] top-[-2%] hidden sm:block" slow />
        <Shape kind="circle" color="#1f6bff" size={36} className="right-[12%] top-[26%] hidden sm:block" />

        <div ref={wordWrapRef} className="relative z-10 will-change-transform">
          <h2
            className="relative select-none text-[clamp(3.2rem,12.4vw,12rem)] font-black leading-[0.9] tracking-[-0.055em]"
            aria-label={word}
          >
            {word.split(" ").map((w, wi) => (
              <span key={wi} className="mr-[0.18em] inline-block whitespace-nowrap">
                {w.split("").map((ch, ci) => {
                  const idx = globalCharIdx++;
                  const delayMs = wi * 320 + ci * 50;
                  return (
                    <span
                      key={ci}
                      ref={(el) => {
                        letterRefs.current[idx] = el;
                      }}
                      className="inline-block transition-transform duration-200 ease-out will-change-transform"
                    >
                      <span className="w-mask">
                        <span
                          className={`w-in ${w.startsWith("Up") ? "text-brand" : "text-navy"}`}
                          style={{ "--d": `${delayMs}ms` } as CSSProperties}
                        >
                          {ch}
                        </span>
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
        </div>

        <p className="relative z-10 mt-8 text-navy/55">
          © {new Date().getFullYear()} <b className="text-navy">The Search Up</b>. All rights reserved.
        </p>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32">
          {pile.map((s, i) => (
            <span
              key={i}
              ref={(el) => {
                shapeRefs.current[i] = el;
              }}
              className="absolute bottom-[-14px] block transition-transform duration-200 ease-out will-change-transform"
              style={{ left: `${s.x}%` }}
            >
              <span
                className={`drop-shape block ${kindCls[s.k]}`}
                style={
                  {
                    width: s.s,
                    height: s.s,
                    background: s.k === "ring" ? "transparent" : s.c,
                    borderColor: s.c,
                    "--r": `${s.r}deg`,
                    "--d": `${260 + i * 75}ms`,
                  } as CSSProperties
                }
              />
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
