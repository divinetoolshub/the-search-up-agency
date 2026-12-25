import { Sparkles } from "lucide-react";

const items = ["SEO", "Paid Ads", "Social Media", "Content", "Web Design", "Branding", "Analytics", "Email & CRM"];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee relative overflow-hidden border-y border-white/10 bg-navy py-5 text-white">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-3xl font-extrabold tracking-tight sm:text-5xl">
            <span className={i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_#fff]" : ""}>{t}</span>
            <Sparkles className="text-sky" size={28} />
          </span>
        ))}
      </div>
    </div>
  );
}
