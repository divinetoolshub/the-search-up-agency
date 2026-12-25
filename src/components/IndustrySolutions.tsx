import { useState } from "react";
import {
  Wrench,
  ShoppingBag,
  Cpu,
  Stethoscope,
  Building2,
  Scale,
  CheckCircle2,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

interface IndustryPlaybook {
  id: string;
  name: string;
  icon: any;
  roi: string;
  timeline: string;
  channels: string[];
  summary: string;
  deliverables: string[];
  proof: string;
  servicePath: string;
}

const playbooks: IndustryPlaybook[] = [
  {
    id: "local",
    name: "Local & Home Services",
    icon: Wrench,
    roi: "6.4x Avg. Call ROI",
    timeline: "30–60 Days to Map Pack",
    channels: ["Google Business Profile", "Local SEO", "Local Service Ads", "Review Automation"],
    summary:
      "Built for towing, roofing, HVAC, plumbing, gutters, and dumpster rentals where the Google Map Pack decides every emergency phone call.",
    deliverables: [
      "City-by-city service area landing page architecture",
      "Full GBP optimization, geo-grid tracking & Q&A buildout",
      "Automated SMS/email 5-star Google review flywheel",
      "High-intent click-to-call Google Search & LSA campaigns",
    ],
    proof: "Amar Towing hit #1 Map Pack with 4,581 profile interactions (+125.4%) & 817 direct calls.",
    servicePath: "/services/seo",
  },
  {
    id: "ecom",
    name: "E-Commerce & Shopify",
    icon: ShoppingBag,
    roi: "5.2x Blended ROAS",
    timeline: "60–90 Days to Scale",
    channels: ["Shopify Plus CRO", "Meta & TikTok Ads", "Collection SEO", "Klaviyo Email"],
    summary:
      "Turn one-time shoppers into repeat buyers by pairing sub-second Shopify Plus UX with high-velocity creative testing and collection SEO.",
    deliverables: [
      "Programmatic collection & product schema architecture",
      "Weekly UGC + static ad creative sprints on Meta & TikTok",
      "Server-side CAPI & GA4 profit attribution setup",
      "Checkout CRO, upsell bundles & abandoned-cart email flows",
    ],
    proof: "Aura Apparel scaled +418% organic revenue and 5.4x Meta ROAS in 6 months.",
    servicePath: "/services/paid-ads",
  },
  {
    id: "saas",
    name: "B2B SaaS & Tech",
    icon: Cpu,
    roi: "3.8x Demo Pipeline",
    timeline: "90-Day Demand Sprint",
    channels: ["BOFU Comparison SEO", "LinkedIn ABM", "AI Overview GEO", "CRO Landing Pages"],
    summary:
      "Capture high-intent software buyers comparing alternatives on Google, ChatGPT, and Perplexity while cutting customer acquisition cost.",
    deliverables: [
      "Competitor 'vs' & 'alternatives' conversion page matrix",
      "AI search / LLM citation optimization for ChatGPT & Gemini",
      "Precision LinkedIn ABM targeting VP & C-suite decision makers",
      "Interactive ROI calculators & friction-free demo funnels",
    ],
    proof: "CloudPulse HQ multiplied qualified enterprise demo pipeline by 3.8x in 90 days.",
    servicePath: "/services/content",
  },
  {
    id: "health",
    name: "Healthcare & Clinics",
    icon: Stethoscope,
    roi: "6.8x Patient ROAS",
    timeline: "45–90 Days Multi-City",
    channels: ["Multi-Location SEO", "Google Search Ads", "HIPAA Booking UX", "Reputation"],
    summary:
      "Fill calendars across single or multi-location medical, dental, and urgent care clinics with compliant, trust-first patient acquisition.",
    deliverables: [
      "Localized clinic hubs for every city & specialty",
      "Physician E-E-A-T authority profiles & medical schema",
      "90-second mobile appointment booking experience",
      "Symptom & treatment Google Search capture campaigns",
    ],
    proof: "Apex Health Group ranked #1 in the Local Pack across 12 Texas cities at 6.8x ROAS.",
    servicePath: "/services/web-design",
  },
  {
    id: "realestate",
    name: "Real Estate & Property",
    icon: Building2,
    roi: "4.9x Listing Leads",
    timeline: "60 Days Launch",
    channels: ["Neighborhood SEO", "Custom IDX Sites", "YouTube & Reels", "Retargeting"],
    summary:
      "Position brokerages, agents, and developers as the unmistakable local authority with fast neighborhood portals and video storytelling.",
    deliverables: [
      "Hyper-local neighborhood guides & home valuation funnels",
      "High-converting custom property showcase websites",
      "Short-form walkthrough reels & geo-fenced retargeting",
      "Automated seller lead nurture & CRM integration",
    ],
    proof: "Bill Albright Real Estate drives 450+ career home sales with 98% client satisfaction.",
    servicePath: "/services/web-design",
  },
  {
    id: "legal",
    name: "Legal & Financial",
    icon: Scale,
    roi: "7.1x Case Value ROI",
    timeline: "90–120 Days Authority",
    channels: ["Authority SEO", "High-Intent PPC", "Brand Identity", "Intake CRO"],
    summary:
      "Win the highest-value commercial search terms in ultra-competitive legal and financial verticals with authoritative brand trust.",
    deliverables: [
      "Practice-area pillar architecture & legal schema markup",
      "High-DR digital PR & authoritative editorial backlinks",
      "Precision exact-match PPC with strict negative keyword control",
      "Instant 24/7 AI intake qualification & trust-first design",
    ],
    proof: "Consistently cuts cost-per-signed-case by 35–48% within the first two quarters.",
    servicePath: "/services/branding",
  },
];

export default function IndustrySolutions({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [selected, setSelected] = useState(playbooks[0]);

  return (
    <section id="industries" className="relative overflow-hidden bg-white px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-[1260px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="left">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                <Layers size={13} /> Industry Playbooks
              </span>
            </Reveal>
            <Words
              text={"Tailored growth engines\nfor *your_industry."}
              accentClass="text-brand"
              className="mt-4 text-[clamp(2.3rem,5vw,4.3rem)] font-black leading-[1] tracking-[-0.04em]"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy/60 sm:text-base">
            Every vertical buys differently. Pick your industry to inspect the exact 90-day channels, deliverables, and verified benchmarks we deploy.
          </p>
        </div>

        {/* Selector Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {playbooks.map((p) => {
            const Icon = p.icon;
            const active = selected.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-all duration-300",
                  active
                    ? "border-brand bg-navy text-white shadow-lg shadow-navy/20"
                    : "border-navy/10 bg-[#f8faff] text-navy/70 hover:border-brand/40 hover:text-navy",
                )}
              >
                <Icon size={16} className={active ? "text-sky" : "text-brand"} />
                {p.name}
              </button>
            );
          })}
        </div>

        {/* Active Playbook Panel */}
        <div
          key={selected.id}
          className="card-in mt-8 grid gap-8 overflow-hidden rounded-[2.5rem] border border-navy/10 bg-gradient-to-br from-[#06122e] via-navy to-[#0d2763] p-8 text-white shadow-2xl sm:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-sky/20 px-3.5 py-1 font-mono text-xs font-bold text-sky">
                  {selected.roi}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs text-white/80">
                  {selected.timeline}
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
                {selected.name} Blueprint
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">{selected.summary}</p>

              <div className="mt-6">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-sky">
                  Primary Growth Channels
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.channels.map((ch) => (
                    <span
                      key={ch}
                      className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-sky/25 bg-sky/10 p-4 text-xs leading-relaxed text-white/90">
              <span className="font-mono font-bold uppercase tracking-wider text-sky">Verified Proof: </span>
              {selected.proof}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8 lg:col-span-6">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-sky">
                What We Execute in 90 Days
              </div>
              <ul className="mt-5 space-y-3.5">
                {selected.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm font-medium text-white/90">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sky" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => onNavigate?.(selected.servicePath)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-navy transition hover:bg-sky"
              >
                Explore Service Page <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.("/contact")}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/20"
              >
                Request Custom Audit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
