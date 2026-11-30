/* ============================================================
   Procedural audio: industrial ambience, impact foley and a
   low, percussive fight pulse. Zero downloaded assets.
   ============================================================ */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noise = null;
    this.ready = false;
    this.muted = false;
    this.beat = 0;
    this.tension = 0;
    this.heartbeatTimer = 0;
    this.intensity = 0;
    this.playing = false;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.55;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 18;
      comp.ratio.value = 5;
      comp.attack.value = 0.004;
      comp.release.value = 0.22;
      master.connect(comp);
      comp.connect(ctx.destination);
      this.master = master;
      this.noise = this.makeNoise(ctx, 2);
      this.startAmbience();
      this.ready = true;
    } catch (e) {
      console.warn('Audio unavailable', e);
    }
  }

  makeNoise(ctx, seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = last * 0.86 + white * 0.14;
      d[i] = last * 2.2;
    }
    return buf;
  }

  startAmbience() {
    const ctx = this.ctx;
    // low room drone
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.045;
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 190;
    droneGain.connect(droneFilter);
    droneFilter.connect(this.master);
    for (const [f, g] of [[55, 0.6], [82.4, 0.28], [110, 0.12]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const gg = ctx.createGain();
      gg.gain.value = g;
      o.connect(gg); gg.connect(droneGain);
      o.start();
    }
    this.droneGain = droneGain;
    this.droneFilter = droneFilter;

    // air / room tone
    const air = ctx.createBufferSource();
    air.buffer = this.noise; air.loop = true;
    const af = ctx.createBiquadFilter();
    af.type = 'bandpass'; af.frequency.value = 340; af.Q.value = 0.6;
    const ag = ctx.createGain(); ag.gain.value = 0.035;
    air.connect(af); af.connect(ag); ag.connect(this.master);
    air.start();
    this.airGain = ag;

    // fluorescent buzz
    const buzz = ctx.createOscillator();
    buzz.type = 'sawtooth'; buzz.frequency.value = 119.5;
    const bf = ctx.createBiquadFilter();
    bf.type = 'lowpass'; bf.frequency.value = 520;
    const bg = ctx.createGain(); bg.gain.value = 0.006;
    buzz.connect(bf); bf.connect(bg); bg.connect(this.master);
    buzz.start();
    const lfo = ctx.createOscillator();
    lfo.type = 'sine'; lfo.frequency.value = 6.3;
    const lg = ctx.createGain(); lg.gain.value = 0.004;
    lfo.connect(lg); lg.connect(bg.gain);
    lfo.start();
    this.buzzGain = bg;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.05);
  }

  setTension(t) {
    this.tension = t;
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    this.droneFilter.frequency.setTargetAtTime(150 + t * 260, now, 0.4);
    this.droneGain.gain.setTargetAtTime(0.04 + t * 0.05, now, 0.5);
  }

  setPlaying(p) { this.playing = p; }

  env(gainNode, t0, peak, attack, decay) {
    const g = gainNode.gain;
    g.setValueAtTime(0.0001, t0);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + attack);
    g.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
  }

  noiseHit(dur, type, freq, q, gain, t0 = this.ctx.currentTime) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    this.env(g, t0, gain, 0.005, dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t0); src.stop(t0 + dur + 0.08);
  }

  tone(freq, dur, gain, type = 'sine', slide = 0, t0 = this.ctx.currentTime) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
    const g = ctx.createGain();
    this.env(g, t0, gain, 0.004, dur);
    o.connect(g); g.connect(this.master);
    o.start(t0); o.stop(t0 + dur + 0.08);
  }

  punch(power = 1) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.tone(150 + power * 30, 0.09 + power * 0.04, 0.3, 'sine', -90 - power * 30, t);
    this.noiseHit(0.05, 'lowpass', 600 + power * 300, 0.7, 0.18 + power * 0.12, t);
    if (power > 1.2) this.tone(58, 0.24, 0.22, 'sine', -18, t);
  }

  whoosh(heavy = false) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(heavy ? 260 : 500, t);
    f.frequency.exponentialRampToValueAtTime(heavy ? 1100 : 1900, t + 0.12);
    f.frequency.exponentialRampToValueAtTime(heavy ? 300 : 700, t + 0.24);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(heavy ? 0.18 : 0.11, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + 0.3);
  }

  flesh() {
    if (!this.ready) return;
    this.noiseHit(0.09, 'bandpass', 260, 1.1, 0.24);
    this.tone(95, 0.12, 0.16, 'triangle', -30);
  }

  block() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.noiseHit(0.07, 'lowpass', 380, 0.8, 0.22, t);
    this.tone(220, 0.08, 0.12, 'square', -40, t);
  }

  clang() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (const f of [1180, 1620, 2410, 3170]) {
      this.tone(f * (0.98 + Math.random() * 0.04), 0.35, 0.045, 'sine', -30, t);
    }
    this.noiseHit(0.14, 'highpass', 2600, 0.8, 0.12, t);
  }

  parry() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.clang();
    this.tone(2650, 0.5, 0.09, 'sine', 420, t);
    this.tone(3520, 0.4, 0.05, 'sine', 200, t + 0.01);
    this.noiseHit(0.22, 'highpass', 3000, 0.7, 0.08, t);
  }

  grunt(pitch = 1) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(115 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(70 * pitch, t + 0.18);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 480 * pitch; f.Q.value = 2.2;
    const g = ctx.createGain();
    this.env(g, t, 0.075, 0.01, 0.18);
    o.connect(f); f.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + 0.26);
  }

  hurt() {
    if (!this.ready) return;
    this.grunt(0.9);
    this.tone(70, 0.16, 0.14, 'sine', -20);
  }

  death() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.grunt(0.7);
    this.tone(120, 0.6, 0.08, 'sawtooth', -85, t + 0.05);
    this.noiseHit(0.5, 'lowpass', 220, 0.6, 0.08, t + 0.1);
  }

  step() {
    if (!this.ready) return;
    this.noiseHit(0.04, 'lowpass', 240, 0.7, 0.035);
  }

  gong() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (const [f, g] of [[82, 0.1], [123, 0.06], [164, 0.045], [246, 0.025], [328, 0.015]]) {
      this.tone(f, 2.4, g, 'sine', 0, t);
    }
    this.noiseHit(0.7, 'lowpass', 600, 0.5, 0.06, t);
  }

  victory() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (const [i, f] of [146.8, 185, 220, 293.7, 370].entries()) {
      this.tone(f, 2.2, 0.05, 'sine', 0, t + i * 0.13);
    }
  }

  ui() {
    if (!this.ready) return;
    this.tone(680, 0.05, 0.045, 'square', -120);
  }

  heartbeat() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.tone(54, 0.14, 0.16, 'sine', -12, t);
    this.tone(48, 0.12, 0.1, 'sine', -8, t + 0.19);
  }

  update(dt, intensity = 0) {
    if (!this.ready) return;
    this.intensity = intensity;
    if (!this.playing) return;
    this.beat -= dt;
    if (this.beat <= 0) {
      this.beat = 0.46;
      const t = this.ctx.currentTime;
      // kick
      this.tone(78, 0.18, 0.1 + intensity * 0.05, 'sine', -36, t);
      this.noiseHit(0.03, 'highpass', 6800, 0.7, 0.018, t + 0.23);
      if (Math.random() < 0.55) this.noiseHit(0.02, 'highpass', 8000, 0.7, 0.012, t + 0.46);
      // sparse metal
      if (Math.random() < 0.3) {
        this.tone(1600 + Math.random() * 900, 0.18, 0.012, 'sine', -40, t + 0.2);
      }
      // bass every 4 beats
      if (Math.floor(t / 0.46) % 4 === 0) {
        this.tone(55, 0.4, 0.045, 'sawtooth', -8, t);
      }
    }
    if (this.tension > 0.55) {
      this.heartbeatTimer -= dt;
      if (this.heartbeatTimer <= 0) {
        this.heartbeatTimer = 0.95 - this.tension * 0.25;
        this.heartbeat();
      }
    }
  }
}
