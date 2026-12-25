import { useRef, type ReactNode } from "react";
import { ChartColumn, Star, Store, ShieldCheck, Sparkles } from "lucide-react";
import { FacebookIcon, GoogleG, InstagramIcon, LinkedinIcon, MetaIcon, ShopifyIcon, TikTokIcon } from "./BrandIcons";
import { Reveal, Words } from "./Reveal";
import { clamp, useDirectScroll, viewProgress } from "../lib/hooks";
import { cn } from "../utils/cn";

interface PlatformCard {
  id: string;
  name: string;
  role: string;
  stat: string;
  node: ReactNode;
  bg?: string;
}

const row1: PlatformCard[] = [
  { id: "google", name: "Google Search & Ads", role: "High-intent capture", stat: "+310% Clicks", node: <GoogleG size={30} /> },
  { id: "gmb", name: "Google Business", role: "Local Map Pack #1", stat: "#1 Local Rank", node: <Store size={28} className="text-emerald-500" /> },
  { id: "meta", name: "Meta Suite", role: "Demand generation", stat: "4.8x ROAS", node: <MetaIcon size={36} /> },
  { id: "facebook", name: "Facebook Ads", role: "Full-funnel retargeting", stat: "1.8M Reach", node: <FacebookIcon size={28} className="text-[#1877f2]" /> },
  { id: "instagram", name: "Instagram", role: "Reels & visual growth", stat: "9.2% Eng.", node: <InstagramIcon size={28} className="text-[#e1306c]" /> },
];

const row2: PlatformCard[] = [
  { id: "linkedin", name: "LinkedIn Ads", role: "B2B ABM pipeline", stat: "$480k Pipeline", node: <LinkedinIcon size={28} className="text-[#0a66c2]" /> },
  { id: "tiktok", name: "TikTok Ads", role: "Viral UGC scale", stat: "3.4M Views", node: <TikTokIcon size={26} className="text-white" />, bg: "bg-black" },
  { id: "shopify", name: "Shopify Plus", role: "High-speed stores", stat: "+58% CRO", node: <ShopifyIcon size={28} className="text-[#95BF47]" /> },
  { id: "analytics", name: "Analytics 4", role: "Server-side CAPI", stat: "100% Tracked", node: <ChartColumn size={26} className="text-orange-500" /> },
  { id: "trustpilot", name: "Trustpilot", role: "Verified social proof", stat: "4.9★ Score", node: <Star size={26} className="text-emerald-400" fill="currentColor" /> },
];

const badges = [
  "Google Premier Partner",
  "Meta Business Partner",
  "BBB Accredited A+",
  "Trustpilot 4.9★",
  "Clutch Top Agency",
  "Semrush Certified",
  "HubSpot Solutions",
  "Shopify Plus Experts",
];

function Tile({ item }: { item: PlatformCard }) {
  return (
    <div className="group relative flex w-[250px] shrink-0 items-center gap-4 overflow-hidden rounded-3xl border border-white/10 bg-[#0b1838] p-4 transition-transform duration-300 hover:-translate-y-1.5 hover:border-sky/50 sm:w-[275px]">
      <div
        className={cn(
          "relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-110",
          item.bg ?? "bg-white",
        )}
      >
        {item.node}
      </div>
      <div className="relative min-w-0 text-left">
        <div className="truncate text-sm font-bold text-white">{item.name}</div>
        <div className="truncate text-xs text-white/55">{item.role}</div>
        <div className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-sky">
          <Sparkles size={10} /> {item.stat}
        </div>
      </div>
    </div>
  );
}

/** Zero-React-re-render 3D Perspective Counter-Gliding Platform Deck */
export default function Platforms() {
  const deckRef = useRef<HTMLDivElement>(null);
  const r1Ref = useRef<HTMLDivElement>(null);
  const r2Ref = useRef<HTMLDivElement>(null);

  const sectionRef = useDirectScroll<HTMLElement>(
    viewProgress,
    (p) => {
      const centered = p - 0.5;
      const tiltX = clamp(Math.abs(centered) * 26, 0, 16);
      const scaleStage = 0.94 + (1 - Math.abs(centered) * 2) * 0.06;
      if (deckRef.current) {
        deckRef.current.style.transform = `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) scale(${scaleStage.toFixed(3)})`;
      }
      if (r1Ref.current) {
        r1Ref.current.style.transform = `translate3d(${(centered * -190).toFixed(1)}px, 0, 0)`;
      }
      if (r2Ref.current) {
        r2Ref.current.style.transform = `translate3d(${(centered * 190).toFixed(1)}px, 0, 0)`;
      }
    },
    0.16,
  );

  return (
    <section
      id="platforms"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050d22] px-4 py-28 text-white sm:px-8"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(31,107,255,0.22), rgba(5,13,34,0) 72%)",
      }}
    >
      {/* Clean Unobstructed Center Header */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal variant="blur">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-sky/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-sky">
            <ShieldCheck size={14} /> Certified &amp; Current Ecosystem
          </div>
        </Reveal>

        <Words
          text={"Every platform\nyour growth *runs_on."}
          accentClass="text-sky"
          className="mt-5 text-[clamp(2.3rem,5vw,4.5rem)] font-black leading-[1.02] tracking-[-0.04em]"
        />

        <Reveal delay={140}>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            We connect your search rankings, paid media channels, and server-side analytics into one synchronized revenue engine.
          </p>
        </Reveal>
      </div>

      {/* Zero-Jank 3D Perspective Counter-Gliding Platform Deck */}
      <div ref={deckRef} className="relative z-10 mt-14 space-y-5 will-change-transform">
        <div ref={r1Ref} className="flex justify-center gap-5 will-change-transform">
          {[...row1, ...row1.slice(0, 2)].map((item, idx) => (
            <Tile key={`${item.id}-${idx}`} item={item} />
          ))}
        </div>
        <div ref={r2Ref} className="flex justify-center gap-5 will-change-transform">
          {[...row2, ...row2.slice(0, 2)].map((item, idx) => (
            <Tile key={`${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Bottom Partner Badges Strip */}
      <div className="relative z-10 mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-2.5">
        {badges.map((b, i) => (
          <Reveal key={b} variant="up" delay={100 + i * 30}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/95 px-4 py-2 text-xs font-bold text-navy shadow-lg transition hover:-translate-y-1 hover:bg-sky">
              <span className="h-2 w-2 rounded-full bg-brand" />
              {b}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
