import { useState } from "react";
import {
  XCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  Layers,
  BarChart2,
  MessageSquare,
} from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

interface ComparisonRow {
  title: string;
  icon: any;
  traditional: string;
  searchup: string;
  benefit: string;
}

const comparisonData: ComparisonRow[] = [
  {
    title: "Contract & Commitment",
    icon: Shield,
    traditional: "Rigid 12-month lock-in contracts with zero performance accountability.",
    searchup: "Sprint-based month-to-month retainers. We earn your business every 30 days.",
    benefit: "Zero risk & total alignment with your profitability",
  },
  {
    title: "Execution Team",
    icon: Layers,
    traditional: "Sold by agency founders, handed off to junior interns learning on your budget.",
    searchup: "Senior growth pods: dedicated technical SEO lead, CRO designer, and media buyer.",
    benefit: "Direct access to top 1% practitioners from day one",
  },
  {
    title: "Reporting & Attribution",
    icon: BarChart2,
    traditional: "Dense monthly PDF decks packed with vanity impressions and confusing metrics.",
    searchup: "Real-time live attribution dashboard synced directly to your CRM & Shopify revenue.",
    benefit: "Clear clarity on exactly which dollars made money",
  },
  {
    title: "Speed of Experimentation",
    icon: Clock,
    traditional: "Slow quarterly updates. Weeks of bureaucracy just to change one ad copy or meta tag.",
    searchup: "High-cadence weekly sprint shipping: 4-6 new creative, landing page, and keyword tests weekly.",
    benefit: "Faster compound learnings and faster revenue scaling",
  },
  {
    title: "Communication",
    icon: MessageSquare,
    traditional: "Formal email tickets with 48-hour response times and account manager delays.",
    searchup: "Private shared Slack channel with your pod. Instant answers and async Loom updates.",
    benefit: "Feels like an in-house elite growth department",
  },
];

export default function AgencyComparison() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="comparison"
      className="relative overflow-hidden bg-[#050d22] px-4 py-28 text-white sm:px-8"
    >
      {/* Zero-cost radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(31,107,255,0.16), transparent 72%)" }}
      />

      <div className="relative mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-sky/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-sky backdrop-blur-md">
              <Sparkles size={14} className="text-sky" />
              The SearchUp Advantage
            </span>
          </Reveal>

          <Words
            text={"Why growth leaders\nswitch to The SearchUp."}
            className="mt-5 text-[clamp(2.4rem,5.2vw,4.5rem)] font-black leading-[1] tracking-[-0.04em]"
            accentClass="text-sky"
          />

          <Reveal delay={200}>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
              The traditional agency model is broken. We engineered our agency around speed, transparency, and quantifiable revenue.
            </p>
          </Reveal>
        </div>

        {/* Comparison Table / Matrix */}
        <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy/50 shadow-2xl backdrop-blur-xl sm:mt-16 sm:rounded-[2.5rem]">
          {/* Table Header (desktop only) */}
          <div className="hidden border-b border-white/10 bg-white/5 px-8 py-5 text-sm font-bold sm:grid sm:grid-cols-12">
            <div className="font-mono text-xs uppercase tracking-widest text-white/50 sm:col-span-4">
              Capability &amp; Operations
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-red-400/80 sm:col-span-4">
              Traditional Agencies
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-sky sm:col-span-4">
              The SearchUp Model
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-white/5">
            {comparisonData.map((row, idx) => {
              const isHovered = hoveredIdx === idx;
              const Icon = row.icon;

              return (
                <div
                  key={row.title}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={cn(
                    "grid grid-cols-1 gap-4 p-6 transition-all duration-300 sm:grid-cols-12 sm:gap-6 sm:p-8",
                    isHovered ? "bg-white/[0.04]" : "hover:bg-white/[0.02]",
                  )}
                >
                  {/* Category Title */}
                  <div className="sm:col-span-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-300",
                          isHovered
                            ? "border-sky bg-sky/20 text-sky"
                            : "border-white/10 bg-white/5 text-white/70",
                        )}
                      >
                        <Icon size={18} />
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-white">{row.title}</h4>
                        <div className="text-[11px] font-semibold text-emerald-400">
                          {row.benefit}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Traditional Agencies */}
                  <div className="rounded-2xl border border-red-500/10 bg-red-950/20 p-4 sm:col-span-4 sm:border-none sm:bg-transparent sm:p-0">
                    <div className="flex items-start gap-3">
                      <XCircle size={18} className="mt-0.5 shrink-0 text-red-400" />
                      <p className="text-sm leading-relaxed text-white/60">{row.traditional}</p>
                    </div>
                  </div>

                  {/* The SearchUp Model */}
                  <div className="rounded-2xl border border-sky/20 bg-sky/10 p-4 sm:col-span-4 sm:border-none sm:bg-transparent sm:p-0">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky" />
                      <p className="text-sm font-medium leading-relaxed text-white">
                        {row.searchup}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Banner inside Card */}
          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 bg-gradient-to-r from-navy via-brand/20 to-navy p-6 sm:flex-row sm:px-10 sm:py-7">
            <div>
              <div className="text-lg font-bold text-white">Ready to experience a modern growth partnership?</div>
              <p className="text-xs text-white/60">No lock-ins. Free audit &amp; roadmap delivered in 48 hours.</p>
            </div>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy shadow-xl transition-all duration-300 hover:bg-sky hover:text-navy"
            >
              Request Free Performance Audit
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
