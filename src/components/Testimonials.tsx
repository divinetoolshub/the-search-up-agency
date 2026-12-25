import { useRef, useState } from "react";
import { Play, Quote, Star, Video, X, CheckCircle2 } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { clamp, useDirectScroll, viewProgress } from "../lib/hooks";
import { cn } from "../utils/cn";

const written = [
  {
    q: "Our organic traffic tripled in five months. Every report was clear, honest and tied directly to revenue.",
    n: "Elena Rodriguez",
    r: "Director of Product",
    metric: "3.1x Organic Traffic",
    c: "from-brand to-sky",
  },
  {
    q: "They rebuilt our site and our rankings jumped to page one for every money keyword we cared about.",
    n: "Daniel Okafor",
    r: "Founder, Brightline",
    metric: "#1 Money Keywords",
    c: "from-[#0a1a3c] to-brand",
  },
  {
    q: "Paid ads finally make sense. We cut cost per lead by 41% and doubled qualified volume in two months.",
    n: "Priya Nair",
    r: "CMO, Kova Health",
    metric: "-41% Cost Per Lead",
    c: "from-emerald-500 to-teal-600",
  },
  {
    q: "Scaling our campaigns was seamless. We handled a 500% traffic increase without a drop in conversion rate.",
    n: "Tom Becker",
    r: "Head of Growth",
    metric: "500% Traffic Scale",
    c: "from-[#1d4ed8] to-sky",
  },
  {
    q: "The team feels like part of ours. Fast Slack replies, sharp ideas and results we can show the board.",
    n: "Sofia Alvarez",
    r: "COO, Northwind",
    metric: "4.9★ Partner Score",
    c: "from-brand to-[#6366f1]",
  },
];

const videoStories = [
  {
    q: "Their SEO plan paid for itself in the first quarter alone — and kept compounding every month after.",
    n: "Amara Boateng",
    r: "VP Operations, Atlas",
    i: "AB",
    result: "+248% Pipeline in Q1",
  },
  {
    q: "From zero inbound leads to a full sales calendar in 90 days. Completely transparent reporting.",
    n: "Julian Park",
    r: "Marketing Lead, Orbit",
    i: "JP",
    result: "420+ Qualified Leads",
  },
  {
    q: "Best agency partner we've had — fast weekly shipping and zero vanity-metric fluff.",
    n: "Marta Silva",
    r: "CEO, Verde Foods",
    i: "MS",
    result: "5.4x Blended ROAS",
  },
  {
    q: "The new brand identity and 98-PageSpeed website completely transformed how enterprise buyers see us.",
    n: "Chris Dalton",
    r: "Founder, Pixelcraft",
    i: "CD",
    result: "+64% Conversion Lift",
  },
];

