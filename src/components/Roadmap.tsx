import { Compass, LineChart, PenTool, Rocket, Search, Settings2, TrendingUp, type LucideIcon } from "lucide-react";
import { Words } from "./Reveal";
import { clamp, stickyProgress, useScrollValue } from "../lib/hooks";
import { cn } from "../utils/cn";

type Stage = { t: string; d: string; Icon: LucideIcon; tags: LucideIcon[]; hue: string; soft: string };

const stages: Stage[] = [
  { t: "Discovery & Audit", d: "We dig into your market, data and competitors to find where the biggest opportunities hide.", Icon: Search, tags: [Search, LineChart], hue: "#1f6bff", soft: "#e4edff" },
  { t: "Strategy & Planning", d: "A clear 90-day plan: goals, channels, budget and the KPIs we'll be held to.", Icon: Compass, tags: [Compass, TrendingUp], hue: "#0ea5e9", soft: "#e0f4ff" },
  { t: "Creative & Content", d: "Messaging, visuals and content designed to stop the scroll and earn the click.", Icon: PenTool, tags: [PenTool, Search], hue: "#12b5ff", soft: "#e0f6ff" },
  { t: "Build & Setup", d: "Tracking, landing pages and campaigns built cleanly — shipped in small, visible increments.", Icon: Settings2, tags: [Settings2, LineChart], hue: "#2563eb", soft: "#e5eeff" },
  { t: "Launch", d: "Everything goes live with monitoring in place from the very first impression.", Icon: Rocket, tags: [Rocket, TrendingUp], hue: "#0284c7", soft: "#e0f2fe" },
  { t: "Optimise & Test", d: "Weekly experiments on creatives, keywords and pages to lower cost and lift conversion.", Icon: LineChart, tags: [LineChart, Settings2], hue: "#10b981", soft: "#dcf7ee" },
  { t: "Scale & Report", d: "We double down on winners and send transparent reports you can actually read.", Icon: TrendingUp, tags: [TrendingUp, Rocket], hue: "#1f6bff", soft: "#e4edff" },
];

export default function Roadmap() {
  const [ref, p] = useScrollValue<HTMLElement>(stickyProgress);
  const n = stages.length;
  const idx = Math.min(n - 1, Math.floor(p * n * 0.999));
  const s = stages[idx];
  const nodeTop = 22 + clamp(p) * 56;

  return (
    <section id="roadmap" ref={ref} className="relative h-[340vh] bg-white lg:h-[580vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-4 pb-16 pt-20 sm:px-8 lg:pb-0">
        <div className="text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-navy/45 sm:text-xs sm:tracking-[0.3em]">
            Our engineering lifecycle
          </div>
          <Words
            text={"A roadmap to *Search_Up"}
            className="mt-2.5 text-[clamp(1.85rem,5vw,4.4rem)] font-black leading-[1.02] tracking-[-0.04em] sm:mt-3"
            accentClass="bg-gradient-to-r from-brand via-sky to-[#0284c7] bg-clip-text text-transparent"
          />
        </div>

        <div className="mx-auto mt-6 grid w-full max-w-6xl min-w-0 flex-none items-center gap-5 lg:mt-12 lg:grid-cols-[1fr_88px_1fr] lg:gap-6">
          {/* Stage counter + progress pills (stacked cleanly on mobile so nothing overflows) */}
          <div className="flex flex-col items-center gap-3 lg:items-end lg:justify-self-end lg:gap-6">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span
                key={idx}
                className="card-in text-6xl font-black leading-none tracking-[-0.06em] sm:text-7xl lg:text-[9rem]"
                style={{ color: s.hue }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-xl font-bold text-navy/30 sm:text-2xl">/ {String(n).padStart(2, "0")}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {stages.map((x, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === idx ? "w-8 sm:w-12" : "w-4 sm:w-6",
                  )}
                  style={{ background: i <= idx ? x.hue : "#e6eaf2", opacity: i === idx ? 1 : i < idx ? 0.45 : 1 }}
                />
              ))}
            </div>
          </div>

          {/* Desktop vertical timeline */}
          <div className="relative hidden h-[46vh] justify-self-center lg:block">
            <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-navy/10" />
            <div
              className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full"
              style={{ height: `${nodeTop}%`, background: "linear-gradient(#1f6bff,#12b5ff,#0ea5e9,#10b981)" }}
            />
            <div
              className="absolute left-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-2xl transition-colors duration-500"
              style={{ top: `${nodeTop}%`, background: s.hue, boxShadow: `0 18px 40px -8px ${s.hue}88` }}
            >
              <span className="absolute inset-0 rounded-full" style={{ background: s.hue, animation: "pulse-ring 2s ease-out infinite" }} />
              <s.Icon key={idx} className="card-in relative" size={28} />
            </div>
          </div>

          {/* Stage card (full width inside container on mobile, zero right-edge clipping) */}
          <div className="relative w-full min-w-0 lg:h-[46vh]">
            <div
              key={idx}
              className="card-in w-full rounded-3xl border bg-white p-5 shadow-xl shadow-navy/10 sm:p-8 lg:absolute lg:inset-x-0 lg:-translate-y-1/2 lg:p-9 lg:shadow-2xl"
              style={{ borderColor: `${s.hue}44`, top: `${nodeTop}%` }}
            >
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm" style={{ color: s.hue }}>
                Stage {String(idx + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 text-2xl font-black tracking-tight sm:mt-3 sm:text-4xl">{s.t}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy/65 sm:mt-3 sm:text-base">{s.d}</p>
              <div className="mt-5 flex gap-2.5 sm:mt-6 sm:gap-3">
                {s.tags.map((T, i) => (
                  <span key={i} className="grid h-10 w-10 place-items-center rounded-xl sm:h-12 sm:w-12" style={{ background: s.soft, color: s.hue }}>
                    <T size={18} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
