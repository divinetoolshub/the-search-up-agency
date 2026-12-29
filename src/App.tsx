import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Helix3D from "./components/Helix3D";
import HorizontalShowcase from "./components/HorizontalShowcase";
import TransparencyStats from "./components/TransparencyStats";
import IndustrySolutions from "./components/IndustrySolutions";
import Services from "./components/Services";
import Funnel from "./components/Funnel";
import Platforms from "./components/Platforms";
import RankingsShowcase from "./components/RankingsShowcase";
import WebsitesBuilt from "./components/WebsitesBuilt";
import Pricing from "./components/Pricing";
import GrowthSimulator from "./components/GrowthSimulator";
import Roadmap from "./components/Roadmap";
import ResultsMatrix from "./components/ResultsMatrix";
import Testimonials from "./components/Testimonials";
import AgencyComparison from "./components/AgencyComparison";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import VoiceAgent from "./components/VoiceAgent";
import ServicePage from "./pages/ServicePage";
import { AboutPage, CaseStudiesPage, ContactPage, PricingPage } from "./pages/SubPages";
import { cn } from "./utils/cn";

function readRoute(): string {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("/")) return hash;
  return "/";
}

export default function App() {
  const [route, setRoute] = useState<string>(readRoute);
  const [showTop, setShowTop] = useState(false);

  const navigate = (path: string) => {
    const clean = path.startsWith("/") ? path : `/${path}`;
    if (clean === "/") {
      window.history.pushState(null, "", "#/");
    } else {
      window.location.hash = clean;
    }
    setRoute(clean);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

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
      return <ServicePage slug={slug} onNavigate={navigate} />;
    }
    if (route === "/pricing") return <PricingPage onNavigate={navigate} />;
    if (route === "/case-studies") return <CaseStudiesPage onNavigate={navigate} />;
    if (route === "/about") return <AboutPage onNavigate={navigate} />;
    if (route === "/contact") return <ContactPage onNavigate={navigate} />;

    return (
      <>
        <Hero />
        <Marquee />
        <Helix3D />
        <HorizontalShowcase onNavigate={navigate} />
        <TransparencyStats />
        <Services onNavigate={navigate} />
        <IndustrySolutions onNavigate={navigate} />
        <Funnel />
        <Platforms />
        <RankingsShowcase />
        <WebsitesBuilt onNavigate={navigate} />
        <Pricing onNavigate={navigate} />
        <GrowthSimulator />
        <Roadmap />
        <ResultsMatrix />
        <Testimonials />
        <AgencyComparison />
        <Faq />
      </>
    );
  };

  return (
    <div className="relative">
      <Navbar currentPath={route} onNavigate={navigate} />
      <Cursor />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} />

      {/* Auto-Welcome Floating AI Voice Agent with full site knowledge */}
      <VoiceAgent onNavigate={navigate} />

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
