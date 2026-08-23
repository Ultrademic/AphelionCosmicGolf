import { useEffect, useRef, useState } from "react";
import { Ban, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { UiSnapshot } from "@/game/types";
import { cn } from "@/lib/utils";

export function useTouchUi() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const apply = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      setOn(coarse || window.innerWidth < 840);
    };
    apply();
    window.addEventListener("resize", apply);
    window.visualViewport?.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      window.visualViewport?.removeEventListener("resize", apply);
    };
  }, []);
  return on;
}

export function TouchControls({
  ui,
  onPad,
  onPadUp,
  onCancel,
  onStrike,
}: {
  ui: UiSnapshot;
  onPad: (x: number, y: number) => void;
  onPadUp: () => void;
  onCancel: () => void;
  onStrike: () => void;
}) {
  const well = useRef<HTMLDivElement>(null);
  const live = useRef(false);
  const [held, setHeld] = useState(false);
  const [stick, setStick] = useState({ x: 0, y: 0 });

  const read = (e: PointerEvent | React.PointerEvent) => {
    const el = well.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.42);
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height * 0.42);
    const m = Math.hypot(nx, ny);
    const s = m > 1 ? 1 / m : 1;
    const x = nx * s;
    const y = ny * s;
    setStick({ x, y });
    onPad(x, y);
  };

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    if (ui.flying) return;
    e.preventDefault();
    e.stopPropagation();
    live.current = true;
    setHeld(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    read(e);
  };

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!live.current) return;
    e.preventDefault();
    e.stopPropagation();
    read(e);
  };

  const up = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!live.current) return;
    e.preventDefault();
    e.stopPropagation();
    live.current = false;
    setHeld(false);
    setStick({ x: 0, y: 0 });
    onPadUp();
  };

  const kx = held ? stick.x : Math.max(-1, Math.min(1, ui.aimPullX));
  const ky = held ? stick.y : Math.max(-1, Math.min(1, ui.aimPullY));
  const idle = !ui.aiming && !held;

  return (
    <div
      data-touch-ui="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 flex items-end justify-between gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div
        ref={well}
        data-touch-pad="true"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className={cn(
          "pointer-events-auto relative size-32 shrink-0 rounded-full touch-none select-none [@media(max-height:480px)]:size-24 sm:size-36",
          ui.flying ? "pointer-events-none opacity-35" : "chip",
        )}
        style={{ touchAction: "none" }}
        aria-label="Aim pad. Drag to pull, release to shoot."
      >
        <span className="pointer-events-none absolute inset-6 rounded-full shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-fg)_12%,transparent)]" />
        <span
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent",
            idle && "opacity-80",
          )}
          style={{
            transform: `translate(calc(-50% + ${kx * 38}px), calc(-50% + ${ky * 38}px))`,
          }}
        />
        {idle && (
          <span className="kicker pointer-events-none absolute inset-x-0 bottom-2 text-center">Aim</span>
        )}
      </div>
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        <Button
          size="icon"
          className={cn("size-14 rounded-full", !ui.aiming && "opacity-40")}
          disabled={!ui.aiming || ui.flying}
          aria-label="Strike"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onStrike}
        >
          <Crosshair className="size-5" strokeWidth={1.75} />
        </Button>
        <Button
          variant="icon"
          size="icon"
          className={cn("size-14 rounded-full", !ui.aiming && "opacity-40")}
          disabled={!ui.aiming || ui.flying}
          aria-label="Cancel aim"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onCancel}
        >
          <Ban className="size-5" strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  );
}
