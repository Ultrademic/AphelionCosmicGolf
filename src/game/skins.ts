import type { BodyKind, CustomHues, SkinId } from "./types";
import { DEFAULT_CUSTOM } from "./types";

export type Motif = SkinId;

export const SKIN_IDS: SkinId[] = [
  "observatory",
  "fuzzy",
  "greyscale",
  "tiedye",
  "prickly",
  "realistic",
  "vellum",
  "custom",
];

export const CUSTOM_SLIDERS: { key: keyof CustomHues; label: string }[] = [
  { key: "void", label: "Void" },
  { key: "panel", label: "Panel" },
  { key: "ink", label: "Ink" },
  { key: "accent", label: "Accent" },
  { key: "world", label: "Worlds" },
];

export interface PlanetPal {
  c0: string;
  c1: string;
  c2: string;
  atmo: string;
}

export interface ResolvedSkin {
  id: SkinId;
  motif: Motif;
  menu: {
    bg: string;
    surface: string;
    surface2: string;
    fg: string;
    muted: string;
    subtle: string;
    border: string;
    accent: string;
    accentFg: string;
    danger: string;
    good: string;
  };
  space: { bg: string; nebula: string; star: string; vig: string; dim: string };
  ink: { cup: string; cupSoft: string; aim: string; particle: string; ember: string };
  planets: Record<BodyKind, PlanetPal>;
}

export const SKIN_META: { id: SkinId; name: string; blurb: string }[] = [
  { id: "observatory", name: "Observatory", blurb: "The original night chart." },
  { id: "fuzzy", name: "Fuzzy", blurb: "Wool atmospheres, soft rims." },
  { id: "greyscale", name: "Greyscale", blurb: "Silver plate. No color." },
  { id: "tiedye", name: "Tie-dye", blurb: "Swirled bands, loud wells." },
  { id: "prickly", name: "Prickly", blurb: "Spines and cracked crust." },
  { id: "realistic", name: "Realistic", blurb: "Terminators, belts, craters." },
  { id: "vellum", name: "Vellum", blurb: "Paper sky, ink worlds." },
  { id: "custom", name: "Custom", blurb: "Five hues. Yours." },
];

export function hsl(h: number, s: number, l: number, a = 1): string {
  const hh = ((h % 360) + 360) % 360;
  if (a >= 1) return `hsl(${hh} ${s}% ${l}%)`;
  return `hsl(${hh} ${s}% ${l}% / ${a})`;
}

function pal(c0: string, c1: string, c2: string, atmo: string): PlanetPal {
  return { c0, c1, c2, atmo };
}

function greyWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#2a2a2a", "#c8c8c8", "#f2f2f2", "rgba(220,220,220,0.16)"),
    rocky: pal("#1c1c1c", "#6a6a6a", "#b8b8b8", "rgba(200,200,200,0.1)"),
    gas: pal("#141414", "#7a7a7a", "#d0d0d0", "rgba(200,200,200,0.1)"),
    ice: pal("#202020", "#9a9a9a", "#ececec", "rgba(255,255,255,0.12)"),
    rock: pal("#121212", "#4a4a4a", "#8a8a8a", "rgba(180,180,180,0.08)"),
    void: pal("#000000", "#161616", "#4a4a4a", "rgba(180,180,180,0.1)"),
  };
}

function observatoryWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#3a2210", "#e8c99a", "#fff6e4", "rgba(255,244,220,0.16)"),
    rocky: pal("#241c18", "#6a5a4e", "#c4b4a4", "rgba(200,210,220,0.1)"),
    gas: pal("#1c242c", "#6a8a92", "#c9d3d0", "rgba(200,210,220,0.1)"),
    ice: pal("#1a2830", "#8aa4aa", "#e7eef0", "rgba(220,230,235,0.12)"),
    rock: pal("#1a1816", "#4a463f", "#8e8796", "rgba(180,180,190,0.08)"),
    void: pal("#05040a", "#1a1428", "#6a6573", "rgba(198,196,210,0.12)"),
  };
}

function fuzzyWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#4a3024", "#e8c4a8", "#fff0e4", "rgba(255,220,200,0.22)"),
    rocky: pal("#3a2a24", "#c4a090", "#f0d8cc", "rgba(240,210,200,0.16)"),
    gas: pal("#2a2830", "#b8a0b0", "#f0e0ea", "rgba(230,210,220,0.16)"),
    ice: pal("#2a3030", "#d0c8c0", "#fff8f2", "rgba(255,245,235,0.18)"),
    rock: pal("#2a2420", "#8a7064", "#d8c0b0", "rgba(220,200,190,0.12)"),
    void: pal("#1a1214", "#3a2a2c", "#8a7074", "rgba(200,170,170,0.12)"),
  };
}

function tiedyeWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#4a1808", "#ff7a3a", "#ffe08a", "rgba(255,160,60,0.2)"),
    rocky: pal("#2a0830", "#c45ad0", "#f0b0ff", "rgba(220,120,220,0.14)"),
    gas: pal("#082428", "#2ec8c0", "#b0fff4", "rgba(80,220,210,0.14)"),
    ice: pal("#082040", "#3a8cff", "#c8e4ff", "rgba(80,160,255,0.14)"),
    rock: pal("#281808", "#d4a024", "#ffe08a", "rgba(220,180,60,0.12)"),
    void: pal("#080018", "#4a1878", "#b070ff", "rgba(140,80,220,0.14)"),
  };
}

function pricklyWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#2a2010", "#c8d070", "#f4f0c8", "rgba(220,230,140,0.16)"),
    rocky: pal("#1a2218", "#5a7a52", "#c8d8b0", "rgba(180,200,160,0.1)"),
    gas: pal("#14201c", "#3a8a78", "#b0e0d0", "rgba(140,200,180,0.1)"),
    ice: pal("#182428", "#6a9aa0", "#d0ece8", "rgba(180,220,220,0.12)"),
    rock: pal("#181c14", "#4a5a3a", "#a0b080", "rgba(160,180,130,0.1)"),
    void: pal("#06100c", "#143028", "#4a7064", "rgba(120,160,140,0.1)"),
  };
}

function realisticWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#4a2808", "#f0c060", "#fff4d0", "rgba(255,210,140,0.22)"),
    rocky: pal("#2a1410", "#8a4a38", "#d4a090", "rgba(200,160,140,0.1)"),
    gas: pal("#2a2018", "#c4a06a", "#f0e0c0", "rgba(220,200,160,0.12)"),
    ice: pal("#1a2830", "#8ab0b8", "#e8f4f6", "rgba(200,220,230,0.14)"),
    rock: pal("#1c1814", "#5a5248", "#a09888", "rgba(170,160,150,0.08)"),
    void: pal("#000000", "#0c0c12", "#2a2a38", "rgba(160,160,180,0.1)"),
  };
}

function vellumWorlds(): Record<BodyKind, PlanetPal> {
  return {
    star: pal("#8a5a28", "#d4a060", "#f4e0b0", "rgba(180,120,60,0.16)"),
    rocky: pal("#5a4034", "#a07864", "#d4b8a4", "rgba(120,90,70,0.1)"),
    gas: pal("#4a5858", "#7a9088", "#c8d4cc", "rgba(90,110,100,0.1)"),
    ice: pal("#5a686c", "#90a4a8", "#dde6e4", "rgba(100,120,120,0.1)"),
    rock: pal("#3a342c", "#6a6054", "#a89884", "rgba(90,80,70,0.08)"),
    void: pal("#1a1814", "#3a342c", "#6a6058", "rgba(80,70,60,0.1)"),
  };
}

function customWorlds(h: number): Record<BodyKind, PlanetPal> {
  return {
    star: pal(hsl(h + 18, 42, 18), hsl(h + 22, 55, 58), hsl(h + 28, 50, 88), hsl(h + 24, 40, 80, 0.18)),
    rocky: pal(hsl(h, 28, 16), hsl(h, 22, 38), hsl(h, 20, 68), hsl(h, 16, 70, 0.1)),
    gas: pal(hsl(h + 28, 24, 14), hsl(h + 32, 28, 42), hsl(h + 30, 22, 74), hsl(h + 30, 18, 70, 0.1)),
    ice: pal(hsl(h + 160, 18, 16), hsl(h + 170, 16, 48), hsl(h + 175, 12, 86), hsl(h + 170, 10, 80, 0.12)),
    rock: pal(hsl(h - 12, 14, 12), hsl(h - 8, 10, 32), hsl(h - 6, 8, 58), hsl(h, 8, 60, 0.08)),
    void: pal(hsl(h + 40, 20, 4), hsl(h + 40, 18, 12), hsl(h + 36, 12, 38), hsl(h + 40, 10, 60, 0.1)),
  };
}

export function clampHue(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(360, Math.max(0, Math.round(n)));
}

