import { clamp } from './lib.js'

const KEY_ACTIONS = {
  KeyJ: 'light', KeyZ: 'light',
  KeyK: 'heavy', KeyX: 'heavy',
  KeyL: 'block', KeyC: 'block',
  Space: 'dodge', ShiftLeft: 'dodge',
  KeyQ: 'special',
  KeyF: 'execute', KeyE: 'execute',
  Escape: 'pause', KeyP: 'pause',
}

export class Input {
  constructor() {
    this.keys = new Set()
    this.pressed = new Set()
    this.blockHeld = false
    this.move = { x: 0, y: 0 }
    this.touchMove = { x: 0, y: 0 }
    this.isTouch = (('ontouchstart' in window) || navigator.maxTouchPoints > 0) && window.innerWidth < 1200
    if (new URLSearchParams(location.search).get('touch') === '1') this.isTouch = true
    this.enabled = false
    this.stickId = null
    this.stickOrigin = { x: 0, y: 0 }
    this.stickRadius = 48
    this._bindKeyboard()
    this._bindTouch()
    if (this.isTouch) document.body.classList.add('touch')
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault()
      if (e.repeat) return
      this.keys.add(e.code)
      const act = KEY_ACTIONS[e.code]
      if (act) this.pressed.add(act)
      if (e.code === 'Enter' && !this.enabled) this.pressed.add('confirm')
    }, { passive: false })
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code)
    })
    window.addEventListener('blur', () => {
      this.keys.clear()
      this.blockHeld = false
    })
  }

  _bindTouch() {
    const zone = document.getElementById('stick-zone')
    const knob = document.getElementById('stick-knob')
    if (zone && knob) {
      const setKnob = (dx, dy) => {
        knob.style.transform = `translate(${dx}px, ${dy}px)`
      }
      zone.addEventListener('pointerdown', (e) => {
        if (this.stickId !== null) return
        this.stickId = e.pointerId
        zone.setPointerCapture?.(e.pointerId)
        const rect = zone.getBoundingClientRect()
        this.stickOrigin.x = rect.left + rect.width / 2
        this.stickOrigin.y = rect.top + rect.height / 2
        this._updateStick(e.clientX, e.clientY, setKnob)
      })
      zone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.stickId) return
        this._updateStick(e.clientX, e.clientY, setKnob)
      })
      const end = (e) => {
        if (e.pointerId !== this.stickId) return
        this.stickId = null
        this.touchMove.x = 0
        this.touchMove.y = 0
        setKnob(0, 0)
      }
      zone.addEventListener('pointerup', end)
      zone.addEventListener('pointercancel', end)
      zone.addEventListener('lostpointercapture', end)
      this._setKnob = setKnob
    }

    document.querySelectorAll('.tbtn').forEach((btn) => {
      const act = btn.dataset.act
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault()
        btn.setPointerCapture?.(e.pointerId)
        btn.classList.add('pressed')
        if (act === 'block') {
          this.blockHeld = true
          this._touchBlock = true
        } else {
          this.pressed.add(act)
        }
      })
      const up = (e) => {
        btn.classList.remove('pressed')
        if (act === 'block') {
          this.blockHeld = false
          this._touchBlock = false
        }
      }
      btn.addEventListener('pointerup', up)
      btn.addEventListener('pointercancel', up)
      btn.addEventListener('lostpointercapture', up)
    })
  }

  _updateStick(cx, cy, setKnob) {
    let dx = cx - this.stickOrigin.x
    let dy = cy - this.stickOrigin.y
    const len = Math.hypot(dx, dy)
    if (len > this.stickRadius) {
      dx = (dx / len) * this.stickRadius
      dy = (dy / len) * this.stickRadius
    }
    setKnob(dx, dy)
    this.touchMove.x = dx / this.stickRadius
    this.touchMove.y = -dy / this.stickRadius
  }

  update() {
    let kx = 0, ky = 0
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) ky += 1
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) ky -= 1
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) kx += 1
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) kx -= 1
    const kl = Math.hypot(kx, ky)
    if (kl > 1) { kx /= kl; ky /= kl }
    const tl = Math.hypot(this.touchMove.x, this.touchMove.y)
    if (tl > 0.12) {
      this.move.x = this.touchMove.x
      this.move.y = this.touchMove.y
    } else {
      this.move.x = kx
      this.move.y = ky
    }
    const keyBlock = this.keys.has('KeyL') || this.keys.has('KeyC')
    this.blockHeld = keyBlock || !!this._touchBlock
    return this.move
  }

  get block() { return this.blockHeld }

  consume(name) {
    if (this.pressed.has(name)) {
      this.pressed.delete(name)
      return true
    }
    return false
  }

  endFrame() {
    this.pressed.clear()
  }

  clear() {
    this.pressed.clear()
    this.keys.clear()
    this.blockHeld = false
    this.touchMove.x = 0
    this.touchMove.y = 0
    this._setKnob?.(0, 0)
  }
}
