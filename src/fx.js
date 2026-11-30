import {
  THREE, clamp, damp, dampAngle, lerp, rand, TAU, makeGlowTexture, makeBloodDecalTexture,
} from './lib.js'

/* ------------------------------------------------------------------ */
/* PARTICLES                                                           */
/* ------------------------------------------------------------------ */

class ParticlePool {
  constructor(scene, count, { color = 0xffffff, size = 0.05, additive = true, gravity = 0, drag = 0, glow = true } = {}) {
    this.count = count
    this.gravity = gravity
    this.drag = drag
    const geo = new THREE.BufferGeometry()
    this.pos = new Float32Array(count * 3)
    this.col = new Float32Array(count * 3)
    this.vel = new Float32Array(count * 3)
    this.life = new Float32Array(count)
    this.maxLife = new Float32Array(count)
    this.baseColor = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) this.pos[i * 3 + 1] = -999
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3))
    const mat = new THREE.PointsMaterial({
      size, map: glow ? makeGlowTexture() : null, transparent: true, opacity: 0.95,
      vertexColors: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      sizeAttenuation: true, alphaTest: additive ? 0 : 0.01,
    })
    this.points = new THREE.Points(geo, mat)
    this.points.frustumCulled = false
    this.geo = geo
    this.cursor = 0
    scene.add(this.points)
  }

  spawn(x, y, z, vx, vy, vz, color, life) {
    const i = this.cursor
    this.cursor = (this.cursor + 1) % this.count
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz
    this.life[i] = life
    this.maxLife[i] = life
    const c = new THREE.Color(color)
    this.baseColor[i * 3] = c.r; this.baseColor[i * 3 + 1] = c.g; this.baseColor[i * 3 + 2] = c.b
    this.col[i * 3] = c.r; this.col[i * 3 + 1] = c.g; this.col[i * 3 + 2] = c.b
  }

  update(dt) {
    const { pos, vel, life, maxLife, col, baseColor } = this
    let any = false
    for (let i = 0; i < this.count; i++) {
      if (life[i] <= 0) {
        if (pos[i * 3 + 1] > -900) { pos[i * 3 + 1] = -999; col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0 }
        continue
      }
      any = true
      life[i] -= dt
      const f = Math.max(0, life[i] / maxLife[i])
      vel[i * 3 + 1] += this.gravity * dt
      const dr = Math.exp(-this.drag * dt)
      vel[i * 3] *= dr; vel[i * 3 + 1] *= dr; vel[i * 3 + 2] *= dr
      pos[i * 3] += vel[i * 3] * dt
      pos[i * 3 + 1] += vel[i * 3 + 1] * dt
      pos[i * 3 + 2] += vel[i * 3 + 2] * dt
      if (pos[i * 3 + 1] < 0.02 && this.gravity < 0) {
        pos[i * 3 + 1] = 0.02
        vel[i * 3 + 1] *= -0.22
        vel[i * 3] *= 0.5; vel[i * 3 + 2] *= 0.5
      }
      const fade = f * f
      col[i * 3] = baseColor[i * 3] * fade
      col[i * 3 + 1] = baseColor[i * 3 + 1] * fade
      col[i * 3 + 2] = baseColor[i * 3 + 2] * fade
      if (life[i] <= 0) { pos[i * 3 + 1] = -999; col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0 }
    }
    if (any) {
      this.geo.attributes.position.needsUpdate = true
      this.geo.attributes.color.needsUpdate = true
    }
  }
}

/* ------------------------------------------------------------------ */
/* FX                                                                  */
/* ------------------------------------------------------------------ */

