import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Search,
  Megaphone,
  Share2,
  FileText,
  Layout,
  Palette,
  Sparkles,
  Plus,
  Minus,
  Wrench,
  TrendingUp,
} from "lucide-react";
import { Reveal, Words } from "../components/Reveal";
import { clamp, useScrollValue, viewProgress } from "../lib/hooks";
import Pricing from "../components/Pricing";
import RankingsShowcase from "../components/RankingsShowcase";
import WebsitesBuilt from "../components/WebsitesBuilt";
import AgencyComparison from "../components/AgencyComparison";

export interface ServiceDetail {
  slug: string;
  badge: string;
  name: string;
  headline: string;
  sub: string;
  from: string;
  icon: any;
  stats: [string, string][];
  deliverables: { title: string; desc: string }[];
  process: [string, string][];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  seo: {
    slug: "seo",
    badge: "Organic Search & Local SEO",
    name: "Search Engine Optimisation",
    headline: "Rank #1 where your\nbuyers are *searching.",
    sub: "Technical SEO, intent-driven content, Google Map Pack dominance, and white-hat authority links engineered for measurable pipeline revenue.",
    from: "From $499/mo",
    icon: Search,
    stats: [
      ["+342%", "Avg. Organic Revenue"],
      ["#1", "Local Map Pack Rank"],
      ["3.1x", "Organic Leads in 6 Mo"],
      ["0%", "Penalty Risk (White-Hat)"],
    ],
    deliverables: [
      { title: "Technical & Core Web Vitals", desc: "Full crawl fixes, schema JSON-LD, indexation hygiene, and 95+ speed tuning." },
      { title: "Local Map Pack Dominance", desc: "Complete Google Business Profile optimization, geo-grid tracking, and citation velocity." },
      { title: "Commercial Content Hubs", desc: "Bottom-of-funnel service pages, comparison hubs, and AI Overview-ready answers." },
      { title: "Authority Link Acquisition", desc: "Digital PR and high-DR editorial placements that compound domain authority." },
    ],
    process: [
      ["Week 1", "Deep technical, competitor & SERP gap audit"],
      ["Week 2–4", "On-page fixes, GBP overhaul & money-page architecture"],
      ["Month 2–3", "Authority content sprints & white-hat link velocity"],
      ["Month 4+", "AI Overview capture, scaling winning clusters & revenue reporting"],
    ],
  },
  "paid-ads": {
    slug: "paid-ads",
    badge: "Google, Meta & TikTok Ads",
    name: "Paid Media & Acquisition",
    headline: "Turn ad spend into\npredictable *revenue.",
    sub: "Full-funnel Google Search, Meta, LinkedIn, and TikTok campaigns engineered around your margins, tested weekly, and attributed to real revenue.",
    from: "From $799/mo + ad spend",
    icon: Megaphone,
    stats: [
      ["6.2x", "Peak Client ROAS"],
      ["3.4%", "Average Search CTR"],
      ["-41%", "Lower Cost Per Lead"],
      ["Weekly", "Creative & Bid Sprints"],
    ],
    deliverables: [
      { title: "Server-Side Attribution", desc: "GA4, Meta CAPI, and offline CRM conversion tracking so algorithms optimize for profit." },
      { title: "High-Intent Search Capture", desc: "Exact-match Google Search, Shopping, and Local Service Ads with aggressive negative pruning." },
      { title: "Thumb-Stopping Creatives", desc: "Weekly static, motion, and UGC video variations designed to beat ad fatigue." },
      { title: "Landing Page CRO", desc: "Dedicated message-matched landing pages A/B tested continuously for conversion lift." },
    ],
    process: [
      ["Week 1", "Account audit, pixel/CAPI tracking & margin modeling"],
      ["Week 2", "Campaign architecture, creative batch #1 & launch"],
      ["Month 2", "Weekly creative testing & landing page split-tests"],
      ["Month 3+", "Horizontal budget scaling across winning audiences"],
    ],
  },
  "social-media": {
    slug: "social-media",
    badge: "Organic & Short-Form Video",
    name: "Social Media Management",
    headline: "Build a brand people\nactually *follow.",
    sub: "Consistent, high-craft short-form reels, carousels, and community engagement that turn passive scrollers into warm inbound buyers.",
    from: "From $1,100/mo",
    icon: Share2,
    stats: [
      ["8.4%", "Avg. Engagement Rate"],
      ["4x", "Organic Reach in 90 Days"],
      ["+46k", "Avg. Follower Growth"],
      ["100%", "On-Brand Voice"],
    ],
    deliverables: [
      { title: "Short-Form Video & Reels", desc: "Hook-engineered vertical videos scripted, edited, and optimized for Instagram & TikTok." },
      { title: "Monthly Content Calendar", desc: "Planned, batched, and approved 2 weeks ahead with zero last-minute scrambling." },
      { title: "Active Community Growth", desc: "Daily comment engagement, DM lead routing, and strategic creator partnerships." },
      { title: "Performance Analytics", desc: "Clear breakdowns of saves, shares, profile visits, and attributed inquiries." },
    ],
    process: [
      ["Week 1", "Brand voice audit, competitor hooks & pillar mapping"],
      ["Week 2", "Visual templates, scriptwriting & first batch production"],
      ["Month 2", "Consistent publishing & hook retention optimization"],
      ["Month 3+", "Creator collaborations & paid amplification of top reels"],
    ],
  },
  content: {
    slug: "content",
    badge: "Editorial & Lifecycle",
    name: "Content That Converts",
    headline: "Words engineered to\nrank and *close.",
    sub: "Research-backed articles, comparison pages, case studies, and lifecycle email sequences that build authority before the first sales call.",
    from: "From $800/mo",
    icon: FileText,
    stats: [
      ["1.9x", "More Qualified Leads"],
      ["2.8x", "Time on Page Lift"],
      ["62+", "Assets / Quarter"],
      ["100%", "Human-Edited E-E-A-T"],
    ],
    deliverables: [
      { title: "BOFU Comparison Pages", desc: "High-intent 'vs' and 'alternatives' pages that capture ready-to-buy prospects." },
      { title: "Long-Form Pillar Guides", desc: "Deep, cited guides structured for both Google top spots and AI citations." },
      { title: "Email Nurture Sequences", desc: "Automated welcome, cart recovery, and outbound drip flows that convert." },
      { title: "Client Case Studies", desc: "Data-backed proof stories that shorten sales cycles." },
    ],
    process: [
      ["Week 1", "ICP interviews, keyword clustering & editorial roadmap"],
      ["Week 2–3", "SME briefs, drafting & conversion-focused formatting"],
      ["Month 2", "Publishing, internal link weaving & email automation"],
      ["Month 3+", "Content refreshes & conversion rate optimization"],
    ],
  },
  "web-design": {
    slug: "web-design",
    badge: "Design, Speed & CRO",
    name: "Web Design & Development",
    headline: "Websites built to rank,\nwow, and *convert.",
    sub: "Blazing-fast custom websites, interactive scrollytelling experiences, and Shopify Plus storefronts engineered for 98+ PageSpeed.",
    from: "From $4,500 project",
    icon: Layout,
    stats: [
      ["98", "Google PageSpeed"],
      ["+64%", "Avg. Conversion Lift"],
      ["4–6 Wk", "Launch Timeline"],
      ["260+", "Sites Shipped"],
    ],
    deliverables: [
      { title: "Bespoke UI/UX & Motion", desc: "Custom Figma design systems with scroll choreography that separates you from templates." },
      { title: "Next-Gen Engineering", desc: "React, Next.js, or Shopify Plus builds optimized for sub-second Core Web Vitals." },
      { title: "SEO Architecture Built-In", desc: "Clean semantic HTML, programmatic landing templates, and rich JSON-LD schema." },
      { title: "Post-Launch CRO", desc: "Heatmaps, funnel analytics, and continuous conversion testing." },
    ],
    process: [
      ["Week 1", "UX wireframes, sitemap & conversion copywriting"],
      ["Week 2–3", "High-fidelity visual design & interactive prototypes"],
      ["Week 4–5", "Responsive engineering, animations & CMS integration"],
      ["Week 6", "QA, speed optimization, SEO migration & live launch"],
    ],
  },
  branding: {
    slug: "branding",
    badge: "Identity & Positioning",
    name: "Brand Identity Systems",
    headline: "Become instantly\n*unmistakable.",
    sub: "Logos, typography, color systems, messaging playbooks, and launch collateral that command premium pricing across every touchpoint.",
    from: "From $2,400 project",
    icon: Palette,
    stats: [
      ["12+", "Core Brand Assets"],
      ["100%", "Full IP Ownership"],
      ["3 Wk", "Sprint Delivery"],
      ["360°", "Web, Social & Print"],
    ],
    deliverables: [
      { title: "Logo & Mark Suite", desc: "Primary, stacked, monochrome, and favicon variations crafted for every scale." },
      { title: "Visual System & Typography", desc: "Curated palettes, font pairings, iconography, and motion principles." },
      { title: "Brand Voice & Messaging", desc: "Positioning statements, taglines, and value propositions that resonate." },
      { title: "Complete Brand Book", desc: "Actionable guidelines, pitch deck templates, and social kits." },
    ],
    process: [
      ["Week 1", "Discovery workshop, market positioning & moodboards"],
      ["Week 2", "Logo concepts, color exploration & real-world mockups"],
      ["Week 3", "Refinement, guidelines book & complete asset handoff"],
      ["Ongoing", "Seamless rollout across website, ads & social channels"],
    ],
  },
};

