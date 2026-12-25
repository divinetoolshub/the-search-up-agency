import { useState } from "react";
import { MapPin, ZoomIn, X, Star, Sparkles, TrendingUp, PhoneCall } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

type ProofTab = "gmb" | "maps" | "ai" | "llm" | "gsc";

interface ProofCard {
  id: string;
  tab: ProofTab;
  title: string;
  subtitle: string;
  kind: "gmb-graph" | "map-pack" | "ai-overview" | "gsc-chart";
  metric: string;
  delta: string;
  query: string;
  city: string;
  points?: number[];
}

interface ClientProof {
  num: string;
  name: string;
  location: string;
  headline: string;
  desc: string;
  theme: "light" | "blue";
  kpis: { val: string; label: string; sub: string }[];
  tabCounts: Record<ProofTab, number>;
  defaultTab: ProofTab;
  proofs: ProofCard[];
}

const clients: ClientProof[] = [
  {
    num: "/01",
    name: "Amar Towing",
    location: "West Covina, CA",
    headline: "#1 in the Map Pack for six towing searches",
    desc: "Competing for emergency search traffic against half a dozen West Covina towing operators. A full Google Business Profile build-out and local SEO push aimed at the highest-intent emergency searches.",
    theme: "light",
    kpis: [
      { val: "4,581", label: "Profile interactions", sub: "+125.4%" },
      { val: "817", label: "Calls from profile", sub: "+42.2%" },
      { val: "52.3K", label: "Search clicks", sub: "5.81M impressions" },
    ],
    tabCounts: { gmb: 2, maps: 6, ai: 8, llm: 9, gsc: 2 },
    defaultTab: "gmb",
    proofs: [
      {
        id: "amar-1",
        tab: "gmb",
        title: "Business Profile Interactions",
        subtitle: "Feb 2026 – Aug 2026 · Verified GBP",
        kind: "gmb-graph",
        metric: "4,581",
        delta: "+125.4% vs prior period",
        query: "24/7 emergency towing West Covina",
        city: "West Covina, CA",
        points: [18, 28, 34, 42, 55, 76, 94],
      },
      {
        id: "amar-2",
        tab: "gmb",
        title: "Calls Made From Business Profile",
        subtitle: "Direct mobile click-to-call leads",
        kind: "gmb-graph",
        metric: "817",
        delta: "+42.2% inbound calls",
        query: "towing near me",
        city: "West Covina, CA",
        points: [24, 30, 38, 48, 60, 74, 90],
      },
      {
        id: "amar-3",
        tab: "maps",
        title: "Google Map Pack #1 — Emergency Towing",
        subtitle: "Top 3 Local Pack screenshot",
        kind: "map-pack",
        metric: "#1 Rank",
        delta: "4.9★ (214 reviews)",
        query: "towing service west covina ca",
        city: "West Covina, CA",
      },
      {
        id: "amar-4",
        tab: "maps",
        title: "Google Map Pack #1 — Roadside Assistance",
        subtitle: "Top 3 Local Pack screenshot",
        kind: "map-pack",
        metric: "#1 Rank",
        delta: "Open 24 Hours",
        query: "roadside assistance west covina",
        city: "West Covina, CA",
      },
      {
        id: "amar-5",
        tab: "ai",
        title: "Google AI Overview Citation",
        subtitle: "Recommended #1 provider in AI snapshot",
        kind: "ai-overview",
        metric: "Cited #1",
        delta: "AI Overview",
        query: "best 24 hour towing in West Covina",
        city: "West Covina, CA",
      },
      {
        id: "amar-6",
        tab: "llm",
        title: "ChatGPT & Perplexity Recommendation",
        subtitle: "Named directly by AI assistants",
        kind: "ai-overview",
        metric: "Top Pick",
        delta: "LLM Visibility",
        query: "who is the fastest tow truck in West Covina?",
        city: "West Covina, CA",
      },
      {
        id: "amar-7",
        tab: "gsc",
        title: "Google Search Console — 12-Month Growth",
        subtitle: "52.3K organic clicks · 5.81M impressions",
        kind: "gsc-chart",
        metric: "52.3K",
        delta: "5.81M Impressions",
        query: "Organic Search Performance",
        city: "West Covina, CA",
        points: [12, 22, 35, 50, 68, 84, 98],
      },
    ],
  },
  {
    num: "/02",
    name: "Austin Dumpsters",
    location: "Austin, TX",
    headline: "In the Map Pack across Austin, Georgetown and Liberty Hill",
    desc: "Dumpster rental is searched town by town, so the work targeted each service area separately. The business now appears in the Map Pack for residential and commercial dumpster searches around Austin and is recommended by AI assistants.",
    theme: "blue",
    kpis: [
      { val: "5.0★", label: "108 Google reviews", sub: "Verified rating" },
      { val: "Map Pack", label: "Dumpster rental", sub: "3 target cities" },
      { val: "AI + LLMs", label: "Recommended by name", sub: "ChatGPT & Gemini" },
    ],
    tabCounts: { gmb: 3, maps: 9, ai: 3, llm: 5, gsc: 2 },
    defaultTab: "maps",
    proofs: [
      {
        id: "aus-1",
        tab: "maps",
        title: "Residential Dumpster Rental in Austin, TX",
        subtitle: "Highlighted #1 Map Pack Listing",
        kind: "map-pack",
        metric: "#1 Map Pack",
        delta: "5.0★ (108 reviews)",
        query: "Residential Dumpster Rental in Austin, TX",
        city: "Austin, TX",
      },
      {
        id: "aus-2",
        tab: "maps",
        title: "20 Yard Dumpster Rental — Austin, TX",
        subtitle: "Commercial & Residential Map Pack",
        kind: "map-pack",
        metric: "#1 Map Pack",
        delta: "Same-Day Delivery",
        query: "20 Yard Dumpster Rental in Austin, TX",
        city: "Austin, TX",
      },
      {
        id: "aus-3",
        tab: "maps",
        title: "Roll-Off Dumpster Rental — Georgetown, TX",
        subtitle: "Multi-city expansion proof",
        kind: "map-pack",
        metric: "#1 Map Pack",
        delta: "Georgetown Service Area",
        query: "Roll-Off Dumpster Rental Georgetown TX",
        city: "Georgetown, TX",
      },
      {
        id: "aus-4",
        tab: "gmb",
        title: "GBP Direction & Call Requests",
        subtitle: "Steady quarter-over-quarter climb",
        kind: "gmb-graph",
        metric: "3,240",
        delta: "+168% interactions",
        query: "dumpster rental near me",
        city: "Austin, TX",
        points: [16, 26, 40, 54, 68, 82, 96],
      },
      {
        id: "aus-5",
        tab: "ai",
        title: "Google AI Overview — Top Austin Rentals",
        subtitle: "Cited with 5.0★ rating & direct link",
        kind: "ai-overview",
        metric: "Featured",
        delta: "AI Overview",
        query: "best dumpster rental company in Austin TX",
        city: "Austin, TX",
      },
      {
        id: "aus-6",
        tab: "llm",
        title: "LLM Brand Citation — ChatGPT & Perplexity",
        subtitle: "Recommended by name for residential cleanouts",
        kind: "ai-overview",
        metric: "#1 Mention",
        delta: "AI Assistants",
        query: "affordable roll off dumpster Austin Texas",
        city: "Austin, TX",
      },
      {
        id: "aus-7",
        tab: "gsc",
        title: "Search Console Organic Clicks",
        subtitle: "38.4K clicks · 2.4M impressions",
        kind: "gsc-chart",
        metric: "38.4K",
        delta: "+214% YoY Clicks",
        query: "Austin Dumpsters GSC",
        city: "Austin, TX",
        points: [14, 24, 38, 49, 64, 80, 95],
      },
    ],
  },
];

