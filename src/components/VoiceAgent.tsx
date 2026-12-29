import { useEffect, useRef, useState } from "react";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  X,
  Sparkles,
  Navigation,
  MessageCircle,
} from "lucide-react";
import { cn } from "../utils/cn";

interface ChatMsg {
  id: number;
  role: "agent" | "user";
  text: string;
  section?: { id: string; label: string; route?: string };
}

interface KnowledgeMatch {
  reply: string;
  section?: { id: string; label: string; route?: string };
}

interface VoiceAgentProps {
  onNavigate?: (path: string) => void;
}

const WELCOME_TEXT =
  "Welcome to The Search Up! I'm your AI Growth Advisor. What's your main marketing perspective today — Organic SEO rankings, Paid Ads scaling, Local Map Pack dominance, or a new high-converting Website?";

function querySiteKnowledge(rawInput: string): KnowledgeMatch {
  const q = rawInput.toLowerCase().trim();

  if (/^(hi|hello|hey|salam|assalam|aoa|yo)\b/.test(q)) {
    return {
      reply:
        "Welcome to The Search Up! Tell me your marketing goal — whether it's Local SEO ($499/mo), Growth SEO ($999/mo), Paid Ads, Web Design, or ranking #1 in the Google Map Pack — and I'll guide you to the right plan.",
    };
  }

  if (/(local map|map pack|gmb|google business|tax|laptop|cleaning|inspection|local seo)/.test(q)) {
    return {
      reply:
        "For Local Map Pack & AI Overview dominance, our Local SEO plan starts at $499/mo. Our active clients — Jas Computer Repairs (4.9★, #1 Organic & AI Overview), Tax Maven (5.0★ Map Pack), At Home Inspections (#1 AI Overview), and Fort Worth Commercial Cleaning (#1 Map Pack) — dominate their local markets.",
      section: { id: "rankings", label: "See Live Map Pack Rankings" },
    };
  }

  if (/(price|pricing|plan|cost|rate|budget|package|retainer|kitna|kitne|fee|\$)/.test(q)) {
    return {
      reply:
        "Our transparent monthly plans (Save 20% annually, zero lock-in): Local SEO $499/mo, Growth SEO $999/mo (Most Popular — 40 keywords + technical SEO), and Authority SEO $1,999/mo (100+ keywords). Paid Ads plans start at $799/mo, and Websites start at $4,500.",
      section: { id: "pricing", label: "View Pricing Table", route: "/pricing" },
    };
  }

  if (/(audit|contact|email|phone|call|book|consult|hire|rabta|free)/.test(q)) {
    return {
      reply:
        "Book a free 30-minute growth audit of your website, ads, and rankings — delivered with a clear plan in 48 hours. Email hello@thesearchup.com or call +1 (555) 014-2025 (Mon–Fri, 9–6).",
      section: { id: "contact", label: "Book Free Audit", route: "/contact" },
    };
  }

  if (/\bseo\b|search engine|ranking|google rank|organic|keyword/.test(q)) {
    return {
      reply:
        "Our Organic SEO engine covers technical audits, keyword intent mapping, content, and white-hat authority links — starting at $499/mo for Local SEO and $999/mo for Growth SEO, averaging +342% organic revenue lift in 6 months.",
      section: { id: "services", label: "Open SEO Service Page", route: "/services/seo" },
    };
  }

  if (/(paid ad|ppc|google ad|meta ad|facebook ad|tiktok ad|roas|ad spend)/.test(q)) {
    return {
      reply:
        "Our Paid Ads specialists manage Google, Meta, LinkedIn, and TikTok campaigns from $799/mo + ad spend — averaging 3.4% CTR and up to 6.2x return on ad spend with weekly creative testing.",
      section: { id: "services", label: "Open Paid Ads Page", route: "/services/paid-ads" },
    };
  }

  if (/(social|instagram|reel|follower|influencer|community)/.test(q)) {
    return {
      reply:
        "Social Media Management starts at $1,100/mo — covering content calendars, short-form reels, community management, and influencer outreach for 8.4% avg engagement and 4x reach in 90 days.",
      section: { id: "services", label: "Open Social Media Page", route: "/services/social-media" },
    };
  }

  if (/(web|website|built|portfolio|design|develop|landing page|cro)/.test(q)) {
    return {
      reply:
        "We've built 260+ high-converting websites — including Jas Computer Repairs, Tax Maven, At Home Inspections, and Restaurant & Commercial Cleaning — engineered for fast loads and top local rankings.",
      section: { id: "websites", label: "See Websites We Built", route: "/services/web-design" },
    };
  }

  if (/(brand|logo|content|blog)/.test(q)) {
    return {
      reply:
        "We offer Content Marketing from $800/mo (blogs, landing pages, email sequences) and complete Brand Identity systems from $2,400/project.",
      section: { id: "services", label: "Explore Branding Page", route: "/services/branding" },
    };
  }

  if (/(simulat|calculat|roi|upside|revenue|profit)/.test(q)) {
    return {
      reply:
        "Try our Interactive ROI Growth Simulator! Slide your monthly visitors, average deal value, and conversion rate to see your projected 6-month revenue upside based on our audited 2.8x traffic lift.",
      section: { id: "simulator", label: "Open Growth Simulator" },
    };
  }

  if (/(platform|partner|certif|orbit|ring|shopify|hubspot|semrush|trustpilot)/.test(q)) {
    return {
      reply:
        "We're a Google Premier Partner, Meta Business Partner, BBB A+ Accredited, and rated 4.9★ on Trustpilot — syncing Google, Meta, LinkedIn, TikTok, Shopify Plus, and GA4 into one growth engine.",
      section: { id: "platforms", label: "View Platform Orbits" },
    };
  }

  if (/(result|case stud|proof|client|stat|experience|retention|transparen)/.test(q)) {
    return {
      reply:
        "With 12+ years of experience, 260+ delivered projects, 50+ active customers, and 98% monthly retention, our clients see real verified Map Pack rankings, Search Console clicks, and +342% avg organic revenue growth.",
      section: { id: "rankings", label: "Explore Case Studies", route: "/case-studies" },
    };
  }

  if (/(why|different|compar|traditional|agency|contract|lock|slack|about)/.test(q)) {
    return {
      reply:
        "No 12-month lock-in contracts and no junior handoffs. You get a senior growth pod, live 24/7 revenue attribution dashboards, weekly sprint tests, and a private shared Slack channel.",
      section: { id: "comparison", label: "Why The Search Up", route: "/about" },
    };
  }

  return {
    reply:
      "At The Search Up, we help brands grow through Organic SEO ($499/mo+), Paid Ads ($799/mo+), Web Design, Social Media, and Local Map Pack dominance — backed by 98% monthly retention. Which marketing goal matters most to you right now?",
  };
}

