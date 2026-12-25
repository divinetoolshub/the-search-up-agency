import { useMemo } from "react";
import { Reveal, Tag, Words } from "./Reveal";
import { clamp, easeOut, stickyProgress, useScrollValue } from "../lib/hooks";
import { cn } from "../utils/cn";

const steps = [
  { n: "01", t: "Audit", w: "Week 1", d: "We study your site, ads and competitors and find the fastest wins." },
  { n: "02", t: "Launch", w: "Week 2–3", d: "Campaigns, content and fixes go live." },
  { n: "03", t: "Optimise", w: "Month 2", d: "We test creatives, keywords and pages every week." },
  { n: "04", t: "Scale", w: "Month 3+", d: "We put more budget and content behind what works." },
];

const layers = [
  { label: "Reach", target: 1284295 },
  { label: "Clicks", target: 47202 },
  { label: "Leads", target: 3860 },
  { label: "Clients", target: 425 },
];
const widths = [100, 82, 65, 51, 40];

// deterministic pseudo-random dots
const dots = Array.from({ length: 4 }, (_, l) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = Math.sin((l + 1) * 91.7 + i * 12.9898) * 43758.5453;
    const b = Math.sin((l + 1) * 37.1 + i * 78.233) * 12345.6789;
    return { x: (a - Math.floor(a)) * 90 + 5, y: (b - Math.floor(b)) * 80 + 10, s: 2 + ((i * 7) % 4) };
  }),
);

export default function Funnel() {
  const [ref, p] = useScrollValue<HTMLElement>((r, vh) => {
    if (window.innerWidth >= 1024) return stickyProgress(r, vh);
    return clamp((vh * 0.85 - r.top) / (r.height * 0.85));
  });
  const stage = clamp(p * 1.08) * 4; // 0..4
  const active = Math.min(3, Math.floor(stage));

  const layerState = useMemo(
    () => layers.map((_, i) => easeOut(clamp(stage - i))),
    [stage],
  );

  return (
    <section id="process" ref={ref} className="relative bg-mist lg:h-[340vh]">
      <div className="px-4 py-24 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:py-0">
        <div className="mx-auto grid w-full max-w-[1300px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* left */}
          <div>
            <Reveal variant="left"><Tag>(02) How we work</Tag></Reveal>
            <Words
              text={"From attention\nto *clients."}
              className="mt-6 text-[clamp(2.6rem,5.6vw,5.2rem)] font-black leading-[0.98] tracking-[-0.04em]"
              accentClass="rounded-2xl bg-brand px-3 text-white"
            />
            <Reveal delay={300}>
              <p className="mt-6 max-w-md text-lg text-navy/60">
                Every retainer runs the same four steps. You see the funnel fill in your report every week.
              </p>
            </Reveal>

            <ol className="mt-10 border-t border-navy/10">
              {steps.map((s, i) => {
                const on = i === active;
                const done = i < active;
                const local = i < active ? 1 : i === active ? clamp(stage - i) : 0;
                return (
                  <li key={s.n} className={cn("relative border-b border-navy/10 py-5 transition-opacity duration-500", on || done ? "opacity-100" : "opacity-50")}>
                    <div className="flex items-start gap-5">
                      <span
                        className={cn(
                          "mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border font-mono text-xs transition-all duration-500",
                          on || done ? "scale-110 border-brand bg-brand text-white" : "border-navy/20 bg-white",
                        )}
                      >
                        {s.n}
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-extrabold tracking-tight">{s.t}</h3>
                          <span className="rounded-md bg-navy/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-navy/60">{s.w}</span>
                        </div>
                        <p className="mt-1.5 text-[15px] text-navy/60">{s.d}</p>
                      </div>
                    </div>
                    <span className="absolute -bottom-px left-0 h-[2px] bg-navy" style={{ width: `${local * 100}%` }} />
                  </li>
                );
              })}
            </ol>
          </div>

          {/* right: funnel */}
          <Reveal variant="right" delay={200} className="relative mx-auto w-full max-w-[640px]">
            <div className="flex flex-col gap-2.5">
              {layers.map((l, i) => {
                const t = layerState[i];
                const x0 = (100 - widths[i]) / 2, x1 = (100 + widths[i]) / 2;
                const y0 = (100 - widths[i + 1]) / 2, y1 = (100 + widths[i + 1]) / 2;
                const clip = `polygon(${x0}% 0, ${x1}% 0, ${y1}% 100%, ${y0}% 100%)`;
                const value = Math.round(l.target * t);
                return (
                  <div key={l.label} className="relative h-[104px] sm:h-[130px]" style={{ clipPath: clip }}>
                    <div className={cn("absolute inset-0 transition-colors duration-500", i === active ? "bg-[#cfe3ff]" : "bg-[#dde5f3]")} />
                    <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand to-sky" style={{ width: `${t * 100}%`, opacity: 0.28 + 0.1 * i }} />
                    {dots[i].map((d, k) => (
                      <span key={k} className="absolute rounded-full bg-navy/20" style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s }} />
                    ))}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="mb-1 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
                        <span className="grid h-4 w-4 place-items-center rounded-full bg-navy text-[8px] text-sky">{String(i + 1).padStart(2, "0")}</span>
                        {l.label}
                      </span>
                      <span className="text-3xl font-black tabular-nums tracking-tight sm:text-5xl">{value.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              className="absolute right-0 top-[63%] hidden items-center gap-2 rounded-full bg-navy px-4 py-2 font-mono text-xs text-white shadow-xl transition-all duration-700 sm:flex"
              style={{ opacity: layerState[2] > 0.6 ? 1 : 0, transform: `translateX(${layerState[2] > 0.6 ? 0 : 30}px)` }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky" /> 11% become clients
            </div>
            <p className="mt-5 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-navy/50">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> A typical client funnel · last 90 days
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
