import { useEffect, useRef, useState } from "react";
import { CalendarCheck, Plus, X } from "lucide-react";
import { Reveal, Tag, Words } from "./Reveal";
import { clamp } from "../lib/hooks";
import { cn } from "../utils/cn";

const faqs = [
  { c: "General", q: "How long until we see results?", a: "Paid ads show results in the first two weeks. Social grows month by month. SEO usually moves in 3 to 6 months, and we show progress in every report." },
  { c: "General", q: "Do we have to sign a long contract?", a: "No. Retainers run month to month after an initial 3-month ramp-up, so you stay because it works — not because you're locked in." },
  { c: "Pricing", q: "Is ad spend included in the price?", a: "Ad spend is paid directly to the platforms from your own accounts, so you always own the data and see every dollar." },
  { c: "General", q: "Which industries do you work with?", a: "Healthcare, SaaS, e-commerce, professional services and local businesses. If growth is measurable, we can work with it." },
  { c: "Process", q: "Who creates the content?", a: "Our in-house writers, designers and video editors — guided by your brand voice and approved by you before anything goes live." },
  { c: "Process", q: "How do you report results?", a: "A live dashboard plus a plain-English monthly report, with a call to walk through the numbers and decide the next moves." },
  { c: "Process", q: "Can you work with our in-house team?", a: "Absolutely. We plug in as a specialist extension of your team, sharing tools, channels and a single shared roadmap." },
  { c: "General", q: "What happens on the first call?", a: "A free 30-minute chat. We look at your site, socials and ads live, and you keep the plan either way." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  const wrap = useRef<HTMLOListElement>(null);
  const [fill, setFill] = useState(0);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      setFill(clamp((mid - r.top) / r.height));
      let c = 0;
      el.querySelectorAll("li").forEach((li) => {
        if (li.getBoundingClientRect().top + 40 < mid) c++;
      });
      setReached(c);
    };
    const on = () => !raf && (raf = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [open]);

  return (
    <section id="faq" className="relative bg-white px-4 py-28 sm:px-8 lg:py-36">
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal variant="left"><Tag>(03) FAQ</Tag></Reveal>
          <Words
            text={"Questions,\n*answered."}
            className="mt-6 text-[clamp(2.6rem,5.4vw,5rem)] font-black leading-[0.98] tracking-[-0.04em]"
            accentClass="rounded-2xl bg-brand px-3 text-white"
          />
          <Reveal delay={250} variant="scale" className="mt-10 rounded-[2rem] bg-navy p-7 text-white shadow-2xl shadow-navy/25">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
              <span className="relative flex h-3 w-3">
                <span className="absolute inset-0 rounded-full bg-sky" style={{ animation: "pulse-ring 2s infinite" }} />
                <span className="relative h-3 w-3 rounded-full border-2 border-sky" />
              </span>
              Still unsure?
            </div>
            <h3 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight">Ask us on a free 30-minute call.</h3>
            <p className="mt-3 text-sm text-white/65">We look at your site, socials and ads live, and you keep the plan either way.</p>
            <a href="#contact" className="group mt-6 inline-flex items-center gap-3 rounded-full bg-sky py-1.5 pl-6 pr-1.5 font-bold text-navy transition hover:bg-white">
              Book a call
              <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-sky transition group-hover:rotate-12">
                <CalendarCheck size={16} />
              </span>
            </a>
            <p className="mt-5 text-sm text-white/70">
              Or write to <a className="border-b border-white/40 font-semibold text-white" href="mailto:hello@thesearchup.com">hello@thesearchup.com</a>
            </p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> We reply within 2 hours
            </p>
          </Reveal>
        </div>

        <ol ref={wrap} className="relative border-t border-navy/10 pl-8 sm:pl-10">
          {/* timeline line */}
          <span className="absolute bottom-0 left-0 top-0 w-[2px] bg-navy/10" />
          <span className="absolute left-0 top-0 w-[2px] bg-brand" style={{ height: `${fill * 100}%` }} />
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const on = i < reached;
            return (
              <li key={f.q} className="relative border-b border-navy/10">
                <span
                  className={cn(
                    "absolute -left-[39px] top-[34px] h-3.5 w-3.5 rounded-full border-2 bg-white transition-all duration-500 sm:-left-[47px]",
                    on ? "scale-125 border-brand bg-brand/20" : "border-navy/15",
                  )}
                />
                <Reveal variant="up" delay={(i % 4) * 60}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-start gap-3 py-6 text-left sm:items-center sm:gap-5"
                    aria-expanded={isOpen}
                  >
                    <span className="mt-1.5 font-mono text-xs text-navy/35 sm:mt-0">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-xl font-bold tracking-tight transition group-hover:translate-x-1 sm:text-2xl">{f.q}</span>
                    <span className="hidden rounded-md bg-navy/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-navy/60 md:block">{f.c}</span>
                    <span
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        isOpen ? "rotate-180 border-brand bg-brand text-white" : "border-navy/20 group-hover:bg-navy group-hover:text-white",
                      )}
                    >
                      {isOpen ? <X size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 pl-8 text-navy/65 sm:pl-11">{f.a}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
