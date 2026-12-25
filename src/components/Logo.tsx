import { cn } from "../utils/cn";

/** "The Search Up" logo rebuilt as a lightweight animated SVG. */
export default function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  const id = light ? "lg-l" : "lg-d";
  return (
    <svg
      viewBox="0 0 430 150"
      className={cn("h-10 w-auto", className)}
      role="img"
      aria-label="The Search Up"
      fontFamily="Outfit, sans-serif"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#12b5ff" />
          <stop offset="1" stopColor="#1f6bff" />
        </linearGradient>
      </defs>
      <path className="logo-bar" style={{ animationDelay: "0s" }} d="M12 126V92a17 17 0 0 1 34 0v34Z" fill={`url(#${id})`} />
      <path className="logo-bar" style={{ animationDelay: "0.12s" }} d="M58 126V72a20 20 0 0 1 40 0v54Z" fill={`url(#${id})`} />
      <path className="logo-bar" style={{ animationDelay: "0.24s" }} d="M110 126V44a21 21 0 0 1 42 0v82Z" fill={`url(#${id})`} />
      <text x="172" y="66" fontSize="54" fontWeight="800" fill={light ? "#fff" : "#0a1a3c"} textLength="92" lengthAdjust="spacingAndGlyphs">
        The
      </text>
      <text x="172" y="120" fontSize="54" fontWeight="800" fill={light ? "#fff" : "#0a1a3c"} textLength="152" lengthAdjust="spacingAndGlyphs">
        Search
      </text>
      <text x="332" y="120" fontSize="54" fontWeight="800" fill="#1f6bff" textLength="74" lengthAdjust="spacingAndGlyphs">
        Up
      </text>
      <path
        className="logo-arrow"
        d="M10 136C140 144 300 132 396 44"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path className="logo-head" d="M418 14 378 28l22 12 8 24Z" fill="#1f6bff" />
    </svg>
  );
}
