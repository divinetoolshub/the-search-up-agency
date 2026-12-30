import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  PhoneCall,
  Headphones,
  Globe,
  ExternalLink,
  Maximize2,
  MousePointerClick,
  X,
  Loader2,
} from "lucide-react";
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
  proofBadge: string;
}

const builtSites: BuiltSite[] = [
  {
    id: "photos-by-jeff",
    name: "Photos by Jeff",
    category: "featured",
    location: "Event & Commercial Photography",
    url: "https://www.photosbyjeff.ca/",
    displayUrl: "photosbyjeff.ca",
    phone: "Verified Client",
    proofBadge: "Featured Client #1",
  },
  {
    id: "jas-computer",
    name: "Jas Computer Repairs & Sales",
    category: "featured",
    location: "Jacksonville, FL",
    url: "https://www.jascomputersrepair.com/",
    displayUrl: "jascomputersrepair.com",
    phone: "(904) 405-5876",
    proofBadge: "#1 Organic + AI Overview",
  },
  {
    id: "tax-maven",
    name: "Tax Maven",
    category: "featured",
    location: "New Windsor & Hudson Valley, NY",
    url: "https://taxmavenaccountingservices.com/",
    displayUrl: "taxmavenaccountingservices.com",
    phone: "(845) 210-9320",
    proofBadge: "5.0★ Map Pack + AI Pick",
  },
  {
    id: "at-home-inspections",
    name: "At Home Inspections",
    category: "featured",
    location: "Auburn, MI",
    url: "https://www.athomeinspectionspro.com/",
    displayUrl: "athomeinspectionspro.com",
    phone: "(989) 272-2674",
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
    proofBadge: "#1 Fort Worth Map Pack",
  },
];

const tabs: { id: SiteCategory; label: string; count: number }[] = [
  { id: "all", label: "All Client Websites", count: builtSites.length },
  { id: "featured", label: "Reference Customers", count: builtSites.filter((s) => s.category === "featured").length },
  { id: "local", label: "Local Service Leaders", count: builtSites.filter((s) => s.category === "local").length },
];

const DESKTOP_W = 1280;
const FRAME_H = 340;

function LiveSiteFrame({
  site,
  interactive,
}: {
  site: BuiltSite;
  interactive: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [boxWidth, setBoxWidth] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setBoxWidth(w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    // Mount live external iframe ONLY when this card nears the viewport (0 MB initial load!)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          io.disconnect();
        }
      },
      { rootMargin: "180px 0px" },
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const scale = boxWidth > 0 ? boxWidth / DESKTOP_W : 0.28;
  const frameHeight = boxWidth > 0 && boxWidth < 500 ? 240 : FRAME_H;
  const iframeHeight = interactive ? Math.ceil(frameHeight / scale) : 1800;

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden bg-[#0a1428]"
      style={{ height: frameHeight }}
    >
      {/* Loading Shimmer */}
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#07132c] via-[#0c214e] to-[#13387c] text-white/80">
          <Loader2 size={22} className="animate-spin text-sky" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-sky/90">
            Loading live site…
          </span>
          <span className="text-xs font-semibold text-white/60">{site.displayUrl}</span>
        </div>
      )}

      {/* Full-width 1280px desktop iframe scaled cleanly to exact card width (prevents Chrome mobile <980px iframe shrink bug) */}
      <div
        className={cn(
          "absolute left-0 top-0 origin-top-left transition-transform duration-[3200ms] ease-in-out",
          !interactive && "group-hover:-translate-y-[26%]",
        )}
        style={{
          width: DESKTOP_W,
          height: iframeHeight,
          transform: `scale(${scale})`,
        }}
      >
        {shouldMount && (
          <iframe
            src={site.url}
            title={`${site.name} live website`}
            width={DESKTOP_W}
            height={iframeHeight}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            style={{
              width: `${DESKTOP_W}px`,
              height: `${iframeHeight}px`,
              maxWidth: "none",
            }}
            className={cn(
              "block border-0 bg-white transition-opacity duration-500",
              loaded ? "opacity-100" : "opacity-0",
              interactive ? "pointer-events-auto" : "pointer-events-none",
            )}
          />
        )}
      </div>

      {/* Subtle top-left live badge when not interacting */}
      {!interactive && loaded && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1 font-mono text-[10px] font-bold text-white shadow-lg backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          LIVE · {site.proofBadge}
        </div>
      )}
    </div>
  );
}

