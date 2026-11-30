/**
 * Fully procedural audio: no external assets.
 * WebAudio graph with a small plate reverb, industrial ambience and a
 * sparse percussive score that tightens as the waves escalate.
 */
export class AudioEngine {
  constructor() {
    this.ctx = null
    this.ready = false
    this.muted = false
    this.master = null
    this.musicGain = null
    this.ambientGain = null
    this.intensity = 0
    this.step = 0
    this.nextNote = 0
    this.timer = null
    this.reverb = null
    this.wet = null
    this.noiseBuf = null
    this._musicOn = false
    this.lastStepTime = 0
  }

  async init() {
    if (this.ready) return
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    try {
      this.ctx = new Ctx()
      await this.ctx.resume()
    } catch (e) { return }

    const ctx = this.ctx
    this.master = ctx.createGain()
    this.master.gain.value = this.muted ? 0 : 0.82
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -14
    comp.knee.value = 18
    comp.ratio.value = 5
    comp.attack.value = 0.004
    comp.release.value = 0.22
    this.master.connect(comp)
    comp.connect(ctx.destination)

    // reverb
    this.reverb = ctx.createConvolver()
    this.reverb.buffer = this._impulse(1.6, 2.4)
    this.wet = ctx.createGain()
    this.wet.gain.value = 0.28
    this.reverb.connect(this.wet)
    this.wet.connect(this.master)

    this.noiseBuf = this._noiseBuffer(2.0)

    this.ambientGain = ctx.createGain()
    this.ambientGain.gain.value = 0.5
    this.ambientGain.connect(this.master)
    this.musicGain = ctx.createGain()
    this.musicGain.gain.value = 0.0
    this.musicGain.connect(this.master)
    const musicSend = ctx.createGain()
    musicSend.gain.value = 0.35
    this.musicGain.connect(musicSend)
    musicSend.connect(this.reverb)

    this._buildAmbient()
    this.ready = true
    this._startScheduler()
  }

