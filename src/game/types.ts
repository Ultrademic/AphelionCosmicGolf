export type BodyKind = "star" | "rocky" | "gas" | "ice" | "rock" | "void";

export interface Body {
  x: number;
  y: number;
  r: number;
  mass: number;
  kind: BodyKind;
  name?: string;
  hue?: number;
}

export interface HoleDef {
  x: number;
  y: number;
  r: number;
}

export type BallColor = "ivory" | "frost" | "ember" | "gold" | "moss" | "violet" | "rose" | "void";
export type BallPattern = "solid" | "stripe" | "ring" | "speck" | "split" | "crescent";

export interface BallStyle {
  color: BallColor;
  pattern: BallPattern;
}

export interface Level {
  id: number;
  name: string;
  par: number;
  width: number;
  height: number;
  tee: { x: number; y: number };
  hole: HoleDef;
  bodies: Body[];
  hint?: string;
}

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: BallColor;
  pattern: BallPattern;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  hue: number;
  kind: "spark" | "dust" | "ember" | "ring";
}

export type Difficulty = "easy" | "normal" | "hard";

export type SkinId =
  | "observatory"
  | "fuzzy"
  | "greyscale"
  | "tiedye"
  | "prickly"
  | "realistic"
  | "vellum"
  | "custom";

export interface CustomHues {
  void: number;
  panel: number;
  ink: number;
  accent: number;
  world: number;
}

export type Screen = "title" | "help" | "settings" | "lobby" | "setup" | "play" | "pause" | "holed" | "card";

export interface PlayerScore {
  name: string;
  card: number[];
  total: number;
  color: BallColor;
  pattern: BallPattern;
}

export interface UiSnapshot {
  screen: Screen;
  holeIndex: number;
  holeName: string;
  holePar: number;
  holeCount: number;
  strokes: number;
  totalStrokes: number;
  scorecard: number[];
  bestRound: number | null;
  bestThisHole: number | null;
  muted: boolean;
  shake: boolean;
  flying: boolean;
  aiming: boolean;
  aimPullX: number;
  aimPullY: number;
  resultLabel: string;
  resultDelta: string;
  hint: string;
  reducedMotion: boolean;
  playerCount: number;
  playerIndex: number;
  playerNames: string[];
  playerStyles: BallStyle[];
  players: PlayerScore[];
  currentPlayer: string;
  nextCta: string;
  handingOff: boolean;
  nextPlayer: string;
  nextColor: BallColor;
  nextPattern: BallPattern;
  difficulty: Difficulty;
  skinId: SkinId;
  customHues: CustomHues;
}

export const BALL_R = 12;
export const G = 540;
export const MAX_SHOT = 560;
export const MAX_PULL = 190;
export const STOP_SPEED = 18;
export const PHYS_DT = 1 / 60;
export const SAVE_KEY = "aphelion-v1";
export const SAVE_VERSION = 5;
export const MAX_PLAYERS = 4;
export const DEFAULT_NAMES = ["Player 1", "Player 2", "Player 3", "Player 4"];

export const DEFAULT_CUSTOM: CustomHues = {
  void: 258,
  panel: 250,
  ink: 38,
  accent: 210,
  world: 24,
};

export const BALL_COLORS: BallColor[] = [
  "ivory",
  "frost",
  "ember",
  "gold",
  "moss",
  "violet",
  "rose",
  "void",
];

export const BALL_PATTERNS: BallPattern[] = [
  "solid",
  "stripe",
  "ring",
  "speck",
  "split",
  "crescent",
];

export const BALL_PATTERN_LABELS: Record<BallPattern, string> = {
  solid: "Solid",
  stripe: "Stripe",
  ring: "Ring",
  speck: "Speck",
  split: "Split",
  crescent: "Moon",
};

export const BALL_COLOR_LABELS: Record<BallColor, string> = {
  ivory: "Ivory",
  frost: "Frost",
  ember: "Ember",
  gold: "Gold",
  moss: "Moss",
  violet: "Violet",
  rose: "Rose",
  void: "Void",
};

export const BALL_PALETTE: Record<
  BallColor,
  { hi: string; mid: string; lo: string; rgb: string }
> = {
  ivory: { hi: "#ffffff", mid: "#f3ece0", lo: "#8e8796", rgb: "243,236,224" },
  frost: { hi: "#eef6ff", mid: "#8eb4d4", lo: "#3d5a78", rgb: "142,180,212" },
  ember: { hi: "#ffd8cc", mid: "#c45c5c", lo: "#6a2424", rgb: "196,92,92" },
  gold: { hi: "#fff3c4", mid: "#d4b46a", lo: "#7a5a22", rgb: "212,180,106" },
  moss: { hi: "#d8eedc", mid: "#7d9e8a", lo: "#3d5a4a", rgb: "125,158,138" },
  violet: { hi: "#ece0ff", mid: "#8a74b8", lo: "#3e2e62", rgb: "138,116,184" },
  rose: { hi: "#ffd8e8", mid: "#c47a98", lo: "#6a3248", rgb: "196,122,152" },
  void: { hi: "#8e8796", mid: "#2a2733", lo: "#08070c", rgb: "42,39,51" },
};

export const DEFAULT_STYLES: BallStyle[] = [
  { color: "ivory", pattern: "solid" },
  { color: "frost", pattern: "stripe" },
  { color: "ember", pattern: "ring" },
  { color: "moss", pattern: "speck" },
];

export interface GravityTuning {
  bodyScale: number;
  holePull: number;
  holeRange: number;
}

export const GRAVITY_TUNING: Record<Difficulty, GravityTuning> = {
  easy: { bodyScale: 1, holePull: 1080, holeRange: 5.6 },
  normal: { bodyScale: 1, holePull: 420, holeRange: 3.4 },
  hard: { bodyScale: 1.45, holePull: -42, holeRange: 3.8 },
};

export const DIFFICULTY_META: {
  id: Difficulty;
  name: string;
  blurb: string;
  tag?: string;
}[] = [
  {
    id: "easy",
    name: "Easy",
    blurb: "The cup has gravity. A well around the hole helps the ball drop.",
  },
  {
    id: "normal",
    name: "Normal",
    blurb: "The course as it is now. Planets pull; shots lie as you play them.",
    tag: "Suggested",
  },
  {
    id: "hard",
    name: "Hard",
    blurb: "Bodies pull harder. The cup has a very slight outward gravity.",
  },
];

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: "Easy",
  normal: "Normal",
  hard: "Hard",
};
