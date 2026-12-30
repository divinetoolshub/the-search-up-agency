import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Phone,
  Clock,
  Send,
  Sparkles,
  Check,
  ShieldCheck,
  Users,
  Calendar,
} from "lucide-react";
import { Words } from "../components/Reveal";
import Pricing from "../components/Pricing";
import GrowthSimulator from "../components/GrowthSimulator";
import RankingsShowcase from "../components/RankingsShowcase";
import WebsitesBuilt from "../components/WebsitesBuilt";
import ResultsMatrix from "../components/ResultsMatrix";
import TransparencyStats from "../components/TransparencyStats";
import AgencyComparison from "../components/AgencyComparison";
import Faq from "../components/Faq";

function SubPageHero({
  eyebrow,
  title,
  sub,
  onNavigate,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  onNavigate: (path: string) => void;
}) {
  return (
    <section className="relative overflow-hidden bg-[#050d22] px-4 pb-20 pt-32 text-white sm:px-8 sm:pt-36">
      <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[140px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sky/20 blur-[120px]" />
      <div className="relative mx-auto max-w-[1240px]">
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/75 transition hover:bg-white/15 hover:text-white"
        >
          <ArrowLeft size={14} /> Back to Homepage
        </button>
        <div className="mt-7 font-mono text-xs font-bold uppercase tracking-[0.28em] text-sky">
          {eyebrow}
        </div>
        <Words
          text={title}
          accentClass="text-sky"
          className="mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,4.8rem)] font-black leading-[0.98] tracking-[-0.04em]"
        />
        <p className="mt-5 max-w-2xl text-base text-white/70 sm:text-lg">{sub}</p>
      </div>
    </section>
  );
}

export function PricingPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const rows: [string, string, string, string][] = [
    ["Target Keywords", "Up to 15", "Up to 40", "100+ National"],
    ["Google Business Profile", "Included", "Full + Geo-Grid", "Multi-Location"],
    ["Technical & Speed Fixes", "Core Setup", "Monthly Sprints", "Dedicated Dev Pod"],
    ["Authority Content / Mo", "1 Local Page", "4 SEO Articles", "10+ Pillar Pages"],
    ["AI Overview & LLM SEO", "Basic Schema", "Included", "Full GEO Authority"],
    ["Live Revenue Dashboard", "Monthly", "24/7 Real-Time", "Executive Suite + CRM"],
    ["Communication", "Email & Monthly Call", "Shared Slack Pod", "Priority Slack + Weekly Call"],
  ];

  return (
    <div>
      <SubPageHero
        eyebrow="Transparent Retainers"
        title={"Simple pricing built\nfor *real_ROI."}
        sub="Month-to-month agility, zero 12-month lock-ins, and clear deliverables tied directly to leads and revenue."
        onNavigate={onNavigate}
      />
      <Pricing onNavigate={onNavigate} />

      {/* Detailed Plan Comparison Matrix */}
      <section className="bg-[#f8faff] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1140px]">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Full Deliverable Breakdown
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              Compare every feature side-by-side
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[2rem] border border-navy/10 bg-white shadow-xl shadow-navy/5">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy/10 bg-navy text-white">
                  <th className="px-6 py-4 font-mono text-xs uppercase tracking-wider">Feature</th>
                  <th className="px-6 py-4 font-bold">Local SEO</th>
                  <th className="px-6 py-4 font-bold text-sky">Growth SEO ★</th>
                  <th className="px-6 py-4 font-bold">Authority SEO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/8">
                {rows.map(([feat, a, b, c]) => (
                  <tr key={feat} className="hover:bg-mist/50">
                    <td className="px-6 py-4 font-bold text-navy">{feat}</td>
                    <td className="px-6 py-4 text-navy/70">{a}</td>
                    <td className="px-6 py-4 font-bold text-brand">{b}</td>
                    <td className="px-6 py-4 text-navy/80">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand/20 bg-brand/5 p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck size={28} className="shrink-0 text-brand" />
              <div>
                <div className="font-black text-navy">100% No-Lock-In Transparency Guarantee</div>
                <div className="text-xs text-navy/65">
                  You own your website, ad accounts, analytics, and content 100% from day one.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("/contact")}
              className="rounded-full bg-navy px-6 py-3 text-xs font-bold text-white transition hover:bg-brand"
            >
              Get Custom Quote
            </button>
          </div>
        </div>
      </section>

      <GrowthSimulator />
      <Faq />
    </div>
  );
}

export function CaseStudiesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div>
      <SubPageHero
        eyebrow="Verified Track Record"
        title={"Proof, rankings &\n*websites_we_built."}
        sub="Explore real Google Business Profile dashboards, Map Pack #1 screenshots, AI Overview citations, and custom websites."
        onNavigate={onNavigate}
      />
      <RankingsShowcase />
      <WebsitesBuilt onNavigate={onNavigate} />
      <ResultsMatrix />
    </div>
  );
}

