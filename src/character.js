import {
  THREE, addPart, mergePart, capsule, sphere, box, cyl, loft, paint,
  TAU, clamp, lerp, damp, dampAngle, smoothstep, seeded, pick, rand,
} from './lib.js'
import { STANCES, BLOCK_POSE, DODGE_POSE, DEATH_POSE, MOVES } from './poses.js'

const JOINTS = ['hips', 'spine', 'chest', 'head', 'shoulderL', 'shoulderR', 'elbowL', 'elbowR', 'handL', 'handR', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR']

const PALETTES = {
  lin: {
    skin: '#c98e66', skin2: '#b97a55', hair: '#171210', top: '#d9d2c0', top2: '#b9b2a0',
    pants: '#222629', accent: '#2d9b98', shoe: '#161819', sole: '#8e8b80', wrap: '#cec6b2', eye: '#181310',
    stance: 'wingchun', height: 0.985, female: true, build: 'slim', outfit: 'tank', hairStyle: 'bun', handsOpen: true,
  },
  kenji: {
    skin: '#b67c55', skin2: '#a36a47', hair: '#131110', top: '#26282b', top2: '#1a1c1e',
    pants: '#1c1e21', accent: '#a3241d', shoe: '#141516', sole: '#5e5b52', wrap: '#d3cbb6', eye: '#17120f',
    stance: 'karate', height: 1.045, female: false, build: 'athletic', outfit: 'gi', hairStyle: 'short', handsOpen: true,
  },
}

const THUG_TOPS = ['#2b312b', '#3a2d29', '#252a30', '#41382b', '#1f2524', '#4a3b31', '#31363a', '#2f2a24']
const THUG_PANTS = ['#1d2022', '#242322', '#1a1d20', '#2a2b28', '#202226']
const SKINS = ['#c68b63', '#a96f4c', '#8a5a3c', '#d29b74', '#7c4e34', '#b9825b', '#9c6242']
const SHOES = ['#141516', '#1b1c1c', '#222222', '#2b2a26']

function makePreset(kind, seed = 1) {
  const rng = seeded(seed * 1049 + 7)
  if (kind === 'lin' || kind === 'kenji') return { ...PALETTES[kind] }
  const skin = SKINS[Math.floor(rng() * SKINS.length)]
  const top = THUG_TOPS[Math.floor(rng() * THUG_TOPS.length)]
  const pants = THUG_PANTS[Math.floor(rng() * THUG_PANTS.length)]
  const shoe = SHOES[Math.floor(rng() * SHOES.length)]
  if (kind === 'blade') {
    return {
      skin, skin2: shadeHex(skin, 0.85), hair: '#121110', top: '#1b1c1e', top2: '#101112',
      pants: '#191b1d', accent: '#7b1b16', shoe: '#101112', sole: '#3a3833', wrap: '#26272a', eye: '#12100e',
      stance: 'blade', height: 1.0, female: false, build: rng() > 0.75 ? 'athletic' : 'slim',
      outfit: 'hoodie', hairStyle: 'hood', mask: true, handsOpen: false, hasWeapon: true, bandana: false,
    }
  }
  if (kind === 'brute') {
    return {
      skin, skin2: shadeHex(skin, 0.82), hair: '#14110f', top: '#2e2a24', top2: '#23201c',
      pants: '#1b1c1e', accent: '#8f1c15', shoe: '#121313', sole: '#4a463e', wrap: '#a89c82', eye: '#14100d',
      stance: 'brute', height: 1.11, female: false, build: 'heavy', outfit: 'tank', hairStyle: rng() > 0.5 ? 'buzz' : 'bald',
      mask: false, handsOpen: false, hasWeapon: false, bandana: false, beard: true, tattoos: true,
    }
  }
  return {
    skin, skin2: shadeHex(skin, 0.85), hair: '#151210', top, top2: shadeHex(top, 0.8),
    pants, accent: '#7c211b', shoe, sole: '#57544b', wrap: rng() > 0.6 ? '#b3a88e' : shadeHex(pants, 1.3),
    eye: '#14100d', stance: 'thug', height: 0.97 + rng() * 0.08, female: false,
    build: rng() > 0.55 ? 'athletic' : 'slim', outfit: rng() > 0.35 ? 'tee' : 'tank',
    hairStyle: rng() > 0.7 ? 'buzz' : 'short', mask: false, handsOpen: false, hasWeapon: false,
    bandana: rng() > 0.55, tattoos: rng() > 0.7,
  }
}

function shadeHex(hex, f) {
  const c = new THREE.Color(hex)
  c.multiplyScalar(f)
  return '#' + c.getHexString()
}

function makeMachete() {
  const group = new THREE.Group()
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x9aa0a0, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.2,
  })
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x171412, roughness: 0.85, metalness: 0.05 })

  const shape = new THREE.Shape()
  shape.moveTo(-0.018, -0.06)
  shape.lineTo(0.03, -0.06)
  shape.quadraticCurveTo(0.055, -0.3, 0.062, -0.46)
  shape.quadraticCurveTo(0.06, -0.55, 0.012, -0.59)
  shape.quadraticCurveTo(-0.02, -0.52, -0.018, -0.36)
  shape.quadraticCurveTo(-0.022, -0.18, -0.018, -0.06)
  const bladeGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1, steps: 1 })
  bladeGeo.translate(0, 0, -0.006)
  const blade = new THREE.Mesh(bladeGeo, metalMat)

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.019, 0.14, 8), handleMat)
  handle.position.y = 0.01
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), metalMat)
  pommel.position.y = 0.085
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.014, 0.03), metalMat)
  guard.position.y = -0.058

  group.add(blade, handle, pommel, guard)
  group.userData.metalMat = metalMat
  group.userData.handleMat = handleMat
  return group
}