export default function WebsitesBuilt({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [activeTab, setActiveTab] = useState<SiteCategory>("all");
  const [callOverlayId, setCallOverlayId] = useState<string | null>(null);
  const [interactiveId, setInteractiveId] = useState<string | null>(null);
  const [fullscreenSite, setFullscreenSite] = useState<BuiltSite | null>(null);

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
              Real live client websites embedded directly below. Hover to preview, click <strong className="text-navy">Interact</strong> to browse inside the card, or expand fullscreen.
            </p>
          </Reveal>

          {/* Category Tabs Pill */}
          <div className="mt-7 inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-2xl border border-navy/10 bg-white p-1.5 shadow-sm sm:mt-8 sm:rounded-full">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setCallOverlayId(null);
                  setInteractiveId(null);
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-300 sm:gap-2 sm:rounded-full sm:px-5 sm:py-2.5 sm:text-sm",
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

        {/* Client Live Website Preview Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleSites.map((site) => {
            const showCallCard = callOverlayId === site.id;
            const isInteractive = interactiveId === site.id;

            return (
              <article
                key={site.id}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-navy/10 bg-white shadow-xl shadow-navy/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/15"
              >
                {/* Browser Address Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-navy/8 bg-[#f1f5ff] px-3.5 py-2.5">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand/40" />
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-center font-mono text-[10px] font-semibold text-navy/75 transition hover:text-brand"
                  >
                    {site.displayUrl}
                  </a>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setInteractiveId(isInteractive ? null : site.id)}
                      title={isInteractive ? "Lock preview scroll" : "Interact with live site"}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold transition",
                        isInteractive
                          ? "bg-brand text-white"
                          : "bg-white text-navy/70 hover:bg-brand/10 hover:text-brand",
                      )}
                    >
                      <MousePointerClick size={10} />
                      <span className="hidden sm:inline">{isInteractive ? "Live" : "Interact"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFullscreenSite(site)}
                      aria-label={`Fullscreen preview of ${site.name}`}
                      title="Expand fullscreen"
                      className="grid h-6 w-6 place-items-center rounded-full bg-white text-navy/70 transition hover:bg-brand hover:text-white"
                    >
                      <Maximize2 size={11} />
                    </button>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${site.name} in new tab`}
                      title="Open in new tab"
                      className="grid h-6 w-6 place-items-center rounded-full bg-white text-brand transition hover:bg-navy hover:text-white"
                    >
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>

                {/* Real Live Website Frame */}
                <div className="relative">
                  <LiveSiteFrame site={site} interactive={isInteractive} />

                  {/* Floating "REQUEST A CALL — Talk to this client" overlay card */}
                  {showCallCard && (
                    <div className="card-in absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white/15 bg-[#0a1226]/95 p-4 text-left text-white shadow-2xl backdrop-blur-xl">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky">
                          Request a Call · {site.location}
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
                        Hear how the website and SEO campaign performed — from our team, or visit their live site directly.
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
                          <PhoneCall size={13} /> Open Site
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Bar */}
                <div className="flex items-center justify-between gap-2 border-t border-navy/8 bg-white px-5 py-4">
                  <div className="min-w-0">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1.5 text-sm font-black text-navy transition hover:text-brand"
                    >
                      <span className="truncate">{site.name}</span>
                      <ArrowUpRight size={15} className="shrink-0 text-brand" />
                    </a>
                    <div className="truncate font-mono text-[10px] text-navy/45">
                      {site.location} · {site.phone}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCallOverlayId(showCallCard ? null : site.id)}
                    className="shrink-0 rounded-full bg-mist px-3 py-1.5 font-mono text-[10px] font-bold text-brand transition hover:bg-brand hover:text-white"
                  >
                    {showCallCard ? "Close" : "Talk to client"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Interactive Live Site Modal */}
      {fullscreenSite && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-navy/85 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setFullscreenSite(null)}
        >
          <div
            className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-navy/10 bg-[#f4f7fe] px-5 py-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <h4 className="truncate text-sm font-black text-navy sm:text-base">
                    {fullscreenSite.name}
                  </h4>
                  <span className="hidden rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-brand sm:inline">
                    {fullscreenSite.proofBadge}
                  </span>
                </div>
                <div className="truncate font-mono text-[11px] text-navy/55">
                  {fullscreenSite.url}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={fullscreenSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition hover:bg-navy"
                >
                  Open in New Tab <ArrowUpRight size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setFullscreenSite(null)}
                  aria-label="Close fullscreen preview"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy shadow-sm transition hover:bg-navy hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <iframe
              src={fullscreenSite.url}
              title={`${fullscreenSite.name} fullscreen live preview`}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer"
              className="h-full w-full flex-1 border-0 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
