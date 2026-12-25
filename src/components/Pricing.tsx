import { useState } from "react";
import {
  Check,
  MapPin,
  TrendingUp,
  Award,
  Search,
  Megaphone,
  ArrowUpRight,
  Zap,
  Target,
  Rocket,
} from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

interface Plan {
  tag: string;
  name: string;
  desc: string;
  monthly: number;
  popular?: boolean;
  icon: any;
  features: string[];
  cta: string;
}

const organicPlans: Plan[] = [
  {
    tag: "LOCAL SEO PLAN",
    name: "Local SEO",
    desc: "Get found in your city: Google Maps, local search and reviews.",
    monthly: 499,
    icon: MapPin,
    features: [
      "Google Business Profile optimisation",
      "Up to 15 target local keywords",
      "Monthly citation & NAP consistency",
      "Review generation & response system",
      "Monthly Map Pack rank report",
    ],
    cta: "Start Local SEO",
  },
  {
    tag: "MOST POPULAR",
    name: "Growth SEO",
    desc: "Steady organic traffic growth for businesses ready to scale.",
    monthly: 999,
    popular: true,
    icon: TrendingUp,
    features: [
      "Everything in Local SEO",
      "Up to 40 high-intent target keywords",
      "Technical SEO audit & Core Web Vitals fixes",
      "4 authority SEO articles / month",
      "White-hat backlink outreach & PR",
      "Live 24/7 Looker revenue dashboard",
    ],
    cta: "Scale with Growth SEO",
  },
  {
    tag: "AUTHORITY SEO PLAN",
    name: "Authority SEO",
    desc: "Own the top positions in your market with content and authority.",
    monthly: 1999,
    icon: Award,
    features: [
      "Everything in Growth SEO",
      "100+ national & commercial keywords",
      "AI Overview & LLM citation optimisation",
      "10+ long-form conversion pages / month",
      "Digital PR & high-DR link acquisition",
      "Dedicated senior SEO pod + Slack",
    ],
    cta: "Dominate Your Market",
  },
];

const paidPlans: Plan[] = [
  {
    tag: "STARTER ADS PLAN",
    name: "Search & Local Ads",
    desc: "Capture high-intent buyers searching Google right now.",
    monthly: 799,
    icon: Target,
    features: [
      "Google Search & Local Service Ads",
      "Full GA4 & server-side conversion tracking",
      "Negative keyword pruning every week",
      "2 high-converting ad copy sprints / mo",
      "Bi-weekly ROAS & CPA reporting",
    ],
    cta: "Launch Search Ads",
  },
  {
    tag: "MOST POPULAR",
    name: "Omni-Channel Scale",
    desc: "Google + Meta + TikTok ads engineered for maximum ROAS.",
    monthly: 1499,
    popular: true,
    icon: Zap,
    features: [
      "Everything in Starter Ads",
      "Google, Meta & TikTok campaign management",
      "Weekly static + UGC video creative testing",
      "Custom landing page CRO experiments",
      "Full-funnel retargeting & lookalikes",
      "Live revenue attribution + Slack pod",
    ],
    cta: "Scale Paid Acquisition",
  },
  {
    tag: "ENTERPRISE ADS",
    name: "Revenue Partner",
    desc: "For high-spend brands scaling $50k+/mo across every channel.",
    monthly: 2999,
    icon: Rocket,
    features: [
      "Unlimited ad accounts & global markets",
      "Dedicated media buyer + creative strategist",
      "Custom server-side CAPI & CRM sync",
      "Weekly video creative production batch",
      "Executive boardroom attribution suite",
    ],
    cta: "Partner with SearchUp",
  },
];

