import { GameAudio } from "./audio";
import { ATTRACT, HOLE_COUNT, LEVELS } from "./levels";
import { gravityAt, predict, shotFromPull, stepBall } from "./physics";
import { drawWorld, fitView, screenToWorld, type View } from "./render";
import { loadSave, writeSave, type SaveData } from "./save";
import { clampHue, resolveSkin } from "./skins";
import {
  BALL_R,
  DEFAULT_NAMES,
  DEFAULT_STYLES,
  GRAVITY_TUNING,
  MAX_PLAYERS,
  MAX_PULL,
  MAX_SHOT,
  PHYS_DT,
  STOP_SPEED,
  type Ball,
  type BallColor,
  type BallPattern,
  type CustomHues,
  type Difficulty,
  type Level,
  type Particle,
  type Screen,
  type SkinId,
  type UiSnapshot,
} from "./types";

const PICK_UP = 8;

function resultLabel(strokes: number, par: number) {
  const d = strokes - par;
  if (strokes === 1) return { label: "Ace", delta: "Hole in one" };
  if (d <= -2) return { label: "Eagle", delta: `${d}` };
  if (d === -1) return { label: "Birdie", delta: "−1" };
  if (d === 0) return { label: "Par", delta: "Even" };
  if (d === 1) return { label: "Bogey", delta: "+1" };
  if (d === 2) return { label: "Double", delta: "+2" };
  return { label: "Over", delta: `+${d}` };
}

export class AphelionGame {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private onUi: (ui: UiSnapshot) => void;
  private audio = new GameAudio();
  private save: SaveData;
  private raf = 0;
  private running = false;
  private acc = 0;
  private last = 0;
  private time = 0;
  private screen: Screen = "title";
  private level: Level = ATTRACT;
  private holeIndex = 0;
  private ball: Ball = { x: 0, y: 0, vx: 0, vy: 0, r: BALL_R, color: "ivory", pattern: "solid" };
  private lastLie = { x: 0, y: 0 };
  private flying = false;
  private aiming = false;
  private pointer = { x: 0, y: 0, down: false, id: -1 };
  private trail: { x: number; y: number }[] = [];
  private particles: Particle[] = [];
  private strokes = 0;
  private scorecard: number[] = [];
  private roster: { name: string; card: number[]; color: BallColor; pattern: BallPattern }[] = [];
  private playerIndex = 0;
  private flyAge = 0;
  private stopHold = 0;
  private trauma = 0;
  private punch = 1;
  private reduced = false;
  private cssW = 1;
  private cssH = 1;
  private view: View = { scale: 1, ox: 0, oy: 0, shakeX: 0, shakeY: 0 };
  private result = { label: "", delta: "" };
  private attractTimer = 0;
  private ro: ResizeObserver | null = null;
  private pendingCount = 1;
  private setupFrom: "title" | "lobby" = "title";
  private roundDifficulty: Difficulty = "normal";