export default function ServicePage({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (path: string) => void;
}) {
  const s = SERVICE_DETAILS[slug] ?? SERVICE_DETAILS.seo;
  const Icon = s.icon;
  const otherServices = Object.values(SERVICE_DETAILS).filter((x) => x.slug !== s.slug);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [sprintRef, sprintP] = useScrollValue<HTMLElement>(viewProgress);
  const sprintFill = clamp((sprintP - 0.15) / 0.65);
  const activeStep = Math.min(3, Math.floor(sprintFill * 4));

  const toolStack: Record<string, string[]> = {
    seo: ["Ahrefs", "Semrush", "Google Search Console", "Screaming Frog", "BrightLocal", "Looker Studio"],
    "paid-ads": ["Google Ads", "Meta Ads Manager", "TikTok Business", "GA4 Server-Side", "Triple Whale", "Looker Studio"],
    "social-media": ["CapCut Pro", "Adobe Premiere", "Meta Business Suite", "TikTok Studio", "Sprout Social", "Figma"],
    content: ["Clearscope", "Ahrefs", "Surfer SEO", "Klaviyo", "HubSpot", "Notion Editorial"],
    "web-design": ["Figma", "React & Next.js", "Tailwind CSS", "Shopify Plus", "Cloudflare", "Hotjar CRO"],
    branding: ["Figma", "Adobe Illustrator", "After Effects", "Brandpad", "Pitch", "Lottie"],
  };

  const beforeAfter: [string, string, string][] = [
    ["Monthly Qualified Leads", "18 – 35 / mo", "110 – 280+ / mo"],
    ["Cost Per Acquisition", "Rising & unpredictable", "Cut by 34% – 48%"],
    ["Reporting & Visibility", "Confusing monthly PDF", "24/7 Live Revenue Dashboard"],
    ["Execution Speed", "Slow 4-week wait", "Weekly Senior Pod Sprints"],
  ];

  const serviceFaqs: [string, string][] = [
    [
      `How fast will we see measurable results with ${s.name}?`,
      "Quick technical and conversion wins ship within the first 14–21 days. Compounding organic rankings and full-funnel scale typically hit peak velocity between days 60 and 90.",
    ],
    [
      "Are we locked into a 12-month contract?",
      "Never. Every engagement runs on transparent month-to-month sprint retainers. You stay because your revenue dashboard proves the ROI.",
    ],
    [
      "Who actually works on our account every week?",
      "You get a dedicated senior pod (Lead Strategist, Technical/Creative Specialist, and CRO Engineer) with a private shared Slack channel — zero junior intern handoffs.",
    ],
  ];

  return (
    <div className="pt-20">
      {/* Dark Cosmic Hero */}
      <section className="relative overflow-hidden bg-[#050d22] px-4 py-24 text-white sm:px-8 sm:py-32">
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-brand/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky/25 blur-[140px]" />

        <div className="relative mx-auto max-w-[1240px]">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/75 transition hover:bg-white/15 hover:text-white"
          >
            <ArrowLeft size={14} /> Back to Homepage
          </button>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-sky/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-sky">
                <Icon size={14} /> {s.badge}
              </span>
              <Words
                text={s.headline}
                accentClass="text-sky"
                className="mt-5 text-[clamp(2.6rem,5.5vw,4.8rem)] font-black leading-[0.98] tracking-[-0.04em]"
              />
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                {s.sub}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate("/contact")}
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky to-brand py-2 pl-7 pr-2 text-sm font-bold text-navy shadow-xl shadow-brand/30 transition hover:-translate-y-1"
                >
                  Book Free {s.name.split(" ")[0]} Audit
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sky transition group-hover:rotate-45">
                    <ArrowUpRight size={17} />
                  </span>
                </button>
                <span className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-mono text-xs font-bold text-white/85">
                  {s.from} · No lock-in
                </span>
              </div>
            </div>

            {/* KPI Stats Grid with Staggered Scroll Reveal */}
            <div className="grid grid-cols-2 gap-4">
              {s.stats.map(([val, lbl], idx) => (
                <Reveal key={lbl} variant="scale" delay={idx * 80}>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1.5 hover:border-sky/40">
                    <div className="text-3xl font-black tracking-tight text-sky sm:text-4xl">{val}</div>
                    <div className="mt-1.5 text-xs font-semibold text-white/70">{lbl}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Scroll-Driven 90-Day Sprint Progress Beam */}
      <section ref={sprintRef} className="bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal variant="left">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand">
                  What's Included
                </span>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">
                  Built for compounding results
                </h2>
              </Reveal>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {s.deliverables.map((d, idx) => (
                  <Reveal key={d.title} variant="up" delay={idx * 90}>
                    <div className="h-full rounded-3xl border border-navy/10 bg-[#f8faff] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/35 hover:shadow-xl hover:shadow-brand/10">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/10 text-brand">
                        <Check size={17} strokeWidth={3} />
                      </span>
                      <h3 className="mt-4 text-lg font-black text-navy">{d.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy/65">{d.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal variant="right" delay={120}>
                <div className="relative overflow-hidden rounded-[2.2rem] bg-navy p-8 text-white shadow-2xl">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-sky">
                      <Sparkles size={14} /> 90-Day Sprint Cadence
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky">
                      {Math.round(sprintFill * 100)}%
                    </span>
                  </div>

                  {/* Scroll-Driven Vertical Progress Line */}
                  <div className="relative mt-6 pl-4">
                    <div className="absolute bottom-2 left-4 top-2 w-[2px] rounded-full bg-white/10" />
                    <div
                      className="absolute left-4 top-2 w-[2px] rounded-full bg-gradient-to-b from-sky to-brand transition-all duration-150"
                      style={{ height: `${sprintFill * 96}%` }}
                    />
                    <ol className="space-y-5 pl-6">
                      {s.process.map(([when, what], idx) => {
                        const lit = idx <= activeStep;
                        return (
                          <li
                            key={when}
                            className={`relative border-b border-white/10 pb-4 transition-all duration-500 last:border-none last:pb-0 ${
                              lit ? "translate-x-0 opacity-100" : "translate-x-1 opacity-55"
                            }`}
                          >
                            <span
                              className={`absolute -left-[35px] top-0.5 grid h-7 w-7 place-items-center rounded-full font-mono text-[11px] font-bold transition-all duration-500 ${
                                lit
                                  ? "scale-110 bg-sky text-navy shadow-[0_0_20px_rgba(18,181,255,0.65)]"
                                  : "bg-white/10 text-white/60"
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <div className="font-mono text-xs font-bold uppercase tracking-wider text-sky">{when}</div>
                            <div className="mt-1 text-sm font-medium text-white/90">{what}</div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Before/After Impact */}
      <section className="bg-[#f8faff] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-navy/10 bg-white px-6 py-5 shadow-sm">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brand">
              <Wrench size={14} /> Stack We Deploy
            </span>
            <div className="flex flex-wrap gap-2">
              {(toolStack[s.slug] ?? toolStack.seo).map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-navy/10 bg-mist/70 px-3.5 py-1.5 font-mono text-xs font-semibold text-navy"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Before vs After + Service FAQ */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[2rem] border border-navy/10 bg-white p-7 shadow-lg shadow-navy/5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brand">
                <TrendingUp size={14} /> Typical 90-Day Transformation
              </div>
              <h3 className="mt-2 text-2xl font-black text-navy">Before vs After The Search Up</h3>
              <div className="mt-6 divide-y divide-navy/8">
                {beforeAfter.map(([metric, before, after]) => (
                  <div key={metric} className="grid grid-cols-3 items-center gap-2 py-3.5 text-xs sm:text-sm">
                    <span className="font-bold text-navy">{metric}</span>
                    <span className="text-navy/45 line-through">{before}</span>
                    <span className="font-bold text-brand">{after}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-navy/10 bg-white p-7 shadow-lg shadow-navy/5 lg:col-span-6">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-brand">
                Service Questions
              </div>
              <h3 className="mt-2 text-2xl font-black text-navy">Common {s.name.split(" ")[0]} FAQs</h3>
              <div className="mt-5 divide-y divide-navy/10">
                {serviceFaqs.map(([q, a], idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={q} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-3 text-left text-sm font-bold text-navy"
                      >
                        <span>{q}</span>
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mist text-brand">
                          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-xs leading-relaxed text-navy/65 sm:text-sm">{a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contextual Showcase */}
      {s.slug === "web-design" ? <WebsitesBuilt onNavigate={onNavigate} /> : <RankingsShowcase />}

      <Pricing onNavigate={onNavigate} />
      <AgencyComparison />

      {/* Explore Other Services */}
      <section className="bg-mist/60 px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand">
            Explore More Services
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((o) => {
              const OIcon = o.icon;
              return (
                <button
                  key={o.slug}
                  type="button"
                  onClick={() => onNavigate(`/services/${o.slug}`)}
                  className="group flex flex-col items-start rounded-2xl border border-navy/10 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <OIcon size={18} />
                  </span>
                  <div className="mt-3 text-sm font-black text-navy">{o.name}</div>
                  <div className="mt-1 font-mono text-[11px] text-navy/50">{o.from}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
