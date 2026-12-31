import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Search,
  Megaphone,
  Share2,
  FileText,
  Layout,
  Palette,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import Logo from "./Logo";
import { cn } from "../utils/cn";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const megaServices = [
  {
    slug: "/services/seo",
    title: "SEO & Map Pack",
    desc: "Rank #1 organically & in Google Maps.",
    icon: Search,
  },
  {
    slug: "/services/paid-ads",
    title: "Paid Ads",
    desc: "Google, Meta & TikTok engineered for ROAS.",
    icon: Megaphone,
  },
  {
    slug: "/services/social-media",
    title: "Social Media",
    desc: "Reels, community & high-reach growth.",
    icon: Share2,
  },
  {
    slug: "/services/content",
    title: "Content Marketing",
    desc: "BOFU articles, guides & email flows.",
    icon: FileText,
  },
  {
    slug: "/services/web-design",
    title: "Web Design & CRO",
    desc: "98 PageSpeed custom sites built to sell.",
    icon: Layout,
  },
  {
    slug: "/services/branding",
    title: "Brand Identity",
    desc: "Logos, design systems & voice playbooks.",
    icon: Palette,
  },
];

const topLinks = [
  { label: "Case Studies", path: "/case-studies" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 50);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const go = (path: string) => {
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        id="scroll-bar"
        className="h-[3px] origin-left bg-gradient-to-r from-sky to-brand"
        style={{ transform: "scaleX(0)" }}
      />

      <div className="mx-auto mt-3 grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
        {/* Desktop Nav Pill with Mega Menu Trigger */}
        <nav className="pointer-events-auto relative hidden justify-self-start lg:block">
          <ul
            className={cn(
              "flex items-center gap-1 rounded-full border border-navy/8 bg-white/85 p-1.5 text-sm font-semibold backdrop-blur-xl transition-all duration-300",
              scrolled ? "shadow-lg shadow-navy/10" : "shadow-sm shadow-navy/5",
            )}
          >
            {/* Services Mega Menu Trigger */}
            <li onMouseEnter={openMega} onMouseLeave={scheduleCloseMega}>
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition",
                  megaOpen || currentPath.startsWith("/services")
                    ? "bg-navy text-white"
                    : "text-navy/75 hover:bg-navy hover:text-white",
                )}
              >
                Services
                <ChevronDown
                  size={14}
                  className={cn("transition-transform duration-300", megaOpen && "rotate-180")}
                />
              </button>
            </li>

            {topLinks.map((x) => {
              const active = currentPath === x.path;
              return (
                <li key={x.path}>
                  <a
                    href={x.path}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                        e.preventDefault();
                        go(x.path);
                      }
                    }}
                    className={cn(
                      "inline-block rounded-full px-4 py-2 transition",
                      active
                        ? "bg-brand text-white"
                        : "text-navy/75 hover:bg-navy hover:text-white",
                    )}
                  >
                    {x.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Floating Mega Menu Panel */}
          <div
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className={cn(
              "absolute left-0 top-full mt-3 w-[760px] origin-top-left rounded-[2rem] border border-navy/10 bg-white/95 p-5 shadow-[0_28px_80px_rgba(10,26,60,0.22)] backdrop-blur-2xl transition-all duration-300",
              megaOpen
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
            )}
          >
            <div className="grid grid-cols-[1.55fr_0.95fr] gap-5">
              {/* 6 Service Pages Grid */}
              <div>
                <div className="mb-3 px-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-navy/45">
                  Growth Services
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {megaServices.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.slug}
                        href={s.slug}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                            e.preventDefault();
                            go(s.slug);
                          }
                        }}
                        className="group flex items-start gap-3 rounded-2xl p-3 text-left transition hover:bg-mist"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                          <Icon size={18} />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-bold tracking-tight text-navy group-hover:text-brand">
                            {s.title}
                          </div>
                          <div className="mt-0.5 text-xs leading-snug text-navy/60">
                            {s.desc}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Featured Spotlight Card inside Mega Menu */}
              <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#050d22] via-navy to-[#143782] p-5 text-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-sky">
                    <Sparkles size={11} /> 48-Hr Turnaround
                  </span>
                  <h4 className="mt-4 text-xl font-black leading-tight">
                    Free 30-Min Growth Audit
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    Get a custom Loom breakdown of your rankings, ad waste, and fastest revenue wins.
                  </p>
                </div>

                <div className="mt-5 space-y-2">
                  <button
                    type="button"
                    onClick={() => go("/contact")}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky py-2.5 text-xs font-bold text-navy transition hover:bg-white"
                  >
                    Claim Free Audit <ArrowUpRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => go("/case-studies")}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 py-2 text-[11px] font-semibold text-white/80 transition hover:bg-white/10"
                  >
                    See Live Map Pack Proof
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((m) => !m)}
          className="pointer-events-auto grid h-10 w-10 justify-self-start place-items-center rounded-full bg-white/90 text-navy shadow-lg backdrop-blur-xl sm:h-11 sm:w-11 lg:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Center Logo Pill */}
        <button
          type="button"
          onClick={() => go("/")}
          aria-label="Go to homepage"
          className={cn(
            "pointer-events-auto justify-self-center rounded-full bg-white/95 px-3.5 shadow-xl shadow-navy/10 backdrop-blur-xl transition-all duration-300 sm:px-6",
            scrolled ? "py-1.5" : "py-1.5 sm:py-2.5",
          )}
        >
          <Logo className={cn("transition-all duration-300", scrolled ? "h-7 sm:h-8" : "h-8 sm:h-11")} />
        </button>

        {/* Right Free Audit CTA */}
        <button
          type="button"
          onClick={() => go("/contact")}
          className="pointer-events-auto group inline-flex items-center gap-1.5 justify-self-end rounded-full bg-navy py-1 pl-3.5 pr-1 text-xs font-semibold text-white shadow-lg shadow-navy/20 transition hover:bg-brand sm:gap-2 sm:py-1.5 sm:pl-5 sm:pr-1.5 sm:text-sm"
        >
          <span className="hidden sm:inline">Get a free audit</span>
          <span className="sm:hidden">Audit</span>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-navy transition group-hover:rotate-45 sm:h-8 sm:w-8">
            <ArrowUpRight size={15} />
          </span>
        </button>
      </div>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-3 mt-2.5 max-h-[78vh] overflow-y-auto rounded-3xl border border-navy/10 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl sm:mx-4 sm:p-5 lg:hidden">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-navy/45">
            Services
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {megaServices.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => go(s.slug)}
                className="rounded-xl bg-mist/70 px-3 py-2.5 text-left text-xs font-bold text-navy transition hover:bg-brand hover:text-white"
              >
                {s.title}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-navy/10 pt-4">
            <button
              type="button"
              onClick={() => go("/")}
              className="rounded-full bg-navy px-4 py-2 text-xs font-bold text-white"
            >
              Home
            </button>
            {topLinks.map((l) => (
              <button
                key={l.path}
                type="button"
                onClick={() => go(l.path)}
                className="rounded-full bg-mist px-4 py-2 text-xs font-bold text-navy"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
