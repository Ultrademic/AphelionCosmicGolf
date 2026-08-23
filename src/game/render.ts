import type { Ball, BallPattern, Body, Level, Particle } from "./types";
import { BALL_PALETTE } from "./types";
import type { PlanetPal, ResolvedSkin } from "./skins";

export interface View {
  scale: number;
  ox: number;
  oy: number;
  shakeX: number;
  shakeY: number;
}

export function fitView(
  canvasW: number,
  canvasH: number,
  worldW: number,
  worldH: number,
  shakeX: number,
  shakeY: number,
  shiftY = 0,
): View {
  const pad = 0.92;
  const scale = Math.min(canvasW / worldW, canvasH / worldH) * pad;
  return {
    scale,
    ox: (canvasW - worldW * scale) / 2,
    oy: (canvasH - worldH * scale) / 2 + shiftY,
    shakeX,
    shakeY,
  };
}

export function screenToWorld(
  sx: number,
  sy: number,
  view: View,
): { x: number; y: number } {
  return {
    x: (sx - view.ox - view.shakeX) / view.scale,
    y: (sy - view.oy - view.shakeY) / view.scale,
  };
}

function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const starCache = new Map<number, { x: number; y: number; s: number; a: number }[]>();

function starsFor(level: Level) {
  const key = level.id;
  let list = starCache.get(key);
  if (list) return list;
  const rnd = mulberry32(level.id * 997 + 13);
  list = [];
  for (let i = 0; i < 140; i++) {
    list.push({
      x: rnd() * level.width,
      y: rnd() * level.height,
      s: 0.4 + rnd() * 1.6,
      a: 0.18 + rnd() * 0.55,
    });
  }
  starCache.set(key, list);
  return list;
}

