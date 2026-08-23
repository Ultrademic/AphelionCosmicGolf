export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfx: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  muted = false;

  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx({ latencyHint: "interactive" });
      this.master = this.ctx.createGain();
      this.sfx = this.ctx.createGain();
      this.sfx.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.master.gain.value = 0.7;
      this.noise = this.makeNoise();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.7, this.ctx.currentTime, 0.03);
    }
  }

  private makeNoise() {
    if (!this.ctx) return null;
    const len = this.ctx.sampleRate * 0.6;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  private env(duration: number, peak = 0.2) {
    if (!this.ctx || !this.sfx) return null;
    const g = this.ctx.createGain();
    g.connect(this.sfx);
    const t = this.ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    return g;
  }

  shot(power: number) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.env(0.28, 0.08 + power * 0.1);
    if (!g) return;
    osc.type = "sine";
    osc.frequency.setValueAtTime(220 - power * 80, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.22);
    osc.connect(g);
    osc.start(t);
    osc.stop(t + 0.3);
    if (this.noise) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 900 + power * 700;
      src.connect(bp);
      const ng = this.env(0.16, 0.05 + power * 0.06);
      if (ng) bp.connect(ng);
      src.start(t);
      src.stop(t + 0.18);
    }
  }

  bounce(impulse: number) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.env(0.12, Math.min(0.16, 0.04 + impulse / 900));
    if (!g) return;
    osc.type = "triangle";
    const f = 180 + Math.random() * 40;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.1);
    osc.connect(g);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  hole() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      g.connect(this.sfx!);
      const start = t + i * 0.09;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(0.09, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.type = "sine";
      osc.frequency.value = f;
      osc.connect(g);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  }

  hazard() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.env(0.45, 0.1);
    if (!g) return;
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(90, t);
    osc.frequency.exponentialRampToValueAtTime(36, t + 0.4);
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 280;
    osc.connect(f);
    f.connect(g);
    osc.start(t);
    osc.stop(t + 0.5);
  }

  ui() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.env(0.08, 0.04);
    if (!g) return;
    osc.type = "sine";
    osc.frequency.value = 660;
    osc.connect(g);
    osc.start(t);
    osc.stop(t + 0.1);
  }
}
