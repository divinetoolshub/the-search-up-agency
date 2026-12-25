import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { Reveal, Tag, Words } from "./Reveal";
import { cn } from "../utils/cn";

type Service = {
  id: string;
  name: string;
  title: string;
  desc: string;
  items: string[];
  kpis: [string, string][];
  chart: number[];
  badge: string;
  from: string;
  collapsed: string;
  accent: string;
};

const services: Service[] = [
  {
    id: "01", name: "SEO", title: "Search engine optimisation",
    desc: "Technical fixes, content and links that push you up the rankings and keep you there.",
    items: ["Technical & on-page audit", "Keyword & intent mapping", "Authority link building", "Monthly rank reporting"],
    kpis: [["+212%", "Organic traffic"], ["#1", "Local pack"]],
    chart: [18, 26, 34, 48, 62, 78, 96], badge: "3.1× organic leads in 6 months", from: "$900/mo",
    collapsed: "bg-[#dfe7f6] text-navy hover:bg-[#d3def2]", accent: "bg-brand",
  },
  {
    id: "02", name: "Social media", title: "Social media management",
    desc: "A consistent, on-brand presence that builds a community and drives real enquiries.",
    items: ["Content calendar & posting", "Short-form video & reels", "Community management", "Influencer outreach"],
    kpis: [["8.4%", "Engagement"], ["+46k", "Followers"]],
    chart: [30, 28, 44, 52, 49, 70, 88], badge: "4× reach in 90 days", from: "$1,100/mo",
    collapsed: "bg-navy text-white hover:bg-[#10244f]", accent: "bg-sky",
  },
  {
    id: "03", name: "Paid ads", title: "Paid ads",
    desc: "Meta, Google and TikTok campaigns built around your margins, tested weekly and reported clearly.",
    items: ["Account setup & tracking", "Creative testing", "Weekly optimisation", "Revenue dashboard"],
    kpis: [["3.4%", "CTR"], ["3.6×", "ROAS"]],
    chart: [40, 36, 52, 58, 66, 62, 90], badge: "6.2× return on ad spend", from: "$1,200/mo + ad spend",
    collapsed: "bg-[#bcd9ff] text-navy hover:bg-[#acd0ff]", accent: "bg-brand",
  },
  {
    id: "04", name: "Content", title: "Content that converts",
    desc: "Blogs, landing pages and email sequences that earn trust before the first call.",
    items: ["Topic research", "Long-form articles", "Email sequences", "Case studies"],
    kpis: [["62", "Posts / quarter"], ["2.8×", "Time on page"]],
    chart: [22, 40, 38, 58, 70, 74, 92], badge: "1.9× more qualified leads", from: "$800/mo",
    collapsed: "bg-brand text-white hover:bg-[#2f78ff]", accent: "bg-sky",
  },
  {
    id: "05", name: "Web design", title: "Web design & development",
    desc: "Fast, beautiful, conversion-focused websites built to rank and built to sell.",
    items: ["UX & UI design", "Next-gen performance", "CMS & e-commerce", "CRO experiments"],
    kpis: [["98", "PageSpeed"], ["+64%", "Conversion"]],
    chart: [34, 40, 46, 62, 68, 84, 94], badge: "Launch in 4–6 weeks", from: "$4,500 project",
    collapsed: "bg-navy text-white hover:bg-[#10244f]", accent: "bg-brand",
  },
  {
    id: "06", name: "Branding", title: "Brand identity",
    desc: "Logos, voice and visual systems that make you instantly recognisable.",
    items: ["Logo & identity system", "Brand voice & messaging", "Guidelines & assets", "Launch collateral"],
    kpis: [["12", "Brand assets"], ["100%", "Yours to own"]],
    chart: [50, 54, 58, 66, 70, 80, 86], badge: "Cohesive across every channel", from: "$2,400 project",
    collapsed: "border border-navy/15 bg-white text-navy hover:bg-mist", accent: "bg-sky",
  },
];

