import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export { THREE, mergeGeometries }

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const invLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1)
export const smoothstep = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }
export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3)
export const easeInCubic = (t) => Math.pow(clamp(t, 0, 1), 3)
export const easeOutQuint = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 5)
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt))
export const TAU = Math.PI * 2
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a)
export const randInt = (a, b) => Math.floor(rand(a, b + 1))
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
export const chance = (p) => Math.random() < p

export function seeded(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function angleDelta(a, b) {
  let d = (b - a) % TAU
  if (d > Math.PI) d -= TAU
  if (d < -Math.PI) d += TAU
  return d
}

export function dampAngle(a, b, lambda, dt) {
  return a + angleDelta(a, b) * (1 - Math.exp(-lambda * dt))
}

export function moveToward(obj, target, speed, dt) {
  const dx = target.x - obj.position.x
  const dz = target.z - obj.position.z
  const d = Math.hypot(dx, dz)
  if (d < 1e-4) return 0
  const step = Math.min(d, speed * dt)
  obj.position.x += (dx / d) * step
  obj.position.z += (dz / d) * step
  return d
}

export function formatScore(n) {
  return Math.max(0, Math.round(n)).toString().padStart(6, '0')
}

/* ------------------------------------------------------------------ */
/* CANVAS TEXTURES                                                     */
/* ------------------------------------------------------------------ */

function canvas2d(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

function finishTexture(canvas, { repeat = [1, 1], srgb = true } = {}) {
  const t = new THREE.CanvasTexture(canvas)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat[0], repeat[1])
  t.anisotropy = 4
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.needsUpdate = true
  return t
}

function grain(ctx, w, h, amount = 0.06, rng = Math.random) {
  const img = ctx.getImageData(0, 0, w, h)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    const n = (rng() - 0.5) * 255 * amount
    d[i] += n; d[i + 1] += n; d[i + 2] += n
  }
  ctx.putImageData(img, 0, 0)
}

