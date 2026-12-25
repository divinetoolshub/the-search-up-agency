import { useEffect, useRef } from "react";
import { ArrowUpRight, Search, Megaphone, Layout, Sparkles, BarChart3 } from "lucide-react";
import { stickyProgress, useDirectScroll } from "../lib/hooks";

interface SlideCard {
  num: string;
  tag: string;
  title: string;
  desc: string;
  metric: string;
  metricLabel: string;
  slug: string;
  icon: any;
  gradient: string;
}

const slides: SlideCard[] = [
  {
    num: "01",
    tag: "Organic Dominance",
    title: "Technical SEO & Map Pack #1",
    desc: "We engineer crawlable architectures, localized city hubs, and Google Business Profiles that capture emergency & commercial buyers.",
    metric: "+342%",
    metricLabel: "Avg. Organic Revenue",
    slug: "/services/seo",
    icon: Search,
    gradient: "from-[#0a1f52] via-[#12368a] to-[#1f6bff]",
  },
  {
    num: "02",
    tag: "Paid Acquisition",
    title: "High-ROAS Google, Meta & TikTok Ads",
    desc: "Server-side CAPI tracking, weekly creative testing, and relentless negative-keyword pruning built strictly around your profit margins.",
    metric: "6.2x",
    metricLabel: "Peak Return on Ad Spend",
    slug: "/services/paid-ads",
    icon: Megaphone,
    gradient: "from-[#071940] via-[#0f3478] to-[#0ea5e9]",
  },
  {
    num: "03",
    tag: "Web Engineering",
    title: "98-PageSpeed Conversion Websites",
    desc: "Bespoke React, Next.js & Shopify Plus storefronts engineered with fluid motion, instant loads, and CRO-tested checkout funnels.",
    metric: "+64%",
    metricLabel: "Conversion Rate Lift",
    slug: "/services/web-design",
    icon: Layout,
    gradient: "from-[#09183a] via-[#1b3a80] to-[#38bdf8]",
  },
  {
    num: "04",
    tag: "AI Search / GEO",
    title: "AI Overview & LLM Citation Authority",
    desc: "Structured entity schema and authoritative citations that get your brand recommended by name in ChatGPT, Perplexity & Google AI.",
    metric: "#1",
    metricLabel: "AI Assistant Mentions",
    slug: "/services/content",
    icon: Sparkles,
    gradient: "from-[#061533] via-[#132f73] to-[#2563eb]",
  },
  {
    num: "05",
    tag: "Live Attribution",
    title: "24/7 Real-Time Revenue Dashboards",
    desc: "Zero confusing monthly PDFs. Watch every click, phone call, Map Pack interaction, and closed dollar update live in one dashboard.",
    metric: "98%",
    metricLabel: "Monthly Client Retention",
    slug: "/case-studies",
    icon: BarChart3,
    gradient: "from-[#05112b] via-[#0c2761] to-[#12b5ff]",
  },
];

/**
 * Pure GPU-composited Left-to-Right Horizontal Scroll Showcase.
 * Drives translate3d directly on DOM refs in rAF -> ZERO React re-renders on scroll!
 */
export default function HorizontalShowcase({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const maxTravelRef = useRef(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      maxTravelRef.current = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 96);
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  const sectionRef = useDirectScroll<HTMLElement>(
    stickyProgress,
    (p) => {
      // Smooth left-to-right / right-to-left GPU glide (0 React re-renders!)
      if (trackRef.current) {
        const x = -p * maxTravelRef.current;
        trackRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      }
      if (bgTextRef.current) {
        const bx = (p - 0.5) * 260;
        bgTextRef.current.style.transform = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
      }
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    },
    0.16,
  );

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative bg-[#040b1d] text-white"
      style={{ height: "240vh" }}
    >
      <div
        className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 50% 45%, rgba(31,107,255,0.22), rgba(4,11,29,0) 75%)",
        }}
      >
        {/* Giant Background Watermark Gliding Oppositely */}
        <div
          ref={bgTextRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[clamp(6rem,18vw,17rem)] font-black uppercase leading-none tracking-[-0.05em] text-white/[0.03] select-none will-change-transform"
        >
          STRATEGIC DIGITAL MARKETING · THE SEARCH UP
        </div>

        {/* Section Header */}
        <div className="relative z-10 mx-auto mb-8 flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-4 px-6 sm:px-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-sky/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-sky">
              Growth Architecture
            </span>
            <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.6rem)] font-black leading-[1] tracking-[-0.04em]">
              Scroll through the <span className="text-sky">Search Up Engine.</span>
            </h2>
          </div>

          <div className="hidden items-center gap-3 font-mono text-xs text-white/60 sm:flex">
            <span>Left to Right</span>
            <div className="h-1 w-32 overflow-hidden rounded-full bg-white/15">
              <div
                ref={progressRef}
                className="h-full origin-left bg-gradient-to-r from-brand to-sky will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>

        {/* GPU Horizontal Track */}
        <div className="relative z-10 w-full overflow-visible px-6 sm:px-10">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-6 will-change-transform"
          >
            {slides.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.num}
                  className={`group relative flex w-[min(86vw,470px)] shrink-0 flex-col justify-between overflow-hidden rounded-[2.2rem] border border-white/12 bg-gradient-to-br ${s.gradient} p-7 shadow-2xl transition-transform duration-300 hover:-translate-y-2 sm:p-9`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sky">
                        <Icon size={13} /> {s.tag}
                      </span>
                      <span className="font-mono text-3xl font-black text-white/20">{s.num}</span>
                    </div>

                    <h3 className="mt-6 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                      {s.desc}
                    </p>
                  </div>

                  <div className="mt-8 flex items-end justify-between border-t border-white/15 pt-6">
                    <div>
                      <div className="text-4xl font-black tracking-tight text-white">{s.metric}</div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-sky">
                        {s.metricLabel}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate?.(s.slug)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-navy shadow-lg transition hover:bg-sky"
                    >
                      Explore <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
