import { useState } from "react";
import { ArrowUpRight, PhoneCall, Headphones, CheckCircle2, Globe, ExternalLink } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { cn } from "../utils/cn";

type SiteCategory = "all" | "local" | "featured";

interface BuiltSite {
  id: string;
  name: string;
  category: Exclude<SiteCategory, "all">;
  location: string;
  url: string;
  displayUrl: string;
  phone: string;
  heroTitle: string;
  heroSub: string;
  heroBg: string;
  stats: [string, string][];
  features: string[];
  proofBadge: string;
}

const builtSites: BuiltSite[] = [
  {
    id: "jas-computer",
    name: "Jas Computer Repairs & Sales",
    category: "featured",
    location: "Jacksonville, FL",
    url: "https://www.jascomputersrepair.com/",
    displayUrl: "jascomputersrepair.com",
    phone: "(904) 405-5876",
    heroTitle: "Fast 24–48 Hour Computer & Laptop Repairs in Jacksonville, FL",
    heroSub: "Walk-in Dell, HP, Lenovo, ASUS, Acer & custom desktop repairs on Cassat Ave with a 90-day warranty.",
    heroBg: "from-[#040c22] via-[#0d2864] to-[#1f6bff]",
    stats: [["4.9★", "316 Reviews"], ["#1", "Google Organic"], ["10+ Yrs", "In Business"]],
    features: ["HP & Dell Laptop Specialists", "Same-Day Diagnostics ($50)", "Ranked #1 in Google AI Overview"],
    proofBadge: "#1 Organic + AI Overview",
  },
  {
    id: "tax-maven",
    name: "Tax Maven",
    category: "featured",
    location: "New Windsor & Hudson Valley, NY",
    url: "https://www.taxmaven24.com/",
    displayUrl: "taxmaven24.com",
    phone: "(845) 210-9320",
    heroTitle: "Year-Round Enrolled Agent Tax Prep & Accounting in Hudson Valley",
    heroSub: "Virtual & local individual/business tax filing, bookkeeping, payroll, and IRS representation with 15+ years of expertise.",
    heroBg: "from-[#081b3d] via-[#133b7a] to-[#0ea5e9]",
    stats: [["5.0★", "Google Rating"], ["15+ Yrs", "EA Experience"], ["Top 3", "Map Pack NY"]],
    features: ["Individual & Business Tax Filing", "Bookkeeping & Payroll Support", "Featured in Google AI Overview"],
    proofBadge: "5.0★ Map Pack + AI Pick",
  },
  {
    id: "at-home-inspections",
    name: "At Home Inspections",
    category: "featured",
    location: "Auburn, MI",
    url: "https://athomeinspectionsmi.com/",
    displayUrl: "athomeinspectionsmi.com",
    phone: "(989) 272-2674",
    heroTitle: "Certified Residential Home Inspections in Auburn & Tri-Cities, MI",
    heroSub: "Family-operated InterNACHI Certified inspections with radon testing, well/septic evaluations & same-day digital reports.",
    heroBg: "from-[#06152f] via-[#0e3264] to-[#12b5ff]",
    stats: [["4.9★", "29 Reviews"], ["#1 AI", "Google Pick"], ["Same-Day", "Digital Reports"]],
    features: ["Pre-Purchase & Pre-Listing", "Radon, Water & Well Testing", "#1 Highlighted in AI Overview"],
    proofBadge: "#1 AI Overview + GBP Panel",
  },
  {
    id: "fort-worth-cleaning",
    name: "Restaurant & Commercial Cleaning",
    category: "local",
    location: "Fort Worth, TX",
    url: "https://www.restaurantandcommercialprofessionalcleaning.com/",
    displayUrl: "restaurantandcommercialprofessionalcleaning.com",
    phone: "(817) 231-9796",
    heroTitle: "Commercial & Restaurant Deep Cleaning Services in Fort Worth, TX",
    heroSub: "Health-inspection-ready kitchen degreasing, dining room sanitation, and commercial janitorial contracts across DFW.",
    heroBg: "from-[#051029] via-[#102c66] to-[#2563eb]",
    stats: [["5.0★", "Google Rating"], ["#1", "Map Pack TX"], ["7+ Yrs", "Serving DFW"]],
    features: ["Restaurant Kitchen Deep Clean", "Commercial Janitorial Plans", "#1 Map Pack in Fort Worth, TX"],
    proofBadge: "#1 Fort Worth Map Pack",
  },
  {
    id: "tax-maven-accounting",
    name: "Tax Maven Accounting Portal",
    category: "local",
    location: "Orange & Dutchess County, NY",
    url: "https://www.taxmavenaccountingservices.com/",
    displayUrl: "taxmavenaccountingservices.com",
    phone: "(845) 210-9320",
    heroTitle: "Dedicated Accounting & Small Business Advisory in New Windsor, NY",
    heroSub: "Conversion-focused local accounting portal built to capture high-intent bookkeeping, business formation, and tax advisory leads.",
    heroBg: "from-[#0a1a3c] via-[#1d4ed8] to-[#38bdf8]",
    stats: [["5.0★", "Verified Reviews"], ["24/7", "Client Portal"], ["Local #1", "New Windsor"]],
    features: ["Small Business Bookkeeping", "Entity & LLC Formation", "Secure Online Document Upload"],
    proofBadge: "Regional SEO Expansion",
  },
];