export class FX {
  constructor(scene, world) {
    this.scene = scene
    this.world = world
    this.glowTex = world.tex.glow
    this.bloodTex = [makeBloodDecalTexture(3), makeBloodDecalTexture(11), makeBloodDecalTexture(29)]

    this.sparks = new ParticlePool(scene, 320, { size: 0.055, additive: true, gravity: -9, drag: 1.8 })
    this.blood = new ParticlePool(scene, 240, { size: 0.07, additive: false, gravity: -13, drag: 0.6 })
    this.dust = new ParticlePool(scene, 140, { size: 0.13, additive: false, gravity: -0.6, drag: 1.5 })
    this.embers = new ParticlePool(scene, 80, { size: 0.035, additive: true, gravity: -1.2, drag: 0.8 })

    // impact rings
    this.rings = []
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending, depthWrite: false,
      })
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 26), mat)
      mesh.visible = false
      scene.add(mesh)
      this.rings.push({ mesh, mat, life: 0, max: 0, scale: 1, billboard: true, flat: false, rot: 0 })
    }

    // ground shockwaves
    this.waves = []
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending, depthWrite: false,
      })
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 40), mat)
      mesh.rotation.x = -Math.PI / 2
      mesh.visible = false
      scene.add(mesh)
      this.waves.push({ mesh, mat, life: 0, max: 0, scale: 1 })
    }

    // glow flashes
    this.flashes = []
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.glowTex, color: 0xffffff, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false,
      })
      const s = new THREE.Sprite(mat)
      s.visible = false
      scene.add(s)
      this.flashes.push({ sprite: s, mat, life: 0, max: 0, scale: 1 })
    }

    // blood decals on floor
    this.decals = []
    for (let i = 0; i < 26; i++) {
      const mat = new THREE.MeshStandardMaterial({
        map: this.bloodTex[i % this.bloodTex.length], transparent: true, depthWrite: false,
        roughness: 0.5, color: 0x8f1712, polygonOffset: true, polygonOffsetFactor: -2,
        opacity: 0.9,
      })
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat)
      m.rotation.x = -Math.PI / 2
      m.visible = false
      m.renderOrder = 1
      scene.add(m)
      this.decals.push({ mesh: m, mat, life: 0, max: 0, baseOpacity: 0.9 })
    }
    this.decalCursor = 0

    this.hitLight = new THREE.PointLight(0xffe0b0, 0, 5.5, 2)
    this.hitLight.position.set(0, 1.2, 0)
    scene.add(this.hitLight)
    this.hitLightLife = 0

    this.ghosts = []
  }

  sparkBurst(p, dir, { count = 14, color = 0xffd28a, power = 1, blood = false } = {}) {
    const n = Math.round(count * power)
    for (let i = 0; i < n; i++) {
      const spread = 0.65
      const vx = dir.x * rand(1.5, 5) * power + rand(-spread, spread) * 2.2
      const vy = dir.y * rand(1.5, 4.5) * power + rand(-0.4, 1.4) * 2.2
      const vz = dir.z * rand(1.5, 5) * power + rand(-spread, spread) * 2.2
      this.sparks.spawn(p.x, p.y, p.z, vx, vy, vz, color, rand(0.18, 0.42))
    }
    if (blood) {
      const nb = Math.round(10 * power)
      for (let i = 0; i < nb; i++) {
        const vx = dir.x * rand(0.5, 3.5) + rand(-1.2, 1.2)
        const vy = rand(0.4, 2.8)
        const vz = dir.z * rand(0.5, 3.5) + rand(-1.2, 1.2)
        const c = i % 3 === 0 ? 0x5e0d09 : 0x8f1712
        this.blood.spawn(p.x, p.y, p.z, vx, vy, vz, c, rand(0.45, 0.95))
      }
    }
  }

  dustPuff(p, count = 8, power = 1) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU)
      const r = rand(0.2, 1.6) * power
      this.dust.spawn(p.x + rand(-0.15, 0.15), Math.max(0.03, p.y), p.z + rand(-0.15, 0.15),
        Math.cos(a) * r, rand(0.2, 0.9) * power, Math.sin(a) * r, 0x8b8c82, rand(0.35, 0.8))
    }
  }

  ring(p, { color = 0xffd9a0, scale = 0.5, life = 0.32, billboard = true } = {}) {
    const r = this.rings.find((x) => x.life <= 0) || this.rings[0]
    r.mesh.visible = true
    r.mesh.position.copy(p)
    r.mesh.scale.setScalar(scale)
    r.mesh.rotation.set(0, 0, rand(0, TAU))
    r.mat.color.set(color)
    r.mat.opacity = 0.9
    r.life = life; r.max = life; r.scale = scale; r.billboard = billboard
    return r
  }

  shockwave(p, { color = 0x9fe8ff, scale = 3, life = 0.6 } = {}) {
    const w = this.waves.find((x) => x.life <= 0) || this.waves[0]
    w.mesh.visible = true
    w.mesh.position.set(p.x, 0.03, p.z)
    w.mesh.scale.setScalar(0.6)
    w.mat.color.set(color)
    w.mat.opacity = 0.85
    w.life = life; w.max = life; w.scale = scale
    return w
  }

  flash(p, { color = 0xfff0c8, scale = 1.4, life = 0.18 } = {}) {
    const f = this.flashes.find((x) => x.life <= 0) || this.flashes[0]
    f.sprite.visible = true
    f.sprite.position.copy(p)
    f.sprite.scale.setScalar(scale)
    f.mat.color.set(color)
    f.mat.opacity = 0.95
    f.life = life; f.max = life; f.scale = scale
    return f
  }

  hit(p, dir, { power = 1, color = 0xffd9a0, blood = true, flashScale = 1.2, shake = 0.2 } = {}) {
    this.sparkBurst(p, dir, { count: 16, color, power, blood })
    this.ring(p, { color, scale: 0.35 + power * 0.25, life: 0.28 })
    this.flash(p, { color, scale: flashScale * (0.8 + power * 0.3), life: 0.16 })
    this.hitLight.position.copy(p)
    this.hitLight.color.set(color)
    this.hitLight.intensity = 14 * power
    this.hitLightLife = 0.12
    if (blood && Math.random() > 0.45) this.spawnDecal(p, power)
  }

  spawnDecal(p, power = 1) {
    const d = this.decals[this.decalCursor]
    this.decalCursor = (this.decalCursor + 1) % this.decals.length
    const s = rand(0.5, 1.15) * (0.8 + power * 0.3)
    d.mesh.visible = true
    d.mesh.position.set(clamp(p.x + rand(-0.5, 0.5), -2.6, 2.6), 0.014, p.z + rand(-0.6, 0.6))
    d.mesh.rotation.z = rand(0, TAU)
    d.mesh.scale.set(s, s * rand(0.8, 1.25), 1)
    d.mat.opacity = 0.85
    d.life = 26; d.max = 26; d.baseOpacity = 0.85
  }

  specialBurst(p, color, { scale = 4.5, power = 1 } = {}) {
    this.shockwave(p, { color, scale, life: 0.7 })
    this.shockwave(p, { color: 0xffffff, scale: scale * 0.6, life: 0.45 })
    this.ring(p, { color, scale: 1.8, life: 0.4 })
    this.flash(p, { color, scale: 4, life: 0.4 })
    for (let i = 0; i < 40; i++) {
      const a = rand(0, TAU)
      const sp = rand(2, 8) * power
      this.sparks.spawn(p.x, p.y + rand(-0.3, 0.7), p.z,
        Math.cos(a) * sp, rand(0.5, 4), Math.sin(a) * sp, color, rand(0.3, 0.7))
    }
    this.dustPuff(p, 26, 2.6)
    this.hitLight.position.copy(p)
    this.hitLight.color.set(color)
    this.hitLight.intensity = 40
    this.hitLightLife = 0.35
  }

  update(dt, camera) {
    this.sparks.update(dt)
    this.blood.update(dt)
    this.dust.update(dt)
    this.embers.update(dt)

    for (const r of this.rings) {
      if (r.life <= 0) { if (r.mesh.visible) r.mesh.visible = false; continue }
      r.life -= dt
      const t = 1 - Math.max(0, r.life / r.max)
      r.mesh.scale.setScalar(r.scale + t * r.scale * 2.8)
      r.mat.opacity = (1 - t) * 0.9
      if (r.billboard) r.mesh.quaternion.copy(camera.quaternion)
      if (r.life <= 0) r.mesh.visible = false
    }

    for (const w of this.waves) {
      if (w.life <= 0) { if (w.mesh.visible) w.mesh.visible = false; continue }
      w.life -= dt
      const t = 1 - Math.max(0, w.life / w.max)
      w.mesh.scale.setScalar(0.5 + t * w.scale)
      w.mat.opacity = (1 - t) * 0.75
      if (w.life <= 0) w.mesh.visible = false
    }

    for (const f of this.flashes) {
      if (f.life <= 0) { if (f.sprite.visible) f.sprite.visible = false; continue }
      f.life -= dt
      const t = 1 - Math.max(0, f.life / f.max)
      f.sprite.scale.setScalar(f.scale * (1 + t * 0.9))
      f.mat.opacity = (1 - t) * 0.95
      if (f.life <= 0) f.sprite.visible = false
    }

    for (const d of this.decals) {
      if (d.life <= 0) continue
      d.life -= dt
      if (d.life < 4) d.mat.opacity = d.baseOpacity * (d.life / 4)
      if (d.life <= 0) d.mesh.visible = false
    }

    if (this.hitLightLife > 0) {
      this.hitLightLife -= dt
      this.hitLight.intensity = Math.max(0, this.hitLight.intensity - dt * 120)
    }

    // afterimage ghosts
    for (let i = this.ghosts.length - 1; i >= 0; i--) {
      const g = this.ghosts[i]
      g.life += dt
      const t = g.life / g.max
      g.mat.opacity = (1 - t) * 0.26
      if (g.life >= g.max) {
        this.scene.remove(g.obj)
        g.mat.dispose()
        this.ghosts.splice(i, 1)
      }
    }
  }

  addGhost(g) { this.ghosts.push(g) }
}