function blotch(ctx, x, y, r, color, alpha = 1, rng = Math.random) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.beginPath()
  const steps = 12
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TAU
    const rr = r * (0.62 + rng() * 0.55)
    const px = x + Math.cos(a) * rr
    const py = y + Math.sin(a) * rr * 0.75
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function makeFloorTexture() {
  const rng = seeded(7712)
  const [c, ctx] = canvas2d(1024, 1024)
  ctx.fillStyle = '#232726'
  ctx.fillRect(0, 0, 1024, 1024)

  // 4 x 4 large tiles, each split into a 2x2 grid of smaller tiles
  const tile = 256
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const shade = 0.8 + rng() * 0.35
      const r = Math.round(38 * shade), g = Math.round(43 * shade), b = Math.round(41 * shade)
      ctx.fillStyle = `rgb(${r},${g},${b})`
      ctx.fillRect(tx * tile, ty * tile, tile, tile)
      // mottling
      for (let i = 0; i < 40; i++) {
        blotch(ctx, tx * tile + rng() * tile, ty * tile + rng() * tile, 8 + rng() * 45,
          rng() > 0.5 ? 'rgba(12,16,15,.18)' : 'rgba(120,124,108,.06)', 0.7, rng)
      }
      // scuffs
      ctx.strokeStyle = 'rgba(8,10,10,.25)'
      ctx.lineWidth = 1 + rng() * 2
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        const sx = tx * tile + rng() * tile
        const sy = ty * tile + rng() * tile
        ctx.moveTo(sx, sy)
        ctx.lineTo(sx + (rng() - 0.5) * 80, sy + (rng() - 0.5) * 30)
        ctx.stroke()
      }
    }
  }
  // grout lines
  ctx.strokeStyle = 'rgba(5,7,7,.9)'
  for (let i = 0; i <= 4; i++) {
    ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(i * tile, 0); ctx.lineTo(i * tile, 1024); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, i * tile); ctx.lineTo(1024, i * tile); ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(80,82,72,.12)'
  for (let i = 0; i <= 8; i++) {
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, 1024); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(1024, i * 128); ctx.stroke()
  }
  // cracks
  ctx.strokeStyle = 'rgba(4,5,5,.6)'
  for (let k = 0; k < 7; k++) {
    let x = rng() * 1024, y = rng() * 1024
    ctx.lineWidth = 1 + rng()
    ctx.beginPath(); ctx.moveTo(x, y)
    for (let i = 0; i < 8; i++) {
      x += (rng() - 0.5) * 60; y += (rng() - 0.5) * 60
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  // large stains and damp patches
  for (let i = 0; i < 26; i++) {
    blotch(ctx, rng() * 1024, rng() * 1024, 20 + rng() * 130, 'rgba(6,10,9,.2)', 0.7, rng)
  }
  for (let i = 0; i < 8; i++) {
    blotch(ctx, rng() * 1024, rng() * 1024, 40 + rng() * 100, 'rgba(70,64,42,.07)', 0.6, rng)
  }
  // dragged dirt streaks
  ctx.globalAlpha = 0.1
  for (let i = 0; i < 18; i++) {
    const x = rng() * 1024, y = rng() * 1024
    const g = ctx.createLinearGradient(x, y, x + (rng() - 0.5) * 200, y + 200)
    g.addColorStop(0, 'rgba(0,0,0,.5)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - 20, y, 40 + rng() * 30, 200)
  }
  ctx.globalAlpha = 1
  grain(ctx, 1024, 1024, 0.08, rng)
  return finishTexture(c, { repeat: [2, 14] })
}

export function makeWallTexture() {
  const rng = seeded(9931)
  const [c, ctx] = canvas2d(1024, 512)
  const base = ctx.createLinearGradient(0, 0, 0, 512)
  base.addColorStop(0, '#4a4b41')
  base.addColorStop(0.55, '#3c3f38')
  base.addColorStop(1, '#232621')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 1024, 512)

  // subtle vertical panels
  ctx.globalAlpha = 0.14
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? '#000' : '#fff'
    ctx.fillRect(i * 102, 0, 2, 512)
  }
  ctx.globalAlpha = 1

  // peeling paint patches
  for (let i = 0; i < 22; i++) {
    const x = rng() * 1024, y = rng() * 420, w = 20 + rng() * 130, h = 15 + rng() * 90
    ctx.save()
    ctx.beginPath()
    const pts = 9
    for (let p = 0; p < pts; p++) {
      const a = (p / pts) * TAU
      const px = x + Math.cos(a) * w * 0.5 * (0.6 + rng() * 0.6)
      const py = y + Math.sin(a) * h * 0.5 * (0.6 + rng() * 0.6)
      if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.fillStyle = rng() > 0.45 ? 'rgba(26,28,24,.55)' : 'rgba(92,92,78,.35)'
    ctx.fill()
    ctx.restore()
  }

  // water streaks from ceiling
  for (let i = 0; i < 30; i++) {
    const x = rng() * 1024
    const w = 2 + rng() * 16
    const len = 60 + rng() * 330
    const g = ctx.createLinearGradient(0, 0, 0, len)
    g.addColorStop(0, 'rgba(10,14,11,.4)')
    g.addColorStop(1, 'rgba(10,14,11,0)')
    ctx.fillStyle = g
    ctx.fillRect(x, 0, w, len)
  }

  // bottom grime
  const grime = ctx.createLinearGradient(0, 300, 0, 512)
  grime.addColorStop(0, 'rgba(4,6,4,0)')
  grime.addColorStop(1, 'rgba(4,6,4,.85)')
  ctx.fillStyle = grime
  ctx.fillRect(0, 300, 1024, 212)

  // cracks
  ctx.strokeStyle = 'rgba(8,9,7,.5)'
  for (let k = 0; k < 5; k++) {
    let x = rng() * 1024, y = rng() * 300
    ctx.lineWidth = 1 + rng() * 1.5
    ctx.beginPath(); ctx.moveTo(x, y)
    for (let i = 0; i < 7; i++) {
      x += (rng() - 0.5) * 50; y += 10 + rng() * 50
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }

  // scuffs and hand marks
  ctx.globalAlpha = 0.1
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#000' : '#9a937c'
    ctx.fillRect(rng() * 1024, rng() * 512, 3 + rng() * 60, 1 + rng() * 4)
  }
  ctx.globalAlpha = 1

  grain(ctx, 1024, 512, 0.09, rng)
  return finishTexture(c, { repeat: [6, 1] })
}

export function makeCeilingTexture() {
  const rng = seeded(313)
  const [c, ctx] = canvas2d(512, 512)
  ctx.fillStyle = '#242725'
  ctx.fillRect(0, 0, 512, 512)
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const v = 0.85 + rng() * 0.3
      ctx.fillStyle = `rgb(${Math.round(36 * v)},${Math.round(39 * v)},${Math.round(36 * v)})`
      ctx.fillRect(x * 128 + 2, y * 128 + 2, 124, 124)
      // acoustic speckle
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = rng() > 0.5 ? 'rgba(0,0,0,.18)' : 'rgba(120,120,105,.07)'
        ctx.fillRect(x * 128 + 4 + rng() * 120, y * 128 + 4 + rng() * 120, 1.5, 1.5)
      }
    }
  }
  ctx.strokeStyle = 'rgba(0,0,0,.7)'
  ctx.lineWidth = 3
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, 512); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(512, i * 128); ctx.stroke()
  }
  for (let i = 0; i < 9; i++) {
    blotch(ctx, rng() * 512, rng() * 512, 15 + rng() * 60, 'rgba(40,34,18,.25)', 0.7, rng)
  }
  grain(ctx, 512, 512, 0.06, rng)
  return finishTexture(c, { repeat: [2, 12] })
}