export function cleanCustom(raw: unknown): CustomHues {
  const src = raw && typeof raw === "object" ? (raw as Partial<CustomHues>) : {};
  return {
    void: clampHue(Number(src.void) || DEFAULT_CUSTOM.void),
    panel: clampHue(Number(src.panel) || DEFAULT_CUSTOM.panel),
    ink: clampHue(Number(src.ink) || DEFAULT_CUSTOM.ink),
    accent: clampHue(Number(src.accent) || DEFAULT_CUSTOM.accent),
    world: clampHue(Number(src.world) || DEFAULT_CUSTOM.world),
  };
}

export function cleanSkinId(raw: unknown): SkinId {
  return SKIN_IDS.includes(raw as SkinId) ? (raw as SkinId) : "observatory";
}

export function resolveSkin(id: SkinId, custom: CustomHues = DEFAULT_CUSTOM): ResolvedSkin {
  if (id === "custom") {
    const v = custom.void;
    const p = custom.panel;
    const i = custom.ink;
    const a = custom.accent;
    return {
      id,
      motif: "custom",
      menu: {
        bg: hsl(v, 22, 6),
        surface: hsl(p, 16, 11),
        surface2: hsl(p, 14, 16),
        fg: hsl(i, 18, 93),
        muted: hsl(i, 8, 58),
        subtle: hsl(i, 6, 42),
        border: hsl(p, 10, 22),
        accent: hsl(a, 18, 82),
        accentFg: hsl(v, 20, 8),
        danger: hsl(8, 48, 58),
        good: hsl(150, 18, 52),
      },
      space: {
        bg: hsl(v, 24, 5),
        nebula: hsl(p, 18, 22, 0.32),
        star: hsl(i, 14, 90, 0.55),
        vig: hsl(v, 24, 5, 0.55),
        dim: hsl(v, 22, 5, 0.45),
      },
      ink: {
        cup: hsl(i, 16, 90),
        cupSoft: hsl(i, 16, 90, 0.22),
        aim: hsl(i, 16, 92),
        particle: hsl(i, 16, 92),
        ember: hsl(custom.world + 20, 50, 70),
      },
      planets: customWorlds(custom.world),
    };
  }

  if (id === "fuzzy") {
    return {
      id,
      motif: "fuzzy",
      menu: {
        bg: "#16110f",
        surface: "#221c1a",
        surface2: "#2c2420",
        fg: "#f4e8dc",
        muted: "#a89488",
        subtle: "#7a6a62",
        border: "#3a322e",
        accent: "#ead8c8",
        accentFg: "#1a1412",
        danger: "#c47868",
        good: "#8aaa90",
      },
      space: { bg: "#140f0e", nebula: "rgba(180,140,120,0.22)", star: "rgba(244,232,220,0.5)", vig: "rgba(20,15,14,0.55)", dim: "rgba(20,15,14,0.45)" },
      ink: { cup: "#f4e8dc", cupSoft: "rgba(244,232,220,0.22)", aim: "#f4e8dc", particle: "#f4e8dc", ember: "#e8c4a8" },
      planets: fuzzyWorlds(),
    };
  }

  if (id === "greyscale") {
    return {
      id,
      motif: "greyscale",
      menu: {
        bg: "#0c0c0c",
        surface: "#161616",
        surface2: "#202020",
        fg: "#f0f0f0",
        muted: "#8a8a8a",
        subtle: "#5c5c5c",
        border: "#2c2c2c",
        accent: "#d8d8d8",
        accentFg: "#101010",
        danger: "#9a9a9a",
        good: "#b0b0b0",
      },
      space: { bg: "#080808", nebula: "rgba(80,80,80,0.28)", star: "rgba(230,230,230,0.5)", vig: "rgba(8,8,8,0.58)", dim: "rgba(8,8,8,0.45)" },
      ink: { cup: "#f0f0f0", cupSoft: "rgba(240,240,240,0.22)", aim: "#f0f0f0", particle: "#f0f0f0", ember: "#c8c8c8" },
      planets: greyWorlds(),
    };
  }

  if (id === "tiedye") {
    return {
      id,
      motif: "tiedye",
      menu: {
        bg: "#100818",
        surface: "#1c1028",
        surface2: "#281830",
        fg: "#f4ecf8",
        muted: "#a890b0",
        subtle: "#746080",
        border: "#3a2848",
        accent: "#e8d8f0",
        accentFg: "#140c1c",
        danger: "#d07080",
        good: "#70c8b0",
      },
      space: { bg: "#0c0614", nebula: "rgba(140,60,180,0.28)", star: "rgba(255,210,240,0.55)", vig: "rgba(12,6,20,0.55)", dim: "rgba(12,6,20,0.45)" },
      ink: { cup: "#f4ecf8", cupSoft: "rgba(244,236,248,0.22)", aim: "#f4ecf8", particle: "#f4ecf8", ember: "#ff7a3a" },
      planets: tiedyeWorlds(),
    };
  }

  if (id === "prickly") {
    return {
      id,
      motif: "prickly",
      menu: {
        bg: "#0c120e",
        surface: "#141c16",
        surface2: "#1c261c",
        fg: "#e8f0dc",
        muted: "#88a080",
        subtle: "#5c7058",
        border: "#2a3628",
        accent: "#d4e0c4",
        accentFg: "#10140e",
        danger: "#c07060",
        good: "#7aaa78",
      },
      space: { bg: "#0a100c", nebula: "rgba(80,120,70,0.22)", star: "rgba(220,240,200,0.5)", vig: "rgba(10,16,12,0.55)", dim: "rgba(10,16,12,0.45)" },
      ink: { cup: "#e8f0dc", cupSoft: "rgba(232,240,220,0.22)", aim: "#e8f0dc", particle: "#e8f0dc", ember: "#c8d070" },
      planets: pricklyWorlds(),
    };
  }

  if (id === "realistic") {
    return {
      id,
      motif: "realistic",
      menu: {
        bg: "#0a0c10",
        surface: "#14161c",
        surface2: "#1c2028",
        fg: "#ece8e0",
        muted: "#8a8e96",
        subtle: "#5c6068",
        border: "#2a2e36",
        accent: "#d8dce4",
        accentFg: "#0c0e12",
        danger: "#c45c5c",
        good: "#7d9e8a",
      },
      space: { bg: "#07080c", nebula: "rgba(60,70,90,0.3)", star: "rgba(240,236,220,0.5)", vig: "rgba(7,8,12,0.58)", dim: "rgba(7,8,12,0.45)" },
      ink: { cup: "#ece8e0", cupSoft: "rgba(236,232,224,0.22)", aim: "#ece8e0", particle: "#ece8e0", ember: "#f0c060" },
      planets: realisticWorlds(),
    };
  }

  if (id === "vellum") {
    return {
      id,
      motif: "vellum",
      menu: {
        bg: "#efe6d6",
        surface: "#f7f0e4",
        surface2: "#e6dcc8",
        fg: "#1c1814",
        muted: "#6a6258",
        subtle: "#8a8278",
        border: "#d4cbb8",
        accent: "#2a2620",
        accentFg: "#f7f0e4",
        danger: "#8a3c34",
        good: "#3a6a50",
      },
      space: { bg: "#e8dcc8", nebula: "rgba(180,150,110,0.22)", star: "rgba(40,32,24,0.35)", vig: "rgba(200,180,150,0.35)", dim: "rgba(232,220,200,0.4)" },
      ink: { cup: "#1c1814", cupSoft: "rgba(28,24,20,0.2)", aim: "#1c1814", particle: "#3a342c", ember: "#8a5a28" },
      planets: vellumWorlds(),
    };
  }

  return {
    id: "observatory",
    motif: "observatory",
    menu: {
      bg: "#08070c",
      surface: "#121118",
      surface2: "#1a1822",
      fg: "#f3ece0",
      muted: "#8e8796",
      subtle: "#6a6573",
      border: "#2a2733",
      accent: "#d7dbe3",
      accentFg: "#0c0b10",
      danger: "#c45c5c",
      good: "#7d9e8a",
    },
    space: { bg: "#08070c", nebula: "rgba(42,48,58,0.35)", star: "rgba(243,236,224,0.5)", vig: "rgba(8,7,12,0.55)", dim: "rgba(8,7,12,0.45)" },
    ink: { cup: "#f3ece0", cupSoft: "rgba(243,236,224,0.22)", aim: "#f3ece0", particle: "#f3ece0", ember: "#e8c99a" },
    planets: observatoryWorlds(),
  };
}

export function skinCssVars(skin: ResolvedSkin): Record<string, string> {
  const m = skin.menu;
  return {
    "--color-bg": m.bg,
    "--color-surface": m.surface,
    "--color-surface-2": m.surface2,
    "--color-fg": m.fg,
    "--color-muted": m.muted,
    "--color-subtle": m.subtle,
    "--color-border": m.border,
    "--color-accent": m.accent,
    "--color-accent-fg": m.accentFg,
    "--color-danger": m.danger,
    "--color-good": m.good,
  };
}