  constructor(canvas: HTMLCanvasElement, onUi: (ui: UiSnapshot) => void) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is unavailable.");
    this.ctx = ctx;
    this.onUi = onUi;
    this.save = loadSave();
    this.roundDifficulty = this.save.difficulty;
    this.audio.muted = this.save.muted;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.resetBall(ATTRACT);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.bind();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.canvas);
    this.resize();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
    this.emit();
  }

  destroy() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    this.ro = null;
    this.unbind();
  }

  playAgain() {
    const n = this.roster.length;
    this.startRound(n <= 1 ? 1 : n);
  }

  playSolo() {
    this.openSetup(1, "title");
  }

  play() {
    this.openSetup(Math.max(2, this.save.playerCount), "lobby");
  }

  openSetup(count: number, from: "title" | "lobby") {
    this.audio.unlock();
    this.audio.ui();
    this.pendingCount = count;
    this.setupFrom = from;
    this.screen = "setup";
    this.emit();
  }

  closeSetup() {
    this.audio.ui();
    this.screen = this.setupFrom === "lobby" ? "lobby" : "title";
    this.emit();
  }

  confirmSetup() {
    this.audio.unlock();
    this.audio.ui();
    this.startRound(this.pendingCount);
  }

  setDifficulty(d: Difficulty) {
    this.save.difficulty = d;
    writeSave(this.save);
    this.emit();
  }

  setSkin(id: SkinId) {
    this.save.skinId = id;
    writeSave(this.save);
    this.emit();
  }

  setCustomHue(key: keyof CustomHues, value: number) {
    this.save.customHues[key] = clampHue(value);
    this.save.skinId = "custom";
    writeSave(this.save);
    this.emit();
  }

  private startRound(count: number) {
    this.roundDifficulty = this.save.difficulty;
    this.roster = this.save.playerNames.slice(0, count).map((name, i) => {
      const style = this.save.playerStyles[i] ?? DEFAULT_STYLES[i];
      return {
        name: name.trim() || DEFAULT_NAMES[i],
        card: [],
        color: style.color,
        pattern: style.pattern,
      };
    });
    this.playerIndex = 0;
    this.holeIndex = 0;
    this.scorecard = [];
    this.screen = "play";
    this.loadHole(0);
    this.emit();
  }

  openLobby() {
    this.audio.unlock();
    this.audio.ui();
    if (this.save.playerCount < 2) {
      this.save.playerCount = 2;
      writeSave(this.save);
    }
    this.screen = "lobby";
    this.emit();
  }

  closeLobby() {
    this.audio.ui();
    this.screen = "title";
    this.emit();
  }

  openHelp() {
    this.audio.unlock();
    this.audio.ui();
    this.screen = "help";
    this.emit();
  }

  closeHelp() {
    this.audio.ui();
    this.screen = this.roster.some((p) => p.card.length) || this.strokes ? "play" : "title";
    this.emit();
  }

  openSettings() {
    this.audio.unlock();
    this.audio.ui();
    this.screen = "settings";
    this.emit();
  }

  closeSettings() {
    this.audio.ui();
    this.screen = "title";
    this.emit();
  }

  setPlayerCount(n: number) {
    this.save.playerCount = Math.min(MAX_PLAYERS, Math.max(2, Math.round(n)));
    writeSave(this.save);
    this.emit();
  }

  setPlayerName(index: number, name: string) {
    if (index < 0 || index >= MAX_PLAYERS) return;
    const cleaned = name.slice(0, 16);
    this.save.playerNames[index] = cleaned;
    writeSave(this.save);
    this.emit();
  }

  setPlayerStyle(index: number, patch: { color?: BallColor; pattern?: BallPattern }) {
    if (index < 0 || index >= MAX_PLAYERS) return;
    const prev = this.save.playerStyles[index] ?? DEFAULT_STYLES[index];
    this.save.playerStyles[index] = {
      color: patch.color ?? prev.color,
      pattern: patch.pattern ?? prev.pattern,
    };
    writeSave(this.save);
    this.applyBallStyle();
    this.emit();
  }

  setShake(on: boolean) {
    this.save.shake = on;
    writeSave(this.save);
    this.emit();
  }

  padAim(nx: number, ny: number) {
    if (this.screen !== "play" || this.flying) return;
    const x = Math.max(-1, Math.min(1, nx));
    const y = Math.max(-1, Math.min(1, ny));
    this.pointer.down = true;
    this.pointer.id = -2;
    this.pointer.x = this.ball.x + x * MAX_PULL;
    this.pointer.y = this.ball.y + y * MAX_PULL;
    this.aiming = true;
  }

  padRelease() {
    if (this.screen !== "play" || !this.aiming) {
      this.aiming = false;
      this.pointer.down = false;
      return;
    }
    const dx = this.pointer.x - this.ball.x;
    const dy = this.pointer.y - this.ball.y;
    const shot = shotFromPull(dx, dy, MAX_PULL, MAX_SHOT);
    this.aiming = false;
    this.pointer.down = false;
    if (shot.power < 0.06) {
      this.emit();
      return;
    }
    this.launch(shot.vx, shot.vy, shot.power);
  }

  cancelAim() {
    this.aiming = false;
    this.pointer.down = false;
    this.emit();
  }

  strike() {
    this.padRelease();
  }

  pause() {
    if (this.screen !== "play") return;
    this.screen = "pause";
    this.aiming = false;
    this.pointer.down = false;
    this.emit();
  }

  resume() {
    this.audio.ui();
    this.screen = "play";
    this.emit();
  }

  quit() {
    this.audio.ui();
    this.screen = "title";
    this.level = ATTRACT;
    this.roster = [];
    this.playerIndex = 0;
    this.resetBall(ATTRACT);
    this.flying = false;
    this.aiming = false;
    this.emit();
  }

  restartHole() {
    this.audio.ui();
    this.loadHole(this.holeIndex);
    this.screen = "play";
    this.emit();
  }

  toggleMute() {
    this.save.muted = !this.save.muted;
    this.audio.setMuted(this.save.muted);
    writeSave(this.save);
    this.emit();
  }

  nextHole() {
    this.audio.ui();
    if (this.playerIndex < this.roster.length - 1) {
      this.playerIndex += 1;
      this.loadHole(this.holeIndex);
      this.screen = "play";
      this.emit();
      return;
    }
    this.playerIndex = 0;
    if (this.holeIndex >= HOLE_COUNT - 1) {
      this.finishRound();
      return;
    }
    this.loadHole(this.holeIndex + 1);
    this.screen = "play";
    this.emit();
  }

  private finishRound() {
    if (this.roster.length === 1 && this.roundDifficulty === "normal") {
      const total = this.roster[0].card.reduce((a, b) => a + b, 0);
      if (this.save.bestRound === null || total < this.save.bestRound) {
        this.save.bestRound = total;
      }
      writeSave(this.save);
    }
    this.screen = "card";
    this.emit();
  }

  private loadHole(i: number) {
    this.holeIndex = i;
    this.level = LEVELS[i];
    this.strokes = 0;
    this.flying = false;
    this.aiming = false;
    this.flyAge = 0;
    this.stopHold = 0;
    this.trail = [];
    this.resetBall(this.level);
  }

  private resetBall(level: Level) {
    this.ball.x = level.tee.x;
    this.ball.y = level.tee.y;
    this.ball.vx = 0;
    this.ball.vy = 0;
    this.lastLie.x = level.tee.x;
    this.lastLie.y = level.tee.y;
    this.applyBallStyle();
  }

  private applyBallStyle() {
    const fromRoster = this.roster[this.playerIndex];
    const style = fromRoster
      ? { color: fromRoster.color, pattern: fromRoster.pattern }
      : (this.save.playerStyles[0] ?? DEFAULT_STYLES[0]);
    this.ball.color = style.color;
    this.ball.pattern = style.pattern;
  }

  private bind = () => {
    window.addEventListener("resize", this.resize);
    window.visualViewport?.addEventListener("resize", this.resize);
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("blur", this.onBlur);
    document.addEventListener("visibilitychange", this.onVis);
    this.canvas.addEventListener("pointerdown", this.onDown, { passive: false });
    this.canvas.parentElement?.addEventListener("pointerdown", this.onDown, { passive: false });
    window.addEventListener("pointermove", this.onMove, { passive: false });
    window.addEventListener("pointerup", this.onUp);
    window.addEventListener("pointercancel", this.onCancel);
    this.canvas.addEventListener("touchstart", this.blockTouch, { passive: false });
  };

  private unbind = () => {
    window.removeEventListener("resize", this.resize);
    window.visualViewport?.removeEventListener("resize", this.resize);
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("blur", this.onBlur);
    document.removeEventListener("visibilitychange", this.onVis);
    this.canvas.removeEventListener("pointerdown", this.onDown);
    this.canvas.parentElement?.removeEventListener("pointerdown", this.onDown);
    window.removeEventListener("pointermove", this.onMove);
    window.removeEventListener("pointerup", this.onUp);
    window.removeEventListener("pointercancel", this.onCancel);
    this.canvas.removeEventListener("touchstart", this.blockTouch);
  };

  private blockTouch = (e: TouchEvent) => {
    if (this.screen === "play") e.preventDefault();
  };

  private resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    this.cssW = w;
    this.cssH = h;
    this.canvas.width = Math.max(1, Math.floor(w * dpr));
    this.canvas.height = Math.max(1, Math.floor(h * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  private onBlur = () => {
    this.aiming = false;
    this.pointer.down = false;
  };

  private onVis = () => {
    if (document.visibilityState === "visible") this.audio.unlock();
    if (document.visibilityState === "hidden") writeSave(this.save);
  };

  private onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement | null)?.closest("input, textarea")) return;
    if (e.code === "Escape") {
      if (this.screen === "play") this.pause();
      else if (this.screen === "pause") this.resume();
      else if (this.screen === "help") this.closeHelp();
      else if (this.screen === "settings") this.closeSettings();
      else if (this.screen === "lobby") this.closeLobby();
      else if (this.screen === "setup") this.closeSetup();
    }
    if (e.code === "KeyR" && (this.screen === "play" || this.screen === "pause")) {
      this.restartHole();
    }
    if (e.code === "KeyM") this.toggleMute();
    if (e.code === "Space" && this.aiming) {
      e.preventDefault();
      this.aiming = false;
      this.pointer.down = false;
    }
  };

  private eventToWorld(e: PointerEvent) {
    const rect = this.canvas.getBoundingClientRect();
    return screenToWorld(e.clientX - rect.left, e.clientY - rect.top, this.view);
  }

  private onDown = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, [data-slot='button'], input, textarea, [data-touch-ui], [data-touch-pad]")) return;
    if (this.screen !== "play") return;
    if (this.flying || this.aiming) return;
    e.preventDefault();
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    this.pointer.down = true;
    this.pointer.id = e.pointerId;
    const w = this.eventToWorld(e);
    this.pointer.x = w.x;
    this.pointer.y = w.y;
    this.aiming = true;
    // don't emit — React re-renders can cancel the pointer
  };

  private onMove = (e: PointerEvent) => {
    if (!this.pointer.down || e.pointerId !== this.pointer.id) return;
    const w = this.eventToWorld(e);
    this.pointer.x = w.x;
    this.pointer.y = w.y;
  };

  private onCancel = (e: PointerEvent) => {
    if (!this.pointer.down || e.pointerId !== this.pointer.id) return;
    this.pointer.down = false;
    this.aiming = false;
  };

  private onUp = (e: PointerEvent) => {
    if (!this.pointer.down || e.pointerId !== this.pointer.id) return;
    this.pointer.down = false;
    if (!this.aiming || this.screen !== "play") {
      this.aiming = false;
      return;
    }
    const dx = this.pointer.x - this.ball.x;
    const dy = this.pointer.y - this.ball.y;
    const shot = shotFromPull(dx, dy, MAX_PULL, MAX_SHOT);
    this.aiming = false;
    if (shot.power < 0.06) {
      this.emit();
      return;
    }
    this.launch(shot.vx, shot.vy, shot.power);
  };

  private launch(vx: number, vy: number, power: number) {
    this.strokes += 1;
    this.lastLie.x = this.ball.x;
    this.lastLie.y = this.ball.y;
    this.ball.vx = vx;
    this.ball.vy = vy;
    this.flying = true;
    this.flyAge = 0;
    this.stopHold = 0;
    this.audio.shot(power);
    this.addTrauma(0.18 + power * 0.2);
    this.burst(this.ball.x, this.ball.y, 10, "dust");
    this.emit();
  }

  private addTrauma(v: number) {
    if (this.reduced || !this.save.shake) return;
    this.trauma = Math.min(1, this.trauma + v);
  }

  private burst(x: number, y: number, n: number, kind: Particle["kind"], hue = 0) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 20 + Math.random() * 80;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.35 + Math.random() * 0.4,
        max: 0.55,
        size: 1.2 + Math.random() * 2.2,
        hue,
        kind,
      });
    }
  }

  private frame = (now: number) => {
    if (!this.running) return;
    const raw = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    this.acc += raw;
    while (this.acc >= PHYS_DT) {
      this.step(PHYS_DT);
      this.acc -= PHYS_DT;
    }
    this.draw();
    this.raf = requestAnimationFrame(this.frame);
  };

  private step(dt: number) {
    this.time += dt;
    this.trauma = Math.max(0, this.trauma - dt * 1.8);
    this.punch += (1 - this.punch) * (1 - Math.exp(-10 * dt));

    if (this.particles.length) {
      const next: Particle[] = [];
      for (const p of this.particles) {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.98;
        p.vy *= 0.98;
        if (p.life > 0) next.push(p);
      }
      this.particles = next;
    }

    if (this.screen === "title" || this.screen === "help" || this.screen === "settings" || this.screen === "lobby" || this.screen === "setup") {
      this.stepAttract(dt);
      return;
    }

    if (this.screen !== "play") return;
    if (!this.flying) return;

    this.flyAge += dt;
    const sub = 4;
    const sdt = dt / sub;
    for (let i = 0; i < sub; i++) {
      const r = stepBall(
        this.ball,
        this.level.bodies,
        this.level.hole,
        sdt,
        this.level.width,
        this.level.height,
        GRAVITY_TUNING[this.roundDifficulty],
      );
      if (r.fate === "bounce" && r.impulse > 30) {
        this.audio.bounce(r.impulse);
        this.addTrauma(Math.min(0.35, r.impulse / 700));
        this.burst(this.ball.x, this.ball.y, 8, "spark");
      }
      if (r.fate === "sink") {
        this.onSink();
        return;
      }
      if (r.fate === "burn" || r.fate === "swallow" || r.fate === "oob") {
        this.onHazard();
        return;
      }
    }

    this.trail.push({ x: this.ball.x, y: this.ball.y });
    if (this.trail.length > 22) this.trail.shift();

    const speed = Math.hypot(this.ball.vx, this.ball.vy);
    if (speed < STOP_SPEED) this.stopHold += dt;
    else this.stopHold = 0;
    if (this.stopHold > 0.42 || this.flyAge > 14) {
      this.ball.vx = 0;
      this.ball.vy = 0;
      this.flying = false;
      this.trail = [];
      if (this.strokes >= this.level.par + PICK_UP) this.onPickUp();
      else this.emit();
    }
  }

  private stepAttract(dt: number) {
    this.attractTimer += dt;
    if (!this.flying && this.attractTimer > 1.4) {
      this.attractTimer = 0;
      const { ax, ay } = gravityAt(this.ball.x, this.ball.y, this.level.bodies, this.level.hole);
      const tx = this.level.hole.x - this.ball.x;
      const ty = this.level.hole.y - this.ball.y;
      const len = Math.hypot(tx, ty) || 1;
      this.ball.vx = (tx / len) * 280 - ax * 0.15;
      this.ball.vy = (ty / len) * 220 - ay * 0.15;
      this.flying = true;
      this.flyAge = 0;
    }
    if (this.flying) {
      const r = stepBall(
        this.ball,
        this.level.bodies,
        this.level.hole,
        dt,
        this.level.width,
        this.level.height,
      );
      this.trail.push({ x: this.ball.x, y: this.ball.y });
      if (this.trail.length > 22) this.trail.shift();
      if (r.fate !== "none" || this.flyAge > 8) {
        this.resetBall(this.level);
        this.flying = false;
        this.trail = [];
      }
      this.flyAge += dt;
    }
  }

  private onSink() {
    this.flying = false;
    this.ball.vx = 0;
    this.ball.vy = 0;
    this.ball.x = this.level.hole.x;
    this.ball.y = this.level.hole.y;
    this.audio.hole();
    this.addTrauma(0.28);
    this.punch = 1.04;
    this.particles.push({
      x: this.level.hole.x,
      y: this.level.hole.y,
      vx: 0,
      vy: 0,
      life: 0.55,
      max: 0.55,
      size: 8,
      hue: 0,
      kind: "ring",
    });
    this.burst(this.level.hole.x, this.level.hole.y, 22, "spark");
    this.scorecard[this.holeIndex] = this.strokes;
    if (this.roster[this.playerIndex]) {
      this.roster[this.playerIndex].card[this.holeIndex] = this.strokes;
    }
    if (this.roster.length <= 1) {
      const best = this.save.bestHoles[this.holeIndex];
      if (best === null || this.strokes < best) {
        this.save.bestHoles[this.holeIndex] = this.strokes;
        writeSave(this.save);
      }
    }
    this.result = resultLabel(this.strokes, this.level.par);
    this.screen = "holed";
    this.emit();
  }

  private onHazard() {
    this.audio.hazard();
    this.addTrauma(0.4);
    this.burst(this.ball.x, this.ball.y, 16, "ember");
    this.ball.x = this.lastLie.x;
    this.ball.y = this.lastLie.y;
    this.ball.vx = 0;
    this.ball.vy = 0;
    this.flying = false;
    this.trail = [];
    if (this.strokes >= this.level.par + PICK_UP) this.onPickUp();
    else this.emit();
  }

  private onPickUp() {
    this.strokes = this.level.par + PICK_UP;
    this.scorecard[this.holeIndex] = this.strokes;
    if (this.roster[this.playerIndex]) {
      this.roster[this.playerIndex].card[this.holeIndex] = this.strokes;
    }
    this.result = { label: "Picked up", delta: `+${PICK_UP}` };
    this.screen = "holed";
    this.emit();
  }

  private draw() {
    const mag = this.reduced ? 0 : this.trauma * this.trauma;
    const shakeX = mag * 10 * Math.sin(this.time * 47);
    const shakeY = mag * 10 * Math.cos(this.time * 41);
    this.view = fitView(
      this.cssW,
      this.cssH,
      this.level.width,
      this.level.height,
      shakeX,
      shakeY,
      this.cssW < 840 ? -52 : 0,
    );
    this.view.scale *= this.punch;

    let aimPath: { x: number; y: number }[] | null = null;
    let aimPower = 0;
    let aimVel: { vx: number; vy: number } | null = null;
    if (this.aiming && this.screen === "play") {
      const dx = this.pointer.x - this.ball.x;
      const dy = this.pointer.y - this.ball.y;
      const shot = shotFromPull(dx, dy, MAX_PULL, MAX_SHOT);
      aimPower = shot.power;
      if (shot.power > 0.04) {
        aimVel = { vx: shot.vx, vy: shot.vy };
        aimPath = predict(
          this.ball,
          shot.vx,
          shot.vy,
          this.level.bodies,
          this.level.hole,
          this.level.width,
          this.level.height,
          90,
          GRAVITY_TUNING[this.roundDifficulty],
        );
      }
    }

    const dim =
      this.screen === "pause" ||
      this.screen === "help" ||
      this.screen === "card" ||
      this.screen === "settings" ||
      this.screen === "lobby" ||
      this.screen === "setup";
    drawWorld(
      this.ctx,
      this.cssW,
      this.cssH,
      this.level,
      this.ball,
      this.trail,
      aimPath,
      aimPower,
      aimVel,
      this.particles,
      this.time,
      this.view,
      dim,
      this.screen === "play" && !this.flying && !this.aiming,
      resolveSkin(this.save.skinId, this.save.customHues),
    );
  }

  private emit() {
    const players = this.roster.map((p) => ({
      name: p.name,
      card: p.card.slice(),
      total: p.card.reduce((a, b) => a + b, 0),
      color: p.color,
      pattern: p.pattern,
    }));
    const current = this.roster[this.playerIndex];
    const morePlayers = this.playerIndex < this.roster.length - 1;
    const lastHole = this.holeIndex >= HOLE_COUNT - 1;
    const nxt = this.roster[this.playerIndex + 1];
    let nextCta = "Next hole";
    if (morePlayers) nextCta = "Your lie";
    else if (lastHole) nextCta = "Scorecard";

    this.onUi({
      screen: this.screen,
      holeIndex: this.holeIndex,
      holeName: this.level.name,
      holePar: this.level.par,
      holeCount: HOLE_COUNT,
      strokes: this.strokes,
      totalStrokes: current ? current.card.reduce((a, b) => a + b, 0) : this.scorecard.reduce((a, b) => a + b, 0),
      scorecard: (current?.card ?? this.scorecard).slice(),
      bestRound: this.save.bestRound,
      bestThisHole: this.save.bestHoles[this.holeIndex] ?? null,
      muted: this.save.muted,
      shake: this.save.shake,
      flying: this.flying,
      aiming: this.aiming,
      aimPullX: this.aiming ? (this.pointer.x - this.ball.x) / MAX_PULL : 0,
      aimPullY: this.aiming ? (this.pointer.y - this.ball.y) / MAX_PULL : 0,
      resultLabel: this.result.label,
      resultDelta: this.result.delta,
      hint: this.level.hint ?? "",
      reducedMotion: this.reduced,
      playerCount: this.save.playerCount,
      playerIndex: this.playerIndex,
      playerNames: this.save.playerNames.slice(),
      playerStyles: this.save.playerStyles.map((s) => ({ ...s })),
      players,
      currentPlayer: current?.name ?? this.save.playerNames[0] ?? "Player 1",
      nextCta,
      handingOff: morePlayers,
      nextPlayer: nxt?.name ?? "",
      nextColor: nxt?.color ?? "ivory",
      nextPattern: nxt?.pattern ?? "solid",
      difficulty: this.screen === "play" || this.screen === "pause" || this.screen === "holed" || this.screen === "card"
        ? this.roundDifficulty
        : this.save.difficulty,
      skinId: this.save.skinId,
      customHues: { ...this.save.customHues },
    });
  }
}
