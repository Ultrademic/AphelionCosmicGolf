import { CUSTOM_SLIDERS, SKIN_META, hsl, resolveSkin } from "@/game/skins";
import type { CustomHues, SkinId } from "@/game/types";
import { cn } from "@/lib/utils";

export function SkinsPanel({
  skinId,
  customHues,
  onSkin,
  onHue,
}: {
  skinId: SkinId;
  customHues: CustomHues;
  onSkin: (id: SkinId) => void;
  onHue: (key: keyof CustomHues, value: number) => void;
}) {
  return (
    <div>
      <p className="kicker">Skins</p>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Packs restyle the menu and every planet on the course.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {SKIN_META.map((pack) => {
          const preview = resolveSkin(pack.id, customHues);
          const on = skinId === pack.id;
          return (
            <button
              key={pack.id}
              type="button"
              onClick={() => onSkin(pack.id)}
              className={cn(
                "rounded-xl px-3 py-3 text-left transition-[background-color,box-shadow] duration-150",
                on ? "bg-fg/8 hairline" : "hover:bg-fg/5",
              )}
            >
              <span className="flex gap-1">
                <span
                  className="size-3 rounded-full"
                  style={{ background: preview.planets.rocky.c1 }}
                />
                <span
                  className="size-3 rounded-full"
                  style={{ background: preview.planets.gas.c1 }}
                />
                <span
                  className="size-3 rounded-full"
                  style={{ background: preview.planets.ice.c1 }}
                />
              </span>
              <span className="mt-2 block text-sm font-medium">{pack.name}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">{pack.blurb}</span>
            </button>
          );
        })}
      </div>
      {skinId === "custom" && (
        <div className="mt-4 flex flex-col gap-3">
          {CUSTOM_SLIDERS.map((row) => {
            const hue = customHues[row.key];
            const sample =
              row.key === "void"
                ? hsl(hue, 22, 10)
                : row.key === "panel"
                  ? hsl(hue, 16, 16)
                  : row.key === "ink"
                    ? hsl(hue, 18, 88)
                    : row.key === "accent"
                      ? hsl(hue, 18, 78)
                      : hsl(hue, 28, 48);
            return (
              <label key={row.key} className="block">
                <span className="mb-2 flex items-center justify-between">
                  <span className="kicker">{row.label}</span>
                  <span
                    className="size-5 rounded-full hairline"
                    style={{ background: sample }}
                  />
                </span>
                <span className="flex h-11 items-center">
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={hue}
                    aria-label={row.label}
                    className="hue-range"
                    onChange={(e) => onHue(row.key, Number(e.target.value))}
                  />
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}
