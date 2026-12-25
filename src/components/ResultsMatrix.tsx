import { useState } from "react";
import {
  TrendingUp,
  Search,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  Star,
  CheckCircle,
  ExternalLink,
  Zap,
} from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

interface CaseMetric {
  category: "all" | "ecom" | "saas" | "local";
  client: string;
  niche: string;
  metric: string;
  metricLabel: string;
  roas: string;
  timeline: string;
  summary: string;
  keywords: string[];
}

const cases: CaseMetric[] = [
  {
    category: "ecom",
    client: "Aura Apparel",
    niche: "Direct-to-Consumer Fashion",
    metric: "+418%",
    metricLabel: "Organic Search Revenue",
    roas: "5.4x ROAS",
    timeline: "6 Months",
    summary: "Complete programmatic collection re-architecture and high-converting Meta prospecting sprint.",
    keywords: ["luxury linen wear", "sustainable shirts", "minimalist fashion"],
  },
  {
    category: "saas",
    client: "CloudPulse HQ",
    niche: "B2B Infrastructure Monitoring",
    metric: "3.8x",
    metricLabel: "Demo Requests / Pipeline",
    roas: "4.2x ROAS",
    timeline: "90 Days",
    summary: "Bottom-of-funnel competitor comparison matrix combined with precision LinkedIn account targeting.",
    keywords: ["server latency monitor", "apm tool alternatives", "kubernetes logging"],
  },
  {
    category: "local",
    client: "Apex Health Group",
    niche: "Multi-Location Medical Clinics",
    metric: "#1",
    metricLabel: "Local Pack in 12 Cities",
    roas: "6.8x ROAS",
    timeline: "4 Months",
    summary: "Localized authority hubs, automated review syndication, and hyper-targeted Google Local Service Ads.",
    keywords: ["walk in clinic near me", "urgent care dallas", "same day pediatric care"],
  },
];

