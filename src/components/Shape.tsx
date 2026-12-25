import type { CSSProperties } from "react";
import { cn } from "../utils/cn";

export type ShapeKind = "circle" | "square" | "tri" | "star" | "hex" | "ring" | "cross";

const kindCls: Record<string, string> = {
  circle: "rounded-full",
  square: "rounded-[22%]",
  tri: "clip-tri",
  star: "clip-star",
  hex: "clip-hex",
  ring: "rounded-full border-[7px] bg-transparent",
  cross: "clip-cross",
};

/** Decorative floating shape with pure GPU idle float (zero scroll-time style invalidation). */
export default function Shape({
  kind,
  color,
  size,
  className,
  rotate = 0,
  slow = false,
}: {
  kind: ShapeKind;
  color: string;
  size: number;
  className?: string;
  speed?: number;
  rotate?: number;
  slow?: boolean;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", className)}>
      <div
        className={cn(slow ? "animate-float-slow" : "animate-float", kindCls[kind])}
        style={
          {
            width: size,
            height: size,
            background: kind === "ring" ? "transparent" : color,
            borderColor: color,
            "--r": `${rotate}deg`,
          } as CSSProperties
        }
      />
    </div>
  );
}