/** Zero-React-re-render Opposing Horizontal Parallax Testimonials */
export default function Testimonials() {
  const lane1Ref = useRef<HTMLDivElement>(null);
  const lane2Ref = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<(typeof videoStories)[number] | null>(null);

  const sectionRef = useDirectScroll<HTMLElement>(
    viewProgress,
    (p) => {
      const delta = clamp(p, 0, 1) - 0.5;
      if (lane1Ref.current) {
        lane1Ref.current.style.transform = `translate3d(${(delta * -260).toFixed(1)}px, 0, 0)`;
      }
      if (lane2Ref.current) {
        lane2Ref.current.style.transform = `translate3d(${(delta * 240 - 180).toFixed(1)}px, 0, 0)`;
      }
    },
    0.16,
  );

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f3f7ff] to-white py-28"
    >
      {/* Header */}
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-8">
        <Reveal variant="blur">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-brand">
            <Star size={12} fill="currentColor" /> Client Stories · 4.9★ Rated
          </span>
        </Reveal>
        <Words
          text={"In their words,\nand in *their_voices."}
          accentClass="text-brand"
          className="mt-4 text-[clamp(2.2rem,4.8vw,4.2rem)] font-black leading-[1.02] tracking-[-0.04em] text-navy"
        />
      </div>

      {/* Lane 1: Written Reviews */}
      <div className="mt-14 px-4 sm:px-8">
        <div className="mx-auto mb-4 flex max-w-[1300px] items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-navy/55">
            <Quote size={14} className="text-brand" fill="currentColor" /> Written Reviews
          </span>
          <span className="hidden font-mono text-[11px] text-navy/40 sm:inline">
            Verified Trustpilot &amp; Clutch Clients
          </span>
        </div>
      </div>

      <div className="overflow-hidden py-3">
        <div ref={lane1Ref} className="flex w-max gap-6 px-8 will-change-transform">
          {[...written, ...written.slice(0, 2)].map((t, i) => (
            <article
              key={`${t.n}-${i}`}
              className="group relative flex w-[min(84vw,410px)] shrink-0 flex-col rounded-[2rem] border border-navy/8 bg-white p-7 shadow-xl shadow-navy/[0.05] transition-transform duration-300 hover:-translate-y-2 hover:border-brand/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-[10px] font-bold text-brand">
                  {t.metric}
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-navy/80">“{t.q}”</p>

              <div className="mt-6 flex items-center gap-3 border-t border-navy/8 pt-4">
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-bold text-white",
                    t.c,
                  )}
                >
                  {t.n
                    .split(" ")
                    .map((x) => x[0])
                    .join("")}
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-navy">{t.n}</div>
                  <div className="text-xs text-navy/50">{t.r}</div>
                </div>
                <span className="ml-auto font-mono text-xs text-navy/25">
                  {String((i % written.length) + 1).padStart(2, "0")}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lane 2: Video Stories */}
      <div className="mt-10 px-4 sm:px-8">
        <div className="mx-auto mb-4 flex max-w-[1300px] items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-navy/55">
            <Video size={14} className="text-brand" /> Video Stories
          </span>
          <span className="hidden font-mono text-[11px] text-navy/40 sm:inline">
            Click any story to preview highlight
          </span>
        </div>
      </div>

      <div className="overflow-hidden py-3">
        <div ref={lane2Ref} className="flex w-max gap-6 px-8 will-change-transform">
          {[...videoStories, ...videoStories.slice(0, 2)].map((t, i) => (
            <button
              key={`${t.n}-${i}`}
              type="button"
              onClick={() => setActiveVideo(t)}
              className="group relative flex w-[min(84vw,420px)] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#06122e] via-navy to-[#0f2d6e] p-7 text-left text-white shadow-xl shadow-navy/20 transition-transform duration-300 hover:-translate-y-2 hover:border-sky/50"
            >
              <div className="relative flex items-start gap-4">
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-base font-black text-white shadow-lg shadow-brand/30">
                  {t.i}
                </span>
                <p className="text-sm italic leading-relaxed text-white/90">“{t.q}”</p>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="leading-tight">
                  <div className="text-sm font-bold text-white">{t.n}</div>
                  <div className="text-xs text-white/55">{t.r}</div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-sky/35 bg-sky/15 px-3.5 py-1.5 text-xs font-bold text-sky transition group-hover:bg-sky group-hover:text-navy">
                  <Play size={11} fill="currentColor" /> Watch Story
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Video Story Highlight Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="card-in relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#071128] p-7 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky">
                <CheckCircle2 size={12} /> Verified Client Story
              </span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close modal"
                className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-lg font-black">
                {activeVideo.i}
              </span>
              <div>
                <h4 className="text-xl font-black">{activeVideo.n}</h4>
                <div className="text-xs text-white/60">{activeVideo.r}</div>
              </div>
            </div>
            <p className="mt-5 text-base italic leading-relaxed text-white/90">“{activeVideo.q}”</p>
            <div className="mt-5 rounded-2xl border border-sky/25 bg-sky/10 px-4 py-3 font-mono text-xs font-bold text-sky">
              Audited Outcome: {activeVideo.result}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