export default function Pricing({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [annual, setAnnual] = useState(false);
  const [category, setCategory] = useState<"organic" | "paid">("organic");

  const plans = category === "organic" ? organicPlans : paidPlans;

  return (
    <section id="pricing" className="relative overflow-hidden bg-gradient-to-b from-white via-[#f5f8ff] to-white px-4 py-28 sm:px-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 8% 20%, rgba(18,181,255,0.12), transparent 42%), radial-gradient(circle at 92% 80%, rgba(31,107,255,0.12), transparent 42%)",
        }}
      />

      <div className="relative mx-auto max-w-[1260px]">
        {/* Top Row: Headline + Monthly/Annual Toggle */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="left">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                Transparent Pricing
              </span>
            </Reveal>
            <Words
              text={"Plans that scale\nwith *your_ambition"}
              accentClass="text-brand"
              className="mt-4 text-[clamp(2.4rem,5.2vw,4.6rem)] font-black leading-[0.98] tracking-[-0.04em]"
            />
          </div>

          {/* Billing Toggle */}
          <Reveal variant="right" delay={120}>
            <div className="flex items-center gap-3 rounded-full border border-navy/10 bg-white px-4 py-2.5 shadow-sm">
              <span className={cn("text-sm font-bold transition", !annual ? "text-navy" : "text-navy/45")}>
                Monthly
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={annual}
                aria-label="Toggle annual billing"
                onClick={() => setAnnual((a) => !a)}
                className={cn(
                  "relative h-7 w-13 rounded-full p-1 transition-colors duration-300",
                  annual ? "bg-brand" : "bg-navy",
                )}
              >
                <span
                  className={cn(
                    "block h-5 w-5 rounded-full bg-white shadow transition-transform duration-300",
                    annual ? "translate-x-6" : "translate-x-0",
                  )}
                />
              </button>
              <span className={cn("text-sm font-bold transition", annual ? "text-navy" : "text-navy/45")}>
                Annual
              </span>
              <span className="rounded-full bg-sky/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-brand">
                Save 20%
              </span>
            </div>
          </Reveal>
        </div>

        {/* Category Switcher Pill */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-mist/80 p-1.5 shadow-inner">
            <button
              type="button"
              onClick={() => setCategory("organic")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300",
                category === "organic"
                  ? "bg-gradient-to-r from-brand to-sky text-white shadow-lg shadow-brand/30"
                  : "text-navy/65 hover:text-navy",
              )}
            >
              <Search size={15} /> Organic Ranking
            </button>
            <button
              type="button"
              onClick={() => setCategory("paid")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300",
                category === "paid"
                  ? "bg-gradient-to-r from-brand to-sky text-white shadow-lg shadow-brand/30"
                  : "text-navy/65 hover:text-navy",
              )}
            >
              <Megaphone size={15} /> Paid Ads Services
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-14 grid items-stretch gap-7 lg:grid-cols-3 lg:items-center">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = annual ? Math.round(plan.monthly * 0.8) : plan.monthly;
            const isPopular = Boolean(plan.popular);

            return (
              <div
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-[2.2rem] p-8 transition-all duration-500 hover:-translate-y-2",
                  isPopular
                    ? "bg-gradient-to-b from-[#0b2468] via-brand to-[#0ea5e9] text-white shadow-[0_28px_70px_-15px_rgba(31,107,255,0.5)] lg:-my-5 lg:py-12"
                    : "border border-navy/10 bg-white text-navy shadow-xl shadow-navy/5",
                )}
              >
                {/* Floating Top Icon Badge */}
                <div
                  className={cn(
                    "mx-auto -mt-14 mb-6 grid h-14 w-14 place-items-center rounded-full shadow-xl",
                    isPopular
                      ? "bg-white text-brand ring-4 ring-sky/40"
                      : "bg-gradient-to-br from-brand to-sky text-white",
                  )}
                >
                  <Icon size={22} />
                </div>

                {/* Tag Pill */}
                <div className="text-center">
                  <span
                    className={cn(
                      "inline-block rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em]",
                      isPopular
                        ? "bg-white/20 text-white backdrop-blur-md"
                        : "bg-brand/10 text-brand",
                    )}
                  >
                    {plan.tag}
                  </span>

                  {/* Price */}
                  <div className="mt-5 flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-black tracking-tight tabular-nums sm:text-6xl">
                      ${price.toLocaleString()}
                    </span>
                  </div>
                  <div className={cn("mt-1 font-mono text-xs", isPopular ? "text-white/75" : "text-navy/45")}>
                    /monthly {annual && "· billed annually"}
                  </div>

                  <h3 className="mt-5 text-2xl font-black tracking-tight">{plan.name}</h3>
                  <p className={cn("mt-2 text-sm leading-relaxed", isPopular ? "text-white/80" : "text-navy/60")}>
                    {plan.desc}
                  </p>
                </div>

                {/* Features List */}
                <ul className="mt-7 flex-1 space-y-3 border-t border-current/10 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm font-medium">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          isPopular ? "bg-white/25 text-white" : "bg-brand/10 text-brand",
                        )}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className={isPopular ? "text-white/95" : "text-navy/80"}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigate) onNavigate("/contact");
                    else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={cn(
                    "group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition-all duration-300",
                    isPopular
                      ? "bg-white text-navy shadow-xl hover:bg-navy hover:text-white"
                      : "bg-navy text-white hover:bg-brand",
                  )}
                >
                  {plan.cta}
                  <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