function drawBody(ctx: CanvasRenderingContext2D, b: Body, t: number, skin: ResolvedSkin) {
  const pal: PlanetPal = skin.planets[b.kind] ?? skin.planets.rocky;
  const motif = skin.motif;
  ctx.save();
  ctx.translate(b.x, b.y);

  if (b.kind !== "rock") {
    const reach = motif === "fuzzy" ? 1.85 : 1.55;
    const atmo = ctx.createRadialGradient(0, 0, b.r * 0.88, 0, 0, b.r * reach);
    atmo.addColorStop(0, pal.atmo);
    atmo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = atmo;
    ctx.beginPath();
    ctx.arc(0, 0, b.r * reach, 0, Math.PI * 2);
    ctx.fill();
  }

  if (b.kind === "star") {
    ctx.globalCompositeOperation = "lighter";
    const bloom = ctx.createRadialGradient(0, 0, b.r * 0.2, 0, 0, b.r * 2.2);
    bloom.addColorStop(0, pal.c2);
    bloom.addColorStop(0.15, pal.atmo);
    bloom.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(0, 0, b.r * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  if (b.kind === "void") {
    ctx.strokeStyle = pal.c2;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, b.r * 1.7, b.r * 0.42, 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.ellipse(0, 0, b.r * 2.1, b.r * 0.55, 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  if (motif === "fuzzy") {
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = pal.c1;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + t * 0.05;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * b.r * 0.12, Math.sin(a) * b.r * 0.12, b.r * 0.96, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  if (motif === "prickly" && b.kind !== "void" && b.kind !== "star") {
    ctx.fillStyle = pal.c0;
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.04;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * b.r * 0.9, Math.sin(a) * b.r * 0.9);
      ctx.lineTo(Math.cos(a + 0.09) * b.r * 1.16, Math.sin(a + 0.09) * b.r * 1.16);
      ctx.lineTo(Math.cos(a + 0.18) * b.r * 0.9, Math.sin(a + 0.18) * b.r * 0.9);
      ctx.fill();
    }
  }

  const g = ctx.createRadialGradient(-b.r * 0.35, -b.r * 0.4, b.r * 0.1, 0, 0, b.r);
  g.addColorStop(0, pal.c2);
  g.addColorStop(0.45, pal.c1);
  g.addColorStop(1, pal.c0);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, b.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, b.r, 0, Math.PI * 2);
  ctx.clip();

  if (motif === "tiedye" || (motif === "custom" && b.kind === "gas")) {
    const spin = t * (motif === "tiedye" ? 0.22 : 0.08);
    for (let i = -4; i <= 4; i++) {
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = i % 2 === 0 ? pal.c2 : pal.c0;
      ctx.fillRect(-b.r, i * b.r * 0.2 + Math.sin(spin + i * 0.7) * b.r * 0.08, b.r * 2, b.r * 0.16);
    }
    if (motif === "tiedye") {
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = pal.c1;
      ctx.beginPath();
      ctx.ellipse(Math.sin(t * 0.3) * b.r * 0.2, 0, b.r * 0.7, b.r * 0.35, t * 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (b.kind === "gas") {
    ctx.globalAlpha = motif === "realistic" ? 0.32 : 0.22;
    for (let i = -3; i <= 3; i++) {
      ctx.fillStyle = i % 2 === 0 ? pal.c2 : pal.c0;
      ctx.fillRect(-b.r, i * b.r * 0.22 + Math.sin(t * 0.15 + i) * 3, b.r * 2, b.r * 0.14);
    }
  }

  if (b.kind === "rocky" || b.kind === "ice" || b.kind === "rock" || motif === "fuzzy") {
    const rnd = mulberry32((b.x * 13 + b.y * 7) | 0);
    const n = motif === "realistic" ? 14 : motif === "fuzzy" ? 22 : 7;
    ctx.globalAlpha = motif === "fuzzy" ? 0.12 : 0.18;
    ctx.fillStyle = b.kind === "ice" ? pal.c2 : pal.c0;
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      ctx.arc((rnd() - 0.5) * b.r * 1.2, (rnd() - 0.5) * b.r * 1.2, (motif === "fuzzy" ? 6 : 4) + rnd() * b.r * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (motif === "realistic" && b.kind !== "void") {
    const shade = ctx.createLinearGradient(-b.r, 0, b.r, 0);
    shade.addColorStop(0, "rgba(0,0,0,0.28)");
    shade.addColorStop(0.45, "rgba(0,0,0,0)");
    shade.addColorStop(1, "rgba(0,0,0,0.45)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = shade;
    ctx.fillRect(-b.r, -b.r, b.r * 2, b.r * 2);
  }

  if (motif === "prickly") {
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = pal.c0;
    ctx.lineWidth = 1.2;
    const rnd = mulberry32((b.x * 9 + b.y * 3) | 0);
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo((rnd() - 0.5) * b.r, (rnd() - 0.5) * b.r);
      ctx.lineTo((rnd() - 0.5) * b.r, (rnd() - 0.5) * b.r);
      ctx.stroke();
    }
  }

  if (motif === "vellum") {
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = pal.c2;
    ctx.fillRect(-b.r, -b.r * 0.2, b.r * 2, b.r * 0.08);
  }

  ctx.restore();

  if (b.kind === "void") {
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, b.r);
    core.addColorStop(0, pal.c0);
    core.addColorStop(0.55, pal.c1);
    core.addColorStop(1, pal.c2);
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, b.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCup(ctx: CanvasRenderingContext2D, level: Level, t: number, skin: ResolvedSkin) {
  const { x, y, r } = level.hole;
  ctx.save();
  ctx.translate(x, y);
  const pulse = 1 + Math.sin(t * 2.2) * 0.04;
  ctx.strokeStyle = skin.ink.cupSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.55 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = skin.ink.cup;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  const holeDark = skin.motif === "vellum" ? skin.menu.fg : skin.space.bg;
  const well = ctx.createRadialGradient(0, 0, r * 0.12, 0, 0, r);
  well.addColorStop(0, holeDark);
  well.addColorStop(0.45, skin.space.dim);
  well.addColorStop(1, skin.ink.cupSoft);
  ctx.fillStyle = well;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = skin.ink.cup;
  ctx.globalAlpha = 0.8;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBall(
  ctx: CanvasRenderingContext2D,
  ball: Ball,
  trail: { x: number; y: number }[],
  idle: boolean,
  time: number,
) {
  const pal = BALL_PALETTE[ball.color] ?? BALL_PALETTE.ivory;
  for (let i = 0; i < trail.length; i++) {
    const p = trail[i];
    const a = (i + 1) / trail.length;
    ctx.fillStyle = `rgba(${pal.rgb},${a * 0.4})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, ball.r * a * 0.85, 0, Math.PI * 2);
    ctx.fill();
  }
  if (idle) {
    const pr = ball.r * (2.1 + Math.sin(time * 3) * 0.25);
    ctx.strokeStyle = `rgba(${pal.rgb},0.4)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, pr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(ball.x, ball.y);
  const g = ctx.createRadialGradient(-3, -3, 1, 0, 0, ball.r * 1.35);
  g.addColorStop(0, pal.hi);
  g.addColorStop(0.42, pal.mid);
  g.addColorStop(1, pal.lo);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, ball.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, ball.r - 0.4, 0, Math.PI * 2);
  ctx.clip();
  paintPattern(ctx, ball.pattern, pal, ball.r, ball.color === "void");
  ctx.restore();

  ctx.strokeStyle = "rgba(8,7,12,0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, ball.r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function paintPattern(
  ctx: CanvasRenderingContext2D,
  pattern: BallPattern,
  pal: { hi: string; mid: string; lo: string },
  r: number,
  inverted: boolean,
) {
  if (pattern === "solid") return;
  const mark = inverted ? pal.hi : pal.lo;
  ctx.fillStyle = mark;
  ctx.strokeStyle = mark;
  switch (pattern) {
    case "stripe": {
      ctx.rotate(-0.42);
      ctx.globalAlpha = 0.42;
      for (let i = -4; i <= 4; i++) {
        ctx.fillRect(-r, i * r * 0.4 - r * 0.09, r * 2, r * 0.16);
      }
      break;
    }
    case "ring": {
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = r * 0.26;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case "speck": {
      ctx.globalAlpha = 0.5;
      const spots = [
        [-0.35, -0.28],
        [0.22, -0.42],
        [0.48, 0.05],
        [0.18, 0.4],
        [-0.42, 0.22],
        [-0.08, 0.08],
        [0.02, -0.55],
        [-0.55, -0.08],
        [0.38, 0.38],
      ];
      for (const [x, y] of spots) {
        ctx.beginPath();
        ctx.arc(x * r, y * r, r * 0.13, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case "split": {
      ctx.globalAlpha = 0.38;
      ctx.fillRect(0, -r, r, r * 2);
      break;
    }
    case "crescent": {
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.arc(r * 0.28, -r * 0.1, r * 0.78, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}

function drawAim(
  ctx: CanvasRenderingContext2D,
  ball: Ball,
  path: { x: number; y: number }[],
  power: number,
  vx: number,
  vy: number,
  skin: ResolvedSkin,
) {
  const sp = Math.hypot(vx, vy) || 1;
  const nx = vx / sp;
  const ny = vy / sp;
  const shaft = 36 + power * 70;
  ctx.save();
  ctx.strokeStyle = skin.ink.aim;
  ctx.fillStyle = skin.ink.aim;
  ctx.lineWidth = 5;
  ctx.globalAlpha = 0.92;
  ctx.lineCap = "round";
  const ax = ball.x + nx * shaft;
  const ay = ball.y + ny * shaft;
  ctx.beginPath();
  ctx.moveTo(ball.x + nx * (ball.r + 4), ball.y + ny * (ball.r + 4));
  ctx.lineTo(ax, ay);
  ctx.stroke();
  const hx = ax + nx * 10;
  const hy = ay + ny * 10;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(ax - ny * 6, ay + nx * 6);
  ctx.lineTo(ax + ny * 6, ay - nx * 6);
  ctx.closePath();
  ctx.fill();

  if (path.length >= 2) {
    ctx.globalAlpha = 0.35 + power * 0.35;
    ctx.strokeStyle = skin.ink.aim;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    ctx.moveTo(ball.x, ball.y);
    const last = Math.min(path.length, 70);
    for (let i = 0; i < last; i++) ctx.lineTo(path[i].x, path[i].y);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 8; i < last; i += 8) {
      const p = path[i];
      ctx.globalAlpha = 0.45 * (1 - i / last);
      ctx.fillStyle = skin.ink.aim;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, parts: Particle[], skin: ResolvedSkin) {
  for (const p of parts) {
    const a = p.life / p.max;
    ctx.globalAlpha = a * 0.85;
    if (p.kind === "ring") {
      ctx.strokeStyle = skin.ink.cup;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, (1 - a) * 40 + 8, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = p.kind === "ember" ? skin.ink.ember : skin.ink.particle;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

export function drawWorld(
  ctx: CanvasRenderingContext2D,
  cssW: number,
  cssH: number,
  level: Level,
  ball: Ball,
  trail: { x: number; y: number }[],
  aimPath: { x: number; y: number }[] | null,
  aimPower: number,
  aimVel: { vx: number; vy: number } | null,
  particles: Particle[],
  time: number,
  view: View,
  dim: boolean,
  idle: boolean,
  skin: ResolvedSkin,
) {
  ctx.clearRect(0, 0, cssW, cssH);
  ctx.fillStyle = skin.space.bg;
  ctx.fillRect(0, 0, cssW, cssH);

  const neb = ctx.createRadialGradient(
    cssW * 0.7,
    cssH * 0.25,
    20,
    cssW * 0.55,
    cssH * 0.4,
    Math.max(cssW, cssH) * 0.7,
  );
  neb.addColorStop(0, skin.space.nebula);
  neb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = neb;
  ctx.fillRect(0, 0, cssW, cssH);

  ctx.save();
  ctx.translate(view.ox + view.shakeX, view.oy + view.shakeY);
  ctx.scale(view.scale, view.scale);

  const stars = starsFor(level);
  for (const s of stars) {
    ctx.globalAlpha = s.a;
    ctx.fillStyle = skin.space.star;
    ctx.fillRect(s.x, s.y, s.s, s.s);
  }
  ctx.globalAlpha = 1;

  drawCup(ctx, level, time, skin);
  for (const b of level.bodies) drawBody(ctx, b, time, skin);
  drawParticles(ctx, particles, skin);
  if (aimVel && aimPower > 0.04) {
    drawAim(ctx, ball, aimPath ?? [], aimPower, aimVel.vx, aimVel.vy, skin);
  }
  drawBall(ctx, ball, trail, idle, time);

  ctx.restore();

  const vig = ctx.createRadialGradient(
    cssW / 2,
    cssH / 2,
    Math.min(cssW, cssH) * 0.35,
    cssW / 2,
    cssH / 2,
    Math.max(cssW, cssH) * 0.72,
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, skin.space.vig);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, cssW, cssH);

  if (dim) {
    ctx.fillStyle = skin.space.dim;
    ctx.fillRect(0, 0, cssW, cssH);
  }
}