export function makeGlowTexture() {
  const [c, ctx] = canvas2d(128, 128)
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.22, 'rgba(255,255,255,.55)')
  g.addColorStop(0.5, 'rgba(255,255,255,.16)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return finishTexture(c)
}

export function makeShadowTexture() {
  const [c, ctx] = canvas2d(128, 128)
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(0,0,0,.85)')
  g.addColorStop(0.45, 'rgba(0,0,0,.45)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return finishTexture(c, { srgb: false })
}

export function makeBloodTexture(seed = 1) {
  const rng = seeded(seed)
  const [c, ctx] = canvas2d(256, 256)
  for (let i = 0; i < 22; i++) {
    const x = 128 + (rng() - 0.5) * 130
    const y = 128 + (rng() - 0.5) * 130
    blotch(ctx, x, y, 4 + rng() * 26, `rgba(${60 + rng() * 40 | 0},${2 + rng() * 8 | 0},${2 + rng() * 5 | 0},${0.5 + rng() * 0.5})`, 0.9, rng)
  }
  // drips
  for (let i = 0; i < 8; i++) {
    const x = 60 + rng() * 136
    const y = 90 + rng() * 60
    ctx.strokeStyle = `rgba(62,3,3,${0.4 + rng() * 0.4})`
    ctx.lineWidth = 1 + rng() * 4
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 8, y + 20 + rng() * 60); ctx.stroke()
  }
  return finishTexture(c)
}

export function makeGraffitiTexture(text, color = '#b7c9b0', vertical = false) {
  const w = vertical ? 256 : 512, h = vertical ? 512 : 256
  const [c, ctx] = canvas2d(w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.rotate((Math.random() - 0.5) * 0.08)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const size = vertical ? Math.min(w * 0.72, (h * 0.8) / Math.max(1, text.length)) : Math.min(h * 0.62, (w * 0.82) / Math.max(1, text.length))
  ctx.font = `900 ${size}px 'WenQuanYi Zen Hei', 'Noto Sans CJK SC', 'Arial Black', sans-serif`
  ctx.fillStyle = color
  ctx.globalAlpha = 0.55
  ctx.fillText(text, 0, 0)
  ctx.globalAlpha = 0.18
  ctx.strokeStyle = '#000'
  ctx.lineWidth = 3
  ctx.strokeText(text, 2, 2)
  ctx.restore()
  // overspray
  const rng = seeded(text.length * 77)
  ctx.globalAlpha = 0.12
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = color
    ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 3, 1 + rng() * 3)
  }
  ctx.globalAlpha = 1
  return finishTexture(c)
}