  _noiseBuffer(seconds) {
    const ctx = this.ctx
    const len = Math.floor(ctx.sampleRate * seconds)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1
      last = last * 0.94 + white * 0.06
      d[i] = white * 0.55 + last * 2.2
    }
    return buf
  }

  _impulse(seconds, decay) {
    const ctx = this.ctx
    const rate = ctx.sampleRate
    const len = Math.floor(rate * seconds)
    const buf = ctx.createBuffer(2, len, rate)
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c)
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * 0.7
      }
    }
    return buf
  }

  _buildAmbient() {
    const ctx = this.ctx
    // low room rumble
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuf
    src.loop = true
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 150
    lp.Q.value = 0.6
    const g = ctx.createGain()
    g.gain.value = 0.12
    src.connect(lp); lp.connect(g); g.connect(this.ambientGain)
    src.start()

    // fluorescent hum
    const hum = ctx.createOscillator()
    hum.type = 'sawtooth'
    hum.frequency.value = 120
    const humF = ctx.createBiquadFilter()
    humF.type = 'lowpass'
    humF.frequency.value = 420
    const humG = ctx.createGain()
    humG.gain.value = 0.012
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.37
    const lfoG = ctx.createGain()
    lfoG.gain.value = 0.006
    lfo.connect(lfoG); lfoG.connect(humG.gain)
    hum.connect(humF); humF.connect(humG); humG.connect(this.ambientGain)
    hum.start(); lfo.start()

    // sub drone
    const sub = ctx.createOscillator()
    sub.type = 'sine'
    sub.frequency.value = 42
    const subG = ctx.createGain()
    subG.gain.value = 0.035
    sub.connect(subG); subG.connect(this.ambientGain)
    sub.start()

    this._ambientDrips()
  }

  _ambientDrips() {
    if (!this.ready) return
    const delay = 4500 + Math.random() * 9000
    setTimeout(() => {
      if (this.ready) {
        this._drip()
        this._ambientDrips()
      }
    }, delay)
  }

  _drip() {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const pan = Math.random() * 1.6 - 0.8
    const f = 900 + Math.random() * 900
    this._osc('sine', f, f * 0.6, 0.09, 0.035, pan, { reverb: 0.6 })
    this._noise(0.05, 'bandpass', 2200, 8, 0.02, pan, { reverb: 0.4 })
  }

  /* ------------------------------------------------------------------ */
  /* SYNTH HELPERS                                                       */
  /* ------------------------------------------------------------------ */

  _panner(pan = 0) {
    const p = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null
    if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(this.master) }
    return p
  }

  _osc(type, f0, f1, dur, gain, pan = 0, { reverb = 0.2, filter = null, filterFreq = 800 } = {}) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(Math.max(20, f0), t)
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), t + 0.006)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    let node = osc
    if (filter) {
      const fl = ctx.createBiquadFilter()
      fl.type = filter
      fl.frequency.value = filterFreq
      node.connect(fl)
      node = fl
    }
    node.connect(g)
    const p = this._panner(pan)
    if (p) g.connect(p); else g.connect(this.master)
    if (reverb > 0) {
      const send = ctx.createGain()
      send.gain.value = reverb
      g.connect(send); send.connect(this.reverb)
    }
    osc.start(t)
    osc.stop(t + dur + 0.02)
  }

  _noise(dur, type, freq, q, gain, pan = 0, { reverb = 0.15, sweepTo = null, attack = 0.004 } = {}) {
    if (!this.ready) return
    const ctx = this.ctx
    const t = ctx.currentTime
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuf
    src.playbackRate.value = 1
    const fl = ctx.createBiquadFilter()
    fl.type = type
    fl.frequency.setValueAtTime(freq, t)
    if (sweepTo) fl.frequency.exponentialRampToValueAtTime(Math.max(30, sweepTo), t + dur)
    fl.Q.value = q
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(fl); fl.connect(g)
    const p = this._panner(pan)
    if (p) g.connect(p); else g.connect(this.master)
    if (reverb > 0) {
      const send = ctx.createGain()
      send.gain.value = reverb
      g.connect(send); send.connect(this.reverb)
    }
    src.start(t, Math.random() * 1.5)
    src.stop(t + dur + 0.02)
  }

  /* ------------------------------------------------------------------ */
  /* SFX                                                                 */
  /* ------------------------------------------------------------------ */

  sfx(name, opts = {}) {
    if (!this.ready || this.muted) return
    const pan = opts.pan || 0
    const power = opts.power || 1
    switch (name) {
      case 'punch':
        this._osc('sine', 135, 48, 0.11, 0.34 * power, pan, { reverb: 0.1 })
        this._noise(0.07, 'bandpass', 780, 1.2, 0.28 * power, pan, { reverb: 0.05 })
        this._noise(0.03, 'highpass', 2600, 0.7, 0.1 * power, pan, { reverb: 0.05 })
        break
      case 'heavy':
        this._osc('sine', 110, 34, 0.2, 0.5 * power, pan, { reverb: 0.22 })
        this._noise(0.14, 'lowpass', 900, 0.8, 0.35 * power, pan, { reverb: 0.2 })
        this._noise(0.05, 'highpass', 3200, 0.8, 0.12 * power, pan, { reverb: 0.15 })
        this._osc('triangle', 320, 180, 0.18, 0.08, pan, { reverb: 0.4 })
        break
      case 'whoosh':
        this._noise(0.22, 'bandpass', 260, 1.8, 0.18, pan, { reverb: 0.1, sweepTo: 1600 })
        break
      case 'blade':
        this._noise(0.24, 'highpass', 1500, 1.2, 0.18, pan, { reverb: 0.2, sweepTo: 4200 })
        this._osc('triangle', 1400, 2600, 0.12, 0.035, pan, { reverb: 0.3 })
        break
      case 'parry':
        this._osc('triangle', 2100, 2050, 0.28, 0.13, pan, { reverb: 0.6 })
        this._osc('sine', 3150, 3000, 0.22, 0.06, pan, { reverb: 0.5 })
        this._noise(0.08, 'highpass', 5000, 0.8, 0.12, pan, { reverb: 0.4 })
        break
      case 'block':
        this._osc('square', 240, 160, 0.08, 0.07, pan, { reverb: 0.1 })
        this._noise(0.06, 'bandpass', 1200, 2, 0.1, pan, { reverb: 0.1 })
        break
      case 'step':
        this._noise(0.055, 'lowpass', 320, 0.8, 0.055, pan, { reverb: 0.02 })
        this._osc('sine', 90, 55, 0.05, 0.05, pan, { reverb: 0.02 })
        break
      case 'hurt':
        this._osc('sine', 180, 70, 0.22, 0.3, pan, { reverb: 0.2 })
        this._noise(0.16, 'lowpass', 700, 1, 0.24, pan, { reverb: 0.2 })
        break
      case 'death':
        this._osc('sine', 90, 38, 0.5, 0.3, pan, { reverb: 0.35 })
        this._noise(0.4, 'lowpass', 500, 0.7, 0.22, pan, { reverb: 0.4 })
        this._noise(0.2, 'highpass', 2000, 0.5, 0.05, pan, { reverb: 0.3 })
        break
      case 'slam':
        this._osc('sine', 64, 28, 0.55, 0.5, pan, { reverb: 0.5 })
        this._noise(0.35, 'lowpass', 420, 0.9, 0.4, pan, { reverb: 0.5 })
        this._noise(0.12, 'highpass', 2800, 0.8, 0.1, pan, { reverb: 0.4 })
        break
      case 'flicker':
        this._noise(0.05, 'bandpass', 3400, 4, 0.05, pan, { reverb: 0.1 })
        this._osc('square', 120, 118, 0.06, 0.012, pan, { reverb: 0.05 })
        break
      case 'special':
        this._noise(0.55, 'bandpass', 200, 1.6, 0.16, pan, { reverb: 0.4, sweepTo: 4200, attack: 0.3 })
        this._osc('sine', 55, 130, 0.4, 0.2, pan, { reverb: 0.4 })
        setTimeout(() => {
          if (!this.ready) return
          this._osc('sine', 120, 30, 0.8, 0.5, pan, { reverb: 0.6 })
          this._noise(0.5, 'lowpass', 1400, 0.7, 0.3, pan, { reverb: 0.6, sweepTo: 120 })
          this._osc('triangle', 520, 90, 0.7, 0.1, pan, { reverb: 0.7 })
        }, 380)
        break
      case 'execute':
        this._osc('sine', 80, 26, 0.8, 0.5, pan, { reverb: 0.6 })
        this._noise(0.3, 'lowpass', 800, 0.8, 0.3, pan, { reverb: 0.4 })
        this._noise(0.5, 'highpass', 1800, 0.6, 0.05, pan, { reverb: 0.6, sweepTo: 500 })
        break
      case 'ui':
        this._osc('triangle', 880, 660, 0.06, 0.05, pan, { reverb: 0.1 })
        break
      case 'uiBig':
        this._osc('triangle', 440, 220, 0.2, 0.08, pan, { reverb: 0.3 })
        this._noise(0.2, 'bandpass', 900, 1, 0.04, pan, { reverb: 0.3 })
        break
      case 'wave':
        this._osc('sine', 48, 36, 1.1, 0.32, pan, { reverb: 0.5 })
        this._noise(0.9, 'lowpass', 260, 0.8, 0.18, pan, { reverb: 0.5 })
        break
      case 'win':
        this._osc('triangle', 330, 660, 1.2, 0.1, pan, { reverb: 0.7 })
        this._osc('sine', 220, 440, 1.4, 0.08, pan, { reverb: 0.7 })
        break
      case 'lose':
        this._osc('sine', 110, 40, 1.8, 0.25, pan, { reverb: 0.6 })
        this._noise(1.2, 'lowpass', 300, 0.7, 0.12, pan, { reverb: 0.5 })
        break
      default:
        break
    }
  }

  /* ------------------------------------------------------------------ */
  /* MUSIC                                                               */
  /* ------------------------------------------------------------------ */

  _startScheduler() {
    if (this.timer) return
    this.nextNote = this.ctx.currentTime + 0.2
    this.timer = setInterval(() => {
      if (!this.ready) return
      const lookahead = this.ctx.currentTime + 0.18
      while (this.nextNote < lookahead) {
        this._scheduleStep(this.nextNote)
        this.nextNote += 0.1875 // 80 BPM eighth notes
      }
    }, 60)
  }

  _scheduleStep(t) {
    if (!this._musicOn || this.muted) { this.step++; return }
    const s = this.step % 16
    const intensity = this.intensity
    const ctx = this.ctx
    const bar = Math.floor(this.step / 16)

    const kick = (gain) => {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(58, t)
      o.frequency.exponentialRampToValueAtTime(28, t + 0.16)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(gain, t + 0.005)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
      o.connect(g); g.connect(this.musicGain)
      o.start(t); o.stop(t + 0.25)
    }

    const tick = (gain, freq = 3200) => {
      const src = ctx.createBufferSource()
      src.buffer = this.noiseBuf
      const f = ctx.createBiquadFilter()
      f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 5
      const g = ctx.createGain()
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
      src.connect(f); f.connect(g); g.connect(this.musicGain)
      const send = ctx.createGain(); send.gain.value = 0.3
      g.connect(send); send.connect(this.reverb)
      src.start(t, Math.random()); src.stop(t + 0.08)
    }

    const taiko = (gain) => {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(95, t)
      o.frequency.exponentialRampToValueAtTime(42, t + 0.3)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(gain, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
      o.connect(g); g.connect(this.musicGain)
      const send = ctx.createGain(); send.gain.value = 0.5
      g.connect(send); send.connect(this.reverb)
      o.start(t); o.stop(t + 0.5)
    }

    // sparse pulse
    if (s === 0) { kick(0.26 + intensity * 0.08); taiko(0.16 + intensity * 0.1) }
    if (s === 3) kick(0.14)
    if (s === 6) kick(0.18)
    if (s === 8) taiko(0.1 + intensity * 0.06)
    if (s === 10) kick(0.12)
    if (s === 13) kick(0.16)
    if (s === 4 || s === 12) tick(0.035 + intensity * 0.02, 2600)
    if (intensity > 0.35 && (s === 2 || s === 7 || s === 11 || s === 15)) tick(0.025 + intensity * 0.02, 4200)
    if (intensity > 0.6 && s % 2 === 1) tick(0.012 + intensity * 0.012, 6200)

    // low bass motif every two bars
    if (s === 0) {
      const notes = [41.2, 43.65, 38.89, 36.71]
      const f = notes[bar % 4]
      const o = ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = f
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'; lp.frequency.value = 180; lp.Q.value = 3
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.045 + intensity * 0.03, t + 0.08)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6)
      o.connect(lp); lp.connect(g); g.connect(this.musicGain)
      o.start(t); o.stop(t + 1.7)
    }

    this.step++
  }

  startMusic() {
    if (!this.ready) return
    this._musicOn = true
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime)
    this.musicGain.gain.setTargetAtTime(0.55, this.ctx.currentTime, 1.5)
  }

  stopMusic() {
    if (!this.ready) return
    this._musicOn = false
    this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.8)
  }

  setIntensity(v) {
    this.intensity = Math.max(0, Math.min(1, v))
    if (this.ready && this._musicOn) {
      this.musicGain.gain.setTargetAtTime(0.4 + this.intensity * 0.35, this.ctx.currentTime, 2)
    }
  }

  setMuted(m) {
    this.muted = m
    if (!this.ready) return
    this.master.gain.setTargetAtTime(m ? 0 : 0.82, this.ctx.currentTime, 0.1)
  }

  toggleMuted() {
    this.setMuted(!this.muted)
    return this.muted
  }
}
