import type { Body, Level } from "./types";

const W = 1200;
const H = 720;

function body(
  x: number,
  y: number,
  r: number,
  kind: Body["kind"],
  name?: string,
): Body {
  const density =
    kind === "star"
      ? 2.4
      : kind === "void"
        ? 3.1
        : kind === "gas"
          ? 0.42
          : kind === "ice"
            ? 0.72
            : kind === "rock"
              ? 0.08
              : 1.15;
  return { x, y, r, mass: density * r * r, kind, name };
}

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "First Light",
    par: 2,
    width: W,
    height: H,
    tee: { x: 150, y: 250 },
    hole: { x: 980, y: 230, r: 36 },
    hint: "Drag back from the ball, then release. Gravity will droop the shot.",
    bodies: [body(560, 520, 92, "rocky", "Dusk")],
  },
  {
    id: 2,
    name: "The Bend",
    par: 3,
    width: W,
    height: H,
    tee: { x: 130, y: 360 },
    hole: { x: 1040, y: 360, r: 34 },
    hint: "Aim wide. Let the well finish the turn.",
    bodies: [body(600, 360, 110, "rocky", "Keel")],
  },
  {
    id: 3,
    name: "Twin Wake",
    par: 3,
    width: W,
    height: H,
    tee: { x: 110, y: 200 },
    hole: { x: 1060, y: 540, r: 34 },
    bodies: [
      body(420, 280, 78, "ice", "Pale"),
      body(760, 470, 86, "rocky", "Umber"),
    ],
  },
  {
    id: 4,
    name: "Jovian",
    par: 3,
    width: W,
    height: H,
    tee: { x: 90, y: 120 },
    hole: { x: 1080, y: 600, r: 34 },
    hint: "The giant will steal a straight shot. Skirt the limb.",
    bodies: [
      body(580, 360, 150, "gas", "Jovian"),
    ],
  },
  {
    id: 5,
    name: "The Belt",
    par: 4,
    width: W,
    height: H,
    tee: { x: 80, y: 360 },
    hole: { x: 1100, y: 360, r: 34 },
    bodies: [
      body(320, 220, 22, "rock"),
      body(360, 500, 26, "rock"),
      body(520, 340, 30, "rock"),
      body(560, 180, 20, "rock"),
      body(600, 560, 24, "rock"),
      body(740, 300, 28, "rock"),
      body(780, 470, 22, "rock"),
      body(900, 210, 26, "rock"),
      body(940, 520, 24, "rock"),
      body(640, 360, 70, "ice", "Cinder"),
    ],
  },
  {
    id: 6,
    name: "Eventide",
    par: 3,
    width: W,
    height: H,
    tee: { x: 120, y: 560 },
    hole: { x: 1040, y: 160, r: 34 },
    hint: "The well swallows. Give it a wide berth.",
    bodies: [
      body(560, 340, 70, "void", "Eventide"),
      body(280, 220, 48, "rocky"),
    ],
  },
  {
    id: 7,
    name: "Helios",
    par: 3,
    width: W,
    height: H,
    tee: { x: 80, y: 360 },
    hole: { x: 1120, y: 360, r: 34 },
    hint: "Stars burn on contact. Thread the corona, do not kiss it.",
    bodies: [
      body(600, 360, 88, "star", "Helios"),
      body(240, 140, 36, "rocky"),
      body(240, 580, 36, "rocky"),
    ],
  },
  {
    id: 8,
    name: "The Pocket",
    par: 4,
    width: W,
    height: H,
    tee: { x: 100, y: 360 },
    hole: { x: 980, y: 360, r: 32 },
    bodies: [
      body(420, 180, 72, "rocky"),
      body(420, 540, 72, "rocky"),
      body(760, 180, 64, "ice"),
      body(760, 540, 64, "ice"),
    ],
  },
  {
    id: 9,
    name: "Aphelion",
    par: 3,
    width: W,
    height: H,
    tee: { x: 90, y: 520 },
    hole: { x: 1090, y: 160, r: 34 },
    hint: "Far from the sun. Soft hands. Commit to the line.",
    bodies: [
      body(220, 140, 54, "star", "The far sun"),
      body(640, 400, 80, "rocky", "Last keel"),
    ],
  },
];

export const ATTRACT: Level = {
  id: 0,
  name: "Attract",
  par: 0,
  width: W,
  height: H,
  tee: { x: 200, y: 360 },
  hole: { x: 980, y: 280, r: 26 },
  bodies: [
    body(640, 400, 130, "gas", "Quiet"),
    body(980, 280, 42, "ice"),
    body(240, 200, 48, "rocky"),
    body(320, 560, 36, "ice"),
  ],
};

export const HOLE_COUNT = LEVELS.length;
