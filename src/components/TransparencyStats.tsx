import { Calendar, CheckCircle2, Zap, TrendingUp } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { useCountUp, useInView } from "../lib/hooks";

interface StatCard {
  dot: string;
  badgeIcon: any;
  badgeText: string;
  label: string;
  target: number;
  suffix: string;
  desc: string;
}

const statCards: StatCard[] = [
  {
    dot: "bg-amber-400",
    badgeIcon: Calendar,
    badgeText: "Since 2014",
    label: "YEARS OF EXPERIENCE",
    target: 12,
    suffix: "+",
    desc: "Over a decade of engineering, SEO, design and digital growth for ambitious businesses like yours.",
  },
  {
    dot: "bg-emerald-400",
    badgeIcon: CheckCircle2,
    badgeText: "Shipped",
    label: "DELIVERED PROJECTS",
    target: 260,
    suffix: "+",
    desc: "Websites, apps and full-funnel growth campaigns launched and live for clients worldwide.",
  },
  {
    dot: "bg-brand",
    badgeIcon: Zap,
    badgeText: "Active",
    label: "ACTIVE CUSTOMERS",
    target: 50,
    suffix: "+",
    desc: "Businesses we partner with every month on their websites, organic rankings and paid ads.",
  },
  {
    dot: "bg-sky",
    badgeIcon: TrendingUp,
    badgeText: "MRP",
    label: "MONTHLY RETENTION",
    target: 98,
    suffix: "%",
    desc: "Of our customers stay with us month after month — because they keep seeing real revenue results.",
  },
];

function AnimatedStatCard({ card, active, delay }: { card: StatCard; active: boolean; delay: number }) {
  const val = useCountUp(card.target, active, 1800);
  const Icon = card.badgeIcon;

  return (
    <Reveal variant="up" delay={delay} className="h-full">
      <div className="group flex h-full flex-col rounded-[2rem] border border-navy/8 bg-white p-8 shadow-xl shadow-navy/[0.04] transition-all duration-500 hover:-translate-y-2 hover:border-brand/30 hover:shadow-2xl hover:shadow-brand/10">
        <span className={`h-3 w-3 rounded-full ${card.dot} transition-transform duration-300 group-hover:scale-125`} />

        <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-600">
          <Icon size={13} /> {card.badgeText}
        </div>

        <div className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-navy/45">
          {card.label}
        </div>

        <div className="mt-4 text-6xl font-black leading-none tracking-[-0.05em] text-navy tabular-nums sm:text-7xl">
          {val}
          <span className="bg-gradient-to-r from-brand to-sky bg-clip-text text-transparent">
            {card.suffix}
          </span>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-navy/60">{card.desc}</p>
      </div>
    </Reveal>
  );
}

export default function TransparencyStats() {
  const [ref, inView] = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#f8faff] px-4 py-28 sm:px-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(ellipse 60% 35% at 50% 0%, rgba(31,107,255,0.08), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1260px]">
        <div className="mx-auto max-w-4xl text-center">
          <Words
            text={"We proved, designed, built, and market your idea with absolute *transparency and efficiency at its core."}
            accentClass="bg-gradient-to-r from-brand via-sky to-[#0284c7] bg-clip-text text-transparent"
            className="text-[clamp(2rem,4.6vw,3.8rem)] font-black leading-[1.08] tracking-[-0.04em] text-navy"
          />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((card, i) => (
            <AnimatedStatCard key={card.label} card={card} active={inView} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
