import { useState } from "react";
import { MapPin, ZoomIn, X, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

type ProofTab = "all" | "maps" | "ai" | "organic";

interface ProofCard {
  id: string;
  tab: Exclude<ProofTab, "all">;
  title: string;
  query: string;
  badge: string;
  image: string;
  alt: string;
}

interface ClientProof {
  num: string;
  name: string;
  location: string;
  url: string;
  displayUrl: string;
  headline: string;
  desc: string;
  theme: "light" | "blue";
  kpis: { val: string; label: string; sub: string }[];
  proofs: ProofCard[];
}

const clients: ClientProof[] = [
  {
    num: "/01",
    name: "Photo's By Jeff",
    location: "Hazel Park, MI",
    url: "https://photosbyjeffrey.com/",
    displayUrl: "photosbyjeffrey.com",
    headline: "#1 in the Map Pack & #1 Featured in Google AI Overview",
    desc: "Standing out in Metro Detroit's competitive portrait and event photography market. Full Google Business Profile optimization, local entity authority, and 5.0★ review momentum propelled Photo's By Jeff to #1 in the Map Pack and #1 in Google's AI Overview in Hazel Park, MI.",
    theme: "blue",
    kpis: [
      { val: "5.0★", label: "145 Google reviews", sub: "7+ years in business" },
      { val: "#1 Rank", label: "Google Map Pack", sub: "Hazel Park, MI" },
      { val: "AI Overview", label: "#1 Featured Pick", sub: "Portrait & event studio" },
    ],
    proofs: [
      {
        id: "jeff-maps",
        tab: "maps",
        title: "#1 Google Map Pack — Hazel Park, MI",
        query: "photography services in hazel park mi",
        badge: "#1 Map Pack 5.0★",
        image: "/proof/photos-by-jeff-mappack.jpg",
        alt: "Photo's By Jeff ranking #1 in Google Map Pack for photography services in Hazel Park MI",
      },
      {
        id: "jeff-ai",
        tab: "ai",
        title: "Google AI Overview — #1 Recommended Studio",
        query: "photography services in hazel park mi",
        badge: "AI Overview #1",
        image: "/proof/photos-by-jeff-ai-overview.jpg",
        alt: "Photo's By Jeff featured #1 in Google AI Overview for photography services in Hazel Park MI",
      },
    ],
  },
  {
    num: "/02",
    name: "Jas Computer Repairs & Sales",
    location: "Jacksonville, FL",
    url: "https://www.jascomputersrepair.com/",
    displayUrl: "jascomputersrepair.com",
    headline: "#1 Organic, Top-3 Map Pack & #1 AI Overview in Jacksonville",
    desc: "Competing against national chains like uBreakiFix and Thumbtack across Duval County. Our technical SEO, service-area landing pages, and Google Business Profile sprint pushed Jas Computer Repairs to #1 organic and #1 in Google AI Overviews.",
    theme: "light",
    kpis: [
      { val: "4.9★", label: "316 Google reviews", sub: "Verified GBP" },
      { val: "#1 Rank", label: "Organic SERP", sub: "laptop repair jacksonville fl" },
      { val: "AI Overview", label: "#1 Quick Comparison", sub: "HP & Dell laptop repair" },
    ],
    proofs: [
      {
        id: "jas-organic",
        tab: "organic",
        title: "#1 Organic Google Ranking",
        query: "laptop repair in jacksonville fl",
        badge: "#1 Organic",
        image: "/proof/jas-computer-organic-1.jpg",
        alt: "Jas Computer Repairs ranking #1 organically on Google for laptop repair in Jacksonville FL",
      },
      {
        id: "jas-ai",
        tab: "ai",
        title: "Google AI Overview — #1 Pick & Comparison",
        query: "hp laptop repair in jacksonville fl",
        badge: "AI Overview #1",
        image: "/proof/jas-computer-ai-overview.jpg",
        alt: "Jas Computer Repairs featured #1 in Google AI Overview for HP laptop repair in Jacksonville FL",
      },
      {
        id: "jas-maps",
        tab: "maps",
        title: "Google Map Pack Top 3 — Jacksonville, FL",
        query: "laptop repair in jacksonville fl",
        badge: "Map Pack",
        image: "/proof/jas-computer-mappack.jpg",
        alt: "Jas Computer Repairs in Google Map Pack for laptop repair in Jacksonville FL",
      },
    ],
  },
  {
    num: "/03",
    name: "Tax Maven",
    location: "New Windsor & Hudson Valley, NY",
    url: "https://taxmavenaccountingservices.com/",
    displayUrl: "taxmavenaccountingservices.com",
    headline: "Map Pack & AI Overview across New Windsor and Hudson Valley",
    desc: "Tax preparation and accounting are fiercely local across New York's Hudson Valley. We optimized Tax Maven's entity signals, Enrolled Agent service pages, and local citations so they appear in the Map Pack and Google AI Overviews across multiple towns.",
    theme: "blue",
    kpis: [
      { val: "5.0★", label: "Perfect Google rating", sub: "15+ years in business" },
      { val: "Map Pack", label: "2 Regional Queries", sub: "New Windsor & Hudson Valley" },
      { val: "AI Overview", label: "Recommended by name", sub: "Year-round EA tax prep" },
    ],
    proofs: [
      {
        id: "tax-maps-nw",
        tab: "maps",
        title: "Google Map Pack — New Windsor, NY",
        query: "accounting services in new windsor ny",
        badge: "Map Pack 5.0★",
        image: "/proof/tax-maven-mappack-new-windsor.jpg",
        alt: "Tax Maven ranking in Google Map Pack for accounting services in New Windsor NY",
      },
      {
        id: "tax-ai",
        tab: "ai",
        title: "Google AI Overview Recommendation",
        query: "tax services in new windsor ny",
        badge: "AI Overview",
        image: "/proof/tax-maven-ai-overview.jpg",
        alt: "Tax Maven recommended inside Google AI Overview for tax services in New Windsor NY",
      },
      {
        id: "tax-maps-hv",
        tab: "maps",
        title: "Google Map Pack — Hudson Valley, NY",
        query: "Tax Services in Hudson Valley, NY",
        badge: "Regional Map Pack",
        image: "/proof/tax-maven-mappack-hudson-valley.jpg",
        alt: "Tax Maven ranking in Google Map Pack for Tax Services in Hudson Valley NY",
      },
    ],
  },
  {
    num: "/04",
    name: "At Home Inspections",
    location: "Auburn, MI",
    url: "https://www.athomeinspectionspro.com/",
    displayUrl: "athomeinspectionspro.com",
    headline: "#1 in Google AI Overviews & Featured Knowledge Panel",
    desc: "Home buyers search with immediate intent before closing. By aligning structured LocalBusiness schema, review velocity, and Tri-Cities service coverage, At Home Inspections became Google's #1 highlighted AI Overview recommendation in Auburn, MI.",
    theme: "light",
    kpis: [
      { val: "4.9★", label: "29 Google reviews", sub: "Auburn, MI leader" },
      { val: "#1 AI Pick", label: "Google AI Overview", sub: "Residential & general queries" },
      { val: "Knowledge", label: "Branded GBP Panel", sub: "Direct call & website clicks" },
    ],
    proofs: [
      {
        id: "ahi-ai-1",
        tab: "ai",
        title: "Google AI Overview — #1 Highlighted Inspector",
        query: "home inspections in auburn mi",
        badge: "AI Overview #1",
        image: "/proof/at-home-inspections-ai-overview-2.jpg",
        alt: "At Home Inspections featured #1 in Google AI Overview for home inspections in Auburn MI",
      },
      {
        id: "ahi-ai-2",
        tab: "ai",
        title: "AI Overview — Residential Home Inspections",
        query: "Residential home inspections in auburn mi",
        badge: "AI Overview #1",
        image: "/proof/at-home-inspections-ai-overview-1.jpg",
        alt: "At Home Inspections top local option in Google AI Overview for residential home inspections in Auburn MI",
      },
      {
        id: "ahi-gbp",
        tab: "organic",
        title: "Featured Google Knowledge Panel & GBP",
        query: "Residential home inspections in auburn mi",
        badge: "GBP Knowledge Panel",
        image: "/proof/at-home-inspections-gbp.jpg",
        alt: "At Home Inspections featured Google Business Profile panel in Auburn MI",
      },
    ],
  },
  {
    num: "/05",
    name: "Restaurant & Commercial Cleaning",
    location: "Fort Worth, TX",
    url: "https://www.restaurantandcommercialprofessionalcleaning.com/",
    displayUrl: "restaurantandcommercialprofessionalcleaning.com",
    headline: "#1 in the Fort Worth Map Pack for Commercial & Restaurant Cleaning",
    desc: "Commercial janitorial and restaurant hood/kitchen cleaning contracts in DFW are high-ticket B2B leads. Our local SEO and GBP optimization secured the #1 Map Pack position in Fort Worth above established multi-location competitors.",
    theme: "blue",
    kpis: [
      { val: "5.0★", label: "Perfect Google rating", sub: "7+ years in business" },
      { val: "#1 Rank", label: "Fort Worth Map Pack", sub: "Commercial cleaning" },
      { val: "Direct", label: "Website & Call Clicks", sub: "High-intent B2B leads" },
    ],
    proofs: [
      {
        id: "fwc-maps",
        tab: "maps",
        title: "#1 Google Map Pack — Fort Worth, TX",
        query: "Commercial Professional Cleaning Service Fort Worth, TX",
        badge: "#1 Map Pack",
        image: "/proof/fort-worth-cleaning-mappack.jpg",
        alt: "Restaurant and Commercial Professional Cleaning Service ranking #1 in Google Map Pack in Fort Worth TX",
      },
    ],
  },
];

const tabMeta: { id: ProofTab; label: string }[] = [
  { id: "all", label: "All Verified Proof" },
  { id: "maps", label: "Google Map Pack" },
  { id: "ai", label: "AI Overview" },
  { id: "organic", label: "Organic & GBP" },
];

function ClientProofBlock({
  client,
  onZoom,
}: {
  client: ClientProof;
  onZoom: (card: ProofCard, client: ClientProof) => void;
}) {
  const [activeTab, setActiveTab] = useState<ProofTab>("all");
  const isBlue = client.theme === "blue";

  const availableTabs = tabMeta.filter(
    (t) => t.id === "all" || client.proofs.some((p) => p.tab === t.id),
  );

  const shown =
    activeTab === "all"
      ? client.proofs
      : client.proofs.filter((p) => p.tab === activeTab);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] p-5 shadow-2xl transition-all sm:rounded-[2.5rem] sm:p-10",
        isBlue
          ? "bg-gradient-to-br from-[#071845] via-brand to-[#0ea5e9] text-white shadow-brand/25"
          : "border border-navy/10 bg-white text-navy shadow-navy/8",
      )}
    >
      {/* Top Row: Name + KPI Cards + Big Index Number */}
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-8">
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 max-w-full">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-2xl font-black tracking-tight sm:text-4xl">{client.name}</h3>
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex max-w-full items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-bold transition",
                    isBlue
                      ? "border border-white/25 bg-white/15 text-white hover:bg-white hover:text-navy"
                      : "border border-brand/20 bg-brand/5 text-brand hover:bg-brand hover:text-white",
                  )}
                >
                  <span className="truncate">{client.displayUrl}</span>
                  <ArrowUpRight size={12} className="shrink-0" />
                </a>
              </div>
              <div
                className={cn(
                  "mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold",
                  isBlue ? "text-white/80" : "text-navy/55",
                )}
              >
                <MapPin size={13} className={isBlue ? "text-sky" : "text-brand"} />
                {client.location}
              </div>
            </div>
            <span
              className={cn(
                "font-mono text-4xl font-black tracking-tighter lg:hidden",
                isBlue ? "text-white/25" : "text-navy/15",
              )}
            >
              {client.num}
            </span>
          </div>

          <div className={cn("mt-4 text-base font-extrabold sm:text-lg", isBlue ? "text-sky" : "text-brand")}>
            {client.headline}
          </div>
          <p className={cn("mt-2 max-w-xl text-sm leading-relaxed", isBlue ? "text-white/85" : "text-navy/65")}>
            {client.desc}
          </p>
        </div>

        <div className="flex flex-col items-end gap-4">
          <span
            className={cn(
              "hidden font-mono text-5xl font-black leading-none tracking-tighter lg:block",
              isBlue ? "text-white/25" : "text-navy/12",
            )}
          >
            {client.num}
          </span>
          <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {client.kpis.map((k) => (
              <div
                key={k.label}
                className={cn(
                  "rounded-2xl p-3.5 sm:p-4",
                  isBlue ? "border border-white/15 bg-white/12 backdrop-blur-md" : "bg-[#f4f7fe]",
                )}
              >
                <div className="text-lg font-black tracking-tight sm:text-2xl">{k.val}</div>
                <div className={cn("mt-0.5 text-[11px] font-medium", isBlue ? "text-white/85" : "text-navy/60")}>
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
      {availableTabs.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {availableTabs.map((t) => {
            const active = activeTab === t.id;
            const count =
              t.id === "all"
                ? client.proofs.length
                : client.proofs.filter((p) => p.tab === t.id).length;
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
                <span className="font-mono text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Real Screenshot Proof Grid */}
      <div
        className={cn(
          "mt-6 grid gap-5",
          shown.length === 1
            ? "grid-cols-1 max-w-2xl"
            : shown.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {shown.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onZoom(card, client)}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-1.5",
              isBlue
                ? "border border-white/20 bg-navy/40 shadow-xl hover:border-sky/60"
                : "border border-navy/10 bg-[#f8faff] shadow-md hover:border-brand/40 hover:shadow-xl",
            )}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1224]">
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/85 px-2.5 py-1 font-mono text-[10px] font-bold text-sky backdrop-blur-md">
                <Sparkles size={10} /> {card.badge}
              </span>
              <span className="pointer-events-none absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-brand text-white opacity-0 shadow-lg transition group-hover:opacity-100">
                <ZoomIn size={14} />
              </span>
            </div>

            <div className={cn("p-4", isBlue ? "text-white" : "text-navy")}>
              <div className="text-sm font-black leading-snug">{card.title}</div>
              <div
                className={cn(
                  "mt-1 truncate font-mono text-[11px]",
                  isBlue ? "text-white/70" : "text-navy/55",
                )}
              >
                Query: “{card.query}”
              </div>
            </div>
          </button>
        ))}
      </div>

      <div
        className={cn(
          "mt-4 flex items-center justify-between text-xs",
          isBlue ? "text-white/75" : "text-navy/45",
        )}
      >
        <span>Click any live Google screenshot to inspect full resolution</span>
        <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider sm:inline-flex">
          <CheckCircle2 size={12} /> Unedited Live SERP &amp; AI Overview Proof
        </span>
      </div>
    </div>
  );
}

export default function RankingsShowcase() {
  const [zoomed, setZoomed] = useState<{ card: ProofCard; client: ClientProof } | null>(null);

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
              For a local service business, the Map Pack, #1 Organic spot, and Google AI Overviews decide who gets the phone call. Every screenshot below is unedited live proof from our active clients.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-10">
          {clients.map((c) => (
            <ClientProofBlock
              key={c.name}
              client={c}
              onZoom={(card, client) => setZoomed({ card, client })}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/85 p-4 backdrop-blur-md"
          onClick={() => setZoomed(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                  {zoomed.client.name} · {zoomed.card.badge}
                </div>
                <h4 className="text-lg font-black text-navy sm:text-xl">{zoomed.card.title}</h4>
                <div className="font-mono text-xs text-navy/55">
                  Search query: “{zoomed.card.query}”
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={zoomed.client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition hover:bg-navy"
                >
                  Visit Live Site <ArrowUpRight size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setZoomed(null)}
                  aria-label="Close zoom"
                  className="grid h-9 w-9 place-items-center rounded-full bg-mist text-navy transition hover:bg-navy hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-navy/10 bg-[#0b1224]">
              <img
                src={zoomed.card.image}
                alt={zoomed.card.alt}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
