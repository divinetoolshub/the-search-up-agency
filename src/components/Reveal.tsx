import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "../lib/hooks";
import { cn } from "../utils/cn";

type Variant = "up" | "down" | "left" | "right" | "scale" | "blur";

/** Wraps children and animates them in when scrolled into view. */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
  as: Tag = "div",
  threshold = 0.15,
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  as?: ElementType;
  threshold?: number;
}) {
  const [ref, inView] = useInView<HTMLElement>(threshold);
  return (
    <Tag
      ref={ref}
      data-v={variant}
      style={{ "--d": `${delay}ms` } as CSSProperties}
      className={cn("rv", inView && "in", className)}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline that reveals word-by-word (masked slide-up).
 * Use "\n" for line breaks and prefix a word with "*" for an accent word.
 */
export function Words({
  text,
  className,
  accentClass = "text-brand",
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  accentClass?: string;
  delay?: number;
  as?: ElementType;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  let i = 0;
  return (
    <Tag ref={ref} className={cn(inView && "in", className)}>
      {text.split("\n").map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((w) => {
            const accent = w.startsWith("*");
            const word = accent ? w.slice(1).replace(/_/g, " ") : w;
            const d = delay + i++ * 70;
            return (
              <span key={`${li}-${i}`} className="w-mask mr-[0.22em]">
                <span className={cn("w-in", accent && accentClass)} style={{ "--d": `${d}ms` } as CSSProperties}>
                  {word}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

export function Tag({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em]",
        dark ? "border-white/15 bg-white/5 text-white/80" : "border-navy/10 bg-white/70 text-navy/70",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}