const perspectivePills = [
  { label: "Organic SEO", query: "Tell me about Organic SEO plans and rankings" },
  { label: "Paid Ads", query: "How can Paid Ads scale my revenue?" },
  { label: "Local Map Pack", query: "Show me Local Map Pack rankings and GMB results" },
  { label: "New Website", query: "Show me websites you have built and web design pricing" },
];

const quickPrompts = [
  "Pricing plans?",
  "Local Map Pack proof",
  "Websites you built",
  "Open ROI Simulator",
  "Book free audit",
];

export default function VoiceAgent({ onNavigate }: VoiceAgentProps) {
  const [open, setOpen] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [input, setInput] = useState("");
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      role: "agent",
      text: WELCOME_TEXT,
    },
  ]);

  const recognitionRef = useRef<any>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const welcomedRef = useRef(false);
  const autoCloseRef = useRef<number | null>(null);

  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.03;
      utter.pitch = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en[-_]US/i.test(v.lang) && /Google|Natural|Samantha|Aria|Zira/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeaking(false);
    }
  };

  // Auto-welcome immediately on site load + auto-close welcome popup after 10 seconds
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (welcomedRef.current) return;
      welcomedRef.current = true;
      setShowWelcomeToast(true);
      speakText(WELCOME_TEXT);

      // Automatically close the floating welcome popup after 10 seconds
      autoCloseRef.current = window.setTimeout(() => {
        setShowWelcomeToast(false);
      }, 10000);
    }, 250);

    const onFirstGesture = () => {
      if (
        welcomedRef.current &&
        voiceEnabled &&
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        !window.speechSynthesis.speaking
      ) {
        setShowWelcomeToast((stillVisible) => {
          if (stillVisible) speakText(WELCOME_TEXT);
          return stillVisible;
        });
      }
      window.removeEventListener("pointerdown", onFirstGesture);
    };
    window.addEventListener("pointerdown", onFirstGesture, { once: true });

    return () => {
      window.clearTimeout(timer);
      if (autoCloseRef.current) window.clearTimeout(autoCloseRef.current);
      window.removeEventListener("pointerdown", onFirstGesture);
      try {
        recognitionRef.current?.stop();
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const stopSpeaking = () => {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // ignore
    }
    setSpeaking(false);
  };

  const navigateTarget = (target: { id: string; route?: string }) => {
    if (target.route && onNavigate) {
      onNavigate(target.route);
      return;
    }
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (onNavigate) {
      onNavigate("/");
      setTimeout(() => {
        document.getElementById(target.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  };

  const handleUserQuery = (raw: string) => {
    const text = raw.trim();
    if (!text) return;

    setShowWelcomeToast(false);
    setOpen(true);

    const userMsg: ChatMsg = { id: Date.now(), role: "user", text };
    const match = querySiteKnowledge(text);
    const agentMsg: ChatMsg = {
      id: Date.now() + 1,
      role: "agent",
      text: match.reply,
      section: match.section,
    };

    setMessages((prev) => [...prev, userMsg, agentMsg]);
    setInput("");
    setStatusNote(null);
    speakText(match.reply);

    if (match.section && /(open|go to|take me|jump|scroll|show me|dikhao)/i.test(text)) {
      navigateTarget(match.section);
    }
  };

  const toggleVoiceListen = () => {
    setShowWelcomeToast(false);
    if (listening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setListening(false);
      return;
    }

    stopSpeaking();

    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRec) {
      setOpen(true);
      setStatusNote("Voice mic isn't supported in this browser — type or tap a marketing goal below.");
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        setOpen(true);
        setListening(true);
        setStatusNote("Listening... tell me your marketing goal.");
      };
      rec.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        setListening(false);
        setStatusNote(null);
        if (transcript) handleUserQuery(transcript);
      };
      rec.onerror = (event: any) => {
        setListening(false);
        setStatusNote(
          event.error === "not-allowed"
            ? "Mic permission denied — you can type or tap quick options below."
            : "Couldn't catch that — tap mic to try again or type below.",
        );
      };
      rec.onend = () => setListening(false);

      recognitionRef.current = rec;
      rec.start();
    } catch {
      setListening(false);
      setStatusNote("Could not start microphone — please type below.");
    }
  };

  return (
    <div className="fixed bottom-3.5 right-3.5 z-50 flex flex-col items-end sm:bottom-5 sm:right-5">
      {/* Auto-Welcome Marketing Perspective Bubble (auto-closes after 10 seconds) */}
      {showWelcomeToast && !open && (
        <div className="card-in mb-2.5 w-[min(calc(100vw-1.75rem),335px)] overflow-hidden rounded-3xl border border-sky/25 bg-[#071128]/95 p-3.5 text-white shadow-[0_20px_55px_rgba(5,13,34,0.55)] backdrop-blur-2xl sm:mb-3 sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-sky">
              <span className="h-2 w-2 animate-ping rounded-full bg-sky" />
              SearchUp Voice AI · Welcome
            </div>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setShowWelcomeToast(false);
              }}
              aria-label="Dismiss welcome"
              className="rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white"
            >
              <X size={13} />
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-white/85">
            Welcome to <b className="text-white">The Search Up</b>! What's your main marketing perspective today?
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {perspectivePills.map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() => handleUserQuery(pill.query)}
                className="rounded-full border border-sky/30 bg-sky/10 px-2.5 py-1 text-[11px] font-semibold text-sky transition hover:bg-sky hover:text-navy"
              >
                {pill.label}
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
            <button
              type="button"
              onClick={() => speakText(WELCOME_TEXT)}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-sky transition hover:text-white"
            >
              <Volume2 size={12} /> {speaking ? "Speaking welcome..." : "Play voice greeting"}
            </button>
            <button
              type="button"
              onClick={toggleVoiceListen}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-white/75 transition hover:text-sky"
            >
              <Mic size={11} /> Reply by voice
            </button>
          </div>
        </div>
      )}

      {/* Full Interactive Voice & Chat Drawer */}
      <div
        className={cn(
          "mb-3 w-[min(92vw,390px)] overflow-hidden rounded-[2rem] border border-white/15 bg-[#071128]/95 text-white shadow-[0_24px_70px_rgba(5,13,34,0.65)] backdrop-blur-2xl transition-all duration-300 origin-bottom-right",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-6 scale-95 opacity-0 hidden",
        )}
      >
        <div className="relative flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-brand/25 via-[#0b1b40] to-sky/20 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="relative grid h-10 w-10 place-items-center">
              <span
                className={cn(
                  "absolute inset-0 rounded-full bg-gradient-to-tr from-[#1f6bff] via-sky to-[#93c5fd] p-[2px]",
                  (listening || speaking) && "animate-spin",
                )}
                style={{ animationDuration: listening ? "1.6s" : "3.5s" }}
              >
                <span className="block h-full w-full rounded-full bg-[#071128]" />
              </span>
              <Sparkles
                size={16}
                className={cn("relative text-sky transition-transform", (listening || speaking) && "scale-110 text-white")}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                SearchUp Voice AI
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-sky">
                {listening ? "Listening..." : speaking ? "Speaking..." : "Auto Growth Advisor"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (voiceEnabled) stopSpeaking();
                setVoiceEnabled((v) => !v);
              }}
              aria-label={voiceEnabled ? "Mute voice" : "Unmute voice"}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
            >
              {voiceEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setOpen(false);
              }}
              aria-label="Close voice assistant"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {(listening || speaking) && (
          <div className="flex items-center justify-center gap-1.5 border-b border-white/10 bg-brand/10 py-2.5">
            {[0.4, 0.9, 1.3, 0.7, 1.4, 1.0, 0.5, 1.2, 0.6].map((h, i) => (
              <span
                key={i}
                className={cn("w-1 rounded-full", listening ? "bg-[#f43f7a]" : "bg-sky")}
                style={{
                  height: `${Math.round(h * 14)}px`,
                  animation: `bar-grow 0.65s ${i * 75}ms ease-in-out infinite alternate`,
                }}
              />
            ))}
            <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-white/80">
              {listening ? "Speak now" : "AI Speaking"}
            </span>
          </div>
        )}

        <div className="max-h-[280px] space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex flex-col", m.role === "user" ? "items-end" : "items-start")}>
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed",
                  m.role === "user"
                    ? "rounded-br-sm bg-gradient-to-r from-brand to-sky font-medium text-white"
                    : "rounded-bl-sm border border-white/10 bg-white/8 text-white/90",
                )}
              >
                {m.text}
              </div>
              {m.section && (
                <button
                  type="button"
                  onClick={() => navigateTarget(m.section!)}
                  className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-sky/30 bg-sky/10 px-3 py-1 font-mono text-[10px] font-semibold text-sky transition hover:bg-sky hover:text-navy"
                >
                  <Navigation size={11} /> {m.section.label}
                </button>
              )}
            </div>
          ))}
          {statusNote && (
            <div className="rounded-xl border border-sky/25 bg-sky/10 px-3 py-2 text-[11px] text-sky">
              {statusNote}
            </div>
          )}
          <div ref={scrollEndRef} />
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-2.5 no-scrollbar">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleUserQuery(prompt)}
              className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/75 transition hover:border-sky/40 hover:bg-sky/15 hover:text-white"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleUserQuery(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-black/25 p-3"
        >
          <button
            type="button"
            onClick={toggleVoiceListen}
            aria-label={listening ? "Stop voice input" : "Start voice input"}
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all",
              listening ? "bg-[#f43f7a] text-white shadow-[0_0_24px_#f43f7a]" : "bg-white/10 text-sky hover:bg-sky hover:text-navy",
            )}
          >
            {listening ? <MicOff size={17} /> : <Mic size={17} />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tell me your marketing goal..."
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-sky/50 focus:outline-none"
          />

          <button
            type="submit"
            aria-label="Send message"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky to-brand text-navy transition hover:brightness-110"
          >
            <Send size={15} />
          </button>
        </form>
      </div>

      {/* Floating Dock */}
      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070b1a]/90 p-1 shadow-[0_14px_45px_rgba(5,13,34,0.55)] backdrop-blur-xl sm:gap-2 sm:p-1.5">
        <button
          type="button"
          onClick={toggleVoiceListen}
          aria-label="Talk to SearchUp Voice AI"
          className="group relative grid h-10 w-10 place-items-center rounded-full transition-transform hover:scale-105 sm:h-11 sm:w-11"
        >
          <span
            className={cn(
              "absolute inset-0 rounded-full bg-gradient-to-tr from-brand via-sky to-[#7c3aed] p-[2.5px]",
              listening ? "animate-spin" : "animate-spin-slow",
            )}
            style={{ animationDuration: listening ? "1.4s" : "6s" }}
          >
            <span className="block h-full w-full rounded-full bg-[#070b1a]" />
          </span>
          <span
            className="pointer-events-none absolute inset-0 rounded-full border border-sky/60"
            style={{ animation: "pulse-ring 2.4s ease-out infinite" }}
          />
          <Mic
            size={16}
            className={cn("relative transition-colors", listening ? "text-[#f43f7a]" : "text-sky group-hover:text-white")}
          />
        </button>

        <button
          type="button"
          onClick={() => {
            setShowWelcomeToast(false);
            setOpen((o) => !o);
          }}
          className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-brand via-[#2563eb] to-sky px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-brand/30 transition hover:brightness-110 sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <MessageCircle size={15} className="transition-transform group-hover:scale-110" />
          <span>{open ? "Close AI" : "Chat with us"}</span>
        </button>
      </div>
    </div>
  );
}