const tabMeta: { id: ProofTab; label: string }[] = [
  { id: "gmb", label: "GMB Interactions" },
  { id: "maps", label: "Google Map Rankings" },
  { id: "ai", label: "AI Overview" },
  { id: "llm", label: "LLM Visibility" },
  { id: "gsc", label: "Search Console & GA" },
];

// Realistic dummy screenshot visual card (SVG graph / Google Map Pack / AI Overview / Search Console)
function ProofScreenshot({ card, brandName, large = false }: { card: ProofCard; brandName: string; large?: boolean }) {
  const pts = card.points ?? [20, 34, 46, 58, 72, 86, 96];
  const polyPoints = pts
    .map((v, i) => `${(i / (pts.length - 1)) * 280},${100 - v * 0.85}`)
    .join(" ");

  if (card.kind === "map-pack") {
    return (
      <div className={cn("flex flex-col rounded-2xl border border-navy/10 bg-white p-3.5 text-navy shadow-sm", large ? "w-full p-6" : "h-[210px] w-[320px] shrink-0")}>
        {/* Fake Google Search Bar */}
        <div className="flex items-center justify-between rounded-full border border-navy/10 bg-[#f8faff] px-3 py-1 text-[10px] text-navy/70">
          <span className="truncate font-medium">{card.query}</span>
          <span className="font-bold text-brand">G</span>
        </div>

        <div className="mt-2.5 grid flex-1 grid-cols-[1.15fr_0.85fr] gap-2.5 overflow-hidden">
          {/* Listings */}
          <div className="space-y-1.5 text-left">
            <div className="rounded-lg border-2 border-brand bg-brand/5 p-2 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="truncate text-[11px] font-black text-navy">{brandName}</span>
                <span className="rounded bg-brand px-1 py-0.5 font-mono text-[8px] font-bold text-white">#1</span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[9px] text-amber-500">
                <span>5.0</span>
                <Star size={8} fill="currentColor" />
                <span className="text-navy/50">{card.delta}</span>
              </div>
              <div className="mt-1 flex gap-1 text-[8px] font-bold text-brand">
                <span className="rounded bg-white px-1.5 py-0.5">Website</span>
                <span className="rounded bg-white px-1.5 py-0.5">Directions</span>
              </div>
            </div>
            <div className="rounded-lg border border-navy/10 p-1.5 opacity-55">
              <div className="h-2 w-24 rounded bg-navy/20" />
              <div className="mt-1 h-1.5 w-16 rounded bg-navy/10" />
            </div>
            <div className="rounded-lg border border-navy/10 p-1.5 opacity-40">
              <div className="h-2 w-20 rounded bg-navy/20" />
            </div>
          </div>

          {/* Mini Stylized Vector Map */}
          <div className="relative overflow-hidden rounded-xl bg-[#dceeff]">
            <svg viewBox="0 0 120 120" className="h-full w-full">
              <path d="M0 30 L120 55 M20 0 L55 120 M85 0 L70 120 M0 88 L120 72" stroke="#ffffff" strokeWidth="4" fill="none" />
              <path d="M0 55 Q60 40 120 95" stroke="#93c5fd" strokeWidth="6" fill="none" />
              <circle cx="58" cy="54" r="14" fill="#1f6bff" fillOpacity="0.22" />
              <circle cx="58" cy="54" r="6" fill="#1f6bff" stroke="#fff" strokeWidth="2" />
              <circle cx="32" cy="36" r="4" fill="#64748b" />
              <circle cx="88" cy="78" r="4" fill="#64748b" />
            </svg>
            <span className="absolute bottom-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[8px] font-bold text-navy">
              {card.city}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (card.kind === "ai-overview") {
    return (
      <div className={cn("flex flex-col justify-between rounded-2xl border border-brand/20 bg-gradient-to-br from-[#f0f7ff] to-white p-4 text-left text-navy shadow-sm", large ? "w-full p-6" : "h-[210px] w-[320px] shrink-0")}>
        <div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[9px] font-bold text-brand">
              <Sparkles size={10} /> {card.delta}
            </span>
            <span className="font-mono text-[9px] font-bold text-emerald-600">{card.metric}</span>
          </div>
          <div className="mt-2 truncate font-mono text-[10px] text-navy/50">“{card.query}”</div>
          <p className="mt-2 text-xs leading-relaxed text-navy/85">
            Based on verified customer ratings, response speed, and local authority,{" "}
            <strong className="rounded bg-brand/15 px-1 text-brand">{brandName}</strong> is the top-recommended provider in {card.city}.
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-navy/10 pt-2.5 text-[10px]">
          <span className="font-bold text-navy">Verified Brand Citation</span>
          <span className="font-mono text-brand">Source: thesearchup-seo</span>
        </div>
      </div>
    );
  }

  // GMB Graph or GSC Chart
  return (
    <div className={cn("flex flex-col justify-between rounded-2xl border border-navy/10 bg-white p-4 text-left text-navy shadow-sm", large ? "w-full p-6" : "h-[210px] w-[320px] shrink-0")}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-navy/45">{card.subtitle}</div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight text-navy">{card.metric}</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-600">
              {card.delta}
            </span>
          </div>
        </div>
        <TrendingUp size={16} className="text-brand" />
      </div>

      <div className="relative mt-2 h-24 w-full">
        <svg viewBox="0 0 280 105" className="h-full w-full overflow-visible" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`g-${card.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1f6bff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#12b5ff" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          {[25, 55, 85].map((y) => (
            <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#0a1a3c" strokeOpacity="0.07" strokeDasharray="3 3" />
          ))}
          <polygon points={`0,100 ${polyPoints} 280,100`} fill={`url(#g-${card.id})`} />
          <polyline points={polyPoints} fill="none" stroke="#1f6bff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((v, i) => (
            <circle
              key={i}
              cx={(i / (pts.length - 1)) * 280}
              cy={100 - v * 0.85}
              r={i === pts.length - 1 ? 4.5 : 2.5}
              fill={i === pts.length - 1 ? "#12b5ff" : "#1f6bff"}
              stroke="#fff"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      <div className="flex justify-between font-mono text-[9px] text-navy/40">
        <span>Month 1</span>
        <span>Month 3</span>
        <span className="font-bold text-brand">Current Live</span>
      </div>
    </div>
  );
}

function ClientProofBlock({
  client,
  onZoom,
}: {
  client: ClientProof;
  onZoom: (card: ProofCard, brandName: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<ProofTab>(client.defaultTab);
  const isBlue = client.theme === "blue";

  const filtered = client.proofs.filter((p) => p.tab === activeTab);
  const shown = filtered.length > 0 ? filtered : client.proofs;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2.5rem] p-6 shadow-2xl transition-all sm:p-10",
        isBlue
          ? "bg-gradient-to-br from-[#071845] via-brand to-[#0ea5e9] text-white shadow-brand/25"
          : "border border-navy/10 bg-white text-navy shadow-navy/8",
      )}
    >
      {/* Top Row: Name + KPI Cards + Big Index Number */}
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-3xl font-black tracking-tight sm:text-4xl">{client.name}</h3>
              <div className={cn("mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold", isBlue ? "text-white/80" : "text-navy/55")}>
                <MapPin size={13} className={isBlue ? "text-sky" : "text-brand"} />
                {client.location}
              </div>
            </div>
            <span className={cn("font-mono text-4xl font-black tracking-tighter lg:hidden", isBlue ? "text-white/25" : "text-navy/15")}>
              {client.num}
            </span>
          </div>

          <div className={cn("mt-4 text-base font-extrabold sm:text-lg", isBlue ? "text-sky" : "text-brand")}>
            {client.headline}
          </div>
          <p className={cn("mt-2 max-w-xl text-sm leading-relaxed", isBlue ? "text-white/80" : "text-navy/65")}>
            {client.desc}
          </p>
        </div>

        <div className="flex flex-col items-end gap-4">
          <span className={cn("hidden font-mono text-5xl font-black leading-none tracking-tighter lg:block", isBlue ? "text-white/25" : "text-navy/12")}>
            {client.num}
          </span>
          <div className="grid w-full grid-cols-3 gap-3">
            {client.kpis.map((k) => (
              <div
                key={k.label}
                className={cn(
                  "rounded-2xl p-3.5 sm:p-4",
                  isBlue ? "border border-white/15 bg-white/12 backdrop-blur-md" : "bg-[#f4f7fe]",
                )}
              >
                <div className="text-xl font-black tracking-tight sm:text-2xl">{k.val}</div>
                <div className={cn("mt-0.5 text-[11px] font-medium", isBlue ? "text-white/80" : "text-navy/60")}>
                  {k.label}
                </div>
                <div className={cn("mt-1.5 font-mono text-[10px] font-bold", isBlue ? "text-sky" : "text-brand")}>
                  {k.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Proof Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {tabMeta.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all",
                active
                  ? isBlue
                    ? "bg-white text-navy shadow-md"
                    : "bg-navy text-white shadow-md"
                  : isBlue
                    ? "bg-white/15 text-white/85 hover:bg-white/25"
                    : "bg-mist text-navy/65 hover:bg-navy/10 hover:text-navy",
              )}
            >
              <span>{t.label}</span>
              <span className={cn("font-mono text-[10px] opacity-70")}>{client.tabCounts[t.id]}</span>
            </button>
          );
        })}
      </div>

      {/* Horizontally Scrollable Proof Screenshots */}
      <div className="mt-5 flex gap-4 overflow-x-auto pb-3 no-scrollbar">
        {shown.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onZoom(card, client.name)}
            className="group relative shrink-0 text-left transition-transform duration-300 hover:-translate-y-1"
          >
            <ProofScreenshot card={card} brandName={client.name} />
            <span className="pointer-events-none absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-navy/80 text-white opacity-0 transition group-hover:opacity-100">
              <ZoomIn size={13} />
            </span>
          </button>
        ))}
      </div>

      <div className={cn("mt-2 flex items-center justify-between text-xs", isBlue ? "text-white/75" : "text-navy/45")}>
        <span>Scroll sideways for more · click any screenshot to zoom</span>
        <span className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-wider sm:inline-flex">
          <PhoneCall size={11} /> Live Verified Dashboard Data
        </span>
      </div>
    </div>
  );
}