const tabs: { id: SiteCategory; label: string; count: number }[] = [
  { id: "all", label: "All Client Websites", count: builtSites.length },
  { id: "featured", label: "Reference Customers", count: builtSites.filter((s) => s.category === "featured").length },
  { id: "local", label: "Local Service Leaders", count: builtSites.filter((s) => s.category === "local").length },
];

export default function WebsitesBuilt({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [activeTab, setActiveTab] = useState<SiteCategory>("all");
  const [callOverlayId, setCallOverlayId] = useState<string | null>(null);

  const visibleSites =
    activeTab === "all"
      ? builtSites
      : builtSites.filter((s) => s.category === activeTab);

  return (
    <section id="websites" className="relative overflow-hidden bg-[#f8faff] px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-[1260px]">
        <div className="text-center">
          <Reveal variant="blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              <Globe size={13} /> Live Client Portfolio
            </span>
          </Reveal>
          <Words
            text={"Websites we have *built"}
            accentClass="text-brand"
            className="mt-4 text-[clamp(2.4rem,5.2vw,4.4rem)] font-black leading-[1] tracking-[-0.04em]"
          />
          <Reveal delay={160}>
            <p className="mt-3 text-base text-navy/60">
              Hover any card to scroll through the layout. Click any client name or link to visit their live website directly.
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

        {/* Client Website Preview Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleSites.map((site) => {
            const showCallCard = callOverlayId === site.id;

            return (
              <article
                key={site.id}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-navy/10 bg-white shadow-xl shadow-navy/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/15"
              >
                {/* Browser Address Bar */}
                <div className="flex items-center justify-between border-b border-navy/8 bg-[#f1f5ff] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand/50" />
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-3 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-center font-mono text-[10px] font-semibold text-navy/70 transition hover:text-brand"
                  >
                    {site.displayUrl}
                  </a>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${site.name} live website`}
                    className="text-brand transition hover:text-navy"
                  >
                    <ExternalLink size={13} />
                  </a>
                </div>

                {/* Browser Frame Preview (auto-scrolls inner page on hover!) */}
                <div className="relative h-[335px] overflow-hidden bg-mist">
                  {/* Inner tall scrollable page mockup */}
                  <div className="transition-transform duration-[2600ms] ease-in-out group-hover:-translate-y-[42%]">
                    {/* Mini Navbar */}
                    <div className="flex items-center justify-between border-b border-navy/5 bg-white px-4 py-2.5 text-[10px] font-bold text-navy">
                      <span className="truncate pr-2">{site.name}</span>
                      <div className="flex shrink-0 gap-2 text-navy/45">
                        <span>Services</span>
                        <span>Reviews</span>
                        <span className="rounded-full bg-brand px-2 py-0.5 text-white">{site.phone}</span>
                      </div>
                    </div>

                    {/* Mini Hero */}
                    <div className={`bg-gradient-to-br ${site.heroBg} px-5 py-8 text-left text-white`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-sky">
                          {site.location}
                        </span>
                        <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[8px] font-bold text-white">
                          {site.proofBadge}
                        </span>
                      </div>
                      <h4 className="mt-2 text-base font-black leading-snug">{site.heroTitle}</h4>
                      <p className="mt-2 text-[11px] leading-relaxed text-white/80">{site.heroSub}</p>
                      <div className="mt-4 flex gap-2">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-sky px-3 py-1 text-[10px] font-bold text-navy"
                        >
                          Visit Live Site ↗
                        </a>
                        <span className="rounded-full border border-white/25 px-3 py-1 text-[10px] font-semibold">
                          {site.phone}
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
                          <div
                            key={f}
                            className="flex items-center gap-2 rounded-lg border border-navy/8 p-2 text-[11px] font-semibold text-navy"
                          >
                            <CheckCircle2 size={13} className="shrink-0 text-brand" /> {f}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-xl bg-navy p-3.5 text-white">
                        <div className="text-[10px] font-bold text-sky">Built &amp; Ranked by The Search Up</div>
                        <div className="mt-1 text-[11px] text-white/75">
                          Live Local SEO · Map Pack &amp; Google AI Overview Verified
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating "REQUEST A CALL — Talk to this client" overlay card */}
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
                      <h5 className="mt-1 text-base font-black">Talk to {site.name}</h5>
                      <p className="mt-1 text-xs text-white/65">
                        Hear how the website and SEO work went — from our team, or visit their live site.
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
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand to-sky py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                        >
                          <PhoneCall size={13} /> Live Website
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Bar */}
                <div className="flex items-center justify-between gap-2 border-t border-navy/8 bg-white px-5 py-4">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-0 items-center gap-1.5 text-sm font-black text-navy transition hover:text-brand"
                  >
                    <span className="truncate">{site.name}</span>
                    <ArrowUpRight size={15} className="shrink-0 text-brand" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setCallOverlayId(showCallCard ? null : site.id)}
                    className="shrink-0 rounded-full bg-mist px-3 py-1 font-mono text-[10px] font-bold text-brand transition hover:bg-brand hover:text-white"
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