export class CharacterModel {
  constructor(kind, opts = {}) {
    this.kind = kind
    this.preset = opts.preset || makePreset(kind, opts.seed || 1)
    this.p = this.preset
    this.scale = opts.scale ?? this.p.height
    this.female = !!this.p.female
    this.build = this.p.build || 'athletic'

    this.group = new THREE.Group()
    this.group.scale.setScalar(this.scale)
    this.body = new THREE.Group()
    this.group.add(this.body)

    this.bodyMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.68, metalness: 0.03, envMapIntensity: 0.55,
    })
    this.bodyMat.emissive = new THREE.Color(0x000000)
    this.flashAmt = 0
    this.flashColor = new THREE.Color(0xffffff)

    this.joints = {}
    this.baseHipY = 0.93
    this.walkPhase = Math.random() * TAU
    this.stanceName = this.p.stance || 'thug'
    this.stance = STANCES[this.stanceName]
    this.action = null
    this.blockWeight = 0
    this.hitLeanX = 0
    this.hitLeanZ = 0
    this.hitLeanV = 0
    this.dead = false
    this.deathT = 0
    this.deathSide = 1
    this.currentQ = {}
    for (const j of JOINTS) this.currentQ[j] = new THREE.Quaternion()
    this.targetE = new THREE.Euler()
    this.targetQ = new THREE.Quaternion()
    this._pose = {}
    this._clipPose = {}
    this._tmpColor = new THREE.Color()
    this._tmpV = new THREE.Vector3()
    this.chestRef = null
    this.headRef = null

    this._build()
    this.setOpenHands(!!this.p.handsOpen)
    this._applyPoseImmediate()
  }

  /* ------------------------------------------------------------------ */
  /* BUILD                                                               */
  /* ------------------------------------------------------------------ */

  _build() {
    const p = this.p
    const b = this.build
    const female = this.female
    const heavy = b === 'heavy' ? 1.16 : 1
    const slim = b === 'slim' ? 0.93 : 1
    const shoulderW = (female ? 0.185 : b === 'heavy' ? 0.225 : 0.198) * (b === 'slim' ? 0.96 : 1)
    const torsoW = (female ? 0.93 : 1) * (b === 'heavy' ? 1.12 : b === 'slim' ? 0.96 : 1)
    const limbW = (b === 'heavy' ? 1.18 : female ? 0.92 : 1)
    const hipW = (female ? 1.03 : 1) * (b === 'heavy' ? 1.08 : 1)

    // rig
    const hips = new THREE.Group()
    hips.position.y = this.baseHipY
    this.body.add(hips)
    this.joints.hips = hips

    const spine = new THREE.Group()
    spine.position.y = 0.06
    hips.add(spine)
    this.joints.spine = spine

    const chest = new THREE.Group()
    chest.position.y = 0.22
    spine.add(chest)
    this.joints.chest = chest
    this.chestRef = chest

    const head = new THREE.Group()
    head.position.y = 0.34
    chest.add(head)
    this.joints.head = head
    this.headRef = head

    // ---- torso ----
    const torsoParts = []
    const shirtColor = p.outfit === 'gi' ? p.top : p.top
    const rings = [
      { y: -0.315, rx: 0.143 * torsoW, rz: 0.098 },
      { y: -0.24, rx: 0.148 * torsoW, rz: 0.101 },
      { y: -0.1, rx: 0.158 * torsoW, rz: 0.108 },
      { y: 0.04, rx: 0.178 * torsoW, rz: 0.118 },
      { y: 0.16, rx: 0.198 * torsoW, rz: 0.124 },
      { y: 0.235, rx: 0.196 * torsoW, rz: 0.118 },
      { y: 0.285, rx: 0.13 * torsoW, rz: 0.09 },
      { y: 0.315, rx: 0.062, rz: 0.062 },
    ]
    addPart(torsoParts, loft(rings, 16, true), shirtColor, { shade: 0.98, noise: 0.035, aoY: 0.18 })
    // neck
    addPart(torsoParts, cyl(0.055, 0.048, 0.1, 10), p.skin, { pos: [0, 0.34, 0], shade: 0.95, noise: 0.02 })
    addPart(torsoParts, sphere(0.058, 10, 8), p.skin, { pos: [0, 0.3, 0], scale: [1, 0.7, 1], shade: 0.95 })

    if (p.outfit === 'tank') {
      // scoop neckline / exposed collar
      addPart(torsoParts, sphere(0.075, 10, 8), p.skin, { pos: [0, 0.235, 0.108], scale: [1.25, 0.7, 0.22], shade: 1.0, noise: 0.01 })
      addPart(torsoParts, box(0.035, 0.11, 0.02), p.top, { pos: [-0.085, 0.255, 0.108], rot: [0, 0, -0.16], shade: 1.0 })
      addPart(torsoParts, box(0.035, 0.11, 0.02), p.top, { pos: [0.085, 0.255, 0.108], rot: [0, 0, 0.16], shade: 1.0 })
      // shoulder seams
      addPart(torsoParts, box(0.04, 0.03, 0.18), p.top2, { pos: [-0.14, 0.265, 0], rot: [0, 0, -0.25], shade: 0.9 })
      addPart(torsoParts, box(0.04, 0.03, 0.18), p.top2, { pos: [0.14, 0.265, 0], rot: [0, 0, 0.25], shade: 0.9 })
    } else if (p.outfit === 'gi') {
      // exposed chest V
      addPart(torsoParts, sphere(0.07, 10, 8), p.skin, { pos: [0, 0.17, 0.113], scale: [1.15, 1.55, 0.2], shade: 1.02, noise: 0.012 })
      // lapels
      addPart(torsoParts, box(0.072, 0.44, 0.022), p.top2, { pos: [-0.085, 0.095, 0.115], rot: [0.04, 0, -0.18], shade: 0.92 })
      addPart(torsoParts, box(0.072, 0.44, 0.022), p.top2, { pos: [0.085, 0.095, 0.115], rot: [0.04, 0, 0.18], shade: 0.92 })
      // belt
      addPart(torsoParts, new THREE.CylinderGeometry(1, 1, 0.06, 16, 1, true), p.accent, { pos: [0, -0.265, 0], scale: [0.15 * torsoW, 1, 0.105], shade: 0.95 })
      addPart(torsoParts, box(0.06, 0.05, 0.03), p.accent, { pos: [0, -0.265, 0.11], shade: 0.9 })
      addPart(torsoParts, box(0.035, 0.18, 0.012), p.accent, { pos: [-0.05, -0.36, 0.105], rot: [0.1, 0, 0.1], shade: 0.85 })
      addPart(torsoParts, box(0.03, 0.14, 0.012), p.accent, { pos: [-0.075, -0.33, 0.105], rot: [0.08, 0, 0.24], shade: 0.8 })
    } else {
      // tee collar
      addPart(torsoParts, new THREE.CylinderGeometry(1, 1, 0.035, 14, 1, true), p.top2, { pos: [0, 0.295, 0], scale: [0.09, 1, 0.075], shade: 0.9 })
    }

    if (p.outfit === 'hoodie') {
      // hood bunched at the back of the neck
      addPart(torsoParts, sphere(0.135, 12, 8), p.top2, { pos: [0, 0.265, -0.075], scale: [1.05, 0.5, 0.8], shade: 0.9 })
      addPart(torsoParts, box(0.3, 0.03, 0.02), p.top2, { pos: [0, 0.24, 0.11], shade: 0.8 })
    }

    if (p.tattoos) {
      addPart(torsoParts, sphere(0.055, 8, 6), '#3b2a22', { pos: [-0.1, 0.16, 0.115], scale: [1.4, 1.0, 0.15], shade: 0.9 })
    }

    const torso = mergePart(torsoParts, this.bodyMat)
    chest.add(torso)
    this.torsoMesh = torso

    // ---- pelvis ----
    const pelvisParts = []
    addPart(pelvisParts, loft([
      { y: -0.14, rx: 0.148 * hipW, rz: 0.102 },
      { y: -0.08, rx: 0.162 * hipW, rz: 0.112 },
      { y: 0.0, rx: 0.165 * hipW, rz: 0.114 },
      { y: 0.1, rx: 0.152 * hipW, rz: 0.105 },
      { y: 0.14, rx: 0.135 * hipW, rz: 0.098 },
    ], 14, true), p.pants, { shade: 0.95, aoY: 0.1 })
    if (p.outfit !== 'gi') {
      addPart(pelvisParts, new THREE.CylinderGeometry(1, 1, 0.05, 16, 1, true), p.accent, { pos: [0, 0.07, 0], scale: [0.163 * hipW, 1, 0.115], shade: 0.95 })
    } else {
      addPart(pelvisParts, new THREE.CylinderGeometry(1, 1, 0.05, 16, 1, true), p.top, { pos: [0, 0.07, 0], scale: [0.163 * hipW, 1, 0.115], shade: 0.9 })
    }
    const pelvis = mergePart(pelvisParts, this.bodyMat)
    hips.add(pelvis)

    // ---- head ----
    const headParts = []
    addPart(headParts, sphere(0.102, 16, 12), p.skin, { pos: [0, 0.075, 0], scale: [0.95, 1.06, 0.99], shade: 1.0, noise: 0.015, aoY: 0.12 })
    addPart(headParts, sphere(0.078, 14, 10), p.skin, { pos: [0, 0.028, 0.035], scale: [1.0, 0.98, 0.9], shade: 1.0, noise: 0.012 })
    addPart(headParts, sphere(0.058, 12, 9), p.skin, { pos: [0, -0.012, 0.038], scale: [1.05, 0.78, 0.92], shade: 0.96, noise: 0.01 })
    addPart(headParts, sphere(0.026, 10, 8), p.skin, { pos: [0, -0.045, 0.078], scale: [1.35, 0.8, 1.0], shade: 0.98 })
    addPart(headParts, sphere(0.03, 8, 6), p.skin, { pos: [-0.052, 0.005, 0.072], scale: [0.9, 1.0, 0.7], shade: 1.0 })
    addPart(headParts, sphere(0.03, 8, 6), p.skin, { pos: [0.052, 0.005, 0.072], scale: [0.9, 1.0, 0.7], shade: 1.0 })
    // brow ridge
    addPart(headParts, box(0.105, 0.017, 0.03), p.skin2, { pos: [0, 0.093, 0.089], rot: [0.12, 0, 0], shade: 0.92 })
    // nose
    addPart(headParts, box(0.021, 0.052, 0.032), p.skin2, { pos: [0, 0.058, 0.098], rot: [0.2, 0, 0], shade: 0.98 })
    addPart(headParts, sphere(0.017, 8, 6), p.skin, { pos: [0, 0.034, 0.111], scale: [1.15, 0.85, 1.0], shade: 1.02 })
    // eye sockets
    addPart(headParts, sphere(0.021, 8, 6), '#5b3a2c', { pos: [-0.039, 0.074, 0.092], scale: [1.15, 0.72, 0.5], shade: 0.9 })
    addPart(headParts, sphere(0.021, 8, 6), '#5b3a2c', { pos: [0.039, 0.074, 0.092], scale: [1.15, 0.72, 0.5], shade: 0.9 })
    // sclera + pupil
    addPart(headParts, sphere(0.0135, 8, 6), '#d8d0c1', { pos: [-0.039, 0.073, 0.101], scale: [1.0, 0.72, 0.45], shade: 0.95 })
    addPart(headParts, sphere(0.0135, 8, 6), '#d8d0c1', { pos: [0.039, 0.073, 0.101], scale: [1.0, 0.72, 0.45], shade: 0.95 })
    addPart(headParts, sphere(0.0068, 8, 6), p.eye, { pos: [-0.039, 0.072, 0.112], scale: [1, 1, 0.6], shade: 1 })
    addPart(headParts, sphere(0.0068, 8, 6), p.eye, { pos: [0.039, 0.072, 0.112], scale: [1, 1, 0.6], shade: 1 })
    // brows
    addPart(headParts, box(0.038, 0.007, 0.012), p.hair, { pos: [-0.039, 0.089, 0.106], rot: [0, 0, -0.12], shade: 1 })
    addPart(headParts, box(0.038, 0.007, 0.012), p.hair, { pos: [0.039, 0.089, 0.106], rot: [0, 0, 0.12], shade: 1 })
    // mouth
    addPart(headParts, box(0.043, 0.006, 0.008), '#5b2c27', { pos: [0, 0.001, 0.105], shade: 1 })
    addPart(headParts, sphere(0.017, 8, 6), p.skin2, { pos: [0, -0.012, 0.104], scale: [1.4, 0.45, 0.4], shade: 0.95 })
    // ears
    addPart(headParts, sphere(0.014, 8, 6), p.skin, { pos: [-0.098, 0.062, 0.006], scale: [0.55, 1.5, 1.0], shade: 0.95 })
    addPart(headParts, sphere(0.014, 8, 6), p.skin, { pos: [0.098, 0.062, 0.006], scale: [0.55, 1.5, 1.0], shade: 0.95 })
    if (p.beard) {
      addPart(headParts, sphere(0.062, 10, 8), p.hair, { pos: [0, -0.035, 0.055], scale: [1.0, 0.7, 0.85], shade: 0.8 })
      addPart(headParts, box(0.09, 0.012, 0.02), p.hair, { pos: [0, -0.018, 0.103], shade: 0.8 })
    }

    // hair
    const hair = p.hair
    if (p.hairStyle === 'bun') {
      addPart(headParts, new THREE.SphereGeometry(0.108, 14, 8, 0, TAU, 0, Math.PI * 0.47), hair, { pos: [0, 0.088, -0.006], scale: [1.0, 1.08, 1.03], shade: 1.0 })
      addPart(headParts, sphere(0.093, 12, 9), hair, { pos: [0, 0.052, -0.048], scale: [0.96, 0.95, 0.82], shade: 0.95 })
      addPart(headParts, sphere(0.047, 10, 8), hair, { pos: [0, 0.09, -0.118], scale: [1, 1.1, 1], shade: 0.95 })
      addPart(headParts, capsule(0.023, 0.1, 8, 3), hair, { pos: [0.01, -0.02, -0.128], rot: [0.22, 0, -0.12], shade: 0.9 })
      addPart(headParts, box(0.024, 0.012, 0.02), p.accent, { pos: [0, 0.055, -0.128], shade: 0.9 })
      // fringe
      addPart(headParts, box(0.07, 0.026, 0.018), hair, { pos: [-0.02, 0.108, 0.09], rot: [0.1, 0, -0.16], shade: 0.95 })
      addPart(headParts, box(0.05, 0.018, 0.016), hair, { pos: [0.05, 0.11, 0.075], rot: [0.1, 0, 0.22], shade: 0.9 })
    } else if (p.hairStyle === 'hood') {
      addPart(headParts, new THREE.SphereGeometry(0.122, 14, 9, 0, TAU, 0, Math.PI * 0.56), p.top2, { pos: [0, 0.09, -0.018], scale: [1.05, 1.12, 1.08], shade: 0.9 })
      addPart(headParts, sphere(0.105, 12, 9), p.top2, { pos: [0, 0.045, -0.07], scale: [1.02, 0.95, 0.8], shade: 0.82 })
      addPart(headParts, sphere(0.073, 10, 8), '#121315', { pos: [0, -0.012, 0.06], scale: [1.02, 0.7, 0.62], shade: 0.9 })
      addPart(headParts, box(0.12, 0.022, 0.02), '#121315', { pos: [0, 0.032, 0.1], shade: 0.8 })
    } else if (p.hairStyle === 'buzz') {
      addPart(headParts, new THREE.SphereGeometry(0.105, 14, 8, 0, TAU, 0, Math.PI * 0.42), hair, { pos: [0, 0.083, -0.004], scale: [0.99, 1.02, 1.0], shade: 0.95 })
      addPart(headParts, sphere(0.09, 12, 8), hair, { pos: [0, 0.05, -0.04], scale: [0.9, 0.8, 0.65], shade: 0.9 })
    } else if (p.hairStyle !== 'bald') {
      addPart(headParts, new THREE.SphereGeometry(0.108, 14, 8, 0, TAU, 0, Math.PI * 0.49), hair, { pos: [0, 0.085, -0.005], scale: [1.01, 1.05, 1.02], shade: 1.0 })
      addPart(headParts, sphere(0.092, 12, 9), hair, { pos: [0, 0.05, -0.045], scale: [0.94, 0.92, 0.75], shade: 0.92 })
      addPart(headParts, box(0.075, 0.02, 0.02), hair, { pos: [-0.025, 0.105, 0.09], rot: [0.12, 0, -0.1], shade: 0.95 })
      addPart(headParts, box(0.035, 0.026, 0.016), hair, { pos: [0.045, 0.102, 0.088], rot: [0.1, 0, 0.2], shade: 0.9 })
      addPart(headParts, box(0.018, 0.035, 0.012), hair, { pos: [-0.089, 0.06, 0.055], rot: [0, 0, 0.1], shade: 0.85 })
      addPart(headParts, box(0.018, 0.035, 0.012), hair, { pos: [0.089, 0.06, 0.055], rot: [0, 0, -0.1], shade: 0.85 })
    }
    if (p.bandana) {
      addPart(headParts, new THREE.TorusGeometry(0.101, 0.013, 4, 18), p.accent, { pos: [0, 0.095, -0.005], rot: [Math.PI / 2, 0, 0], scale: [1.0, 1.0, 0.8], shade: 0.9 })
    }
    const headMesh = mergePart(headParts, this.bodyMat)
    head.add(headMesh)
    this.headMesh = headMesh

    // ---- arms ----
    for (const side of [-1, 1]) {
      const S = side === -1 ? 'L' : 'R'
      const sx = side * shoulderW
      const shoulder = new THREE.Group()
      shoulder.position.set(sx, 0.16, 0)
      chest.add(shoulder)
      this.joints['shoulder' + S] = shoulder

      const upperParts = []
      addPart(upperParts, sphere(0.066 * limbW, 10, 8), p.outfit === 'hoodie' || p.outfit === 'tee' ? p.top : p.skin, { pos: [0, 0, 0], scale: [1.05, 1.0, 1.0], shade: 0.98, aoY: 0.08 })
      if (p.outfit === 'hoodie' || p.outfit === 'tee' || p.outfit === 'gi') {
        const sleeveLen = p.outfit === 'hoodie' ? 0.15 : 0.09
        addPart(upperParts, capsule(0.049 * limbW, sleeveLen, 9, 3), p.top, { pos: [0, -0.075, 0], shade: 0.97, aoY: 0.06 })
        addPart(upperParts, capsule(0.043 * limbW, 0.09, 9, 3), p.skin, { pos: [0, -0.205, 0], shade: 0.98 })
      } else {
        addPart(upperParts, capsule(0.048 * limbW, 0.19, 9, 3), p.skin, { pos: [0, -0.115, 0], shade: 0.98, aoY: 0.06 })
      }
      addPart(upperParts, sphere(0.044 * limbW, 9, 7), p.skin, { pos: [0, -0.225, 0], shade: 0.96 })
      addPart(upperParts, sphere(0.041 * limbW, 9, 7), p.skin, { pos: [0, -0.29, 0], shade: 0.94 })
      if (p.tattoos) {
        addPart(upperParts, new THREE.CylinderGeometry(1, 1, 0.035, 10, 1, true), '#2e241f', { pos: [0, -0.16, 0], scale: [0.046 * limbW, 1, 0.046 * limbW], shade: 0.9 })
      }
      const upper = mergePart(upperParts, this.bodyMat)
      shoulder.add(upper)

      const elbow = new THREE.Group()
      elbow.position.y = -0.29
      shoulder.add(elbow)
      this.joints['elbow' + S] = elbow

      const foreParts = []
      addPart(foreParts, capsule(0.039 * limbW, 0.15, 9, 3), p.skin, { pos: [0, -0.1, 0], shade: 0.98, aoY: 0.05 })
      addPart(foreParts, sphere(0.041 * limbW, 9, 7), p.skin, { pos: [0, -0.05, 0.005], scale: [1.05, 1.2, 1.0], shade: 0.99 })
      addPart(foreParts, sphere(0.028 * limbW, 8, 6), p.skin, { pos: [0, -0.235, 0], shade: 0.96 })
      // wraps
      if (p.outfit === 'tank' || p.outfit === 'gi') {
        for (let w = 0; w < 3; w++) {
          addPart(foreParts, new THREE.CylinderGeometry(1, 1, 0.026, 10, 1, true), p.wrap, {
            pos: [0, -0.12 - w * 0.035, 0], scale: [0.041 * limbW, 1, 0.041 * limbW], shade: 0.98,
          })
        }
      } else if (p.outfit === 'hoodie') {
        addPart(foreParts, new THREE.CylinderGeometry(1, 1, 0.1, 10, 1, true), p.wrap, {
          pos: [0, -0.19, 0], scale: [0.042 * limbW, 1, 0.042 * limbW], shade: 0.9,
        })
      }
      if (p.tattoos) {
        addPart(foreParts, new THREE.CylinderGeometry(1, 1, 0.02, 10, 1, true), '#2e241f', { pos: [0, -0.08, 0], scale: [0.042 * limbW, 1, 0.042 * limbW], shade: 0.9 })
      }
      const fore = mergePart(foreParts, this.bodyMat)
      elbow.add(fore)

      const hand = new THREE.Group()
      hand.position.y = -0.255
      elbow.add(hand)
      this.joints['hand' + S] = hand

      const skin = p.outfit === 'hoodie' ? '#1b1c1e' : p.skin
      const fistParts = []
      addPart(fistParts, sphere(0.036, 9, 7), skin, { pos: [0, -0.038, 0.005], scale: [1.0, 1.1, 0.95], shade: 1.0 })
      addPart(fistParts, box(0.068, 0.055, 0.07), skin, { pos: [0, -0.058, 0.005], shade: 0.96 })
      for (let k = 0; k < 4; k++) {
        addPart(fistParts, sphere(0.0145, 7, 5), p.skin2, { pos: [-0.025 + k * 0.0167, -0.083, 0.025], scale: [1, 1, 1], shade: 0.92 })
      }
      addPart(fistParts, capsule(0.015, 0.03, 7, 2), skin, { pos: [-0.033, -0.05, 0.018], rot: [0.2, 0, 0.6], shade: 0.96 })
      const fist = mergePart(fistParts, this.bodyMat)
      hand.add(fist)

      const palmParts = []
      addPart(palmParts, box(0.066, 0.078, 0.024), skin, { pos: [0, -0.045, 0.008], shade: 0.98 })
      addPart(palmParts, sphere(0.033, 8, 6), skin, { pos: [0, -0.015, 0.006], scale: [1.0, 0.8, 0.8], shade: 1.0 })
      for (let k = 0; k < 4; k++) {
        addPart(palmParts, capsule(0.0105, 0.052, 6, 2), p.skin2, {
          pos: [-0.024 + k * 0.016, -0.112, 0.006], rot: [0.1, 0, (k - 1.5) * 0.06], shade: 0.96,
        })
      }
      addPart(palmParts, capsule(0.0125, 0.042, 6, 2), p.skin2, { pos: [-0.038, -0.062, 0.012], rot: [0.15, 0, 0.9], shade: 0.94 })
      const palm = mergePart(palmParts, this.bodyMat)
      hand.add(palm)

      if (S === 'L') { this.fistL = fist; this.palmL = palm } else { this.fistR = fist; this.palmR = palm }

      if (side === 1 && p.hasWeapon) {
        const machete = makeMachete()
        machete.position.set(0, -0.045, 0.02)
        machete.rotation.z = 0.1
        hand.add(machete)
        this.weapon = machete
        this.weaponMat = machete.userData.metalMat
      }
    }

    // ---- legs ----
    for (const side of [-1, 1]) {
      const S = side === -1 ? 'L' : 'R'
      const hip = new THREE.Group()
      hip.position.set(side * 0.102, -0.035, 0)
      hips.add(hip)
      this.joints['hip' + S] = hip

      const thighParts = []
      addPart(thighParts, sphere(0.083 * limbW * (female ? 1.02 : 1), 10, 8), p.pants, { pos: [0, -0.01, 0], shade: 0.96 })
      addPart(thighParts, capsule(0.071 * limbW, 0.27, 10, 3), p.pants, { pos: [0, -0.22, 0], shade: 0.98, aoY: 0.06 })
      addPart(thighParts, sphere(0.059 * limbW, 9, 7), p.pants, { pos: [0, -0.425, 0], shade: 0.94 })
      if (p.outfit === 'gi') {
        addPart(thighParts, box(0.13, 0.11, 0.012), p.top, { pos: [0, -0.36, 0.062], shade: 0.9 })
      }
      const thigh = mergePart(thighParts, this.bodyMat)
      hip.add(thigh)

      const knee = new THREE.Group()
      knee.position.y = -0.43
      hip.add(knee)
      this.joints['knee' + S] = knee

      const shinParts = []
      addPart(shinParts, capsule(0.055 * limbW, 0.24, 9, 3), p.pants, { pos: [0, -0.185, 0], shade: 0.98, aoY: 0.05 })
      addPart(shinParts, sphere(0.047 * limbW, 9, 7), p.pants, { pos: [0, -0.11, -0.012], scale: [1, 1.3, 1], shade: 0.99 })
      addPart(shinParts, sphere(0.034, 8, 6), p.skin, { pos: [0, -0.385, 0], shade: 0.94 })
      if (p.outfit === 'blade' || p.outfit === 'thug') { /* noop */ }
      if (p.bandana || p.outfit === 'hoodie') {
        for (let w = 0; w < 2; w++) {
          addPart(shinParts, new THREE.CylinderGeometry(1, 1, 0.024, 10, 1, true), p.wrap, {
            pos: [0, -0.15 - w * 0.05, 0], scale: [0.057 * limbW, 1, 0.057 * limbW], shade: 0.9,
          })
        }
      }
      const shin = mergePart(shinParts, this.bodyMat)
      knee.add(shin)

      const foot = new THREE.Group()
      foot.position.y = -0.405
      knee.add(foot)
      this.joints['foot' + S] = foot

      const footParts = []
      addPart(footParts, box(0.096, 0.048, 0.235), p.shoe, { pos: [0, -0.022, 0.055], shade: 0.95, aoY: 0.12 })
      addPart(footParts, sphere(0.048, 10, 7), p.shoe, { pos: [0, -0.018, 0.15], scale: [1.0, 0.72, 1.05], shade: 1.0 })
      addPart(footParts, box(0.1, 0.016, 0.245), p.sole, { pos: [0, -0.048, 0.055], shade: 0.9 })
      addPart(footParts, box(0.06, 0.012, 0.07), p.sole, { pos: [0, 0.008, 0.04], shade: 1.0 })
      const footMesh = mergePart(footParts, this.bodyMat)
      foot.add(footMesh)
    }

    // shadow
    const shadowMat = new THREE.MeshBasicMaterial({
      map: CharacterModel.shadowTex, transparent: true, opacity: 0.62, depthWrite: false,
      color: 0x000000, blending: THREE.NormalBlending,
    })
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.95), shadowMat)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.015
    shadow.renderOrder = 2
    this.group.add(shadow)
    this.shadow = shadow

    this.height = 1.72 * this.scale
    this._setStancePose()
  }

  static shadowTex = null
  static init(tex) { CharacterModel.shadowTex = tex }

  _setStancePose() {
    this.stance = STANCES[this.stanceName] || STANCES.thug
    for (const j of JOINTS) {
      if (!this._pose[j]) this._pose[j] = [0, 0, 0]
      this._pose[j] = [...this.stance[j]]
    }
    this._pose.hipY = this.stance.hipY
  }

  setStance(name) {
    if (!STANCES[name]) return
    this.stanceName = name
    this._setStancePose()
  }

  setOpenHands(open) {
    if (this.fistL) {
      this.fistL.visible = !open
      this.palmL.visible = open
      this.fistR.visible = !open
      this.palmR.visible = open
    }
    this.handsOpen = open
  }

  setWeaponVisible(v) {
    if (this.weapon) this.weapon.visible = v
  }

  play(clip, { speed = 1, onDone = null } = {}) {
    if (!clip) return
    this.action = { clip, t: 0, speed, onDone, hands: clip.hands }
    if (clip.hands === 'palm') this.setOpenHands(true)
    else if (clip.hands === 'fist') this.setOpenHands(false)
  }

  stopAction() {
    this.action = null
    if (this.p.handsOpen) this.setOpenHands(true)
    else this.setOpenHands(false)
  }

  get actionTime() { return this.action ? this.action.t : 0 }
  get actionDuration() { return this.action ? this.action.clip.duration : 0 }

  _sampleClip(clip, t) {
    const frames = clip.frames
    let a = frames[0], b = frames[frames.length - 1]
    for (let i = 0; i < frames.length - 1; i++) {
      if (t >= frames[i].t && t <= frames[i + 1].t) { a = frames[i]; b = frames[i + 1]; break }
    }
    const span = Math.max(0.0001, b.t - a.t)
    const u = smoothstep(clamp((t - a.t) / span, 0, 1))
    for (const j of JOINTS) {
      const av = a.pose[j] || this.stance[j]
      const bv = b.pose[j] || this.stance[j]
      const out = this._clipPose[j] || (this._clipPose[j] = [0, 0, 0])
      out[0] = lerp(av[0], bv[0], u)
      out[1] = lerp(av[1], bv[1], u)
      out[2] = lerp(av[2], bv[2], u)
    }
    this._clipPose.hipY = lerp(a.pose.hipY ?? this.stance.hipY, b.pose.hipY ?? this.stance.hipY, u)
    return this._clipPose
  }

  _applyPoseImmediate() {
    for (const j of JOINTS) {
      const p = this._pose[j]
      this.targetE.set(p[0], p[1], p[2])
      this.targetQ.setFromEuler(this.targetE)
      this.currentQ[j].copy(this.targetQ)
      this.joints[j].quaternion.copy(this.targetQ)
    }
    this.joints.hips.position.y = this.baseHipY + (this._pose.hipY || 0)
  }

  hitReaction(dx = 0, dz = 0, force = 1) {
    this.hitLeanX = clamp(this.hitLeanX + dx * force, -0.5, 0.5)
    this.hitLeanZ = clamp(this.hitLeanZ + dz * force, -0.4, 0.4)
    this.hitLeanV = Math.max(this.hitLeanV, force)
  }

  flash(color = 0xffffff, amount = 1) {
    this.flashColor.set(color)
    this.flashAmt = Math.max(this.flashAmt, amount)
  }

  setDead(side = 1) {
    this.dead = true
    this.deathT = 0
    this.deathSide = side
    this.action = null
    this.setWeaponVisible(false)
  }

  update(dt, opts = {}) {
    const time = opts.time || 0
    const speed = opts.speed || 0
    const moving = speed > 0.05
    const blocking = !!opts.blocking
    const base = this.stance

    // start from stance
    for (const j of JOINTS) {
      const src = base[j]
      const dst = this._pose[j]
      dst[0] = src[0]; dst[1] = src[1]; dst[2] = src[2]
    }
    let hipY = base.hipY

    // idle breathing
    const breath = Math.sin(time * 1.7 + this.walkPhase) * 0.012
    this._pose.chest[0] += breath
    this._pose.head[1] += Math.sin(time * 0.7 + this.walkPhase) * 0.03
    this._pose.shoulderL[2] += Math.sin(time * 1.1) * 0.012
    this._pose.shoulderR[2] -= Math.sin(time * 1.1) * 0.012

    // locomotion
    if (moving) {
      const amt = clamp(speed / 2.6, 0, 1)
      this.walkPhase += dt * (4.2 + speed * 1.2)
      const s = Math.sin(this.walkPhase)
      const c = Math.cos(this.walkPhase)
      this._pose.hipL[0] += s * 0.52 * amt
      this._pose.hipR[0] += -s * 0.52 * amt
      this._pose.kneeL[0] += (0.18 + Math.max(0, s) * 0.52) * amt
      this._pose.kneeR[0] += (0.18 + Math.max(0, -s) * 0.52) * amt
      this._pose.footL[0] += -s * 0.2 * amt
      this._pose.footR[0] += s * 0.2 * amt
      this._pose.shoulderL[0] += -s * 0.14 * amt
      this._pose.shoulderR[0] += s * 0.14 * amt
      this._pose.spine[0] += 0.05 * amt
      this._pose.chest[1] += s * 0.035 * amt
      hipY += Math.abs(Math.sin(this.walkPhase * 2)) * 0.022 * amt
    }

    // block blend
    const blockTarget = blocking ? 1 : 0
    this.blockWeight = damp(this.blockWeight, blockTarget, 18, dt)
    if (this.blockWeight > 0.002) {
      const w = this.blockWeight
      for (const j of JOINTS) {
        if (BLOCK_POSE[j]) {
          const bp = BLOCK_POSE[j]
          this._pose[j][0] = lerp(this._pose[j][0], bp[0], w)
          this._pose[j][1] = lerp(this._pose[j][1], bp[1], w)
          this._pose[j][2] = lerp(this._pose[j][2], bp[2], w)
        }
      }
      hipY = lerp(hipY, BLOCK_POSE.hipY, w)
    }

    // action
    if (this.action) {
      const a = this.action
      a.t += dt * a.speed
      const clip = a.clip
      const clipPose = this._sampleClip(clip, Math.min(a.t, clip.duration))
      // blend in fast, out at the tail
      let w = 1
      if (a.t < 0.04) w = smoothstep(a.t / 0.04)
      const tail = clip.duration - a.t
      if (tail < 0.08) w = clamp(tail / 0.08, 0, 1) * w
      w = clamp(w, 0, 1)
      for (const j of JOINTS) {
        const cp = clipPose[j]
        this._pose[j][0] = lerp(this._pose[j][0], cp[0], w)
        this._pose[j][1] = lerp(this._pose[j][1], cp[1], w)
        this._pose[j][2] = lerp(this._pose[j][2], cp[2], w)
      }
      hipY = lerp(hipY, clipPose.hipY, w)
      if (a.t >= clip.duration) {
        const cb = a.onDone
        this.action = null
        if (cb) cb()
        if (this.p.handsOpen) this.setOpenHands(true)
        else this.setOpenHands(false)
      }
    }

    // hit reaction
    if (this.hitLeanV > 0.001) {
      this.hitLeanV = damp(this.hitLeanV, 0, 10, dt)
      const hx = this.hitLeanX * this.hitLeanV
      const hz = this.hitLeanZ * this.hitLeanV
      this._pose.chest[0] -= hx
      this._pose.spine[0] -= hx * 0.5
      this._pose.head[0] -= hx * 0.8
      this._pose.chest[2] += hz
      this._pose.head[2] += hz * 0.6
      this.hitLeanX = damp(this.hitLeanX, 0, 8, dt)
      this.hitLeanZ = damp(this.hitLeanZ, 0, 8, dt)
    }

    // death
    if (this.dead) {
      this.deathT += dt
      const t = clamp(this.deathT / 0.72, 0, 1)
      const e = 1 - Math.pow(1 - t, 3)
      this.body.rotation.x = -1.48 * e * this.deathSide
      this.body.rotation.z = 0.16 * e * this.deathSide
      this.body.position.y = -0.03 * e
      this.body.position.z = 0.06 * e * this.deathSide
      for (const j of JOINTS) {
        if (DEATH_POSE[j]) {
          const dp = DEATH_POSE[j]
          this._pose[j][0] = lerp(this._pose[j][0], dp[0], 0.2)
          this._pose[j][1] = lerp(this._pose[j][1], dp[1], 0.2)
          this._pose[j][2] = lerp(this._pose[j][2], dp[2], 0.2)
        }
      }
    }

    // apply quaternions
    const lambda = this.action ? 36 : 26
    const alpha = 1 - Math.exp(-lambda * dt)
    for (const j of JOINTS) {
      const p = this._pose[j]
      this.targetE.set(p[0], p[1], p[2])
      this.targetQ.setFromEuler(this.targetE)
      this.currentQ[j].slerp(this.targetQ, alpha)
      this.joints[j].quaternion.copy(this.currentQ[j])
    }
    this.joints.hips.position.y = damp(this.joints.hips.position.y, this.baseHipY + hipY, 18, dt)

    // flash decay
    if (this.flashAmt > 0.001) {
      this.flashAmt = Math.max(0, this.flashAmt - dt * 5.2)
      this.bodyMat.emissive.copy(this.flashColor).multiplyScalar(this.flashAmt * 0.9)
      if (this.weaponMat) {
        this.weaponMat.emissive.copy(this.flashColor).multiplyScalar(this.flashAmt * 0.7)
      }
    } else if (this.flashAmt !== 0) {
      this.flashAmt = 0
      this.bodyMat.emissive.setRGB(0, 0, 0)
      if (this.weaponMat) this.weaponMat.emissive.setRGB(0, 0, 0)
    }

    // shadow
    if (this.shadow) {
      const s = this.dead ? 1.15 : 1
      this.shadow.scale.setScalar(s)
      this.shadow.material.opacity = this.dead ? 0.45 : 0.62
    }
  }

  chestWorld(out = new THREE.Vector3()) {
    return this.chestRef.getWorldPosition(out)
  }

  headWorld(out = new THREE.Vector3()) {
    return this.headRef.getWorldPosition(out)
  }

  handWorld(side, out = new THREE.Vector3()) {
    return this.joints['hand' + side].getWorldPosition(out)
  }

  spawnGhost(scene, color = 0x8ce9ff, opacity = 0.22) {
    const ghost = this.body.clone(true)
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending,
    })
    ghost.traverse((o) => { if (o.isMesh) { o.material = mat; o.castShadow = false } })
    ghost.position.copy(this.group.position)
    ghost.rotation.copy(this.group.rotation)
    ghost.scale.copy(this.group.scale)
    ghost.position.y += 0.001
    scene.add(ghost)
    return { obj: ghost, mat, life: 0, max: 0.28 }
  }

  dispose() {
    this.group.traverse((o) => {
      if (o.isMesh) {
        o.geometry?.dispose?.()
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.())
        else o.material?.dispose?.()
      }
    })
  }
}
