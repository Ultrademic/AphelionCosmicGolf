import {
  BALL_COLORS,
  BALL_PATTERNS,
  DEFAULT_CUSTOM,
  DEFAULT_NAMES,
  DEFAULT_STYLES,
  MAX_PLAYERS,
  SAVE_KEY,
  SAVE_VERSION,
  type BallColor,
  type BallPattern,
  type BallStyle,
  type CustomHues,
  type Difficulty,
  type SkinId,
} from "./types";
import { cleanCustom, cleanSkinId } from "./skins";

export interface SaveData {
  version: number;
  bestRound: number | null;
  bestHoles: (number | null)[];
  muted: boolean;
  shake: boolean;
  playerCount: number;
  playerNames: string[];
  playerStyles: BallStyle[];
  difficulty: Difficulty;
  skinId: SkinId;
  customHues: CustomHues;
}

const defaults: SaveData = {
  version: SAVE_VERSION,
  bestRound: null,
  bestHoles: Array.from({ length: 9 }, () => null),
  muted: false,
  shake: true,
  playerCount: 1,
  playerNames: DEFAULT_NAMES.slice(),
  playerStyles: DEFAULT_STYLES.map((s) => ({ ...s })),
  difficulty: "normal",
  skinId: "observatory",
  customHues: { ...DEFAULT_CUSTOM },
};

function cleanNames(names: unknown): string[] {
  const src = Array.isArray(names) ? names : [];
  return DEFAULT_NAMES.map((fallback, i) => {
    const raw = src[i];
    const n = typeof raw === "string" ? raw.trim().slice(0, 16) : "";
    return n || fallback;
  });
}

function asColor(v: unknown, fallback: BallColor): BallColor {
  return BALL_COLORS.includes(v as BallColor) ? (v as BallColor) : fallback;
}

function asPattern(v: unknown, fallback: BallPattern): BallPattern {
  return BALL_PATTERNS.includes(v as BallPattern) ? (v as BallPattern) : fallback;
}

function cleanStyles(styles: unknown): BallStyle[] {
  const src = Array.isArray(styles) ? styles : [];
  return DEFAULT_STYLES.map((fallback, i) => {
    const raw = src[i] as Partial<BallStyle> | undefined;
    return {
      color: asColor(raw?.color, fallback.color),
      pattern: asPattern(raw?.pattern, fallback.pattern),
    };
  });
}

function migrate(raw: SaveData): SaveData {
  const s: SaveData = { ...defaults, ...raw };
  if (!Array.isArray(s.bestHoles) || s.bestHoles.length !== 9) {
    s.bestHoles = defaults.bestHoles.slice();
  }
  s.playerNames = cleanNames(s.playerNames);
  s.playerStyles = cleanStyles(s.playerStyles);
  const d = s.difficulty;
  s.difficulty = d === "easy" || d === "hard" || d === "normal" ? d : "normal";
  s.skinId = cleanSkinId(s.skinId);
  s.customHues = cleanCustom(s.customHues);
  const n = Number(s.playerCount);
  s.playerCount = Number.isFinite(n) ? Math.min(MAX_PLAYERS, Math.max(1, Math.round(n))) : 1;
  s.shake = s.shake !== false;
  s.version = SAVE_VERSION;
  return s;
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return {
        ...defaults,
        bestHoles: defaults.bestHoles.slice(),
        playerNames: DEFAULT_NAMES.slice(),
        playerStyles: DEFAULT_STYLES.map((s) => ({ ...s })),
      };
    }
    const parsed = JSON.parse(raw) as SaveData;
    return migrate(parsed);
  } catch {
    return {
      ...defaults,
      bestHoles: defaults.bestHoles.slice(),
      playerNames: DEFAULT_NAMES.slice(),
      playerStyles: DEFAULT_STYLES.map((s) => ({ ...s })),
    };
  }
}

export function writeSave(data: SaveData) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...data, version: SAVE_VERSION }));
  } catch {
    /* private mode / quota */
  }
}
