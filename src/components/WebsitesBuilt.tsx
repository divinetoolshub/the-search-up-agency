import { useState } from "react";
import { ArrowUpRight, PhoneCall, Headphones, CheckCircle2, Globe } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

type SiteCategory = "services" | "reference" | "products";

interface BuiltSite {
  id: string;
  name: string;
  category: SiteCategory;
  location: string;
  heroTitle: string;
  heroSub: string;
  accent: string;
  heroBg: string;
  stats: [string, string][];
  features: string[];
  allowClientCall?: boolean;
}

const builtSites: BuiltSite[] = [
  {
    id: "malibu-gutters",
    name: "Malibu Gutters",
    category: "reference",
    location: "Anaheim, CA",
    heroTitle: "Seamless Gutter Installation for Superior Performance",
    heroSub: "Custom copper, aluminum & leaf-guard protection engineered for California homes.",
    accent: "#1f6bff",
    heroBg: "from-[#0a1a3c] via-[#12306b] to-[#1f6bff]",
    stats: [["1,400+", "Homes Protected"], ["5.0★", "Google Rating"], ["25 Yr", "Warranty"]],
    features: ["Copper Gutter Specialist", "Leaf Guard Systems", "Same-Week Installation"],
    allowClientCall: true,
  },
  {
    id: "kritical-towing",
    name: "Kritical Towing Inc.",
    category: "reference",
    location: "La Puente, CA",
    heroTitle: "Trusted Towing & Roadside Assistance in La Puente, CA",
    heroSub: "24/7 flatbed towing, jump starts, lockouts and rapid dispatch under 25 minutes.",
    accent: "#12b5ff",
    heroBg: "from-[#050d22] via-[#0b2459] to-[#164e8c]",
    stats: [["24/7", "Live Dispatch"], ["18 min", "Avg Arrival"], ["4.9★", "320+ Reviews"]],
    features: ["Roadside Assistance", "Flatbed Towing", "Emergency Recovery"],
    allowClientCall: true,
  },
  {
    id: "bill-albright",
    name: "Bill Albright Real Estate",
    category: "reference",
    location: "Kent, WA",
    heroTitle: "Your Trusted Real Estate Partner for Smart Property Decisions",
    heroSub: "Unlock local market intelligence with 18+ years of Pacific Northwest negotiation expertise.",
    accent: "#0ea5e9",
    heroBg: "from-[#0f172a] via-[#1e3a5f] to-[#0c4a6e]",
    stats: [["450+", "Homes Sold"], ["18+", "Years Exp"], ["98%", "Client Satisfaction"]],
    features: ["Home Valuation Engine", "Luxury Buyer Concierge", "Off-Market Listings"],
    allowClientCall: true,
  },
  {
    id: "aura-apparel",
    name: "Aura Apparel Store",
    category: "products",
    location: "New York, NY",
    heroTitle: "Minimalist Organic Linen Crafted for Everyday Luxury",
    heroSub: "Headless Shopify Plus storefront scoring 99 PageSpeed with +58% checkout conversion.",
    accent: "#2563eb",
    heroBg: "from-[#0a1a3c] via-[#1d4ed8] to-[#38bdf8]",
    stats: [["+418%", "Organic Rev"], ["99", "PageSpeed"], ["5.4x", "Meta ROAS"]],
    features: ["1-Click Express Checkout", "AI Fit Finder", "Global Multi-Currency"],
  },
  {
    id: "cloudpulse-hq",
    name: "CloudPulse HQ",
    category: "services",
    location: "San Francisco, CA",
    heroTitle: "Zero-Latency Kubernetes & Cloud Observability Platform",
    heroSub: "Interactive B2B SaaS marketing site built for developer trust and 3.8x demo conversions.",
    accent: "#1f6bff",
    heroBg: "from-[#040b1d] via-[#0c2356] to-[#1f6bff]",
    stats: [["3.8x", "Demo Pipeline"], ["99.99%", "Uptime SLA"], ["42ms", "TTFB Speed"]],
    features: ["Interactive Live Sandbox", "SOC2 Trust Center", "Programmatic Docs SEO"],
  },
  {
    id: "apex-health",
    name: "Apex Health Group",
    category: "services",
    location: "Dallas, TX",
    heroTitle: "Same-Day Urgent & Pediatric Care Across 12 Texas Clinics",
    heroSub: "Multi-location patient booking portal ranking #1 in the Local Map Pack across 12 cities.",
    accent: "#10b981",
    heroBg: "from-[#062138] via-[#0d3b66] to-[#12b5ff]",
    stats: [["12", "Cities #1"], ["6.8x", "Ad ROAS"], ["90s", "Online Booking"]],
    features: ["Real-Time Wait Times", "HIPAA Intake Forms", "Insurance Checker"],
  },
];

const tabs: { id: SiteCategory; label: string; count: number }[] = [
  { id: "services", label: "Services", count: 29 },
  { id: "reference", label: "Reference Customers", count: 10 },
  { id: "products", label: "Products", count: 5 },
];

