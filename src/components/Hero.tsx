import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import Shape from "./Shape";
import { Reveal, Tag, Words } from "./Reveal";
import { useCountUp, useInView } from "../lib/hooks";

function Stat({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const n = useCountUp(value, active, 2200);
  return (
    <div>
      <div className="text-2xl font-extrabold tracking-tight sm:text-5xl">
        {n.toLocaleString()}
        <span className="text-brand">{suffix}</span>
      </div>
      <div className="mt-1 text-xs leading-snug text-navy/55 sm:text-sm">{label}</div>
    </div>
  );
}

const avatars = [
  ["A", "from-sky to-brand"],
  ["M", "from-emerald-400 to-teal-600"],
  ["R", "from-orange-400 to-rose-500"],
  ["S", "from-fuchsia-500 to-purple-600"],
];

export default function Hero() {
  const [statsRef, statsIn] = useInView<HTMLDivElement>(0.4);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-pause background video when Hero scrolls offscreen to keep scrolling 60fps on mobile
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(vid);
    return () => io.disconnect();
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-36">
      {/* Lightweight Marketing & Real-Time Analytics Background Video (blue-graded, faststart, auto-pauses offscreen) */}
      <video
        ref={videoRef}
        src="/hero-marketing.mp4"
        poster="/hero-marketing-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.26] sm:opacity-[0.28]"
      />
      {/* Crisp frosty white-blue veil so navy headline & CTAs remain 100% sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-[#f3f8ff]/68 to-white/95"
      />
      {/* soft background blobs */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-60 h-[32rem] w-[32rem] rounded-full bg-brand/15 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#0a1a3c22 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
        }}
      />

      <Shape kind="hex" color="#10b981" size={64} className="left-[6%] top-[26%] hidden md:block" rotate={12} />
      <Shape kind="tri" color="#ff7a3d" size={54} className="right-[9%] top-[24%] hidden md:block" rotate={-20} slow />
      <Shape kind="circle" color="#1f6bff" size={44} className="right-[14%] top-[62%] hidden md:block" />
      <Shape kind="square" color="#ffd23f" size={52} className="left-[12%] top-[70%] hidden md:block" rotate={24} slow />
      <Shape kind="ring" color="#12b5ff" size={58} className="left-[44%] top-[16%] hidden md:block" />
      <Shape kind="star" color="#f43f7a" size={46} className="right-[30%] top-[78%] hidden md:block" rotate={15} />
      <Shape kind="cross" color="#7c3aed" size={34} className="left-[30%] top-[82%] hidden md:block" slow />

      <div className="relative mx-auto w-full max-w-6xl text-center">
        <Reveal variant="down" className="mb-6 flex justify-center sm:mb-8">
          <Tag>Digital growth agency · SEO · Ads · Web</Tag>
        </Reveal>

        <Words
          as="h1"
          text={"We help brands\n*Search_Up & grow."}
          accentClass="bg-gradient-to-r from-sky to-brand bg-clip-text text-transparent"
          className="text-[clamp(2.35rem,9vw,8.5rem)] font-black leading-[0.98] tracking-[-0.045em]"
        />

        <Reveal delay={500} variant="blur" className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-navy/60 sm:mt-8 sm:text-xl">
          <p>
            Strategy, creative and performance marketing under one roof. We turn searches into customers and customers
            into long-term growth — and show you the numbers every single week.
          </p>
        </Reveal>

        <Reveal delay={700} className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-brand py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-xl shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-navy sm:py-2 sm:pl-7 sm:pr-2 sm:text-base"
          >
            Start growing
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand transition group-hover:rotate-45 sm:h-11 sm:w-11">
              <ArrowUpRight size={19} />
            </span>
          </a>
          <a
            href="#process"
            className="group inline-flex items-center gap-3 rounded-full border border-navy/10 bg-white/70 py-1.5 pl-1.5 pr-6 text-sm font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-navy/30 sm:py-2 sm:pl-2 sm:pr-7 sm:text-base"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-white sm:h-11 sm:w-11">
              <Play size={15} fill="currentColor" />
            </span>
            See how we work
          </a>
        </Reveal>

        <Reveal delay={900} className="mt-10 flex flex-col items-center justify-center gap-3 sm:mt-14 sm:flex-row sm:gap-4">
          <div className="flex -space-x-3">
            {avatars.map(([c, g]) => (
              <span key={c} className={`grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-gradient-to-br ${g} text-xs font-bold text-white sm:h-11 sm:w-11 sm:text-sm`}>
                {c}
              </span>
            ))}
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-navy text-xs font-semibold text-white sm:h-11 sm:w-11">+120</span>
          </div>
          <span className="text-center text-xs text-navy/60 sm:text-left sm:text-sm">
            Trusted by forward-thinking
            <br className="hidden sm:inline" /> brands worldwide
          </span>
        </Reveal>

        <div ref={statsRef} className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-3 border-t border-navy/10 pt-8 sm:mt-20 sm:gap-6 sm:pt-10">
          <Stat value={340} suffix="%" label="Avg. organic growth" active={statsIn} />
          <Stat value={120} suffix="+" label="Brands scaled" active={statsIn} />
          <Stat value={96} suffix="%" label="Client retention" active={statsIn} />
        </div>
      </div>

      <a href="#services" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-navy/40 sm:flex">
        Scroll
        <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-navy/20 pt-2">
          <ArrowDown size={12} className="animate-bounce" />
        </span>
      </a>
    </section>
  );
}
