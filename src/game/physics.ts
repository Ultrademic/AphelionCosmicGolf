import {
  BALL_R,
  G,
  GRAVITY_TUNING,
  type Ball,
  type Body,
  type GravityTuning,
  type HoleDef,
} from "./types";

export type Fate = "none" | "bounce" | "burn" | "swallow" | "sink" | "oob";

export interface StepResult {
  fate: Fate;
  impulse: number;
  nx: number;
  ny: number;
}

const SOFT = 28 * 28;

export function gravityAt(
  x: number,
  y: number,
  bodies: Body[],
  hole?: HoleDef,
  tuning: GravityTuning = GRAVITY_TUNING.normal,
): { ax: number; ay: number } {
  let ax = 0;
  let ay = 0;
  const bodyG = G * tuning.bodyScale;
  for (const b of bodies) {
    const dx = b.x - x;
    const dy = b.y - y;
    const d2 = dx * dx + dy * dy + SOFT;
    const inv = 1 / Math.sqrt(d2);
    const a = (bodyG * b.mass) / d2;
    ax += a * dx * inv;
    ay += a * dy * inv;
  }
  if (hole && tuning.holePull !== 0) {
    const dx = hole.x - x;
    const dy = hole.y - y;
    const d = Math.hypot(dx, dy);
    const reach = hole.r * tuning.holeRange;
    if (d < reach && d > 0.001) {
      const pull = tuning.holePull * (1 - d / reach);
      ax += (dx / d) * pull;
      ay += (dy / d) * pull;
    }
  }
  return { ax, ay };
}

function resolveBounce(ball: Ball, b: Body): number {
  const dx = ball.x - b.x;
  const dy = ball.y - b.y;
  const dist = Math.hypot(dx, dy) || 0.0001;
  const nx = dx / dist;
  const ny = dy / dist;
  const min = b.r + ball.r + 0.5;
  if (dist < min) {
    ball.x = b.x + nx * min;
    ball.y = b.y + ny * min;
  }
  const vn = ball.vx * nx + ball.vy * ny;
  if (vn >= 0) return 0;
  const rest = b.kind === "gas" ? 0.48 : b.kind === "ice" ? 0.7 : 0.58;
  ball.vx -= (1 + rest) * vn * nx;
  ball.vy -= (1 + rest) * vn * ny;
  const tx = -ny;
  const ty = nx;
  const vt = ball.vx * tx + ball.vy * ty;
  ball.vx -= vt * tx * 0.12;
  ball.vy -= vt * ty * 0.12;
  return Math.abs(vn);
}

export function stepBall(
  ball: Ball,
  bodies: Body[],
  hole: HoleDef,
  dt: number,
  worldW: number,
  worldH: number,
  tuning: GravityTuning = GRAVITY_TUNING.normal,
): StepResult {
  const { ax, ay } = gravityAt(ball.x, ball.y, bodies, hole, tuning);
  ball.vx += ax * dt;
  ball.vy += ay * dt;
  const sp = Math.hypot(ball.vx, ball.vy);
  const cap = 980;
  if (sp > cap) {
    ball.vx = (ball.vx / sp) * cap;
    ball.vy = (ball.vy / sp) * cap;
  }
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  const hd = Math.hypot(ball.x - hole.x, ball.y - hole.y);
  const speed = Math.hypot(ball.vx, ball.vy);
  // Any overlap with the cup counts — speed does not matter.
  if (hd < hole.r + ball.r * 0.35) {
    return { fate: "sink", impulse: speed, nx: 0, ny: 0 };
  }

  for (const b of bodies) {
    const dx = ball.x - b.x;
    const dy = ball.y - b.y;
    const dist = Math.hypot(dx, dy);
    if (b.kind === "void" && dist < b.r * 0.48) {
      return { fate: "swallow", impulse: speed, nx: dx, ny: dy };
    }
    if (b.kind === "star" && dist < b.r + ball.r * 0.4) {
      return { fate: "burn", impulse: speed, nx: dx, ny: dy };
    }
    if (dist < b.r + ball.r) {
      const impulse = resolveBounce(ball, b);
      const nx = dist > 0 ? dx / dist : 1;
      const ny = dist > 0 ? dy / dist : 0;
      return { fate: "bounce", impulse, nx, ny };
    }
  }

  const pad = 160;
  if (
    ball.x < -pad ||
    ball.y < -pad ||
    ball.x > worldW + pad ||
    ball.y > worldH + pad
  ) {
    return { fate: "oob", impulse: speed, nx: 0, ny: 0 };
  }
  return { fate: "none", impulse: 0, nx: 0, ny: 0 };
}

export function predict(
  origin: { x: number; y: number },
  vx: number,
  vy: number,
  bodies: Body[],
  hole: HoleDef,
  worldW: number,
  worldH: number,
  steps = 90,
  tuning: GravityTuning = GRAVITY_TUNING.normal,
): { x: number; y: number }[] {
  const ghost: Ball = { x: origin.x, y: origin.y, vx, vy, r: BALL_R, color: "ivory", pattern: "solid" };
  const pts: { x: number; y: number }[] = [];
  const dt = 1 / 50;
  for (let i = 0; i < steps; i++) {
    const r = stepBall(ghost, bodies, hole, dt, worldW, worldH, tuning);
    pts.push({ x: ghost.x, y: ghost.y });
    if (r.fate !== "none") break;
  }
  return pts;
}

export function shotFromPull(
  dx: number,
  dy: number,
  maxPull: number,
  maxShot: number,
): { vx: number; vy: number; power: number } {
  const len = Math.hypot(dx, dy);
  if (len < 6) return { vx: 0, vy: 0, power: 0 };
  const p = Math.min(1, len / maxPull);
  const curved = p * 0.62 + p * p * 0.38;
  const speed = curved * maxShot;
  const inv = 1 / len;
  return { vx: -dx * inv * speed, vy: -dy * inv * speed, power: p };
}