export default function WebsitesBuilt({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [activeTab, setActiveTab] = useState<SiteCategory>("reference");
  const [callOverlayId, setCallOverlayId] = useState<string | null>(null);

  const visibleSites =
    activeTab === "reference"
      ? builtSites.filter((s) => s.category === "reference")
      : activeTab === "services"
        ? [...builtSites.filter((s) => s.category === "services"), builtSites[1]]
        : [...builtSites.filter((s) => s.category === "products"), builtSites[0], builtSites[2]];

  return (
    <section id="websites" className="relative overflow-hidden bg-[#f8faff] px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-[1260px]">
        <div className="text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              <Globe size={13} /> Live Portfolio
            </span>
          </Reveal>
          <Words
            text={"Websites we have *built"}
            accentClass="text-brand"
            className="mt-4 text-[clamp(2.4rem,5.2vw,4.4rem)] font-black leading-[1] tracking-[-0.04em]"
          />
          <Reveal delay={160}>
            <p className="mt-3 text-base text-navy/60">
              Hover any card to scroll through the full page. Click a client to request a reference call or visit.
            </p>
          </Reveal>

          {/* Category Tabs Pill */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-navy/10 bg-white p-1.5 shadow-sm">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setCallOverlayId(null);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300",
                  activeTab === t.id
                    ? "bg-gradient-to-r from-brand to-sky text-white shadow-lg shadow-brand/30"
                    : "text-navy/65 hover:text-navy",
                )}
              >
                <span>{t.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-mono text-[11px]",
                    activeTab === t.id ? "bg-white/25 text-white" : "bg-mist text-navy/60",
                  )}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Website Preview Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleSites.map((site) => {
            const showCallCard = callOverlayId === site.id;

            return (
              <article
                key={site.id}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-navy/10 bg-white shadow-xl shadow-navy/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/15"
              >
                {/* Browser Frame Preview (auto-scrolls inner page on hover!) */}
                <div className="relative h-[340px] overflow-hidden bg-mist">
                  {/* Inner tall scrollable page mockup */}
                  <div className="transition-transform duration-[2600ms] ease-in-out group-hover:-translate-y-[42%]">
                    {/* Mini Navbar */}
                    <div className="flex items-center justify-between bg-white px-4 py-2.5 text-[10px] font-bold text-navy border-b border-navy/5">
                      <span>{site.name}</span>
                      <div className="flex gap-2.5 text-navy/45">
                        <span>Home</span>
                        <span>Services</span>
                        <span>Reviews</span>
                        <span className="rounded-full bg-brand px-2 py-0.5 text-white">Get Quote</span>
                      </div>
                    </div>

                    {/* Mini Hero */}
                    <div className={`bg-gradient-to-br ${site.heroBg} px-5 py-9 text-left text-white`}>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-sky">
                        {site.location} · Verified Partner
                      </span>
                      <h4 className="mt-2 text-lg font-black leading-snug">{site.heroTitle}</h4>
                      <p className="mt-2 text-[11px] leading-relaxed text-white/75">{site.heroSub}</p>
                      <div className="mt-4 flex gap-2">
                        <span className="rounded-full bg-sky px-3 py-1 text-[10px] font-bold text-navy">
                          Free Estimate
                        </span>
                        <span className="rounded-full border border-white/25 px-3 py-1 text-[10px] font-semibold">
                          Call Now
                        </span>
                      </div>
                    </div>

                    {/* Mini Feature Cards (revealed as you hover & scroll down) */}
                    <div className="bg-white p-5 text-left">
                      <div className="grid grid-cols-3 gap-2">
                        {site.stats.map(([val, lbl]) => (
                          <div key={lbl} className="rounded-xl bg-[#f4f7fe] p-2.5 text-center">
                            <div className="text-sm font-black text-navy">{val}</div>
                            <div className="text-[9px] text-navy/55">{lbl}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 space-y-2">
                        {site.features.map((f) => (
                          <div key={f} className="flex items-center gap-2 rounded-lg border border-navy/8 p-2 text-[11px] font-semibold text-navy">
                            <CheckCircle2 size={13} className="text-brand" /> {f}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-xl bg-navy p-3.5 text-white">
                        <div className="text-[10px] font-bold text-sky">Built &amp; Ranked by The Search Up</div>
                        <div className="mt-1 text-[11px] text-white/75">
                          98+ Google PageSpeed · Mobile-First CRO Architecture
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating "REQUEST A CALL — Talk to this client" overlay card (matches Image 5!) */}
                  {showCallCard && (
                    <div className="card-in absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white/15 bg-[#0a1226]/95 p-4 text-left text-white shadow-2xl backdrop-blur-xl">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky">
                          Request a Call
                        </span>
                        <button
                          type="button"
                          onClick={() => setCallOverlayId(null)}
                          className="text-xs text-white/50 hover:text-white"
                        >
                          ✕
                        </button>
                      </div>
                      <h5 className="mt-1 text-base font-black">Talk to this client</h5>
                      <p className="mt-1 text-xs text-white/65">
                        Hear how the work went — from our team, or directly from the owner.
                      </p>
                      <div className="mt-3.5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (onNavigate) onNavigate("/contact");
                            else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                        >
                          <Headphones size={13} /> Call Sales
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (onNavigate) onNavigate("/contact");
                            else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand to-sky py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                        >
                          <PhoneCall size={13} /> Call Client
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Bar */}
                <div className="flex items-center justify-between border-t border-navy/8 bg-white px-5 py-4">
                  <button
                    type="button"
                    onClick={() => setCallOverlayId(showCallCard ? null : site.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-black text-navy transition hover:text-brand"
                  >
                    {site.name}
                    <ArrowUpRight size={15} className="text-brand" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCallOverlayId(showCallCard ? null : site.id)}
                    className="rounded-full bg-mist px-3 py-1 font-mono text-[10px] font-bold text-brand transition hover:bg-brand hover:text-white"
                  >
                    {showCallCard ? "Close" : "Talk to client"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
