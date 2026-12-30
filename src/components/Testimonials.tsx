import { useRef, useState } from "react";
import { Play, Quote, Star, Video, X, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { clamp, useDirectScroll, viewProgress } from "../lib/hooks";
import { cn } from "../utils/cn";

const written = [
  {
    q: "Hitting #1 in the Google Map Pack with 145 five-star reviews and getting featured first in Google's AI Overview in Hazel Park brought nonstop portrait and event bookings.",
    n: "Photo's By Jeff",
    r: "Hazel Park, MI · 5.0★ (145 Reviews)",
    metric: "#1 Map Pack + AI Pick",
    url: "https://photosbyjeffrey.com/",
    c: "from-brand to-sky",
  },
  {
    q: "We jumped to #1 organically in Jacksonville for laptop repair and now show up as Google's #1 AI Overview pick ahead of national chains like uBreakiFix.",
    n: "Jas Computer Repairs",
    r: "Jacksonville, FL · 4.9★ (316 Reviews)",
    metric: "#1 Organic + AI Pick",
    url: "https://www.jascomputersrepair.com/",
    c: "from-brand to-sky",
  },
  {
    q: "Ranking in the Map Pack across both New Windsor and the Hudson Valley — plus getting recommended by name in Google AI Overviews — transformed our tax season bookings.",
    n: "Raymond · Tax Maven",
    r: "New Windsor, NY · 5.0★ Rated EA",
    metric: "5.0★ Map Pack + AI",
    url: "https://taxmavenaccountingservices.com/",
    c: "from-[#0a1a3c] to-brand",
  },
  {
    q: "Google's AI Overview now highlights At Home Inspections first for residential home inspections in Auburn, MI, bringing consistent pre-purchase calls every week.",
    n: "Shane Cobb",
    r: "Owner, At Home Inspections · Auburn, MI",
    metric: "#1 AI Overview Pick",
    url: "https://www.athomeinspectionspro.com/",
    c: "from-[#1d4ed8] to-sky",
  },
  {
    q: "Securing the #1 Google Map Pack spot for commercial and restaurant cleaning in Fort Worth brought us high-value B2B contracts without relying on cold outreach.",
    n: "Fort Worth Commercial Cleaning",
    r: "Fort Worth, TX · 5.0★ Rated",
    metric: "#1 Fort Worth Map Pack",
    url: "https://www.restaurantandcommercialprofessionalcleaning.com/",
    c: "from-brand to-[#0ea5e9]",
  },
  {
    q: "Our new website and local SEO foundation paid for itself fast. Calls from Google Business Profile and organic search keep compounding every single month.",
    n: "Tax Maven Accounting",
    r: "Hudson Valley, NY · 15+ Yrs Experience",
    metric: "Top 3 Regional SEO",
    url: "https://www.taxmavenaccountingservices.com/",
    c: "from-[#0a1a3c] to-[#2563eb]",
  },
];

const videoStories = [
  {
    q: "Ranking #1 in Hazel Park's Google Map Pack alongside 145 five-star reviews and being Google's #1 AI Overview studio recommendation keeps our calendar booked out.",
    n: "Photo's By Jeff",
    r: "Hazel Park, MI · 5.0★ (145 Google Reviews)",
    i: "PJ",
    result: "#1 Google Map Pack + #1 Google AI Overview",
    url: "https://photosbyjeffrey.com/",
    displayUrl: "photosbyjeffrey.com",
  },
  {
    q: "Going #1 organic for 'laptop repair in jacksonville fl' and beating national repair chains in Google's AI Overview completely changed our daily walk-in volume.",
    n: "Jas Computer Repairs & Sales",
    r: "Jacksonville, FL · 4.9★ (316 Google Reviews)",
    i: "JC",
    result: "#1 Organic SERP + #1 Google AI Overview",
    url: "https://www.jascomputersrepair.com/",
    displayUrl: "jascomputersrepair.com",
  },
  {
    q: "Clients across New Windsor and Hudson Valley now find us directly in the Google Map Pack and AI Overviews before tax season even peaks.",
    n: "Tax Maven",
    r: "New Windsor & Hudson Valley, NY · 5.0★",
    i: "TM",
    result: "Top-3 Map Pack (2 Regions) + AI Overview Cited",
    url: "https://taxmavenaccountingservices.com/",
    displayUrl: "taxmavenaccountingservices.com",
  },
  {
    q: "Being highlighted #1 in Google's AI Overview alongside our Knowledge Panel in Auburn, MI gives homebuyers instant confidence to call us first.",
    n: "At Home Inspections",
    r: "Shane Cobb · Auburn, MI · 4.9★ (29 Reviews)",
    i: "AH",
    result: "#1 AI Overview Across Residential Queries + GBP Panel",
    url: "https://www.athomeinspectionspro.com/",
    displayUrl: "athomeinspectionspro.com",
  },
  {
    q: "Holding the #1 Map Pack position in Fort Worth for commercial & restaurant cleaning brings steady inbound calls from restaurant owners every week.",
    n: "Restaurant & Commercial Cleaning",
    r: "Fort Worth, TX · 5.0★ Verified",
    i: "RC",
    result: "#1 Google Map Pack — Fort Worth, TX",
    url: "https://www.restaurantandcommercialprofessionalcleaning.com/",
    displayUrl: "restaurantandcommercialprofessionalcleaning.com",
  },
];

/** Zero-React-re-render Opposing Horizontal Parallax Testimonials */
export default function Testimonials() {
  const lane1Ref = useRef<HTMLDivElement>(null);
  const lane2Ref = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<(typeof videoStories)[number] | null>(null);

  const sectionRef = useDirectScroll<HTMLElement>(
    viewProgress,
    (p) => {
      const delta = clamp(p, 0, 1) - 0.5;
      if (lane1Ref.current) {
        lane1Ref.current.style.transform = `translate3d(${(delta * -260).toFixed(1)}px, 0, 0)`;
      }
      if (lane2Ref.current) {
        lane2Ref.current.style.transform = `translate3d(${(delta * 240 - 180).toFixed(1)}px, 0, 0)`;
      }
    },
    0.16,
  );

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f3f7ff] to-white py-28"
    >
      {/* Header */}
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-8">
        <Reveal variant="blur">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-brand">
            <Star size={12} fill="currentColor" /> Client Stories · 4.9★ Rated
          </span>
        </Reveal>
        <Words
          text={"In their words,\nand in *their_voices."}
          accentClass="text-brand"
          className="mt-4 text-[clamp(2.2rem,4.8vw,4.2rem)] font-black leading-[1.02] tracking-[-0.04em] text-navy"
        />
      </div>

      {/* Lane 1: Written Reviews */}
      <div className="mt-14 px-4 sm:px-8">
        <div className="mx-auto mb-4 flex max-w-[1300px] items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-navy/55">
            <Quote size={14} className="text-brand" fill="currentColor" /> Verified Client Reviews
          </span>
          <span className="hidden font-mono text-[11px] text-navy/40 sm:inline">
            Active Local SEO &amp; Web Design Clients
          </span>
        </div>
      </div>

      <div className="overflow-hidden py-3">
        <div ref={lane1Ref} className="flex w-max gap-6 px-8 will-change-transform">
          {[...written, ...written.slice(0, 2)].map((t, i) => (
            <article
              key={`${t.n}-${i}`}
              className="group relative flex w-[min(84vw,410px)] shrink-0 flex-col rounded-[2rem] border border-navy/8 bg-white p-7 shadow-xl shadow-navy/[0.05] transition-transform duration-300 hover:-translate-y-2 hover:border-brand/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-[10px] font-bold text-brand">
                  {t.metric}
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-navy/80">“{t.q}”</p>

              <div className="mt-6 flex items-center gap-3 border-t border-navy/8 pt-4">
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-bold text-white",
                    t.c,
                  )}
                >
                  {t.n
                    .split(" ")
                    .filter((x) => /[A-Za-z]/.test(x[0] ?? ""))
                    .slice(0, 2)
                    .map((x) => x[0])
                    .join("")}
                </span>
                <div className="min-w-0 leading-tight">
                  <a
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-navy transition hover:text-brand"
                  >
                    <span className="truncate">{t.n}</span>
                    <ArrowUpRight size={12} className="shrink-0 text-brand" />
                  </a>
                  <div className="truncate text-xs text-navy/50">{t.r}</div>
                </div>
                <span className="ml-auto font-mono text-xs text-navy/25">
                  {String((i % written.length) + 1).padStart(2, "0")}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lane 2: Client Spotlights */}
      <div className="mt-10 px-4 sm:px-8">
        <div className="mx-auto mb-4 flex max-w-[1300px] items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-navy/55">
            <Video size={14} className="text-brand" /> Client Ranking Spotlights
          </span>
          <span className="hidden font-mono text-[11px] text-navy/40 sm:inline">
            Click any spotlight to inspect outcome &amp; live site
          </span>
        </div>
      </div>

      <div className="overflow-hidden py-3">
        <div ref={lane2Ref} className="flex w-max gap-6 px-8 will-change-transform">
          {[...videoStories, ...videoStories.slice(0, 2)].map((t, i) => (
            <button
              key={`${t.n}-${i}`}
              type="button"
              onClick={() => setActiveVideo(t)}
              className="group relative flex w-[min(84vw,420px)] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#06122e] via-navy to-[#0f2d6e] p-7 text-left text-white shadow-xl shadow-navy/20 transition-transform duration-300 hover:-translate-y-2 hover:border-sky/50"
            >
              <div className="relative flex items-start gap-4">
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-base font-black text-white shadow-lg shadow-brand/30">
                  {t.i}
                </span>
                <p className="text-sm italic leading-relaxed text-white/90">“{t.q}”</p>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="min-w-0 pr-3 leading-tight">
                  <div className="truncate text-sm font-bold text-white">{t.n}</div>
                  <div className="truncate text-xs text-white/55">{t.r}</div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-sky/35 bg-sky/15 px-3.5 py-1.5 text-xs font-bold text-sky transition group-hover:bg-sky group-hover:text-navy">
                  <Play size={11} fill="currentColor" /> View Proof
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Client Spotlight Highlight Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="card-in relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#071128] p-7 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky">
                <CheckCircle2 size={12} /> Verified Client Story
              </span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close modal"
                className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-lg font-black">
                {activeVideo.i}
              </span>
              <div>
                <h4 className="text-xl font-black">{activeVideo.n}</h4>
                <div className="text-xs text-white/60">{activeVideo.r}</div>
              </div>
            </div>
            <p className="mt-5 text-base italic leading-relaxed text-white/90">“{activeVideo.q}”</p>
            <div className="mt-5 rounded-2xl border border-sky/25 bg-sky/10 px-4 py-3 font-mono text-xs font-bold text-sky">
              Verified Ranking Outcome: {activeVideo.result}
            </div>
            <div className="mt-5 flex justify-end">
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
              >
                Visit {activeVideo.displayUrl} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
