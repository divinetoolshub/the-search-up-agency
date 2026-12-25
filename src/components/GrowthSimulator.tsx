import { useState, useMemo } from "react";
import {
  TrendingUp,
  DollarSign,
  Users,
  Percent,
  Sparkles,
  ArrowUpRight,
  Zap,
  Target,
  ShieldAlert,
} from "lucide-react";
import { Reveal, Words } from "./Reveal";

export default function GrowthSimulator() {
  // Interactive slider states (zero scroll re-renders for buttery-smooth 60fps scrolling)
  const [monthlyTraffic, setMonthlyTraffic] = useState(25000);
  const [orderValue, setOrderValue] = useState(150);
  const [convRate, setConvRate] = useState(1.8);

  // Projected outputs based on The SearchUp historical average benchmarks
  // Typically: +180% to +320% traffic over 6-9 months, CRO lift (+45%), improved ROAS
  const currentMonthlyRevenue = useMemo(() => {
    return Math.round(monthlyTraffic * (convRate / 100) * orderValue);
  }, [monthlyTraffic, convRate, orderValue]);

  const projectedTraffic = useMemo(() => Math.round(monthlyTraffic * 2.8), [monthlyTraffic]);
  const projectedConvRate = useMemo(() => Number((convRate * 1.5).toFixed(1)), [convRate]);
  const projectedMonthlyRevenue = useMemo(() => {
    return Math.round(projectedTraffic * (projectedConvRate / 100) * orderValue);
  }, [projectedTraffic, projectedConvRate, orderValue]);

  const revenueUpside = projectedMonthlyRevenue - currentMonthlyRevenue;
  const annualUpside = revenueUpside * 12;

  // Chart coordinate calculation for smooth SVG curve
  const chartPoints = [
    { m: "M0", val: currentMonthlyRevenue },
    { m: "M2", val: Math.round(currentMonthlyRevenue * 1.35) },
    { m: "M4", val: Math.round(currentMonthlyRevenue * 1.85) },
    { m: "M6", val: Math.round(currentMonthlyRevenue * 2.4) },
    { m: "M8", val: projectedMonthlyRevenue },
  ];

  return (
    <section
      id="simulator"
      className="relative overflow-hidden bg-gradient-to-b from-[#050d22] via-[#091535] to-[#0a1a3c] px-4 py-28 text-white sm:px-8"
    >
      {/* Background glowing grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(#12b5ff 1px, transparent 1px), linear-gradient(90deg, #12b5ff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(31,107,255,0.22), transparent 45%), radial-gradient(circle at 12% 85%, rgba(18,181,255,0.16), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-sky/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-sky backdrop-blur-md">
              <Zap size={14} className="text-sky" />
              Interactive ROI Engine
            </span>
          </Reveal>

          <Words
            text={"Simulate your growth.\nCalculate your upside."}
            className="mt-5 text-[clamp(2.4rem,5.2vw,4.6rem)] font-black leading-[1] tracking-[-0.04em]"
            accentClass="bg-gradient-to-r from-sky via-brand to-[#93c5fd] bg-clip-text text-transparent"
          />

          <Reveal delay={200}>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
              Adjust your current traffic and metrics to see the validated revenue lift our full-stack SEO &amp; paid acquisition delivers.
            </p>
          </Reveal>
        </div>

        {/* Interactive Dashboard Card */}
        <div className="mt-14 grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Sliders */}
          <div className="flex flex-col justify-between space-y-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky">
                <Target size={14} /> Current Baseline Metrics
              </div>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-white">Your Store / Website Parameters</h3>
            </div>

            {/* Slider 1: Traffic */}
            <div className="rounded-2xl border border-white/10 bg-navy/60 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-white/80">
                  <Users size={16} className="text-sky" /> Monthly Visitors
                </span>
                <span className="font-mono text-base font-bold text-sky">
                  {monthlyTraffic.toLocaleString()} /mo
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={250000}
                step={1000}
                value={monthlyTraffic}
                onChange={(e) => setMonthlyTraffic(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-sky"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-white/40">
                <span>2k</span>
                <span>100k</span>
                <span>250k+</span>
              </div>
            </div>

            {/* Slider 2: Order Value */}
            <div className="rounded-2xl border border-white/10 bg-navy/60 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-white/80">
                  <DollarSign size={16} className="text-emerald-400" /> Avg. Order / Deal Value
                </span>
                <span className="font-mono text-base font-bold text-emerald-400">
                  ${orderValue.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={25}
                max={1500}
                step={25}
                value={orderValue}
                onChange={(e) => setOrderValue(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-emerald-400"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-white/40">
                <span>$25</span>
                <span>$500</span>
                <span>$1,500+</span>
              </div>
            </div>

            {/* Slider 3: Conversion Rate */}
            <div className="rounded-2xl border border-white/10 bg-navy/60 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-white/80">
                  <Percent size={16} className="text-brand" /> Current Conversion Rate
                </span>
                <span className="font-mono text-base font-bold text-brand">
                  {convRate}%
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={5.0}
                step={0.1}
                value={convRate}
                onChange={(e) => setConvRate(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-brand"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-white/40">
                <span>0.5%</span>
                <span>2.5%</span>
                <span>5.0%</span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3 text-xs text-white/60">
              <ShieldAlert size={16} className="shrink-0 text-sky" />
              <span>Conservative projection based on audited client cohort data over 180-day growth cycles.</span>
            </div>
          </div>

          {/* Right Column: Projected Impact */}
          <div className="flex flex-col justify-between rounded-3xl border border-sky/20 bg-gradient-to-br from-navy/90 via-navy to-[#06112c] p-6 shadow-2xl sm:p-8 lg:col-span-7">
            {/* Top Revenue Stat Card */}
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-sky">Estimated 6-Month Upside</span>
                  <div className="mt-1 text-4xl font-black tracking-tight text-white sm:text-5xl">
                    +${revenueUpside.toLocaleString()}
                    <span className="text-lg font-medium text-white/50"> /month</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-right">
                  <span className="font-mono text-[10px] uppercase text-emerald-400">Annual Run-Rate</span>
                  <div className="font-mono text-lg font-bold text-emerald-400">+${annualUpside.toLocaleString()}</div>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <div className="font-mono text-[11px] text-white/50">Target Traffic</div>
                  <div className="mt-1 text-xl font-bold text-white sm:text-2xl">
                    {projectedTraffic.toLocaleString()}
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-emerald-400">2.8x organic growth</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <div className="font-mono text-[11px] text-white/50">Optimised CRO</div>
                  <div className="mt-1 text-xl font-bold text-white sm:text-2xl">
                    {projectedConvRate}%
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-sky">+50% conversion lift</div>
                </div>

                <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:col-span-1">
                  <div className="font-mono text-[11px] text-white/50">Target ROAS</div>
                  <div className="mt-1 text-xl font-bold text-white sm:text-2xl">
                    4.6x
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-purple-400">-34% lower CPA</div>
                </div>
              </div>
            </div>

            {/* Trajectory Curve SVG */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="mb-2 flex items-center justify-between text-xs text-white/60 font-mono">
                <span>Revenue Curve: Today vs Month 6</span>
                <span className="text-sky flex items-center gap-1">
                  <TrendingUp size={13} /> Trajectory Path
                </span>
              </div>
              <div className="relative h-28 w-full sm:h-36">
                <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 500 120">
                  <defs>
                    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#12b5ff" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#1f6bff" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Baseline curve */}
                  <path
                    d="M 0 100 Q 150 95 500 90"
                    fill="none"
                    stroke="#ffffff33"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* Projected growth curve */}
                  <path
                    d="M 0 100 C 130 90, 240 60, 500 15 L 500 115 L 0 115 Z"
                    fill="url(#areaGrad)"
                  />
                  <path
                    d="M 0 100 C 130 90, 240 60, 500 15"
                    fill="none"
                    stroke="#12b5ff"
                    strokeWidth="3.5"
                  />
                  {/* Interactive Nodes */}
                  <circle cx="0" cy="100" r="5" fill="#ffffff" />
                  <circle cx="250" cy="62" r="5" fill="#1f6bff" />
                  <circle cx="500" cy="15" r="6" fill="#12b5ff" className="animate-pulse" />
                </svg>
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] text-white/40">
                <span>Current: ${currentMonthlyRevenue.toLocaleString()}</span>
                <span>Month 3</span>
                <span className="font-bold text-sky">Month 6: ${projectedMonthlyRevenue.toLocaleString()}</span>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="text-xs text-white/60">
                Want this growth roadmap applied to your business?
              </div>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky to-brand px-6 py-3 text-sm font-bold text-navy shadow-xl shadow-brand/30 transition hover:-translate-y-1 hover:brightness-110"
              >
                Claim Your Growth Roadmap
                <span className="grid h-7 w-7 place-items-center rounded-full bg-navy text-white transition group-hover:rotate-45">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
