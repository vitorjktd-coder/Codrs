/* ============================================================
   Unified input: keyboard, virtual stick, action buttons,
   pointer-orbit. Presses are queued so no input is dropped.
   ============================================================ */
export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = { light: 0, heavy: 0, dodge: 0, focus: 0 };
    // Held action state lets the combat layer auto-chain a light combo while
    // the player keeps the strike button down.
    this.holds = { light: false, heavy: false, dodge: false, focus: false };
    this.blockKey = false;
    this.blockTouch = false;
    this.stickX = 0;
    this.stickY = 0;
    this.orbitDX = 0;
    this.orbitDY = 0;
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.onPause = null;
    this.onMute = null;
    this.anyGesture = null;
    this.dragging = false;
    this.lastPointer = { x: 0, y: 0 };
    this.stickPointer = null;
    this.bind();
  }

  bind() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      this.keys.add(k);
      this.anyGesture?.();
      if (k === 'j' || k === 'z') { this.queue('light'); this.holds.light = true; }
      else if (k === 'k' || k === 'x') { this.queue('heavy'); this.holds.heavy = true; }
      else if (k === 'shift' || k === 'l') this.queue('dodge');
      else if (k === 'f' || k === 'c') this.queue('focus');
      else if (k === 'escape' || k === 'p') this.onPause?.();
      else if (k === 'm') this.onMute?.();
      if (k === ' ') this.blockKey = true;
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      this.keys.delete(k);
      if (k === 'j' || k === 'z') this.holds.light = false;
      else if (k === 'k' || k === 'x') this.holds.heavy = false;
      if (k === ' ') this.blockKey = false;
    });
    window.addEventListener('blur', () => {
      this.keys.clear(); this.blockKey = false; this.blockTouch = false;
      this.stickX = this.stickY = 0;
      for (const action of Object.keys(this.holds)) this.holds[action] = false;
    });

    // pointer orbit on the canvas
    const canvas = document.getElementById('scene');
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this.dragging = true;
      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;
      this.anyGesture?.();
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer.x = e.clientX;
      this.lastPointer.y = e.clientY;
      this.orbitDX += dx;
      this.orbitDY += dy;
    });
    const endDrag = () => { this.dragging = false; };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    this.bindStick();
    this.bindActions();
  }

  bindStick() {
    const zone = document.getElementById('stickZone');
    const knob = document.getElementById('stickKnob');
    if (!zone || !knob) return;
    const maxR = 40;
    const setFromEvent = (e) => {
      const r = zone.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > maxR) { dx = dx / len * maxR; dy = dy / len * maxR; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.stickX = dx / maxR;
      this.stickY = -dy / maxR;
    };
    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.stickPointer = e.pointerId;
      this.capturePointer(zone, e.pointerId);
      setFromEvent(e);
      this.anyGesture?.();
    });
    zone.addEventListener('pointermove', (e) => {
      if (this.stickPointer !== e.pointerId) return;
      e.preventDefault();
      setFromEvent(e);
    });
    const release = (e) => {
      if (this.stickPointer !== e.pointerId) return;
      this.stickPointer = null;
      this.stickX = this.stickY = 0;
      knob.style.transform = '';
    };
    zone.addEventListener('pointerup', release);
    zone.addEventListener('pointercancel', release);
  }

  bindActions() {
    document.querySelectorAll('.act').forEach((btn) => {
      const action = btn.dataset.action;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.anyGesture?.();
        btn.classList.add('press');
        if (action === 'block') this.blockTouch = true;
        else this.queue(action);
        if (action in this.holds) this.holds[action] = true;
        this.capturePointer(btn, e.pointerId);
      });
      const up = (e) => {
        e.preventDefault();
        btn.classList.remove('press');
        if (action === 'block') this.blockTouch = false;
        if (action in this.holds) this.holds[action] = false;
      };
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', (e) => { if (e.buttons === 0) up(e); });
    });
  }

  capturePointer(el, pointerId) {
    try {
      el.setPointerCapture?.(pointerId);
    } catch {
      // Synthetic pointers and some browsers reject capture; the control
      // still works without it.
    }
  }

  // Drops held keys, stick deflection and buffered presses. Called when a run
  // starts, pauses, resumes or quits so no stale attack fires later.
  reset() {
    this.keys.clear();
    this.blockKey = false;
    this.blockTouch = false;
    this.stickX = 0;
    this.stickY = 0;
    this.stickPointer = null;
    this.orbitDX = 0;
    this.orbitDY = 0;
    this.dragging = false;
    for (const action of Object.keys(this.pressed)) this.pressed[action] = 0;
    for (const action of Object.keys(this.holds)) this.holds[action] = false;
    const knob = document.getElementById('stickKnob');
    if (knob) knob.style.transform = '';
    document.querySelectorAll('.act.press').forEach((btn) => btn.classList.remove('press'));
  }

  queue(action) {
    this.pressed[action] = Math.min(2, (this.pressed[action] || 0) + 1);
  }

  consume(action) {
    if (this.pressed[action] > 0) { this.pressed[action]--; return true; }
    return false;
  }

  isHeld(action) {
    return !!this.holds[action];
  }

  get blocking() { return this.blockKey || this.blockTouch; }

  getMove(out = { x: 0, y: 0 }) {
    let x = (this.keys.has('d') || this.keys.has('arrowright') ? 1 : 0) - (this.keys.has('a') || this.keys.has('arrowleft') ? 1 : 0);
    let y = (this.keys.has('w') || this.keys.has('arrowup') ? 1 : 0) - (this.keys.has('s') || this.keys.has('arrowdown') ? 1 : 0);
    x += this.stickX;
    y += this.stickY;
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    out.x = x; out.y = y;
    return out;
  }

  takeOrbit() {
    const r = { dx: this.orbitDX, dy: this.orbitDY };
    this.orbitDX = 0; this.orbitDY = 0;
    return r;
  }
}
