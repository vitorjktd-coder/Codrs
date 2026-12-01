import { clamp } from './util.js';

export class HUD {
  constructor() {
    this.el = {
      hud: document.getElementById('hud'),
      objective: document.getElementById('objective-text'),
      pips: Array.from(document.querySelectorAll('#pips .pip')),
      compass: document.getElementById('compass'),
      compassTarget: document.getElementById('compass-target'),
      compassDist: document.getElementById('compass-dist'),
      compassLabels: Array.from(document.querySelectorAll('.compass-labels span')),
      speed: document.getElementById('speed'),
      gear: document.getElementById('gear'),
      healthFill: document.getElementById('health-fill'),
      healthNum: document.getElementById('health-num'),
      vitals: document.getElementById('vitals'),
      radioLog: document.getElementById('radio-log'),
      radioSpeaker: document.getElementById('radio-speaker'),
      radioText: document.getElementById('radio-text'),
      toast: document.getElementById('toast'),
      hint: document.getElementById('hint'),
      damage: document.getElementById('damage-overlay'),
      fear: document.getElementById('fear-overlay'),
      static: document.getElementById('static-overlay'),
      title: document.getElementById('title-screen'),
      pause: document.getElementById('pause-screen'),
      end: document.getElementById('end-screen'),
      endKicker: document.getElementById('end-kicker'),
      endTitle: document.getElementById('end-title'),
      endText: document.getElementById('end-text'),
      statTime: document.getElementById('stat-time'),
      statShards: document.getElementById('stat-shards'),
      statDistance: document.getElementById('stat-distance'),
      statHull: document.getElementById('stat-hull')
    };
    this.queue = [];
    this.current = null;
    this.emptyTimer = 0;
    this.damage = 0;
    this.fearLevel = 0;
    this.toastTimer = 0;
    this.staticFlash = 0;
    this.hintTimer = 16;
    this.hintFaded = false;
    this._lastObjective = '';
  }

  show() {
    this.el.hud.classList.remove('hidden');
    this.el.hud.classList.add('visible');
  }

  hideHUD() {
    this.el.hud.classList.add('hidden');
  }

  hideTitle() {
    this.el.title.classList.add('hidden');
  }

  setObjective(text, collected, total) {
    if (text !== this._lastObjective) {
      this.el.objective.textContent = text;
      this._lastObjective = text;
    }
    this.el.pips.forEach((p, i) => {
      p.classList.toggle('done', i < collected);
      p.classList.toggle('next', i === collected);
    });
  }