export default function ResultsMatrix() {
  const [activeTab, setActiveTab] = useState<"all" | "ecom" | "saas" | "local">("all");

  const filteredCases = activeTab === "all" ? cases : cases.filter((c) => c.category === activeTab);

  return (
    <section
      id="results"
      className="relative overflow-hidden bg-white px-4 py-28 sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 92% 28%, rgba(31,107,255,0.08), transparent 40%), radial-gradient(circle at 8% 85%, rgba(18,181,255,0.1), transparent 40%)",
        }}
      />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="left">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                <Zap size={13} />
                Validated Impact
              </span>
            </Reveal>
            <Words
              text={"The numbers behind\nour clients' dominance."}
              className="mt-4 text-[clamp(2.4rem,5.2vw,4.5rem)] font-black leading-[1] tracking-[-0.04em]"
              accentClass="text-brand"
            />
          </div>

          {/* Category Filter Pills */}
          <Reveal variant="right" delay={150}>
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-navy/10 bg-mist/60 p-1.5 backdrop-blur-md">
              {(
                [
                  { id: "all", label: "All Sectors" },
                  { id: "ecom", label: "E-Commerce" },
                  { id: "saas", label: "B2B SaaS" },
                  { id: "local", label: "Local Dominance" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-bold transition-all duration-300",
                    activeTab === tab.id
                      ? "bg-navy text-white shadow-md shadow-navy/20"
                      : "text-navy/60 hover:text-navy",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1: Main Metric Spotlight (Large, 7 cols) */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-navy/10 bg-[#0a1a3c] p-8 text-white shadow-2xl transition-all duration-500 hover:-translate-y-1 lg:col-span-7 lg:p-10">
            {/* Ambient inner glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/40 blur-3xl transition-transform duration-700 group-hover:scale-125" />

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold text-sky backdrop-blur-md">
                  <TrendingUp size={14} /> Cumulative Client Performance
                </span>
                <span className="font-mono text-xs text-white/50">Audited Q1–Q4 2026</span>
              </div>

              <div className="mt-8 flex flex-wrap items-baseline gap-4">
                <div className="text-6xl font-black tracking-tight text-white sm:text-7xl">
                  +342%
                </div>
                <div className="max-w-[180px] text-sm font-semibold leading-snug text-sky">
                  Average organic revenue lift over 6-month retainers
                </div>
              </div>

              <p className="mt-4 max-w-xl text-base text-white/70">
                Instead of vanity keywords, we map and capture highest-intent commercial terms that drive qualified checkout purchases and sales pipeline.
              </p>
            </div>

            {/* Interactive Trend Visualizer */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between font-mono text-xs text-white/60">
                <span>SearchUp Sprints vs Industry Baseline</span>
                <span className="font-bold text-emerald-400">+4.8x Efficiency</span>
              </div>
              <div className="mt-4 flex items-end gap-3 h-28">
                {[
                  { m: "M1", h: 25, label: "Audit" },
                  { m: "M2", h: 38, label: "Fixes" },
                  { m: "M3", h: 54, label: "Links" },
                  { m: "M4", h: 72, label: "Rank 1" },
                  { m: "M5", h: 88, label: "Scale" },
                  { m: "M6", h: 100, label: "Dominance" },
                ].map((bar, i) => (
                  <div key={bar.m} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-brand to-sky transition-all duration-700 group-hover:brightness-110"
                      style={{
                        height: `${bar.h}%`,
                        opacity: 0.4 + i * 0.12,
                      }}
                    />
                    <span className="font-mono text-[10px] text-white/40">{bar.m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Live Google SERP Mockup (5 cols) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-navy/10 bg-gradient-to-b from-[#f8faff] to-mist p-7 shadow-xl shadow-navy/5 transition-all duration-500 hover:-translate-y-1 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-navy/70">
                  <Search size={14} className="text-brand" /> Live SERP Simulation
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                  Rank #1
                </span>
              </div>

              {/* Mock Google Search Result Card */}
              <div className="mt-6 rounded-2xl border border-navy/10 bg-white p-5 shadow-lg shadow-navy/5">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[10px] font-bold text-white">
                    G
                  </span>
                  <div className="text-xs text-navy/50">https://yourbrand.com &gt; solutions</div>
                </div>
                <h4 className="mt-2 text-lg font-bold text-brand hover:underline">
                  #1 Enterprise Solutions &amp; Growth Engine | Official
                </h4>
                <div className="mt-1 flex items-center gap-2 text-xs text-amber-500">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <span className="font-semibold text-navy/70">4.9 (142 reviews)</span>
                  <span className="text-navy/30">·</span>
                  <span className="text-emerald-600 font-semibold">In stock / Available</span>
                </div>
                <p className="mt-2 text-xs text-navy/60 line-clamp-2">
                  Engineered to outperform competitors. Scalable, high-speed delivery with transparent weekly reporting and measurable revenue outcomes.
                </p>
                {/* Sitelinks */}
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-navy/5 pt-3">
                  <div className="text-[11px] font-bold text-brand">Case Studies</div>
                  <div className="text-[11px] font-bold text-brand">ROI Calculator</div>
                  <div className="text-[11px] font-bold text-brand">Schedule Audit</div>
                  <div className="text-[11px] font-bold text-brand">Pricing Tiers</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs text-navy/60">
              <span className="flex items-center gap-1.5 font-semibold text-navy">
                <ShieldCheck size={16} className="text-emerald-500" /> Guaranteed White-Hat Link Building
              </span>
              <span className="font-mono text-emerald-600 font-bold">0% Penalty Rate</span>
            </div>
          </div>

          {/* Case Studies Strip (Dynamic based on filter) */}
          {filteredCases.map((c) => (
            <div
              key={c.client}
              className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-white p-6 shadow-lg shadow-navy/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-mist px-3 py-1 font-mono text-[11px] font-bold text-navy/70">
                    {c.niche}
                  </span>
                  <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-[11px] font-bold text-brand">
                    {c.roas}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <div>
                    <h4 className="text-xl font-black tracking-tight text-navy">{c.client}</h4>
                    <p className="font-mono text-xs text-navy/50">{c.timeline} Sprint</p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-black text-brand">{c.metric}</span>
                    <div className="text-[11px] font-semibold text-navy/60">{c.metricLabel}</div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-navy/70">{c.summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {c.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="inline-flex items-center gap-1 rounded-md bg-mist/80 px-2 py-1 font-mono text-[10px] text-navy/60"
                    >
                      <CheckCircle size={10} className="text-emerald-500" /> {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4">
                <span className="font-mono text-xs font-semibold text-navy/50">Verified Outcome</span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
                >
                  View Blueprint <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