/* ------------------------------------------------------------------ */
/* CAMERA                                                              */
/* ------------------------------------------------------------------ */

export class CameraRig {
  constructor(camera, world) {
    this.camera = camera
    this.world = world
    this.pos = new THREE.Vector3(0, 1.7, 9)
    this.target = new THREE.Vector3(0, 1.35, 0)
    this.yaw = Math.PI
    this.baseFov = 58
    this.fov = 58
    this.fovKick = 0
    this.trauma = 0
    this.impulse = new THREE.Vector3()
    this.roll = 0
    this.time = 0
    this.lockTarget = null
    this.zoom = 0
    this.zoomTarget = 0
    this.height = 1.72
    this._desired = new THREE.Vector3()
    this._look = new THREE.Vector3()
    this._fwd = new THREE.Vector3()
    this._right = new THREE.Vector3()
    this._tmp = new THREE.Vector3()
    this.sensitivity = 1
    this.strafe = 0
  }

  addTrauma(v) { this.trauma = clamp(this.trauma + v, 0, 1.2) }
  kickFov(v) { this.fovKick = clamp(this.fovKick + v, -12, 14) }
  punchIn(v) { this.zoomTarget = clamp(this.zoomTarget + v, -1.5, 1.2) }

  snapTo(player) {
    this.yaw = player.yaw
    this._computeDesired(player, 0)
    this.pos.copy(this._desired)
    this.target.copy(this._look)
    this.camera.position.copy(this.pos)
    this.camera.lookAt(this.target)
  }