  updateCompass(angle, distance, isRift, heading = 0) {
    const norm = ((angle + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    const left = clamp(50 + (norm / Math.PI) * 48, 2, 98);
    this.el.compassTarget.style.left = `${left}%`;
    this.el.compassDist.textContent = distance < 1000
      ? `${Math.max(0, Math.round(distance))} M ${isRift ? '· RIFT' : '· SIGNAL'}`
      : '—';
    this.el.compass.classList.toggle('target-rift', !!isRift);

    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const toLabel = (yaw) => {
      const bearing = -yaw;
      const idx = Math.round(((bearing % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI / 4)) % 8;
      return dirs[idx];
    };
    this.el.compassLabels[0].textContent = toLabel(heading + Math.PI / 2);
    this.el.compassLabels[1].textContent = toLabel(heading);
    this.el.compassLabels[2].textContent = toLabel(heading - Math.PI / 2);
  }

  setSpeed(kmh, reverse, offRoad) {
    this.el.speed.textContent = String(Math.round(kmh)).padStart(3, '0');
    this.el.gear.textContent = reverse ? '4WD · REVERSE' : offRoad ? '4WD · DEEP SNOW' : '4WD · DRIVE';
  }

  setHealth(value) {
    const v = clamp(value, 0, 100);
    this.el.healthFill.style.width = `${v}%`;
    this.el.healthNum.textContent = `${Math.round(v)}%`;
    this.el.vitals.classList.toggle('low', v <= 35);
  }

  radio(text, opts = {}) {
    this.queue.push({
      text,
      speaker: opts.speaker || 'RADIO',
      freq: opts.freq || '89.7',
      unknown: !!opts.unknown,
      hold: opts.hold || 4.2
    });
  }

  toast(text, duration = 2.6) {
    this.el.toast.textContent = text;
    this.el.toast.classList.add('visible');
    this.toastTimer = duration;
  }

  flashDamage(strength = 0.7) {
    this.damage = clamp(Math.max(this.damage, strength), 0, 1);
    this.staticFlash = Math.max(this.staticFlash, 0.6);
    this.el.damage.style.opacity = String(this.damage * 0.95);
  }

  setFear(value) {
    this.fearLevel = clamp(value, 0, 1);
    this.el.fear.style.opacity = String(this.fearLevel * 0.72);
  }

  flashStatic(strength = 0.4) {
    this.staticFlash = Math.max(this.staticFlash, strength);
  }

  showEnd(win, stats) {
    this.hideHUD();
    this.el.end.classList.remove('hidden');
    this.el.end.classList.toggle('win', !!win);
    this.el.endKicker.textContent = win ? 'SIGNAL RESTORED' : 'SIGNAL TERMINATED';
    this.el.endTitle.innerHTML = win ? 'YOU CROSSED<br />OVER' : 'THE FOREST<br />KEPT YOU';
    this.el.endText.textContent = win
      ? 'The rift closes behind you. Somewhere in the pines, the radio is still playing your song.'
      : 'Your headlights went out somewhere between the pines. The radio kept playing.';
    this.el.statTime.textContent = stats.time;
    this.el.statShards.textContent = `${stats.shards} / 3`;
    this.el.statDistance.textContent = `${stats.distance.toFixed(1)} km`;
    this.el.statHull.textContent = `${Math.max(0, Math.round(stats.hull))}%`;
  }

  hideEnd() {
    this.el.end.classList.add('hidden');
  }

  showPause(show) {
    this.el.pause.classList.toggle('hidden', !show);
  }

  update(dt) {
    // typewriter radio
    if (!this.current && this.queue.length) {
      const msg = this.queue.shift();
      this.current = { ...msg, shown: 0, holdTimer: 0, done: false };
      this.el.radioSpeaker.innerHTML = msg.unknown
        ? '<i class="pulse-dot"></i> UNKNOWN SIGNAL <span>??.?</span>'
        : `<i class="pulse-dot"></i> ${msg.speaker} <span>${msg.freq}</span>`;
      this.el.radioLog.classList.add('visible');
      this.el.radioLog.classList.toggle('unknown', msg.unknown);
    }
    if (this.current) {
      const c = this.current;
      if (!c.done) {
        c.shown += dt * 44;
        const n = Math.floor(c.shown);
        this.el.radioText.textContent = c.text.slice(0, n);
        if (n >= c.text.length) {
          c.done = true;
          c.holdTimer = c.hold + c.text.length * 0.022;
        }
      } else {
        c.holdTimer -= dt;
        if (c.holdTimer <= 0) {
          this.current = null;
          this.el.radioText.textContent = '';
          this.el.radioLog.classList.remove('visible');
          this.emptyTimer = this.queue.length ? 0.25 : 1.4;
        }
      }
    } else if (this.emptyTimer > 0) {
      this.emptyTimer -= dt;
    }

    if (this.damage > 0) {
      this.damage = Math.max(0, this.damage - dt * 1.5);
      this.el.damage.style.opacity = String(this.damage * 0.95);
    }
    this.staticFlash = Math.max(0, this.staticFlash - dt * 1.2);
    this.el.static.style.opacity = String(0.5 + this.staticFlash * 0.9);

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.el.toast.classList.remove('visible');
    }

    if (!this.hintFaded && this.hintTimer > 0) {
      this.hintTimer -= dt;
      if (this.hintTimer <= 0) {
        this.el.hint.classList.add('hidden');
        this.hintFaded = true;
      }
    }
  }
}