function Visual({ s }: { s: Service }) {
  return (
    <div className="flex h-full flex-col gap-3 rounded-3xl bg-mist p-3 sm:p-4">
      <div className="relative flex-1 overflow-hidden rounded-2xl bg-navy p-4 text-white">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/60 blur-2xl" />
        <div className="relative flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/70">
          <span className="h-2.5 w-2.5 rounded-full bg-sky" /> Live · {s.name}
        </div>
        <div className="relative mt-3 flex h-24 items-end gap-1.5 sm:h-32">
          {s.chart.map((h, i) => (
            <div
              key={i}
              className={cn("flex-1 rounded-t-md", i === s.chart.length - 1 ? "bg-sky" : "bg-white/25")}
              style={{ height: `${h}%`, transformOrigin: "bottom", animation: `bar-grow .9s ${i * 90 + 300}ms cubic-bezier(.2,.9,.2,1) both` }}
            />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {s.kpis.map(([v, l]) => (
          <div key={l} className="rounded-2xl bg-white p-3 text-center">
            <div className="text-xl font-extrabold sm:text-2xl">{v}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-navy/50">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Services({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [active, setActive] = useState(2);
  const slugs = ["seo", "social-media", "paid-ads", "content", "web-design", "branding"];

  return (
    <section id="services" className="relative bg-white px-4 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="left"><Tag>(01) What we do</Tag></Reveal>
            <Words
              text={"Six channels.\n*One growth plan."}
              className="mt-6 text-[clamp(2.6rem,6.5vw,6rem)] font-black leading-[0.98] tracking-[-0.04em]"
              accentClass="rounded-2xl bg-brand px-3 text-white"
            />
          </div>
          <Reveal variant="right" className="max-w-md">
            <p className="text-lg text-navy/60">
              SEO, social, ads, content, web and brand under one retainer, one team and one monthly report.
            </p>
            <a href="#contact" className="group mt-6 inline-flex items-center gap-3 rounded-full border border-navy/15 py-1.5 pl-6 pr-1.5 font-semibold transition hover:border-navy">
              All services
              <span className="grid h-10 w-10 place-items-center rounded-full bg-mist transition group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal variant="up" delay={150}>
          <div className="flex flex-col gap-3 lg:h-[640px] lg:flex-row">
            {services.map((s, i) => {
              const open = active === i;
              return (
                <div
                  key={s.id}
                  role="button"
                  tabIndex={0}
                  data-cursor
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.innerWidth >= 1024 && setActive(i)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(i)}
                  style={{ "--g": open ? 10 : 1 } as CSSProperties}
                  className={cn(
                    "relative min-w-0 cursor-pointer overflow-hidden rounded-[2rem] transition-[flex-grow,background-color,box-shadow] duration-[800ms] ease-[cubic-bezier(.7,0,.2,1)] lg:basis-0 lg:grow-[var(--g)]",
                    open ? "bg-white shadow-2xl shadow-navy/10 ring-1 ring-navy/10" : s.collapsed,
                    open ? "h-auto" : "h-[84px] lg:h-auto",
                  )}
                >
                  {/* collapsed view */}
                  <div
                    className={cn(
                      "absolute inset-0 flex items-center justify-between px-5 transition-opacity duration-300 lg:flex-col lg:px-0 lg:py-6",
                      open ? "pointer-events-none opacity-0" : "opacity-100 delay-300",
                    )}
                  >
                    <span className="rounded-full border border-current/30 px-3 py-1 font-mono text-xs opacity-80">{s.id}</span>
                    <span className="text-2xl font-extrabold tracking-tight lg:rotate-180 lg:text-4xl lg:[writing-mode:vertical-rl]">{s.name}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-current/30">
                      <Plus size={18} />
                    </span>
                  </div>

                  {/* expanded view */}
                  <div
                    className={cn(
                      "relative grid gap-5 p-4 transition-opacity duration-500 sm:p-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:h-full lg:min-w-[640px]",
                      open ? "opacity-100 delay-[450ms]" : "pointer-events-none absolute inset-0 opacity-0",
                    )}
                  >
                    <div className="md:min-h-0">
                      <Visual s={s} />
                    </div>
                    <div className="flex min-w-0 flex-col py-1">
                      <div className="flex items-center justify-between">
                        <span className={cn("rounded-full px-3 py-1 font-mono text-xs font-semibold text-white", s.accent)}>{s.id}</span>
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-white"><Minus size={16} /></span>
                      </div>
                      <h3 className="mt-5 text-4xl font-black leading-none tracking-tight sm:text-5xl">{s.title}</h3>
                      <p className="mt-4 text-navy/65">{s.desc}</p>
                      <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-navy/45">What's included</div>
                      <ul className="mt-3 space-y-2">
                        {s.items.map((it) => (
                          <li key={it} className="flex items-center gap-3 text-[15px] font-medium">
                            <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full text-white", s.accent)}>
                              <Check size={12} strokeWidth={3} />
                            </span>
                            {it}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand/10 px-4 py-2 font-mono text-xs font-medium text-brand">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {s.badge}
                      </div>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widest text-navy/45">From</div>
                          <div className="font-bold">{s.from}</div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onNavigate) onNavigate(`/services/${slugs[i]}`);
                            else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="group inline-flex items-center gap-3 rounded-full bg-navy py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition hover:bg-brand"
                        >
                          Explore
                          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy transition group-hover:rotate-45">
                            <ArrowUpRight size={15} />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