  _computeDesired(player, dt) {
    const yaw = this.yaw
    this._fwd.set(Math.sin(yaw), 0, Math.cos(yaw))
    this._right.set(Math.cos(yaw), 0, -Math.sin(yaw))
    const dist = 4.15 + this.zoom
    this._desired.set(
      player.position.x - this._fwd.x * dist + this._right.x * 0.55,
      1.72 + player.position.y,
      player.position.z - this._fwd.z * dist + this._right.z * 0.55,
    )
    // stay inside the corridor
    this._desired.x = clamp(this._desired.x, -2.55, 2.55)
    this._desired.z = clamp(this._desired.z, -21.2, 21.2)
    this._desired.y = clamp(this._desired.y, 0.95, 2.95)

    this._look.set(
      player.position.x + this._fwd.x * 1.35,
      1.34 + player.position.y,
      player.position.z + this._fwd.z * 1.35,
    )
    if (this.lockTarget && this.lockTarget.alive) {
      const t = this.lockTarget.model.group.position
      this._look.x = lerp(this._look.x, t.x, 0.22)
      this._look.z = lerp(this._look.z, t.z, 0.22)
      this._look.y = lerp(this._look.y, 1.25, 0.22)
    }
  }

  update(dt, player, opts = {}) {
    this.time += dt
    this.lockTarget = opts.lockTarget || null
    const targetYaw = opts.yaw ?? player.yaw
    this.yaw = dampAngle(this.yaw, targetYaw, opts.turnRate ?? 7.5, dt)

    this.zoom = damp(this.zoom, this.zoomTarget, 8, dt)
    this.zoomTarget = damp(this.zoomTarget, 0, 2.2, dt)
    this._computeDesired(player, dt)

    const follow = 1 - Math.exp(-(opts.followRate ?? 9) * dt)
    this.pos.lerp(this._desired, follow)
    this.target.lerp(this._look, 1 - Math.exp(-12 * dt))

    // shake
    this.trauma = Math.max(0, this.trauma - dt * 1.7)
    const s = this.trauma * this.trauma
    const t = this.time
    const shakeX = (Math.sin(t * 57.3) + Math.sin(t * 31.7) * 0.5) * 0.16 * s
    const shakeY = (Math.sin(t * 43.1) + Math.sin(t * 67.9) * 0.5) * 0.13 * s
    const shakeZ = Math.sin(t * 39.7) * 0.05 * s
    this.impulse.multiplyScalar(Math.exp(-8 * dt))
    const camPos = this._tmp.copy(this.pos)
    camPos.x += shakeX + this.impulse.x
    camPos.y += shakeY + this.impulse.y
    camPos.z += shakeZ + this.impulse.z

    const look = this.target
    this.roll = damp(this.roll, Math.sin(t * 37.1) * 0.035 * s + (opts.roll || 0), 12, dt)

    this.camera.position.copy(camPos)
    this.camera.lookAt(look)
    this.camera.rotateZ(this.roll)

    this.fovKick = damp(this.fovKick, 0, 6.5, dt)
    this.fov = damp(this.fov, this.baseFov + this.fovKick, 14, dt)
    if (Math.abs(this.camera.fov - this.fov) > 0.01) {
      this.camera.fov = this.fov
      this.camera.updateProjectionMatrix()
    }
  }
}

