/* ============================================================
   Cinematic procedural audio.

   Everything is synthesised at runtime: layered foley for impacts,
   a shared convolution room for the corridor, a formant-based voice
   for effort/death, and a sparse percussive score. No downloads,
   no decode cost, and the whole engine stays behind one lazy
   AudioContext created on the first user gesture.
   ============================================================ */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.reverb = null;
    this.reverbSend = null;
    this.ready = false;
    this.muted = false;
    this.playing = false;
    this.tension = 0;
    this.intensity = 0;
    this.beat = 0.3;
    this.musicStep = 0;
    this.heartbeatTimer = 0;
    this.ambientTimer = 4;
    this.creakTimer = 7;
    this.noiseWhite = null;
    this.noisePink = null;
    this.noiseBrown = null;
  }

  /* ============================================================
     BOOT / BUS
     ============================================================ */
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

      this.noiseWhite = this.makeNoise('white', 2.4);
      this.noisePink = this.makeNoise('pink', 3.0);
      this.noiseBrown = this.makeNoise('brown', 3.0);

      // master: gentle glue, then a fast limiter so layered foley never clips
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.62;
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 26;
      const glue = ctx.createDynamicsCompressor();
      glue.threshold.value = -20;
      glue.knee.value = 16;
      glue.ratio.value = 4;
      glue.attack.value = 0.003;
      glue.release.value = 0.28;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -3;
      limiter.knee.value = 0;
      limiter.ratio.value = 20;
      limiter.attack.value = 0.001;
      limiter.release.value = 0.07;
      master.connect(highpass);
      highpass.connect(glue);
      glue.connect(limiter);
      limiter.connect(ctx.destination);
      this.master = master;

      // one shared concrete-hall convolution, fed by a filtered send
      const send = ctx.createGain();
      send.gain.value = 0.6;
      const sendHigh = ctx.createBiquadFilter();
      sendHigh.type = 'highpass';
      sendHigh.frequency.value = 150;
      const sendLow = ctx.createBiquadFilter();
      sendLow.type = 'lowpass';
      sendLow.frequency.value = 6200;
      const conv = ctx.createConvolver();
      // Phones get a shorter but still diffuse tail; desktops keep the full hall.
      const smallRoom = matchMedia('(pointer: coarse)').matches || window.innerWidth < 820;
      conv.buffer = this.makeImpulse(smallRoom ? 1.3 : 1.75, smallRoom ? 3.0 : 2.7);
      const wet = ctx.createGain();
      wet.gain.value = 0.48;
      send.connect(sendHigh);
      sendHigh.connect(sendLow);
      sendLow.connect(conv);
      conv.connect(wet);
      wet.connect(master);
      this.reverb = conv;
      this.reverbSend = send;

      this.ready = true;
      try { this.startAmbience(); } catch (e) { console.warn('Ambience unavailable', e); }
    } catch (e) {
      console.warn('Audio unavailable', e);
    }
  }

  makeNoise(kind, seconds) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, brown = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        if (kind === 'pink') {
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        } else if (kind === 'brown') {
          brown = (brown + 0.02 * white) / 1.02;
          d[i] = brown * 3.2;
        } else {
          d[i] = white * 0.72;
        }
      }
    }
    return buf;
  }

  makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    const taps = [[0.009, 0.5], [0.017, -0.38], [0.026, 0.3], [0.041, -0.22], [0.063, 0.14]];
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let smooth = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const white = Math.random() * 2 - 1;
        smooth = smooth * 0.34 + white * 0.66;
        // darker tail as the sound dies away, like a concrete corridor
        const tail = smooth * Math.pow(1 - t, decay);
        d[i] = tail * 0.42;
      }
      for (const [tap, amp] of taps) {
        const i = Math.floor((tap + ch * 0.002) * rate);
        if (i < len) d[i] += amp * (0.7 + Math.random() * 0.5);
      }
    }
    return buf;
  }

  now() { return this.ctx.currentTime; }
  gain(v = 0) { const g = this.ctx.createGain(); g.gain.value = v; return g; }
  filter(type, freq, q = 1) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    return f;
  }
  source(buffer, loop = false) {
    const s = this.ctx.createBufferSource();
    s.buffer = buffer;
    s.loop = loop;
    return s;
  }
  panner(pan = 0) {
    const p = this.ctx.createStereoPanner();
    p.pan.value = clamp(pan, -1, 1);
    return p;
  }

  /* Fast transient then exponential tail. */
  env(param, t, peak, attack, decay) {
    param.setValueAtTime(0.0001, t);
    param.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    param.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  /* Dry to master + optional send into the corridor reverb. */
  out(node, wet = 0, pan = 0) {
    let n = node;
    if (pan) {
      const p = this.panner(pan);
      n.connect(p);
      n = p;
    }
    n.connect(this.master);
    if (wet > 0 && this.reverbSend) {
      const s = this.gain(wet);
      n.connect(s);
      s.connect(this.reverbSend);
    }
  }

  /* ============================================================
     PRIMITIVES
     ============================================================ */
  tone(freq, opts = {}) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const {
      t = this.now(), dur = 0.2, gain = 0.1, type = 'sine', end = freq,
      attack = 0.004, wet = 0.15, pan = 0, detune = 0,
    } = opts;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, freq), t);
    if (end !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + dur);
    if (detune) o.detune.value = detune;
    const g = this.gain(0);
    this.env(g.gain, t, gain, attack, dur);
    o.connect(g);
    this.out(g, wet, pan);
    o.start(t);
    o.stop(t + attack + dur + 0.08);
  }

  noise(dur, opts = {}) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const {
      t = this.now(), filter = 'bandpass', freq = 800, freqEnd = 0, q = 1,
      gain = 0.1, attack = 0.002, wet = 0.12, pan = 0, colour = 'white',
    } = opts;
    const src = this.source(
      colour === 'pink' ? this.noisePink : colour === 'brown' ? this.noiseBrown : this.noiseWhite,
    );
    const f = this.filter(filter, freq, q);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t + dur);
    const g = this.gain(0);
    this.env(g.gain, t, gain, attack, dur);
    src.connect(f);
    f.connect(g);
    this.out(g, wet, pan);
    src.start(t);
    src.stop(t + attack + dur + 0.08);
  }

  /* Inharmonic metal partials with a bright scrape on top. */
  metal(base, dur = 0.7, gain = 0.08, wet = 0.4, t = this.now()) {
    if (!this.ready) return;
    const ratios = [1, 2.71, 5.18, 8.79, 13.1, 18.7];
    for (let i = 0; i < ratios.length; i++) {
      const f = base * ratios[i] * rand(0.986, 1.014);
      this.tone(f, {
        t, dur: dur * (1 - i * 0.1) * rand(0.7, 1.05), gain: gain / (1 + i * 1.25),
        type: 'sine', end: f * rand(1.001, 1.012), attack: 0.001,
        wet: wet + i * 0.02, pan: rand(-0.3, 0.3),
      });
    }
    this.noise(0.1, { t, filter: 'highpass', freq: 3200, q: 0.7, gain: gain * 0.55, attack: 0.001, wet, pan: rand(-0.4, 0.4) });
  }

  /* Low brass/impact cluster used for wave stingers and victory. */
  braam(dur = 2.1, gain = 0.055, t = this.now()) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const lp = this.filter('lowpass', 170, 1.5);
    lp.frequency.setValueAtTime(170, t);
    lp.frequency.exponentialRampToValueAtTime(760, t + 0.2);
    lp.frequency.exponentialRampToValueAtTime(210, t + dur * 0.8);
    const g = this.gain(0);
    this.env(g.gain, t, gain, 0.16, dur);
    for (const [f, d] of [[41.2, 0], [55, 7], [82.4, -6], [110, 11], [164.8, -9]]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = d;
      o.connect(lp);
      o.start(t);
      o.stop(t + dur + 0.25);
    }
    lp.connect(g);
    this.out(g, 0.55, 0);
    this.tone(58, { t, dur: dur * 0.55, gain: 0.1, end: 30, type: 'sine', wet: 0.35 });
  }

  /* Formant-filtered effort voice — far closer to a body than a beep. */
  voice(pitch = 1, dur = 0.22, gain = 0.075, t = this.now()) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const base = 112 * pitch;
    const mix = this.gain(0);
    this.env(mix.gain, t, 1, 0.03, dur);
    for (const [detune, level] of [[-9, 0.6], [7, 0.4]]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * 0.62, t + dur * 1.1);
      o.detune.value = detune;
      const og = this.gain(level);
      o.connect(og);
      og.connect(mix);
      o.start(t);
      o.stop(t + dur + 0.16);
    }
    const out = this.gain(2.5);
    const formants = [[520, 4.5, 0.12], [1080, 6, 0.055], [2380, 8, 0.024]];
    for (const [f, q, level] of formants) {
      const bp = this.filter('bandpass', f * pitch, q);
      const fg = this.gain(level);
      mix.connect(bp);
      bp.connect(fg);
      fg.connect(out);
    }
    this.out(out, 0.22, rand(-0.12, 0.12));
    this.noise(dur * 0.8, {
      t: t + 0.01, filter: 'bandpass', freq: 900 * pitch, q: 1.4,
      gain: gain * 0.32, attack: 0.02, wet: 0.16,
    });
  }

  /* ============================================================
     AMBIENCE
     ============================================================ */
  startAmbience() {
    const ctx = this.ctx;

    // room air: brown noise under a soft low-pass
    const air = this.source(this.noiseBrown, true);
    const airLp = this.filter('lowpass', 320, 0.7);
    const airGain = this.gain(0.034);
    air.connect(airLp);
    airLp.connect(airGain);
    airGain.connect(this.master);
    air.start();
    this.airGain = airGain;

    // concrete body resonance
    const room = this.source(this.noisePink, true);
    const roomBp = this.filter('bandpass', 430, 0.55);
    const roomGain = this.gain(0.012);
    room.connect(roomBp);
    roomBp.connect(roomGain);
    roomGain.connect(this.master);
    room.start();

    // a thin draft moving through broken windows
    const draft = this.source(this.noisePink, true);
    const draftBp = this.filter('bandpass', 1400, 0.9);
    const draftGain = this.gain(0.0055);
    const draftLfo = ctx.createOscillator();
    draftLfo.type = 'sine';
    draftLfo.frequency.value = 0.073;
    const draftDepth = this.gain(0.0035);
    draftLfo.connect(draftDepth);
    draftDepth.connect(draftGain.gain);
    draft.connect(draftBp);
    draftBp.connect(draftGain);
    draftGain.connect(this.master);
    draft.start();
    draftLfo.start();

    // low hallway drone with a slowly breathing filter
    const droneGain = this.gain(0.038);
    const droneFilter = this.filter('lowpass', 180, 1.3);
    const droneLfo = ctx.createOscillator();
    droneLfo.type = 'sine';
    droneLfo.frequency.value = 0.041;
    const droneDepth = this.gain(0.018);
    droneLfo.connect(droneDepth);
    droneDepth.connect(droneGain.gain);
    droneLfo.start();
    for (const [f, level] of [[41.2, 0.55], [55, 0.3], [82.4, 0.14], [123, 0.05]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const g = this.gain(level);
      o.connect(g);
      g.connect(droneFilter);
      o.start();
    }
    droneFilter.connect(droneGain);
    droneGain.connect(this.master);
    this.droneGain = droneGain;
    this.droneFilter = droneFilter;

    // electrical hum and fluorescent flicker
    for (const [f, level] of [[59.5, 0.0032], [119, 0.0011]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const g = this.gain(level);
      o.connect(g);
      g.connect(this.master);
      o.start();
    }
    const buzz = ctx.createOscillator();
    buzz.type = 'sawtooth';
    buzz.frequency.value = 119.5;
    const buzzLp = this.filter('lowpass', 520, 0.8);
    const buzzGain = this.gain(0.0024);
    const flicker = ctx.createOscillator();
    flicker.type = 'sine';
    flicker.frequency.value = 6.1;
    const flickerDepth = this.gain(0.0016);
    flicker.connect(flickerDepth);
    flickerDepth.connect(buzzGain.gain);
    buzz.connect(buzzLp);
    buzzLp.connect(buzzGain);
    buzzGain.connect(this.master);
    buzz.start();
    flicker.start();
  }

  /* Distant pipe/drip with a long, quiet tail. */
  drip() {
    if (!this.ready) return;
    const t = this.now();
    const pan = rand(-0.8, 0.8);
    const f = rand(900, 1600);
    this.tone(f, { t, dur: 0.09, gain: 0.022, end: f * 0.58, type: 'sine', wet: 0.75, pan });
    this.tone(f * 1.9, { t: t + 0.006, dur: 0.04, gain: 0.007, end: f * 1.15, wet: 0.6, pan });
  }

  /* Metal settling somewhere in the dark. */
  creak() {
    if (!this.ready) return;
    const t = this.now();
    const pan = rand(-0.85, 0.85);
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(rand(70, 120), t);
    o.frequency.linearRampToValueAtTime(rand(90, 160), t + rand(0.5, 1.1));
    const f = this.filter('bandpass', rand(700, 1400), 7);
    const g = this.gain(0);
    this.env(g.gain, t, 0.008, 0.16, rand(0.5, 1.0));
    o.connect(f);
    f.connect(g);
    this.out(g, 0.65, pan);
    o.start(t);
    o.stop(t + 1.4);
  }

  /* ============================================================
     COMBAT FOLEY
     ============================================================ */
  punch(power = 1) {
    if (!this.ready) return;
    const t = this.now();
    const p = clamp(power, 0.7, 1.8);
    const r = Math.random();
    const pan = (r - 0.5) * 0.22;
    // body thump
    this.tone(120 - p * 12 + r * 16, {
      t, dur: 0.11 + p * 0.055, gain: 0.22 * p, end: 46,
      type: 'sine', attack: 0.001, wet: 0.12, pan,
    });
    // skin/cloth crack
    this.noise(0.06, {
      t, filter: 'bandpass', freq: 680 + r * 420, q: 0.9,
      gain: 0.17 * p, attack: 0.001, wet: 0.14, pan,
    });
    // sub weight
    this.tone(54, {
      t, dur: 0.24 + p * 0.08, gain: 0.13 * p, end: 32,
      type: 'sine', attack: 0.002, wet: 0.2,
    });
    if (p > 1.3) {
      this.noise(0.1, {
        t, filter: 'lowpass', freq: 280, q: 0.7,
        gain: 0.12 * p, colour: 'brown', wet: 0.08,
      });
    }
  }

  flesh() {
    if (!this.ready) return;
    const t = this.now();
    const pan = rand(-0.16, 0.16);
    this.noise(0.085, {
      t, filter: 'bandpass', freq: rand(480, 820), q: 0.65,
      gain: 0.21, attack: 0.001, wet: 0.2, pan,
    });
    this.tone(rand(140, 190), {
      t, dur: 0.09, gain: 0.1, end: 70, type: 'sine', wet: 0.18, pan,
    });
    this.noise(0.05, {
      t: t + 0.012, filter: 'highpass', freq: 1800, q: 0.7,
      gain: 0.035, attack: 0.001, wet: 0.1, pan,
    });
  }

  whoosh(heavy = false) {
    if (!this.ready) return;
    const t = this.now();
    const dur = heavy ? 0.34 : 0.22;
    const dir = Math.random() < 0.5 ? -1 : 1;
    const src = this.source(this.noiseWhite);
    const f = this.filter('bandpass', heavy ? 190 : 420, heavy ? 1.1 : 1.6);
    f.frequency.setValueAtTime(heavy ? 190 : 420, t);
    f.frequency.exponentialRampToValueAtTime(heavy ? 900 : 2100, t + dur * 0.38);
    f.frequency.exponentialRampToValueAtTime(heavy ? 240 : 540, t + dur);
    const g = this.gain(0);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(heavy ? 0.58 : 0.42, t + 0.045);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this.panner(-0.38 * dir);
    p.pan.setValueAtTime(-0.38 * dir, t);
    p.pan.linearRampToValueAtTime(0.38 * dir, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(p);
    this.out(p, 0.09, 0);
    src.start(t);
    src.stop(t + dur + 0.06);
    if (heavy) {
      this.tone(72, { t, dur: 0.22, gain: 0.06, end: 38, type: 'sine', wet: 0.12 });
    }
  }

  block() {
    if (!this.ready) return;
    const t = this.now();
    this.noise(0.06, {
      t, filter: 'lowpass', freq: 540, q: 0.75, gain: 0.17,
      attack: 0.001, wet: 0.1, pan: rand(-0.1, 0.1),
    });
    this.tone(178, { t, dur: 0.08, gain: 0.1, end: 92, type: 'triangle', wet: 0.1 });
    this.tone(74, { t, dur: 0.13, gain: 0.08, end: 48, type: 'sine', wet: 0.14 });
    this.noise(0.12, {
      t: t + 0.015, filter: 'bandpass', freq: 1200, q: 1.4,
      gain: 0.025, wet: 0.08,
    });
  }

  /* A blade cutting through air and cloth — not a sword-on-sword ring. */
  slash() {
    if (!this.ready) return;
    const t = this.now();
    const pan = rand(-0.28, 0.28);
    this.noise(0.16, {
      t, filter: 'bandpass', freq: 2700, freqEnd: 850, q: 1.7,
      gain: 0.13, attack: 0.001, wet: 0.3, pan,
    });
    this.noise(0.1, {
      t: t + 0.035, filter: 'lowpass', freq: 520, q: 0.7,
      gain: 0.075, attack: 0.002, wet: 0.18, colour: 'brown', pan,
    });
    this.tone(3400, { t, dur: 0.17, gain: 0.018, end: 2300, type: 'sine', wet: 0.42, pan });
    this.tone(92, { t: t + 0.04, dur: 0.1, gain: 0.075, end: 48, type: 'sine', wet: 0.16 });
  }

  clang() {
    if (!this.ready) return;
    const t = this.now();
    this.metal(1150 + Math.random() * 180, 0.55, 0.085, 0.34, t);
    this.noise(0.09, {
      t, filter: 'highpass', freq: 3000, q: 0.7, gain: 0.07,
      attack: 0.001, wet: 0.3, pan: rand(-0.35, 0.35),
    });
    this.tone(4350, { t, dur: 0.22, gain: 0.018, end: 4520, type: 'sine', wet: 0.4 });
  }

  parry() {
    if (!this.ready) return;
    const t = this.now();
    this.metal(1380, 0.95, 0.075, 0.5, t);
    this.metal(1970, 0.7, 0.045, 0.48, t + 0.008);
    this.noise(0.22, {
      t, filter: 'highpass', freq: 3600, q: 0.7, gain: 0.06,
      attack: 0.001, wet: 0.5, pan: rand(-0.3, 0.3),
    });
    this.tone(5120, { t, dur: 0.38, gain: 0.022, end: 5650, type: 'sine', wet: 0.55 });
    this.tone(62, { t, dur: 0.22, gain: 0.12, end: 38, type: 'sine', wet: 0.2 });
  }

  step() {
    if (!this.ready) return;
    const t = this.now();
    const v = rand(0.8, 1.15);
    const pan = rand(-0.34, 0.34);
    this.noise(0.045, {
      t, filter: 'lowpass', freq: rand(220, 310), q: 0.8,
      gain: 0.19 * v, attack: 0.001, wet: 0.06, pan, colour: 'brown',
    });
    this.noise(0.02, {
      t: t + 0.006, filter: 'bandpass', freq: rand(900, 1500), q: 1.2,
      gain: 0.062 * v, attack: 0.001, wet: 0.05, pan,
    });
    this.tone(rand(78, 96), {
      t, dur: 0.04, gain: 0.09 * v, end: 55, type: 'sine', wet: 0.04, pan,
    });
  }

  grunt(pitch = 1) {
    if (!this.ready) return;
    this.voice(pitch, rand(0.18, 0.24), 0.07);
  }

  hurt() {
    if (!this.ready) return;
    const t = this.now();
    this.voice(rand(0.86, 0.96), 0.28, 0.085, t);
    this.tone(76, { t, dur: 0.17, gain: 0.1, end: 46, type: 'sine', wet: 0.18 });
    this.noise(0.14, {
      t, filter: 'lowpass', freq: 300, q: 0.6, gain: 0.05,
      attack: 0.001, wet: 0.14, colour: 'brown',
    });
  }

  death() {
    if (!this.ready) return;
    const t = this.now();
    this.voice(0.7, 0.42, 0.085, t);
    this.tone(62, { t, dur: 0.65, gain: 0.1, end: 27, type: 'sine', wet: 0.4 });
    // knees give way, then the body lands
    this.noise(0.2, {
      t: t + 0.28, filter: 'lowpass', freq: 240, q: 0.65,
      gain: 0.08, attack: 0.01, wet: 0.2, colour: 'brown',
    });
    this.tone(56, { t: t + 0.4, dur: 0.42, gain: 0.17, end: 28, type: 'sine', wet: 0.3 });
    this.noise(0.26, {
      t: t + 0.4, filter: 'lowpass', freq: 210, q: 0.7,
      gain: 0.1, attack: 0.002, wet: 0.28, colour: 'brown',
    });
    this.noise(0.32, {
      t: t + 0.46, filter: 'bandpass', freq: 900, q: 0.8,
      gain: 0.018, attack: 0.01, wet: 0.2, colour: 'pink',
    });
  }

  /* ============================================================
     STINGERS / UI
     ============================================================ */
  gong() {
    if (!this.ready) return;
    const t = this.now();
    this.braam(2.35, 0.052, t);
    this.tone(58, { t, dur: 0.85, gain: 0.19, end: 28, type: 'sine', wet: 0.5 });
    this.noise(0.55, {
      t, filter: 'lowpass', freq: 520, q: 0.6, gain: 0.045,
      attack: 0.004, wet: 0.5, colour: 'brown',
    });
    this.metal(246, 1.9, 0.022, 0.6, t);
    this.tone(1840 + rand(-80, 80), { t, dur: 1.1, gain: 0.012, end: 1760, type: 'sine', wet: 0.65 });
  }

  victory() {
    if (!this.ready) return;
    const t = this.now();
    const notes = [[146.83, 0, -0.32], [220, 0.14, 0.28], [293.66, 0.28, -0.12], [369.99, 0.42, 0.34], [440, 0.56, 0.02]];
    for (const [f, delay, pan] of notes) {
      const start = t + delay;
      const lp = this.filter('lowpass', 1650, 1.1);
      const g = this.gain(0);
      this.env(g.gain, start, 0.042, 0.42, 2.6);
      for (const detune of [-7, 0, 7]) {
        const o = this.ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = detune;
        o.connect(lp);
        o.start(start);
        o.stop(start + 3.2);
      }
      lp.connect(g);
      this.out(g, 0.62, pan);
    }
    this.tone(73.42, { t, dur: 3.6, gain: 0.09, type: 'sine', attack: 0.3, wet: 0.55 });
    this.noise(2.6, {
      t: t + 0.1, filter: 'highpass', freq: 5200, q: 0.6,
      gain: 0.012, attack: 0.6, wet: 0.7, colour: 'pink',
    });
    this.metal(320, 2.6, 0.012, 0.7, t + 0.3);
  }

  defeat() {
    if (!this.ready) return;
    const t = this.now();
    // A minor pad swallowed by the corridor, with the score dropping out.
    const notes = [[110, 0, -0.28], [130.81, 0.18, 0.22], [164.81, 0.36, -0.08]];
    for (const [f, delay, pan] of notes) {
      const start = t + delay;
      const lp = this.filter('lowpass', 900, 1.2);
      const g = this.gain(0);
      this.env(g.gain, start, 0.032, 0.5, 3.0);
      for (const detune of [-8, 0, 8]) {
        const o = this.ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = detune;
        o.connect(lp);
        o.start(start);
        o.stop(start + 3.8);
      }
      lp.connect(g);
      this.out(g, 0.68, pan);
    }
    this.tone(43.65, { t, dur: 3.6, gain: 0.13, end: 34, type: 'sine', attack: 0.28, wet: 0.55 });
    this.noise(2.8, {
      t, filter: 'lowpass', freq: 380, q: 0.6, gain: 0.035,
      attack: 0.4, wet: 0.7, colour: 'brown',
    });
    this.metal(150, 2.8, 0.01, 0.72, t + 0.35);
  }

  ui() {
    if (!this.ready) return;
    const t = this.now();
    this.tone(980, { t, dur: 0.06, gain: 0.06, end: 760, type: 'sine', wet: 0.05 });
    this.noise(0.018, {
      t, filter: 'highpass', freq: 2600, q: 0.7,
      gain: 0.028, attack: 0.001, wet: 0.04,
    });
  }

  heartbeat() {
    if (!this.ready) return;
    const t = this.now();
    this.tone(52, { t, dur: 0.14, gain: 0.15, end: 36, type: 'sine', wet: 0.06 });
    this.noise(0.06, {
      t, filter: 'lowpass', freq: 120, q: 0.6,
      gain: 0.025, attack: 0.003, wet: 0.04, colour: 'brown',
    });
    this.tone(44, { t: t + 0.18, dur: 0.12, gain: 0.09, end: 32, type: 'sine', wet: 0.05 });
  }

  /* ============================================================
     SCORE
     ============================================================ */
  kick(level = 1) {
    const t = this.now();
    this.tone(64, {
      t, dur: 0.2, gain: 0.16 * level, end: 34,
      type: 'sine', attack: 0.001, wet: 0.06,
    });
    this.noise(0.03, {
      t, filter: 'lowpass', freq: 230, q: 0.8,
      gain: 0.045 * level, attack: 0.001, wet: 0.03, colour: 'brown',
    });
  }

  tom(level = 1) {
    const t = this.now();
    this.tone(104, {
      t, dur: 0.16, gain: 0.08 * level, end: 68,
      type: 'triangle', attack: 0.002, wet: 0.14,
    });
    this.noise(0.05, {
      t, filter: 'bandpass', freq: 340, q: 1.1,
      gain: 0.025 * level, attack: 0.001, wet: 0.12,
    });
  }

  tick(level = 1) {
    const t = this.now();
    const pan = Math.random() < 0.5 ? -0.35 : 0.35;
    this.noise(0.026, {
      t, filter: 'highpass', freq: 5200, q: 0.7,
      gain: 0.015 * level, attack: 0.001, wet: 0.1, pan,
    });
    if (Math.random() < 0.3) {
      this.tone(2200 + Math.random() * 800, {
        t, dur: 0.18, gain: 0.007 * level, end: 2050,
        type: 'sine', wet: 0.18, pan,
      });
    }
  }

  musicTick(s, intensity) {
    const i = clamp(intensity, 0, 1);
    if (s === 0) this.kick(1.05);
    else if (s === 3) this.kick(0.72);
    else if (s === 6) this.kick(0.85);
    if (s === 2 || s === 5) this.tom(0.55 + i * 0.3);
    if (s % 2 === 1) this.tick(0.55 + i * 0.35);
    if (s === 0) {
      const t = this.now();
      const lp = this.filter('lowpass', 210, 1.1);
      const g = this.gain(0);
      this.env(g.gain, t, 0.028 + i * 0.014, 0.01, 0.36);
      const o = this.ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = 55;
      o.connect(lp);
      lp.connect(g);
      this.out(g, 0.1, 0);
      o.start(t);
      o.stop(t + 0.5);
    }
    if (s === 7 && Math.random() < 0.4) {
      this.metal(680 + Math.random() * 420, 0.5, 0.012 + i * 0.006, 0.4, this.now());
    }
  }

  /* ============================================================
     FRAME UPDATE
     ============================================================ */
  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.62, this.ctx.currentTime, 0.05);
  }

  setTension(t) {
    this.tension = clamp(t, 0, 1);
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (this.droneFilter) this.droneFilter.frequency.setTargetAtTime(130 + this.tension * 330, now, 0.5);
    if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.03 + this.tension * 0.05, now, 0.6);
    if (this.airGain) this.airGain.gain.setTargetAtTime(0.028 + this.tension * 0.018, now, 0.7);
  }

  setPlaying(p) {
    this.playing = p;
    if (p) this.beat = 0.12;
  }

  update(dt, intensity = 0) {
    if (!this.ready) return;
    this.intensity = intensity;

    // The room keeps living even between fights.
    this.ambientTimer -= dt;
    if (this.ambientTimer <= 0) {
      this.ambientTimer = rand(6, 11);
      this.drip();
    }
    this.creakTimer -= dt;
    if (this.creakTimer <= 0) {
      this.creakTimer = rand(9, 17);
      this.creak();
    }

    if (!this.playing) return;

    this.beat -= dt;
    if (this.beat <= 0) {
      this.beat = 0.285 - clamp(intensity, 0, 1) * 0.025;
      this.musicStep = (this.musicStep + 1) % 8;
      this.musicTick(this.musicStep, intensity);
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
