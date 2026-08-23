import type { CSSProperties } from "react";
import {
  BALL_COLOR_LABELS,
  BALL_COLORS,
  BALL_PALETTE,
  BALL_PATTERN_LABELS,
  BALL_PATTERNS,
  type BallColor,
  type BallPattern,
} from "@/game/types";
import { cn } from "@/lib/utils";

function patternOverlay(pattern: BallPattern, lo: string): CSSProperties | null {
  switch (pattern) {
    case "stripe":
      return {
        background: `repeating-linear-gradient(-28deg, transparent 0 5px, ${lo} 5px 8px)`,
        opacity: 0.48,
      };
    case "ring":
      return {
        background: `radial-gradient(circle, transparent 36%, ${lo} 40%, ${lo} 56%, transparent 60%)`,
        opacity: 0.62,
      };
    case "speck":
      return {
        backgroundImage: `radial-gradient(${lo} 1.15px, transparent 1.4px)`,
        backgroundSize: "7px 7px",
        opacity: 0.5,
      };
    case "split":
      return {
        background: `linear-gradient(90deg, transparent 50%, ${lo} 50%)`,
        opacity: 0.42,
      };
    case "crescent":
      return {
        background: `radial-gradient(circle at 70% 36%, ${lo} 40%, transparent 42%)`,
        opacity: 0.5,
      };
    default:
      return null;
  }
}

export function BallPreview({
  color,
  pattern,
  className,
}: {
  color: BallColor;
  pattern: BallPattern;
  className?: string;
}) {
  const pal = BALL_PALETTE[color];
  const overlay = patternOverlay(pattern, pal.lo);
  return (
    <span
      className={cn(
        "relative inline-block overflow-hidden rounded-full shadow-[inset_0_-2px_5px_color-mix(in_srgb,var(--color-bg)_50%,transparent)]",
        className,
      )}
      style={{
        background: `radial-gradient(circle at 32% 28%, ${pal.hi}, ${pal.mid} 48%, ${pal.lo})`,
      }}
    >
      {overlay && <span className="absolute inset-0" style={overlay} />}
    </span>
  );
}

export function BallKit({
  color,
  pattern,
  onColor,
  onPattern,
}: {
  color: BallColor;
  pattern: BallPattern;
  onColor: (color: BallColor) => void;
  onPattern: (pattern: BallPattern) => void;
}) {
  return (
    <div>
      <p className="kicker mb-1">Color</p>
      <div className="flex flex-wrap">
        {BALL_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={BALL_COLOR_LABELS[c]}
            aria-pressed={c === color}
            onClick={() => onColor(c)}
            className="flex size-11 items-center justify-center rounded-full"
          >
            <BallPreview
              color={c}
              pattern="solid"
              className={cn("size-8", c === color && "ring-2 ring-accent ring-offset-2 ring-offset-surface")}
            />
          </button>
        ))}
      </div>
      <p className="kicker mt-2 mb-1">Pattern</p>
      <div className="flex flex-wrap">
        {BALL_PATTERNS.map((p) => (
          <button
            key={p}
            type="button"
            aria-label={BALL_PATTERN_LABELS[p]}
            aria-pressed={p === pattern}
            onClick={() => onPattern(p)}
            className="flex size-11 items-center justify-center rounded-full"
          >
            <BallPreview
              color={color}
              pattern={p}
              className={cn("size-8", p === pattern && "ring-2 ring-accent ring-offset-2 ring-offset-surface")}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