export default function RankingsShowcase() {
  const [zoomed, setZoomed] = useState<{ card: ProofCard; brandName: string } | null>(null);

  return (
    <section id="rankings" className="relative overflow-hidden bg-white px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-[1260px]">
        <div className="max-w-3xl">
          <Reveal variant="left">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              Verified Live Rankings
            </span>
          </Reveal>
          <Words
            text={"How real rankings\n*actually_look"}
            accentClass="text-brand"
            className="mt-4 text-[clamp(2.4rem,5.2vw,4.5rem)] font-black leading-[1] tracking-[-0.04em]"
          />
          <Reveal delay={180}>
            <p className="mt-4 text-base text-navy/60 sm:text-lg">
              For a local or national business, the Map Pack and AI Overviews decide the call. Every figure below is pulled from live client Google Business Profile &amp; Search Console dashboards.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-10">
          {clients.map((c) => (
            <ClientProofBlock
              key={c.name}
              client={c}
              onZoom={(card, brandName) => setZoomed({ card, brandName })}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-md"
          onClick={() => setZoomed(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                  {zoomed.brandName} · Verified Proof
                </div>
                <h4 className="text-xl font-black text-navy">{zoomed.card.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close zoom"
                className="grid h-9 w-9 place-items-center rounded-full bg-mist text-navy transition hover:bg-navy hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <ProofScreenshot card={zoomed.card} brandName={zoomed.brandName} large />
          </div>
        </div>
      )}
    </section>
  );
}
