import { Compass, LineChart, PenTool, Rocket, Search, Settings2, TrendingUp, type LucideIcon } from "lucide-react";
import { Words } from "./Reveal";
import { clamp, stickyProgress, useScrollValue } from "../lib/hooks";
import { cn } from "../utils/cn";

type Stage = { t: string; d: string; Icon: LucideIcon; tags: LucideIcon[]; hue: string; soft: string };

const stages: Stage[] = [
  { t: "Discovery & Audit", d: "We dig into your market, data and competitors to find where the biggest opportunities hide.", Icon: Search, tags: [Search, LineChart], hue: "#f43f7a", soft: "#fde7ee" },
  { t: "Strategy & Planning", d: "A clear 90-day plan: goals, channels, budget and the KPIs we'll be held to.", Icon: Compass, tags: [Compass, TrendingUp], hue: "#ff7a3d", soft: "#ffeadf" },
  { t: "Creative & Content", d: "Messaging, visuals and content designed to stop the scroll and earn the click.", Icon: PenTool, tags: [PenTool, Search], hue: "#12b5ff", soft: "#e0f4ff" },
  { t: "Build & Setup", d: "Tracking, landing pages and campaigns built cleanly — shipped in small, visible increments.", Icon: Settings2, tags: [Settings2, LineChart], hue: "#1f6bff", soft: "#e4edff" },
  { t: "Launch", d: "Everything goes live with monitoring in place from the very first impression.", Icon: Rocket, tags: [Rocket, TrendingUp], hue: "#7c3aed", soft: "#efe6ff" },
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
    <section id="roadmap" ref={ref} className="relative bg-white" style={{ height: `${n * 75 + 100}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-4 pt-20 sm:px-8">
        <div className="text-center">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-navy/45">Our engineering lifecycle</div>
          <Words
            text={"A roadmap to *Search_Up"}
            className="mt-3 text-[clamp(2rem,5vw,4.4rem)] font-black leading-none tracking-[-0.04em]"
            accentClass="bg-gradient-to-r from-[#f43f7a] via-[#ff7a3d] to-[#1f6bff] bg-clip-text text-transparent"
          />
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-6xl flex-none items-center gap-6 lg:mt-12 lg:grid-cols-[1fr_88px_1fr]">
          {/* number */}
          <div className="flex items-end gap-4 lg:flex-col lg:items-end lg:justify-self-end lg:gap-6">
            <div className="flex items-baseline gap-2">
              <span key={idx} className="card-in text-[clamp(4.5rem,13vw,10rem)] font-black leading-none tracking-[-0.06em]" style={{ color: s.hue }}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-2xl font-bold text-navy/30">/ {String(n).padStart(2, "0")}</span>
            </div>
            <div className="mb-3 flex gap-2 lg:mb-0">
              {stages.map((x, i) => (
                <span
                  key={i}
                  className={cn("h-1.5 rounded-full transition-all duration-500", i === idx ? "w-12" : "w-6")}
                  style={{ background: i <= idx ? x.hue : "#e6eaf2", opacity: i === idx ? 1 : i < idx ? 0.45 : 1 }}
                />
              ))}
            </div>
          </div>

          {/* line */}
          <div className="relative hidden h-[46vh] justify-self-center lg:block">
            <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-navy/10" />
            <div
              className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full"
              style={{ height: `${nodeTop}%`, background: "linear-gradient(#f43f7a,#ff7a3d,#12b5ff,#7c3aed)" }}
            />
            <div
              className="absolute left-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-2xl transition-colors duration-500"
              style={{ top: `${nodeTop}%`, background: s.hue, boxShadow: `0 18px 40px -8px ${s.hue}88` }}
            >
              <span className="absolute inset-0 rounded-full" style={{ background: s.hue, animation: "pulse-ring 2s ease-out infinite" }} />
              <s.Icon key={idx} className="card-in relative" size={28} />
            </div>
          </div>

          {/* card */}
          <div className="relative lg:h-[46vh]">
            <div
              key={idx}
              className="card-in rounded-3xl border bg-white p-7 shadow-2xl shadow-navy/10 sm:p-9 lg:absolute lg:inset-x-0 lg:-translate-y-1/2"
              style={{ borderColor: `${s.hue}44`, top: `${nodeTop}%` }}
            >
              <div className="font-mono text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: s.hue }}>
                Stage {String(idx + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{s.t}</h3>
              <p className="mt-3 text-navy/60">{s.d}</p>
              <div className="mt-6 flex gap-3">
                {s.tags.map((T, i) => (
                  <span key={i} className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: s.soft, color: s.hue }}>
                    <T size={20} />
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
