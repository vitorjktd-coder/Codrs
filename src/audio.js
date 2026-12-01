// Fully procedural soundscape — no external audio assets.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.heartTimer = 0;
    this.creakTimer = 18 + Math.random() * 20;
    this.lastThump = 0;
  }

  init() {
    if (this.ready) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0.85;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 24;
    comp.ratio.value = 4;
    comp.attack.value = 0.01;
    comp.release.value = 0.3;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    // small dark reverb
    const len = Math.floor(ctx.sampleRate * 2.6);
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
    }
    this.convolver = ctx.createConvolver();
    this.convolver.buffer = impulse;
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.34;
    this.wet.connect(this.convolver);
    this.convolver.connect(this.master);

    // shared noise buffer
    const nlen = Math.floor(ctx.sampleRate * 3);
    this.noiseBuffer = ctx.createBuffer(1, nlen, ctx.sampleRate);
    const nd = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;

    this._buildWind();
    this._buildDrone();
    this._buildEngine();
    this.ready = true;
  }

  _buildWind() {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 620;
    lp.Q.value = 0.6;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 90;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.12;
    src.connect(hp);
    hp.connect(lp);
    lp.connect(this.windGain);
    this.windGain.connect(this.master);
    src.start();

    // gust LFO on filter
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();

    // high thin whistle
    const src2 = ctx.createBufferSource();
    src2.buffer = this.noiseBuffer;
    src2.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    bp.Q.value = 9;
    this.whistleGain = ctx.createGain();
    this.whistleGain.gain.value = 0.018;
    src2.connect(bp);
    bp.connect(this.whistleGain);
    this.whistleGain.connect(this.master);
    src2.start();
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 0.13;
    const lg2 = ctx.createGain();
    lg2.gain.value = 380;
    lfo2.connect(lg2);
    lg2.connect(bp.frequency);
    lfo2.start();

    this.windFilter = lp;
    this.whistleFilter = bp;
  }

  _buildDrone() {
    const ctx = this.ctx;
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.02;
    this.droneGain.connect(this.master);
    this.droneSend = ctx.createGain();
    this.droneSend.gain.value = 0.5;
    this.droneGain.connect(this.droneSend);
    this.droneSend.connect(this.wet);

    const freqs = [41.2, 55, 82.4, 110.7];
    this.drones = [];
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      osc.type = f < 70 ? 'sawtooth' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (Math.random() - 0.5) * 14;
      const g = ctx.createGain();
      g.gain.value = 0.22;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 220;
      osc.connect(g);
      g.connect(lp);
      lp.connect(this.droneGain);
      osc.start();
      this.drones.push({ osc, gain: g, lp });
    }
  }

  _buildEngine() {
    const ctx = this.ctx;
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineGain.connect(this.master);
    this.engineLP = ctx.createBiquadFilter();
    this.engineLP.type = 'lowpass';
    this.engineLP.frequency.value = 420;
    this.engineLP.Q.value = 2.2;
    this.engineLP.connect(this.engineGain);

    this.engineOscA = ctx.createOscillator();
    this.engineOscA.type = 'sawtooth';
    this.engineOscA.frequency.value = 46;
    this.engineOscB = ctx.createOscillator();
    this.engineOscB.type = 'square';
    this.engineOscB.frequency.value = 23;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.45;
    this.engineOscA.connect(this.engineLP);
    this.engineOscB.connect(subGain);
    subGain.connect(this.engineLP);
    this.engineOscA.start();
    this.engineOscB.start();

    this.engineLfo = ctx.createOscillator();
    this.engineLfo.frequency.value = 8;
    const elg = ctx.createGain();
    elg.gain.value = 3;
    this.engineLfo.connect(elg);
    elg.connect(this.engineOscA.frequency);
    this.engineLfo.start();
  }

  setMuted(mute) {
    this.muted = mute;
    if (!this.ready) return;
    this.master.gain.setTargetAtTime(mute ? 0 : 0.85, this.ctx.currentTime, 0.08);
  }

  update(dt, state) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const fear = state.fear || 0;

    // AudioParam automation crosses into the audio thread. 12 updates/second is
    // plenty for a smoothed engine and avoids doing it on every render frame.
    this._paramClock = (this._paramClock || 0) + dt;
    if (this._paramClock >= 0.08) {
      this._paramClock = 0;
      const speed = state.speed || 0;
      const speedNorm = Math.min(1, speed / 33);
      const throttle = state.throttle || 0;
      const baseFreq = 40 + speedNorm * 82 + throttle * 7;
      this.engineOscA.frequency.setTargetAtTime(baseFreq + 2, t, 0.08);
      this.engineOscB.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.08);
      this.engineLP.frequency.setTargetAtTime(300 + speedNorm * 900 + throttle * 120, t, 0.1);
      this.engineGain.gain.setTargetAtTime(0.018 + speedNorm * 0.075 + throttle * 0.016, t, 0.12);
      this.engineLfo.frequency.setTargetAtTime(6 + speedNorm * 26, t, 0.2);
      this.windGain.gain.setTargetAtTime(0.1 + speedNorm * 0.09, t, 0.3);
      this.windFilter.frequency.setTargetAtTime(500 + speedNorm * 900, t, 0.3);
      this.droneGain.gain.setTargetAtTime(0.018 + fear * 0.07, t, 0.4);
      for (const d of this.drones) {
        d.lp.frequency.setTargetAtTime(180 + fear * 420, t, 0.5);
      }
    }

    // heartbeat
    if (fear > 0.12) {
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.heartTimer = 1.9 - fear * 1.15;
        this._thump(t, 0.1 + fear * 0.13);
        this._thump(t + 0.23, 0.055 + fear * 0.08);
      }
    }

    // ambient creaks / distant cracks
    this.creakTimer -= dt;
    if (this.creakTimer <= 0) {
      this.creakTimer = 16 + Math.random() * 28;
      this.creak(0.04 + Math.random() * 0.05);
    }
  }

  _thump(t, gain) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(66, t);
    osc.frequency.exponentialRampToValueAtTime(36, t + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  _noise(t, dur, opts = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = opts.type || 'bandpass';
    filter.frequency.setValueAtTime(opts.freq || 1200, t);
    if (opts.freqEnd) filter.frequency.exponentialRampToValueAtTime(opts.freqEnd, t + dur);
    filter.Q.value = opts.q || 1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(opts.gain || 0.1, t + (opts.attack || 0.02));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(opts.wet ? this.wet : this.master);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  radioStatic(dur = 0.6, gain = 0.08) {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    this._noise(t, dur, { freq: 1700, freqEnd: 900, q: 0.6, gain, type: 'bandpass' });
    this._noise(t + 0.05, dur * 0.7, { freq: 3000, q: 2, gain: gain * 0.4 });
  }

  chime() {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const notes = [392, 523.25, 659.25, 783.99];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = ctx.createGain();
      const start = t + i * 0.12;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(0.075, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.6);
      osc.connect(g);
      g.connect(this.master);
      g.connect(this.wet);
      osc.start(start);
      osc.stop(start + 1.7);
    });
  }

  thud(impact = 5) {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    const level = Math.min(0.5, 0.08 + impact * 0.04);
    this._noise(t, 0.35, { freq: 240, freqEnd: 70, q: 0.7, gain: level, type: 'lowpass' });
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.25);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.42);
  }

  whisper() {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    this._noise(t, 1.7, { freq: 900, freqEnd: 480, q: 7, gain: 0.05, attack: 0.4, wet: true });
    this._noise(t + 0.35, 1.2, { freq: 2300, freqEnd: 1200, q: 11, gain: 0.025, attack: 0.2 });
  }

  creak(gain = 0.05) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180 + Math.random() * 160, t);
    osc.frequency.exponentialRampToValueAtTime(60, t + 1.1);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 400;
    bp.Q.value = 8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    osc.connect(bp);
    bp.connect(g);
    g.connect(this.master);
    g.connect(this.wet);
    osc.start(t);
    osc.stop(t + 1.5);
  }

  scream() {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(880, t);
    osc.frequency.exponentialRampToValueAtTime(160, t + 1.25);
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(512);
    for (let i = 0; i < 512; i++) {
      const x = (i / 256) - 1;
      curve[i] = Math.tanh(x * 5);
    }
    shaper.curve = curve;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    osc.connect(shaper);
    shaper.connect(g);
    g.connect(this.master);
    g.connect(this.wet);
    osc.start(t);
    osc.stop(t + 1.45);

    this._noise(t, 1.3, { freq: 2600, freqEnd: 500, q: 3, gain: 0.22, attack: 0.01 });
    this._noise(t + 0.08, 0.9, { freq: 700, freqEnd: 200, q: 1, gain: 0.16, type: 'lowpass' });
  }

  sting() {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(58, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 2.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 180;
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    g.connect(this.wet);
    osc.start(t);
    osc.stop(t + 2.7);
    this._noise(t, 2.4, { freq: 400, freqEnd: 100, q: 0.8, gain: 0.08, type: 'lowpass', attack: 0.3 });
  }

  portalHum() {
    if (!this.ready || this.muted) return;
    this._noise(this.ctx.currentTime, 2.2, {
      freq: 1200, freqEnd: 3200, q: 5, gain: 0.06, attack: 0.5, wet: true
    });
  }
}