/* ------------------------------------------------------------------ */
/* SCREEN EFFECTS (CSS)                                                */
/* ------------------------------------------------------------------ */

export class ScreenFX {
  constructor() {
    this.flashEl = document.getElementById('fx-flash')
    this.speedEl = document.getElementById('fx-speed')
    this.damageEl = document.getElementById('fx-damage')
    this.letterbox = document.getElementById('fx-letterbox')
    this.flash = 0
    this.speed = 0
    this.damage = 0
    this.flashColor = '255,255,255'
    this.time = 0
    this.shakeEl = document.getElementById('app')
  }

  hit(color = '255,220,170', amount = 0.18) {
    this.flashColor = color
    this.flash = Math.max(this.flash, amount)
  }

  speedLines(amount = 0.5) {
    this.speed = Math.max(this.speed, amount)
  }

  setDamage(v) { this.damage = clamp(v, 0, 1) }

  setLetterbox(on) { this.letterbox.classList.toggle('on', on) }

  update(dt) {
    this.time += dt
    this.flash = Math.max(0, this.flash - dt * 3.4)
    this.speed = Math.max(0, this.speed - dt * 2.6)
    const f = this.flash
    this.flashEl.style.background = `rgba(${this.flashColor},${f})`
    this.speedEl.style.opacity = (this.speed * 0.5).toFixed(3)
    this.speedEl.style.transform = `rotate(${Math.sin(this.time * 20) * 1.5}deg) scale(${1 + this.speed * 0.05})`
    this.damageEl.style.opacity = (this.damage * 0.85).toFixed(3)
  }
}
