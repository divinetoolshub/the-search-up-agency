import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Helix3D from "./components/Helix3D";
import HorizontalShowcase from "./components/HorizontalShowcase";
import { cn } from "./utils/cn";

// Lazy-load below-the-fold sections & subpages for instant mobile First Contentful Paint
const RankingsShowcase = lazy(() => import("./components/RankingsShowcase"));
const WebsitesBuilt = lazy(() => import("./components/WebsitesBuilt"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const TransparencyStats = lazy(() => import("./components/TransparencyStats"));
const Services = lazy(() => import("./components/Services"));
const IndustrySolutions = lazy(() => import("./components/IndustrySolutions"));
const Funnel = lazy(() => import("./components/Funnel"));
const Platforms = lazy(() => import("./components/Platforms"));
const Pricing = lazy(() => import("./components/Pricing"));
const GrowthSimulator = lazy(() => import("./components/GrowthSimulator"));
const Roadmap = lazy(() => import("./components/Roadmap"));
const ResultsMatrix = lazy(() => import("./components/ResultsMatrix"));
const AgencyComparison = lazy(() => import("./components/AgencyComparison"));
const Faq = lazy(() => import("./components/Faq"));
const Footer = lazy(() => import("./components/Footer"));
const VoiceAgent = lazy(() => import("./components/VoiceAgent"));

const ServicePage = lazy(() => import("./pages/ServicePage"));
const AboutPage = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.AboutPage })));
const CaseStudiesPage = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.CaseStudiesPage })));
const ContactPage = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.ContactPage })));
const PricingPage = lazy(() => import("./pages/SubPages").then((m) => ({ default: m.PricingPage })));

const PAGE_TITLES: Record<string, string> = {
  "/": "The Search Up — Digital Growth Agency",
  "/services/seo": "SEO & Local Map Pack Services — The Search Up",
  "/services/paid-ads": "Paid Ads & PPC Management — The Search Up",
  "/services/social-media": "Social Media Management — The Search Up",
  "/services/content": "Content Marketing Services — The Search Up",
  "/services/web-design": "Web Design & CRO Engineering — The Search Up",
  "/services/branding": "Brand Identity & Design Systems — The Search Up",
  "/case-studies": "Client Case Studies & Live Rankings — The Search Up",
  "/pricing": "Transparent SEO & Paid Ads Pricing — The Search Up",
  "/about": "About The Search Up — Digital Growth Agency",
  "/contact": "Book a Free 30-Min Growth Audit — The Search Up",
};

function readRoute(): string {
  // Support legacy #/ links by upgrading them seamlessly to clean URLs
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("/")) {
    const cleanHash = hash.replace(/\/+$/, "") || "/";
    window.history.replaceState(null, "", cleanHash);
    return cleanHash;
  }
  const path = window.location.pathname.replace(/\/+$/, "");
  return path || "/";
}

export default function App() {
  const [route, setRoute] = useState<string>(readRoute);
  const [showTop, setShowTop] = useState(false);

  const navigate = (path: string) => {
    const normalized = (path.startsWith("/") ? path : `/${path}`).replace(/\/+$/, "") || "/";
    if (window.location.pathname !== normalized || window.location.hash) {
      window.history.pushState(null, "", normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    const onPop = () => setRoute(readRoute());
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  // Keep <title> and <link rel="canonical"> in sync with the active clean URL
  useEffect(() => {
    document.title = PAGE_TITLES[route] ?? "The Search Up — Digital Growth Agency";
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `https://thesearchup.com${route === "/" ? "/" : route}`;
    }
  }, [route]);

  // Lightweight scroll progress bar only — NO root --sy style invalidation!
  useEffect(() => {
    let raf = 0;
    let lastShow = false;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const bar = document.getElementById("scroll-bar");
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const shouldShow = y > 900;
      if (shouldShow !== lastShow) {
        lastShow = shouldShow;
        setShowTop(shouldShow);
      }
    };
    const on = () => !raf && (raf = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [route]);

  const renderPage = () => {
    if (route.startsWith("/services/")) {
      const slug = route.replace("/services/", "");
      return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <ServicePage slug={slug} onNavigate={navigate} />
        </Suspense>
      );
    }
    if (route === "/pricing") {
      return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <PricingPage onNavigate={navigate} />
        </Suspense>
      );
    }
    if (route === "/case-studies") {
      return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <CaseStudiesPage onNavigate={navigate} />
        </Suspense>
      );
    }
    if (route === "/about") {
      return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <AboutPage onNavigate={navigate} />
        </Suspense>
      );
    }
    if (route === "/contact") {
      return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <ContactPage onNavigate={navigate} />
        </Suspense>
      );
    }

    return (
      <>
        <Hero />
        <Marquee />
        <Helix3D />
        <HorizontalShowcase onNavigate={navigate} />
        <Suspense fallback={null}>
          <RankingsShowcase />
          <WebsitesBuilt onNavigate={navigate} />
          <Testimonials />
          <TransparencyStats />
          <Services onNavigate={navigate} />
          <IndustrySolutions onNavigate={navigate} />
          <Funnel />
          <Platforms />
          <Pricing onNavigate={navigate} />
          <GrowthSimulator />
          <Roadmap />
          <ResultsMatrix />
          <AgencyComparison />
          <Faq />
        </Suspense>
      </>
    );
  };

  return (
    <div className="relative">
      <Navbar currentPath={route} onNavigate={navigate} />
      <Cursor />
      <main>{renderPage()}</main>
      <Suspense fallback={null}>
        <Footer onNavigate={navigate} />
        <VoiceAgent onNavigate={navigate} />
      </Suspense>

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-4 left-4 z-50 grid h-11 w-11 place-items-center rounded-full border border-navy/10 bg-white/95 text-navy shadow-2xl shadow-navy/20 backdrop-blur-md transition-all duration-500 hover:bg-navy hover:text-white sm:bottom-6 sm:left-1/2 sm:h-14 sm:w-14 sm:-translate-x-1/2",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0",
        )}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