export function makeSignTexture(text = 'EXIT', color = '#ff3b2f') {
  const [c, ctx] = canvas2d(256, 96)
  ctx.fillStyle = '#0b0808'
  ctx.fillRect(0, 0, 256, 96)
  ctx.strokeStyle = 'rgba(255,59,47,.4)'
  ctx.lineWidth = 3
  ctx.strokeRect(4, 4, 248, 88)
  ctx.font = "700 54px 'Barlow Condensed', 'Arial Narrow', sans-serif"
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = color
  ctx.shadowColor = color
  ctx.shadowBlur = 18
  ctx.fillText(text, 128, 50)
  ctx.shadowBlur = 0
  ctx.globalAlpha = 0.18
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 6, 256, 2)
  return finishTexture(c)
}

export function makePosterTexture() {
  const rng = seeded(551)
  const [c, ctx] = canvas2d(256, 384)
  ctx.fillStyle = '#c8c1a9'
  ctx.fillRect(0, 0, 256, 384)
  ctx.fillStyle = '#2a2c27'
  ctx.fillRect(0, 0, 256, 42)
  ctx.fillStyle = '#a3231d'
  ctx.fillRect(18, 66, 220, 3)
  ctx.font = "700 34px 'Barlow Condensed', 'Arial Narrow', sans-serif"
  ctx.fillStyle = '#23251f'
  ctx.textAlign = 'center'
  ctx.fillText('MISSING', 128, 118)
  ctx.font = "600 16px 'Barlow Condensed', 'Arial Narrow', sans-serif"
  ctx.fillText('LAST SEEN · 3RD FLOOR', 128, 146)
  ctx.fillStyle = '#5c5a4c'
  ctx.fillRect(48, 170, 160, 150)
  ctx.fillStyle = '#8e8a76'
  ctx.beginPath(); ctx.arc(128, 222, 34, 0, TAU); ctx.fill()
  ctx.fillRect(94, 256, 68, 62)
  ctx.fillStyle = '#3a3a31'
  for (let i = 0; i < 5; i++) ctx.fillRect(30, 336 + i * 7, 190 - rng() * 60, 2)
  // tears & stains
  ctx.fillStyle = 'rgba(40,30,15,.25)'
  blotch(ctx, 200, 340, 40, 'rgba(50,35,15,.3)', 0.8, rng)
  grain(ctx, 256, 384, 0.06, rng)
  return finishTexture(c)
}

export function makeBloodDecalTexture(seed = 3) {
  const rng = seeded(seed)
  const [c, ctx] = canvas2d(256, 256)
  for (let i = 0; i < 12; i++) {
    blotch(ctx, 128 + (rng() - 0.5) * 150, 128 + (rng() - 0.5) * 150, 10 + rng() * 40,
      `rgba(${52 + rng() * 35 | 0},2,2,${0.5 + rng() * 0.4})`, 0.9, rng)
  }
  for (let i = 0; i < 26; i++) {
    const x = 128 + (rng() - 0.5) * 210, y = 128 + (rng() - 0.5) * 210
    ctx.fillStyle = `rgba(55,3,3,${0.35 + rng() * 0.5})`
    ctx.beginPath(); ctx.arc(x, y, 1 + rng() * 5, 0, TAU); ctx.fill()
  }
  return finishTexture(c)
}

/* ------------------------------------------------------------------ */
/* GEOMETRY HELPERS                                                    */
/* ------------------------------------------------------------------ */

const _m4 = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _v3 = new THREE.Vector3()

const tmpColor = new THREE.Color()

/**
 * Paint a geometry with a vertex color, with cheap baked shading.
 */
export function paint(geo, color, { shade = 1, noise = 0.045, aoY = 0 } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo
  if (g !== geo) geo.dispose()
  const pos = g.attributes.position
  const nor = g.attributes.normal
  const n = pos.count
  const arr = new Float32Array(n * 3)
  tmpColor.set(color)
  let minY = Infinity, maxY = -Infinity
  if (aoY > 0) {
    for (let i = 0; i < n; i++) {
      const y = pos.getY(i)
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }
  for (let i = 0; i < n; i++) {
    let s = shade
    if (nor) s *= 0.78 + 0.22 * (nor.getY(i) * 0.5 + 0.5)
    if (aoY > 0 && maxY > minY) {
      const t = (pos.getY(i) - minY) / (maxY - minY)
      s *= 1 - aoY * (1 - t)
    }
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const h = Math.sin(x * 71.3 + y * 37.1 + z * 53.7) * 43758.5453
    const nz = ((h - Math.floor(h)) - 0.5) * noise
    arr[i * 3] = tmpColor.r * (s + nz)
    arr[i * 3 + 1] = tmpColor.g * (s + nz)
    arr[i * 3 + 2] = tmpColor.b * (s + nz)
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3))
  return g
}

