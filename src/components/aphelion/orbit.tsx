import { cn } from "@/lib/utils";

const HOLES = 9;

export function OrbitNine({
  current,
  completed,
  drift = false,
  className,
}: {
  current: number;
  completed: number;
  drift?: boolean;
  className?: string;
}) {
  const rot = Math.PI / 2 - (Math.max(0, current) * 2 * Math.PI) / HOLES;
  const pts = Array.from({ length: HOLES }, (_, i) => {
    const a = rot + (i * 2 * Math.PI) / HOLES;
    return {
      i,
      x: 50 + 40 * Math.cos(a),
      y: 32 + 20 * Math.sin(a),
    };
  });

  return (
    <svg
      viewBox="0 0 100 64"
      className={cn("text-fg", className)}
      aria-hidden="true"
    >
      <g className={drift ? "orbit-drift" : undefined}>
        <ellipse
          cx="50"
          cy="32"
          rx="40"
          ry="20"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="0.7"
        />
        <ellipse
          cx="50"
          cy="32"
          rx="18"
          ry="9"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.08"
          strokeWidth="0.6"
        />
        {pts.map((p) => {
          const done = p.i < completed;
          const here = p.i === current;
          const r = here ? 2.8 : 1.85;
          return (
            <circle
              key={p.i}
              cx={p.x}
              cy={p.y}
              r={r}
              className={here && !done ? "orbit-pulse" : undefined}
              fill={done || here ? "currentColor" : "none"}
              fillOpacity={here ? 1 : done ? 0.55 : 0}
              stroke="currentColor"
              strokeOpacity={here ? 1 : done ? 0.55 : 0.35}
              strokeWidth="0.8"
            />
          );
        })}
      </g>
    </svg>
  );
}