export function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const leadership = [
    {
      initials: "AR",
      name: "Alex Rivera",
      role: "Head of Technical SEO & GEO",
      exp: "11 yrs exp",
      bio: "Architects programmatic SEO, Map Pack dominance, and AI Overview citation engines for high-growth brands.",
    },
    {
      initials: "SK",
      name: "Sarah Kim",
      role: "Director of Paid Acquisition",
      exp: "9 yrs exp",
      bio: "Managed $42M+ across Google, Meta, and TikTok with a relentless focus on profit margins and server-side attribution.",
    },
    {
      initials: "DM",
      name: "David Mensah",
      role: "Principal Product & Web Engineer",
      exp: "10 yrs exp",
      bio: "Builds 98+ PageSpeed React, Next.js, and Shopify Plus storefronts engineered for conversion velocity.",
    },
    {
      initials: "NP",
      name: "Nadia Patel",
      role: "Creative & CRO Strategy Lead",
      exp: "8 yrs exp",
      bio: "Leads weekly ad creative testing, landing page split tests, and conversion copywriting across 50+ active retainers.",
    },
  ];

  return (
    <div>
      <SubPageHero
        eyebrow="About The Search Up"
        title={"One senior growth pod.\n*Zero_agency_fluff."}
        sub="Over 12 years of engineering, SEO, paid media, and design unified under one transparent monthly plan."
        onNavigate={onNavigate}
      />
      <TransparencyStats />

      {/* Senior Leadership Pod */}
      <section className="bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand">
                <Users size={14} /> Senior Practitioners Only
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
                Meet the pod behind your growth
              </h2>
            </div>
            <p className="max-w-md text-sm text-navy/60">
              No account-manager telephone game. You work directly in Slack with the senior specialists executing your roadmap.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((m) => (
              <div
                key={m.name}
                className="flex flex-col rounded-[2rem] border border-navy/10 bg-[#f8faff] p-6 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-navy via-brand to-sky text-lg font-black text-white shadow-lg">
                    {m.initials}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-[10px] font-bold text-brand shadow-sm">
                    {m.exp}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-black text-navy">{m.name}</h3>
                <div className="font-mono text-[11px] font-semibold text-brand">{m.role}</div>
                <p className="mt-3 text-xs leading-relaxed text-navy/65">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AgencyComparison />
      <Pricing onNavigate={onNavigate} />
    </div>
  );
}

export function ContactPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [goal, setGoal] = useState("Organic SEO & Map Pack");
  const [slot, setSlot] = useState("Tomorrow · 11:00 AM");

  return (
    <div>
      <SubPageHero
        eyebrow="Free 30-Minute Growth Audit"
        title={"Get your custom\n*growth_roadmap."}
        sub="Share your website URL and main marketing goal. Our senior strategists will deliver a clear, no-fluff audit within 48 hours."
        onNavigate={onNavigate}
      />

      <section className="bg-[#f8faff] px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-12">
          {/* Interactive Audit Form */}
          <div className="rounded-[2.2rem] border border-navy/10 bg-white p-8 shadow-xl shadow-navy/5 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="py-12 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={32} />
                </span>
                <h3 className="mt-5 text-3xl font-black text-navy">Audit Request Received!</h3>
                <p className="mx-auto mt-3 max-w-md text-sm text-navy/65">
                  Our senior pod is reviewing your site for <b>{goal}</b>. Expect your custom Loom breakdown &amp; growth roadmap within 48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-brand"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brand">
                  <Sparkles size={14} /> Free Performance Audit
                </div>
                <h2 className="text-2xl font-black text-navy sm:text-3xl">Tell us about your growth goals</h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-navy/70">Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Alex Morgan"
                      className="mt-1.5 w-full rounded-xl border border-navy/15 bg-[#f8faff] px-4 py-3 text-sm text-navy focus:border-brand focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy/70">Work Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-xl border border-navy/15 bg-[#f8faff] px-4 py-3 text-sm text-navy focus:border-brand focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy/70">Website URL *</label>
                  <input
                    required
                    type="text"
                    placeholder="https://yourbusiness.com"
                    className="mt-1.5 w-full rounded-xl border border-navy/15 bg-[#f8faff] px-4 py-3 text-sm text-navy focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy/70">Primary Marketing Focus</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Organic SEO & Map Pack",
                      "Paid Ads (Google / Meta)",
                      "New High-Speed Website",
                      "Full-Stack Growth Retainer",
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setGoal(opt)}
                        className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                          goal === opt
                            ? "bg-brand text-white shadow-md shadow-brand/30"
                            : "bg-mist text-navy/70 hover:bg-navy/10"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-navy/70">
                    <Calendar size={13} className="text-brand" /> Preferred 30-Min Audit Slot
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Tomorrow · 11:00 AM",
                      "Tomorrow · 3:00 PM",
                      "This Week · Async Loom Video",
                    ].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSlot(t)}
                        className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                          slot === t
                            ? "bg-navy text-white shadow-md"
                            : "bg-mist text-navy/70 hover:bg-navy/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy/70">Project Notes (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Current monthly traffic, target cities, or revenue goals..."
                    className="mt-1.5 w-full rounded-xl border border-navy/15 bg-[#f8faff] px-4 py-3 text-sm text-navy focus:border-brand focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky py-4 text-sm font-bold text-white shadow-xl shadow-brand/30 transition hover:brightness-110"
                >
                  <Send size={16} /> Send My Free Audit Request
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Info */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-[2.2rem] bg-navy p-8 text-white shadow-2xl">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-sky">Direct Channels</div>
              <h3 className="mt-3 text-2xl font-black">Prefer to talk right away?</h3>
              <p className="mt-2 text-sm text-white/65">
                Reach our senior growth partners directly — zero call centers or sales gatekeepers.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href="mailto:hello@thesearchup.com"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky/15 text-sky">
                    <Mail size={18} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">Email</div>
                    <div className="font-bold">hello@thesearchup.com</div>
                  </div>
                </a>

                <a
                  href="tel:+12409421284"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/25 text-sky">
                    <Phone size={18} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">Phone</div>
                    <div className="font-bold">+1 (240) 942-1284</div>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/the.searchup?hvrq=MTZrMnh4endyMHRvMw%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky/15 text-sky">
                    <ArrowUpRight size={18} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">Instagram</div>
                    <div className="font-bold">@the.searchup</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Clock size={18} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">Hours</div>
                    <div className="font-bold">Mon–Fri · 9:00 AM – 6:00 PM</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-[2.2rem] border border-navy/10 bg-white p-7 shadow-lg shadow-navy/5">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-brand">
                What Happens Next
              </div>
              <ol className="mt-4 space-y-3.5">
                {[
                  "We crawl your website, GBP, and competitor rankings.",
                  "We record a clear 10-min Loom breakdown with quick wins.",
                  "You keep the full 90-day roadmap — zero obligation.",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm font-medium text-navy/80">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 font-mono text-[11px] font-bold text-brand">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>
                      <strong className="text-navy">Step {i + 1}:</strong> {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