/**
 * Add a transformed, colored geometry to a parts list.
 */
export function addPart(list, geo, color, opts = {}) {
  const { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], shade = 1, noise = 0.045, aoY = 0 } = opts
  const g = geo.clone()
  _e.set(rot[0], rot[1], rot[2])
  _q.setFromEuler(_e)
  _m4.compose(_v3.set(pos[0], pos[1], pos[2]), _q, new THREE.Vector3(scale[0], scale[1], scale[2]))
  g.applyMatrix4(_m4)
  list.push(paint(g, color, { shade, noise, aoY }))
  return g
}

export function mergePart(list, material) {
  const merged = mergeGeometries(list, false)
  list.forEach((g) => g.dispose())
  merged.computeBoundingSphere()
  const mesh = new THREE.Mesh(merged, material)
  mesh.frustumCulled = true
  return mesh
}

export function capsule(r, length, radial = 10, cap = 4) {
  return new THREE.CapsuleGeometry(r, Math.max(0.001, length), cap, radial)
}

export function sphere(r, w = 14, h = 10) {
  return new THREE.SphereGeometry(r, w, h)
}

export function box(w, h, d) {
  return new THREE.BoxGeometry(w, h, d, 1, 1, 1)
}

export function cyl(r1, r2, h, seg = 10) {
  return new THREE.CylinderGeometry(r1, r2, h, seg, 1, false)
}

/**
 * Lathe-like loft through elliptical rings. Each ring: {y, rx, rz, x, z}
 */
export function loft(rings, segments = 16, caps = true) {
  const pos = []
  const uv = []
  const idx = []
  const ringCount = rings.length
  for (let r = 0; r < ringCount; r++) {
    const ring = rings[r]
    for (let s = 0; s <= segments; s++) {
      const a = (s / segments) * TAU
      const x = (ring.x || 0) + Math.cos(a) * ring.rx
      const z = (ring.z || 0) + Math.sin(a) * ring.rz
      pos.push(x, ring.y, z)
      uv.push(s / segments, r / (ringCount - 1))
    }
  }
  const row = segments + 1
  for (let r = 0; r < ringCount - 1; r++) {
    for (let s = 0; s < segments; s++) {
      const a = r * row + s
      const b = a + 1
      const c = a + row
      const d = c + 1
      idx.push(a, c, b, b, c, d)
    }
  }
  if (caps) {
    const bottom = rings[0], top = rings[ringCount - 1]
    const bi = pos.length / 3
    pos.push(bottom.x || 0, bottom.y, bottom.z || 0); uv.push(0.5, 0)
    const ti = pos.length / 3
    pos.push(top.x || 0, top.y, top.z || 0); uv.push(0.5, 1)
    for (let s = 0; s < segments; s++) {
      idx.push(bi, s + 1, s)
      const topBase = (ringCount - 1) * row
      idx.push(ti, topBase + s, topBase + s + 1)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

export function tube(points, radius = 0.012, seg = 5) {
  const curve = new THREE.CatmullRomCurve3(points)
  return new THREE.TubeGeometry(curve, 12, radius, seg, false)
}

/** Add a glowing sprite. */
export function glowSprite(texture, color, scale, opacity = 1) {
  const mat = new THREE.SpriteMaterial({
    map: texture, color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true,
  })
  const s = new THREE.Sprite(mat)
  s.scale.setScalar(scale)
  return s
}

export function setTextureAnisotropy(textures, renderer) {
  const max = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  for (const t of textures) if (t) t.anisotropy = max
}

/** Find point on a joint chain in world space, used for VFX. */
export function worldPosOf(obj, out = new THREE.Vector3()) {
  return obj.getWorldPosition(out)
}
