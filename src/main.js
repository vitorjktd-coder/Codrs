import {
  THREE, clamp, damp, dampAngle, lerp, rand, pick, chance, TAU,
  formatScore, angleDelta,
} from './lib.js'
import { CharacterModel } from './character.js'
import { World } from './world.js'
import { FX, CameraRig, ScreenFX } from './fx.js'
import { AudioEngine } from './audio.js'
import { Input } from './input.js'
import { UI } from './ui.js'
import { MOVES, MOVE_META, DODGE_POSE } from './poses.js'

/* ------------------------------------------------------------------ */
/* TUNING                                                              */
/* ------------------------------------------------------------------ */

const TOTAL_WAVES = 6
const COMBO_WINDOW = 2.7
const PLAYER_RADIUS = 0.36
const HALL_X = 2.26
const HALL_Z = 17.1

const WAVES = [
  { name: 'THE CORRIDOR', sub: 'FOUR HOSTILES INBOUND', thug: 4, blade: 0, brute: 0 },
  { name: 'BAD SIGNAL', sub: 'FIVE HOSTILES · BLADES IN THE FOG', thug: 3, blade: 2, brute: 0 },
  { name: 'NO VACANCY', sub: 'SIX HOSTILES · ONE HEAVY', thug: 3, blade: 2, brute: 1 },
  { name: 'THE LONG HALL', sub: 'SEVEN HOSTILES · STEEL AND BONE', thug: 3, blade: 3, brute: 1 },
  { name: 'RED SHIFT', sub: 'NINE HOSTILES · NO MERCY', thug: 4, blade: 4, brute: 1 },
  { name: 'THE RED HOUR', sub: 'TEN HOSTILES · SURVIVE THE HOUR', thug: 4, blade: 4, brute: 2 },
]

const PLAYER_STATS = {
  lin: { speed: 3.12, hp: 100 },
  kenji: { speed: 2.94, hp: 100 },
}

const ENEMY_TYPES = {
  thug: {
    hp: 34, speed: 1.56, damage: 8, range: 1.46, attack: 'punch',
    cooldown: [1.15, 2.1], radius: 0.37, score: 120, mass: 1,
  },
  blade: {
    hp: 30, speed: 1.78, damage: 13, range: 1.86, attack: 'swing',
    cooldown: [1.35, 2.55], radius: 0.39, score: 170, mass: 0.9,
  },
  brute: {
    hp: 82, speed: 1.12, damage: 17, range: 1.68, attack: 'smash',
    cooldown: [2.0, 3.3], radius: 0.5, score: 320, mass: 1.5,
  },
}

const DODGE_CLIP = {
  duration: 0.36,
  hands: 'fist',
  frames: [
    { t: 0, pose: {} },
    { t: 0.07, pose: DODGE_POSE },
    { t: 0.22, pose: DODGE_POSE },
    { t: 0.36, pose: {} },
  ],
}

/* ------------------------------------------------------------------ */
/* SCENE                                                               */
/* ------------------------------------------------------------------ */

const canvas = document.getElementById('game')
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: true, powerPreference: 'high-performance', alpha: false,
})
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.08
renderer.setClearColor(0x050708, 1)

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100)

const world = new World(scene, renderer)
CharacterModel.init(world.tex.shadow)

const fx = new FX(scene, world)
const cameraRig = new CameraRig(camera, world)
const screenFX = new ScreenFX()
const audio = new AudioEngine()
const input = new Input()

/* ------------------------------------------------------------------ */
/* STATE                                                               */
/* ------------------------------------------------------------------ */

const state = {
  mode: 'menu',
  prevMode: 'playing',
  char: 'lin',
  wave: 0,
  waveActive: false,
  startTimer: 0,
  nextWaveTimer: 0,
  victoryTimer: 0,
  spawnQueue: [],
  spawnTimer: 0,
  activeAttacks: 0,
  score: 0,
  kills: 0,
  executions: 0,
  combo: 0,
  maxCombo: 0,
  comboTimer: 0,
  elapsed: 0,
  realElapsed: 0,
  menuTime: 0,
  slowTimer: 0,
  slowScale: 1,
  letterboxTimer: 0,
  deathTimer: 0,
  quality: 'high',
  hudTimer: 0,
  lastHud: {},
}

const player = {
  model: null,
  position: new THREE.Vector3(0, 0, 0),
  yaw: 0,
  hp: 100,
  maxHp: 100,
  flow: 0,
  blocking: false,
  blockStart: 0,
  action: null,
  queuedLight: false,
  invuln: 0,
  dodgeCd: 0,
  hurtPulse: 0,
  dash: new THREE.Vector3(),
  knock: new THREE.Vector3(),
  speed: 0,
  dead: false,
}

const enemies = []
const menuModels = {}
let enemySerial = 0

const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const _dir = new THREE.Vector3()

/* ------------------------------------------------------------------ */
/* UI / AUDIO WIRING                                                   */
/* ------------------------------------------------------------------ */

const ui = new UI({
  onSelect: (char) => {
    state.char = char
    placeMenuModels()
    const model = menuModels[char]
    if (model) model.flash(0xffffff, 0.35)
    audio.sfx('ui')
  },
  onStart: (char) => startRun(char),
  onResume: () => resumeGame(),
  onRestart: () => startRun(state.char || ui.selected),
  onQuit: () => toMenu(),
  onMute: () => {
    const muted = audio.toggleMuted()
    return muted
  },
  onQuality: () => toggleQuality(),
})

world.onFlicker = (z) => {
  if (state.mode !== 'playing' && state.mode !== 'dying') return
  const pan = clamp((z - player.position.z) / 12, -0.7, 0.7)
  audio.sfx('flicker', { pan })
  cameraRig.addTrauma(0.025)
}

world.onShutterSlam = () => {
  if (state.mode !== 'playing' && state.mode !== 'dying') return
  audio.sfx('slam')
  cameraRig.addTrauma(0.32)
  screenFX.hit('255,170,120', 0.08)
}

/* ------------------------------------------------------------------ */
/* MENU MODELS                                                         */
/* ------------------------------------------------------------------ */

function buildMenuModels() {
  for (const key of ['lin', 'kenji']) {
    const model = new CharacterModel(key, { seed: key === 'lin' ? 17 : 29 })
    model.group.visible = false
    scene.add(model.group)
    menuModels[key] = model
  }
  placeMenuModels()
}

function placeMenuModels() {
  const lin = menuModels.lin
  const kenji = menuModels.kenji
  if (lin) {
    lin.group.position.set(-0.08, 0, 1.35)
    lin.group.rotation.y = 0.04
    lin.group.visible = state.mode === 'menu' && state.char === 'lin'
  }
  if (kenji) {
    kenji.group.position.set(0.24, 0, 1.35)
    kenji.group.rotation.y = 0.1
    kenji.group.visible = state.mode === 'menu' && state.char === 'kenji'
  }
}

/* ------------------------------------------------------------------ */
/* RUN LIFECYCLE                                                       */
/* ------------------------------------------------------------------ */

function startRun(char) {
  const nextChar = (char === 'lin' || char === 'kenji') ? char : (state.char || 'lin')
  state.char = nextChar
  state.mode = 'playing'
  state.prevMode = 'playing'
  state.wave = 0
  state.waveActive = false
  state.startTimer = 1.15
  state.nextWaveTimer = 0
  state.victoryTimer = 0
  state.spawnQueue = []
  state.spawnTimer = 0
  state.activeAttacks = 0
  state.score = 0
  state.kills = 0
  state.executions = 0
  state.combo = 0
  state.maxCombo = 0
  state.comboTimer = 0
  state.elapsed = 0
  state.realElapsed = 0
  state.slowTimer = 0
  state.slowScale = 1
  state.letterboxTimer = 0
  state.deathTimer = 0
  state.lastHud = {}

  cleanupRun()
  createPlayer()
  for (const key of ['lin', 'kenji']) menuModels[key].group.visible = false

  ui.hideModals()
  ui.beginGame()
  ui.setFighter(nextChar)
  ui.setHealth(player.hp, player.maxHp)
  ui.setFlow(0)
  ui.setWave(1, TOTAL_WAVES, 0)
  ui.setScore(0)
  ui.setCombo(0)
  ui.setRank('C')
  ui.setQuality(state.quality)
  ui.setMuted(audio.muted)
  ui.showExecute(false)
  ui.hideBanner()

  const touchUI = document.getElementById('touch-ui')
  touchUI.classList.toggle('hidden', !input.isTouch)

  world.setMenuMode(false)
  world.setShutters(false, true)
  screenFX.setLetterbox(false)
  screenFX.setDamage(0)
  screenFX.flash = 0
  screenFX.speed = 0
  camera.fov = 58
  camera.updateProjectionMatrix()
  cameraRig.yaw = 0
  cameraRig.zoom = 0
  cameraRig.zoomTarget = 0
  cameraRig.trauma = 0
  cameraRig.fovKick = 0
  cameraRig.fov = 58
  cameraRig.lockTarget = null
  cameraRig.snapTo(player)

  input.enabled = true
  input.clear()

  audio.init().then(() => {
    if (state.mode === 'menu') return
    audio.startMusic()
    audio.setIntensity(0.22)
  }).catch(() => {})
}

function cleanupRun() {
  if (player.model) {
    scene.remove(player.model.group)
    player.model.dispose()
    player.model = null
  }
  for (const e of enemies) removeEnemy(e)
  enemies.length = 0
  player.action = null
  player.dead = false
  player.position.set(0, 0, 0)
  player.dash.set(0, 0, 0)
  player.knock.set(0, 0, 0)
  player.flow = 0
  player.invuln = 0
  player.dodgeCd = 0
  player.hurtPulse = 0
  player.blocking = false
  player.queuedLight = false
  player.yaw = 0
  player.hp = PLAYER_STATS[state.char]?.hp || 100
  player.maxHp = player.hp
}

function createPlayer() {
  const model = new CharacterModel(state.char, { seed: state.char === 'lin' ? 13 : 31 })
  model.group.position.set(0, 0, 0)
  model.group.rotation.y = 0
  scene.add(model.group)
  player.model = model
  player.position.set(0, 0, 0)
  player.yaw = 0
  player.hp = PLAYER_STATS[state.char]?.hp || 100
  player.maxHp = player.hp
  player.flow = 0
  player.blocking = false
  player.blockStart = 0
  player.action = null
  player.queuedLight = false
  player.invuln = 0
  player.dodgeCd = 0
  player.hurtPulse = 0
  player.dash.set(0, 0, 0)
  player.knock.set(0, 0, 0)
  player.speed = 0
  player.dead = false
  model.setStance(state.char === 'lin' ? 'wingchun' : 'karate')
}

function toMenu() {
  state.mode = 'menu'
  state.prevMode = 'menu'
  cleanupRun()
  state.char = ui.selected
  state.combo = 0
  state.comboTimer = 0
  state.score = 0
  state.wave = 0
  state.waveActive = false
  state.nextWaveTimer = 0
  state.victoryTimer = 0
  state.letterboxTimer = 0

  for (const key of ['lin', 'kenji']) {
    const m = menuModels[key]
    m.group.visible = key === state.char
    m.dead = false
    m.deathT = 0
    m.body.rotation.set(0, 0, 0)
    m.body.position.set(0, 0, 0)
    m.stopAction()
  }
  placeMenuModels()

  ui.showMenu()
  ui.hideBanner()
  ui.showExecute(false)
  ui.showPause(false)
  document.getElementById('touch-ui').classList.add('hidden')

  world.setMenuMode(true)
  world.setShutters(false, true)
  screenFX.setLetterbox(false)
  screenFX.setDamage(0)
  screenFX.flash = 0
  screenFX.speed = 0
  camera.fov = 50
  camera.updateProjectionMatrix()
  cameraRig.lockTarget = null
  audio.stopMusic()
  input.enabled = false
  input.clear()
}

function pauseGame() {
  if (state.mode !== 'playing' && state.mode !== 'dying') return
  state.prevMode = state.mode
  state.mode = 'paused'
  ui.showPause(true)
  document.getElementById('touch-ui').classList.add('hidden')
  input.clear()
}

function resumeGame() {
  if (state.mode !== 'paused') return
  state.mode = state.prevMode === 'dying' ? 'dying' : 'playing'
  ui.showPause(false)
  document.getElementById('touch-ui').classList.toggle('hidden', !input.isTouch)
  input.clear()
}

function toggleQuality() {
  state.quality = state.quality === 'high' ? 'low' : 'high'
  applyQuality()
  ui.setQuality(state.quality)
  return state.quality
}

function applyQuality() {
  const cap = state.quality === 'high' ? (input.isTouch ? 1.8 : 2) : 1
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap))
  renderer.setSize(window.innerWidth, window.innerHeight)
  if (world.dust) world.dust.visible = state.quality === 'high'
  if (world.cones) for (const c of world.cones) c.visible = state.quality === 'high'
  if (fx.embers) fx.embers.points.visible = state.quality === 'high'
}

/* ------------------------------------------------------------------ */
/* WAVES / ENEMIES                                                     */
/* ------------------------------------------------------------------ */

function beginWave(n) {
  const w = WAVES[n - 1]
  if (!w) return
  state.wave = n
  state.waveActive = true
  state.nextWaveTimer = 0
  state.victoryTimer = 0
  state.spawnQueue = buildWaveQueue(w)
  state.spawnTimer = 0.42
  state.activeAttacks = 0
  ui.setWave(n, TOTAL_WAVES, state.spawnQueue.length)
  ui.banner(`WAVE ${String(n).padStart(2, '0')}`, w.name, w.sub, 2600)
  audio.sfx('wave')
  audio.setIntensity(0.22 + n * 0.1)
  world.setShutters(false)
  cameraRig.addTrauma(0.16)
  screenFX.speedLines(0.25)
}

function buildWaveQueue(w) {
  const list = []
  for (let i = 0; i < w.thug; i++) list.push('thug')
  for (let i = 0; i < w.blade; i++) list.push('blade')
  for (let i = 0; i < w.brute; i++) list.push('brute')
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

function spawnEnemy(kind) {
  const type = ENEMY_TYPES[kind]
  const waveScale = 1 + (state.wave - 1) * 0.13
  const dmgScale = 0.72 + (state.wave - 1) * 0.085
  const model = new CharacterModel(kind, { seed: Math.floor(rand(1, 99999)) })

  let side = chance(0.5) ? 1 : -1
  let z = side * rand(17.9, 19.3)
  if (Math.abs(z - player.position.z) < 7.5) {
    side *= -1
    z = side * rand(17.9, 19.3)
  }
  const x = rand(-1.65, 1.65)
  const yaw = Math.atan2(player.position.x - x, player.position.z - z)
  model.group.position.set(x, 0, z)
  model.group.rotation.y = yaw
  scene.add(model.group)

  const e = {
    id: ++enemySerial,
    kind,
    model,
    position: new THREE.Vector3(x, 0, z),
    yaw,
    hp: type.hp * waveScale,
    maxHp: type.hp * waveScale,
    speed: type.speed * (1 + (state.wave - 1) * 0.018),
    damage: type.damage * dmgScale,
    attackRange: type.range,
    attackName: type.attack,
    attackCd: rand(0.5, 1.6),
    state: 'approach',
    stateTimer: 0,
    spawnGrace: 0.7,
    strafeDir: chance(0.5) ? 1 : -1,
    strafePhase: rand(0, TAU),
    knock: new THREE.Vector3(),
    attacking: false,
    hasToken: false,
    attackHitDone: false,
    deathTimer: 0,
    alive: true,
    executable: false,
    seed: rand(0, 100),
    bar: createHealthBar(kind),
    barShow: 0,
  }
  enemies.push(e)

  fx.dustPuff(_v1.set(x, 0.1, z), 12, 1.4)
  fx.ring(_v1.set(x, 0.9, z), { color: 0xff5a3a, scale: 0.5, life: 0.3 })
  audio.sfx('step', { pan: clamp((x - player.position.x) / 3, -1, 1) })
}

function createHealthBar(kind) {
  const group = new THREE.Group()
  const width = 0.9
  const backMat = new THREE.MeshBasicMaterial({
    color: 0x050606, transparent: true, opacity: 0.62, depthWrite: false, depthTest: false, fog: false,
  })
  const back = new THREE.Mesh(new THREE.PlaneGeometry(width + 0.035, 0.075), backMat)
  const fillGeo = new THREE.PlaneGeometry(width, 0.045)
  fillGeo.translate(width / 2, 0, 0)
  const fillMat = new THREE.MeshBasicMaterial({
    color: kind === 'brute' ? 0xff8a3d : 0xff3b2f,
    transparent: true, opacity: 0.96, depthWrite: false, depthTest: false, fog: false,
  })
  const fill = new THREE.Mesh(fillGeo, fillMat)
  fill.position.set(-width / 2, 0, 0.002)
  back.renderOrder = 18
  fill.renderOrder = 19
  group.add(back, fill)
  group.visible = false
  scene.add(group)
  return { group, fill, width, back, backMat, fillMat }
}

function removeEnemy(e) {
  if (!e) return
  if (e.bar?.group) {
    scene.remove(e.bar.group)
    e.bar.group.traverse((o) => {
      if (o.isMesh) {
        o.geometry?.dispose?.()
        o.material?.dispose?.()
      }
    })
  }
  if (e.model) {
    scene.remove(e.model.group)
    e.model.dispose()
  }
  if (e.hasToken) releaseEnemyToken(e)
}

function countAlive() {
  let n = 0
  for (const e of enemies) if (e.alive) n++
  return n
}

function hostilesLeft() {
  return countAlive() + state.spawnQueue.length
}

function maxActiveEnemies() {
  return Math.min(10, 4 + state.wave)
}

function updateSpawning(dt) {
  if (!state.waveActive) return
  if (state.spawnQueue.length === 0) return
  if (state.spawnTimer > 0) {
    state.spawnTimer -= dt
    return
  }
  if (countAlive() >= maxActiveEnemies()) {
    state.spawnTimer = 0.2
    return
  }
  const kind = state.spawnQueue.shift()
  spawnEnemy(kind)
  state.spawnTimer = rand(0.24, 0.5)
}

/* ------------------------------------------------------------------ */
/* PLAYER                                                              */
/* ------------------------------------------------------------------ */

function updatePlayer(dt) {
  if (!player.model) return
  player.invuln = Math.max(0, player.invuln - dt)
  player.dodgeCd = Math.max(0, player.dodgeCd - dt)
  player.hurtPulse = Math.max(0, player.hurtPulse - dt * 2.4)

  if (player.dead) {
    player.model.update(dt, { time: state.elapsed, speed: 0 })
    player.model.group.position.set(player.position.x, 0, player.position.z)
    player.model.group.rotation.y = player.yaw
    return
  }

  const move = input.move
  let mx = move.x
  let my = move.y
  let mlen = Math.hypot(mx, my)
  if (mlen > 1) { mx /= mlen; my /= mlen; mlen = 1 }

  const camYaw = cameraRig.yaw
  const fwdX = Math.sin(camYaw)
  const fwdZ = Math.cos(camYaw)
  const rightX = Math.cos(camYaw)
  const rightZ = -Math.sin(camYaw)
  let dx = rightX * mx + fwdX * my
  let dz = rightZ * mx + fwdZ * my
  const dlen = Math.hypot(dx, dz)
  const moving = dlen > 0.08

  // block
  const wantBlock = input.block && !player.action
  if (wantBlock && !player.blocking) player.blockStart = state.elapsed
  player.blocking = wantBlock

  // dodge
  if (input.consume('dodge') && player.dodgeCd <= 0 && !player.action) {
    startDodge(dx, dz, dlen)
  }

  // attacks / special / execution
  const execTarget = findExecuteTarget()
  if (input.consume('execute') && execTarget && !player.action) {
    startFinisher(execTarget)
  }
  if (!player.action) {
    if (input.consume('special')) {
      if (player.flow >= 100) startPlayerMove('special')
      else {
        ui.toast('FLOW NOT READY', 900)
        audio.sfx('ui')
      }
    }
    if (input.consume('heavy') && !player.action) {
      const name = state.combo >= 2
        ? (state.char === 'lin' ? 'sweep' : 'axe')
        : 'heavy'
      startPlayerMove(name)
    }
    if (input.consume('light') && !player.action) {
      startPlayerMove('light1')
    }
  } else if (player.action.kind === 'attack' && player.action.name.startsWith('light')) {
    if (input.consume('light')) player.queuedLight = true
  } else {
    input.consume('light')
    input.consume('heavy')
    input.consume('special')
  }

  // facing
  let targetYaw = player.yaw
  if (player.action && player.action.kind === 'attack') {
    const t = player.action.target || findAttackTarget(player.action.meta)
    if (t && t.alive) {
      targetYaw = Math.atan2(t.position.x - player.position.x, t.position.z - player.position.z)
    }
  } else if (moving && !player.blocking) {
    targetYaw = Math.atan2(dx, dz)
  } else if (!player.action) {
    const t = findNearestEnemy(4.4, true, 1.05)
    if (t) targetYaw = Math.atan2(t.position.x - player.position.x, t.position.z - player.position.z)
  }
  player.yaw = dampAngle(player.yaw, targetYaw, player.action ? 16 : 11, dt)

  // movement
  let speed = PLAYER_STATS[state.char]?.speed || 3
  if (player.blocking) speed *= 0.48
  if (player.action) speed *= player.action.kind === 'dodge' ? 0 : 0.12

  if (moving && !player.action) {
    player.position.x += (dx / dlen) * speed * dt
    player.position.z += (dz / dlen) * speed * dt
    player.speed = speed
  } else {
    player.speed = 0
  }

  // lunge / knock impulses
  player.position.x += (player.dash.x + player.knock.x) * dt
  player.position.z += (player.dash.z + player.knock.z) * dt
  player.dash.multiplyScalar(Math.exp(-8.5 * dt))
  player.knock.multiplyScalar(Math.exp(-6.5 * dt))

  player.position.x = clamp(player.position.x, -HALL_X, HALL_X)
  player.position.z = clamp(player.position.z, -HALL_Z, HALL_Z)

  // hit window
  if (player.action && player.action.meta && !player.action.hitDone) {
    const meta = player.action.meta
    if (player.model.actionTime >= meta.hitAt) {
      player.action.hitDone = true
      resolvePlayerHit(player.action)
    }
  }

  // update model
  player.model.group.position.set(player.position.x, 0, player.position.z)
  player.model.group.rotation.y = player.yaw
  player.model.update(dt, {
    time: state.elapsed,
    speed: player.speed,
    blocking: player.blocking,
  })
}

function startDodge(dx, dz, dlen) {
  let ddx = dx
  let ddz = dz
  if (dlen < 0.1) {
    ddx = -Math.sin(player.yaw)
    ddz = -Math.cos(player.yaw)
  } else {
    ddx /= dlen
    ddz /= dlen
  }
  player.yaw = Math.atan2(ddx, ddz)
  player.dash.x = ddx * 9.2
  player.dash.z = ddz * 9.2
  player.invuln = Math.max(player.invuln, 0.34)
  player.dodgeCd = 0.72
  player.flow = Math.max(0, player.flow - 8)
  player.blocking = false
  const action = { kind: 'dodge', name: 'dodge', meta: null, hitDone: true, target: null, finisher: false }
  player.action = action
  player.model.play(DODGE_CLIP, {
    speed: 1,
    onDone: () => {
      if (player.action === action) player.action = null
    },
  })
  const ghost = player.model.spawnGhost(scene, 0x8ce9ff, 0.2)
  fx.addGhost(ghost)
  fx.dustPuff(_v1.set(player.position.x, 0.06, player.position.z), 9, 1.1)
  screenFX.speedLines(0.55)
  cameraRig.kickFov(2.5)
  cameraRig.addTrauma(0.08)
  audio.sfx('whoosh', { pan: 0 })
}

function startPlayerMove(name, opts = {}) {
  if (player.dead || !player.model) return
  const clips = MOVES[state.char]
  const metas = MOVE_META[state.char]
  const clip = clips?.[name]
  const meta = metas?.[name]
  if (!clip || !meta) return

  const finisherTarget = opts.finisherTarget || null
  let target = finisherTarget
  if (!target) {
    target = findAttackTarget(meta)
    if (target) {
      player.yaw = Math.atan2(target.position.x - player.position.x, target.position.z - player.position.z)
    }
  } else {
    player.yaw = Math.atan2(target.position.x - player.position.x, target.position.z - player.position.z)
  }

  player.blocking = false
  player.queuedLight = false
  const action = {
    kind: meta.finisher ? 'finisher' : 'attack',
    name,
    clip,
    meta,
    hitDone: false,
    target,
    finisher: !!meta.finisher,
    started: state.elapsed,
  }
  player.action = action

  const lunge = meta.lunge || 0
  player.dash.x += Math.sin(player.yaw) * lunge * 2.35
  player.dash.z += Math.cos(player.yaw) * lunge * 2.35

  if (name === 'special') {
    player.flow = 0
    screenFX.setLetterbox(true)
    screenFX.speedLines(1)
    cameraRig.kickFov(8)
    cameraRig.punchIn(0.55)
    cameraRig.addTrauma(0.12)
    slowmo(0.55, 0.32)
    audio.sfx('special')
    const ghost = player.model.spawnGhost(scene, 0x8ce9ff, 0.2)
    fx.addGhost(ghost)
    ui.toast('FLOW BREAK', 900)
  } else if (name === 'finisher') {
    screenFX.setLetterbox(true)
    screenFX.speedLines(0.8)
    cameraRig.punchIn(0.95)
    cameraRig.kickFov(7)
    slowmo(0.45, 0.85)
    audio.sfx('execute')
    const ghost = player.model.spawnGhost(scene, 0xff5a3a, 0.18)
    fx.addGhost(ghost)
  } else if (name === 'heavy' || name === 'sweep' || name === 'axe') {
    screenFX.speedLines(0.32)
    cameraRig.kickFov(2.5)
    audio.sfx('whoosh', { pan: 0, power: 1.4 })
  } else {
    audio.sfx('whoosh', { pan: 0, power: 0.7 })
  }

  player.model.play(clip, {
    speed: 1,
    onDone: () => {
      if (player.action === action) onPlayerActionDone(action)
    },
  })
}

function onPlayerActionDone(action) {
  player.action = null
  if (action.finisher) {
    screenFX.setLetterbox(false)
    player.invuln = Math.max(player.invuln, 0.35)
    if (state.mode === 'playing') ui.toast('CLEAN', 700)
  } else if (action.name === 'special') {
    if (state.letterboxTimer <= 0) screenFX.setLetterbox(false)
  }

  if (action.kind === 'attack' && action.name.startsWith('light') && player.queuedLight) {
    const next = action.meta?.next
    player.queuedLight = false
    if (next) {
      startPlayerMove(next)
      return
    }
  }
  player.queuedLight = false
}

function findNearestEnemy(maxDist = 5, frontOnly = false, halfAngle = Math.PI) {
  let best = null
  let bestD = Infinity
  const fxDir = Math.sin(player.yaw)
  const fzDir = Math.cos(player.yaw)
  for (const e of enemies) {
    if (!e.alive) continue
    const dx = e.position.x - player.position.x
    const dz = e.position.z - player.position.z
    const d = Math.hypot(dx, dz)
    if (d > maxDist || d < 0.001) continue
    if (frontOnly) {
      const dot = (dx * fxDir + dz * fzDir) / d
      if (dot < Math.cos(halfAngle)) continue
    }
    if (d < bestD) { best = e; bestD = d }
  }
  return best
}

function findAttackTarget(meta) {
  if (!meta) return null
  return findNearestEnemy(meta.range + 1.65, true, Math.min(Math.PI, meta.arc * 0.5 + 0.7))
}

function findExecuteTarget() {
  if (player.dead || player.action) return null
  let best = null
  let bestD = Infinity
  for (const e of enemies) {
    if (!e.alive || e.state === 'execute') continue
    const d = Math.hypot(e.position.x - player.position.x, e.position.z - player.position.z)
    if (d > 2.45) continue
    const weak = e.hp <= e.maxHp * 0.24 || e.state === 'stagger'
    if (!weak) continue
    if (d < bestD) { best = e; bestD = d }
  }
  return best
}

function resolvePlayerHit(action) {
  const meta = action.meta
  if (!meta) return
  const fwdX = Math.sin(player.yaw)
  const fwdZ = Math.cos(player.yaw)
  const cosArc = Math.cos(Math.min(Math.PI, meta.arc * 0.5))
  let hitCount = 0

  if (action.finisher && action.target && action.target.alive) {
    const e = action.target
    const dx = e.position.x - player.position.x
    const dz = e.position.z - player.position.z
    const d = Math.hypot(dx, dz) || 1
    hitEnemy(e, meta, _dir.set(dx / d, 0, dz / d), true)
    hitCount++
  } else {
    for (const e of enemies) {
      if (!e.alive) continue
      const dx = e.position.x - player.position.x
      const dz = e.position.z - player.position.z
      const d = Math.hypot(dx, dz)
      if (d > meta.range + e.radius) continue
      const dot = d > 0.001 ? (dx * fwdX + dz * fwdZ) / d : 1
      if (dot < cosArc) continue
      const dir = _dir.set(dx / (d || 1), 0, dz / (d || 1))
      hitEnemy(e, meta, dir, false)
      hitCount++
    }
  }

  if (hitCount > 0) {
    if (meta.special || action.finisher) {
      cameraRig.addTrauma(0.55)
      cameraRig.kickFov(9)
      cameraRig.punchIn(0.7)
      screenFX.speedLines(1)
      screenFX.hit('255,240,210', 0.22)
      fx.specialBurst(_v1.set(player.position.x, 1.0, player.position.z), 0x9fe8ff, { scale: 4.4, power: 1.3 })
      slowmo(0.4, 0.36)
    } else if (meta.damage >= 20) {
      cameraRig.addTrauma(0.26)
      cameraRig.kickFov(5)
      screenFX.hit('255,230,190', 0.1)
      slowmo(0.5, 0.12)
    } else {
      cameraRig.addTrauma(0.12)
      cameraRig.kickFov(2)
      screenFX.hit('255,235,200', 0.05)
    }
    audio.sfx(meta.damage >= 20 ? 'heavy' : 'punch', { pan: 0, power: clamp(meta.damage / 20, 0.7, 1.5) })
  }
}

function hitEnemy(e, meta, dir, execution) {
  if (!e.alive) return
  const dmg = execution ? 9999 : meta.damage * rand(0.9, 1.1)
  e.hp -= dmg
  e.model.flash(execution ? 0xff3b2f : 0xffe0b0, execution ? 1.5 : 1)
  e.model.hitReaction(1, rand(-0.35, 0.35), 0.7 + Math.min(1.6, meta.damage / 30))

  const kb = (meta.knock || 1) * 0.85
  e.knock.x += dir.x * kb
  e.knock.z += dir.z * kb

  if (e.hp > 0) {
    if (e.hasToken) releaseEnemyToken(e)
    e.state = 'stagger'
    e.stateTimer = Math.max(e.stateTimer, (meta.stun || 0.25) + (meta.knockdown ? 0.55 : 0))
    e.attackCd = Math.max(e.attackCd, e.stateTimer + 0.35)
    e.executable = e.hp <= e.maxHp * 0.24
    e.barShow = 2.4
    e.model.stopAction()
  }

  const chest = e.model.chestWorld(_v2)
  const power = clamp(meta.damage / 20, 0.55, 2.6)
  fx.hit(chest, dir, {
    power,
    color: execution ? 0xff3b2f : 0xffd9a0,
    blood: true,
    flashScale: execution ? 2.6 : 1.2,
    shake: power * 0.2,
  })
  if (meta.special || execution) {
    fx.specialBurst(chest, execution ? 0xff3b2f : 0x9fe8ff, { scale: execution ? 4.2 : 3.2, power: 1.4 })
  }
  if (execution) fx.spawnDecal(e.position, 2)

  addCombo(1)
  player.flow = clamp(player.flow + 2.5 + Math.min(8, meta.damage * 0.18), 0, 100)
  state.score += Math.round(meta.damage * 1.4 * (1 + state.combo * 0.06))

  if (e.hp <= 0) {
    killEnemy(e, execution)
  } else {
    audio.sfx(meta.damage >= 20 ? 'heavy' : 'punch', { pan: clamp((e.position.x - player.position.x) / 2.6, -1, 1) })
  }
}

function addCombo(n = 1) {
  state.combo += n
  state.comboTimer = COMBO_WINDOW
  state.maxCombo = Math.max(state.maxCombo, state.combo)
  if (state.combo >= 3) {
    state.score += Math.round(12 * state.combo)
  }
}

function killEnemy(e, execution) {
  if (!e.alive) return
  e.alive = false
  e.state = 'dead'
  e.deathTimer = 0
  e.executable = false
  e.bar.group.visible = false
  if (e.hasToken) releaseEnemyToken(e)
  e.model.stopAction()
  e.model.setDead(chance(0.5) ? 1 : -1)
  e.model.flash(execution ? 0xff3b2f : 0xff6b4a, 1.3)

  const type = ENEMY_TYPES[e.kind]
  state.kills++
  const mult = 1 + state.combo * 0.04
  state.score += Math.round(type.score * mult * (execution ? 3.2 : 1))
  const pan = clamp((e.position.x - player.position.x) / 2.8, -1, 1)

  if (execution) {
    state.executions++
    state.score += 500
    ui.toast(`EXECUTION +${Math.round(type.score * mult * 3.2 + 500)}`, 1200)
    audio.sfx('execute', { pan })
    cameraRig.addTrauma(0.55)
    cameraRig.punchIn(0.9)
    screenFX.speedLines(1)
    screenFX.hit('255,90,60', 0.24)
    fx.spawnDecal(e.position, 2.2)
  } else {
    audio.sfx('death', { pan })
    cameraRig.addTrauma(0.14)
  }

  checkWaveClear()
}

function staggerEnemy(e, duration, dir, force) {
  if (!e.alive) return
  if (e.hasToken) releaseEnemyToken(e)
  e.model.stopAction()
  e.state = 'stagger'
  e.stateTimer = Math.max(e.stateTimer, duration)
  e.attackCd = Math.max(e.attackCd, duration + 0.3)
  e.knock.x += dir.x * force
  e.knock.z += dir.z * force
  e.model.hitReaction(1, rand(-0.3, 0.3), force)
  e.model.flash(0xffe0b0, 0.9)
}

/* ------------------------------------------------------------------ */
/* ENEMY AI                                                            */
/* ------------------------------------------------------------------ */

function updateEnemies(dt) {
  const maxTokens = state.wave >= 4 ? 3 : 2
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i]
    if (!e.alive) {
      e.deathTimer += dt
      e.model.update(dt, { time: state.elapsed, speed: 0 })
      if (e.deathTimer > 9) {
        removeEnemy(e)
        enemies.splice(i, 1)
      }
      continue
    }

    e.attackCd = Math.max(0, e.attackCd - dt)
    e.stateTimer = Math.max(0, e.stateTimer - dt)
    e.spawnGrace = Math.max(0, e.spawnGrace - dt)
    e.barShow = Math.max(0, e.barShow - dt)

    // impulse
    e.position.x += e.knock.x * dt
    e.position.z += e.knock.z * dt
    e.knock.multiplyScalar(Math.exp(-7.5 * dt))

    const dx = player.position.x - e.position.x
    const dz = player.position.z - e.position.z
    const dist = Math.hypot(dx, dz) || 0.001
    const targetYaw = Math.atan2(dx, dz)
    let moveSpeed = 0

    if (e.state === 'stagger') {
      e.yaw = dampAngle(e.yaw, targetYaw, 5, dt)
      if (e.stateTimer <= 0) e.state = 'approach'
    } else if (e.state === 'execute') {
      e.yaw = dampAngle(e.yaw, targetYaw, 4, dt)
    } else if (e.state === 'attack') {
      e.yaw = dampAngle(e.yaw, targetYaw, 12, dt)
      if (e.model.action && !e.attackHitDone && e.model.actionTime >= (e.attackMeta?.hitAt ?? 0.3)) {
        e.attackHitDone = true
        enemyAttackHit(e)
      }
      if (!e.model.action) {
        e.state = 'recover'
        e.stateTimer = rand(0.35, 0.85)
        if (e.hasToken) releaseEnemyToken(e)
      }
    } else if (e.state === 'recover') {
      e.yaw = dampAngle(e.yaw, targetYaw, 5, dt)
      if (e.stateTimer <= 0) e.state = 'circle'
    } else {
      const engage = e.attackRange + 0.12
      if (dist > engage) {
        const sp = e.speed * (e.kind === 'brute' ? 0.86 : 1)
        e.position.x += (dx / dist) * sp * dt
        e.position.z += (dz / dist) * sp * dt
        moveSpeed = sp
        e.state = 'approach'
      } else {
        // circle, keep the ring alive
        const tx = -dz / dist
        const tz = dx / dist
        const sp = e.speed * 0.52
        e.position.x += tx * e.strafeDir * sp * dt
        e.position.z += tz * e.strafeDir * sp * dt
        moveSpeed = sp
        e.state = 'circle'
        e.strafePhase += dt
        if (e.strafePhase > rand(1.8, 3.4)) {
          e.strafePhase = 0
          if (chance(0.4)) e.strafeDir *= -1
        }
        if (
          !player.dead && e.spawnGrace <= 0 && e.attackCd <= 0 &&
          state.activeAttacks < maxTokens && dist < e.attackRange + 0.45
        ) {
          startEnemyAttack(e)
        }
      }
      e.yaw = dampAngle(e.yaw, targetYaw, e.state === 'attack' ? 12 : 6.5, dt)
    }

    // keep enemies out of each other and out of the player's body
    for (const o of enemies) {
      if (o === e || !o.alive) continue
      const ox = e.position.x - o.position.x
      const oz = e.position.z - o.position.z
      const od = Math.hypot(ox, oz)
      const minD = (ENEMY_TYPES[e.kind].radius + ENEMY_TYPES[o.kind].radius) * 0.92
      if (od > 0.0001 && od < minD) {
        const push = (minD - od) * 0.52
        e.position.x += (ox / od) * push
        e.position.z += (oz / od) * push
      }
    }
    if (dist < 0.78) {
      const push = (0.78 - dist) * 0.6
      e.position.x -= (dx / dist) * push
      e.position.z -= (dz / dist) * push
    }

    e.position.x = clamp(e.position.x, -2.5, 2.5)
    e.position.z = clamp(e.position.z, -19.4, 19.4)

    e.model.group.position.set(e.position.x, 0, e.position.z)
    e.model.group.rotation.y = e.yaw
    e.model.update(dt, { time: state.elapsed + e.seed, speed: moveSpeed })
  }
}

function startEnemyAttack(e) {
  if (!e.alive || e.hasToken) return
  e.hasToken = true
  e.attacking = true
  state.activeAttacks++
  e.state = 'attack'
  e.attackHitDone = false
  e.attackMeta = MOVE_META.enemy[e.attackName]
  const type = ENEMY_TYPES[e.kind]
  e.attackCd = rand(type.cooldown[0], type.cooldown[1]) * (1 - Math.min(0.32, state.wave * 0.035))
  e.model.flash(0xffb15c, 0.3)
  e.model.play(MOVES.enemy[e.attackName], { speed: e.kind === 'brute' ? 0.9 : 1 })
  const pan = clamp((e.position.x - player.position.x) / 2.8, -1, 1)
  audio.sfx(e.kind === 'blade' ? 'blade' : 'whoosh', { pan, power: e.kind === 'brute' ? 1.2 : 0.9 })
}

function releaseEnemyToken(e) {
  if (!e.hasToken) return
  e.hasToken = false
  e.attacking = false
  state.activeAttacks = Math.max(0, state.activeAttacks - 1)
}

function enemyAttackHit(e) {
  if (!e.alive || player.dead) return
  const dx = player.position.x - e.position.x
  const dz = player.position.z - e.position.z
  const dist = Math.hypot(dx, dz) || 0.001
  const meta = e.attackMeta || MOVE_META.enemy[e.attackName]
  if (dist > (meta?.range || e.attackRange) + 0.25) return

  const ex = dx / dist
  const ez = dz / dist
  const facingDot = ex * Math.sin(e.yaw) + ez * Math.cos(e.yaw)
  if (facingDot < 0.18) return

  if (player.invuln > 0) {
    // clean dodge
    if (chance(0.5)) ui.toast('EVADE', 550)
    player.flow = clamp(player.flow + 2, 0, 100)
    return
  }

  const pfx = Math.sin(player.yaw)
  const pfz = Math.cos(player.yaw)
  const toEnemyX = -ex
  const toEnemyZ = -ez
  const playerFacingDot = toEnemyX * pfx + toEnemyZ * pfz
  const canBlock = player.blocking && playerFacingDot > 0.12 && !player.action

  const chest = player.model.chestWorld(_v2)
  const dir = _dir.set(ex, 0, ez)

  if (canBlock) {
    const perfect = state.elapsed - player.blockStart < 0.22
    if (perfect) {
      player.flow = clamp(player.flow + 12, 0, 100)
      staggerEnemy(e, 0.95, dir, 0.7)
      fx.ring(chest, { color: 0xbfefff, scale: 0.55, life: 0.22 })
      fx.sparkBurst(chest, dir, { count: 12, color: 0xbfefff, power: 1.1, blood: false })
      audio.sfx('parry', { pan: clamp((e.position.x - player.position.x) / 2.8, -1, 1) })
      cameraRig.kickFov(4)
      cameraRig.addTrauma(0.16)
      screenFX.hit('200,240,255', 0.1)
      slowmo(0.35, 0.12)
      ui.toast('PARRY', 700)
      return
    }

    const dmg = e.damage * 0.12
    player.hp = Math.max(0, player.hp - dmg)
    player.flow = clamp(player.flow + 3.5, 0, 100)
    player.knock.x += ex * 0.55
    player.knock.z += ez * 0.55
    player.model.hitReaction(0.25, rand(-0.2, 0.2), 0.5)
    fx.sparkBurst(chest, dir, { count: 7, color: 0xffd28a, power: 0.65, blood: false })
    fx.ring(chest, { color: 0xffd28a, scale: 0.35, life: 0.16 })
    audio.sfx('block', { pan: clamp((e.position.x - player.position.x) / 2.8, -1, 1) })
    cameraRig.addTrauma(0.08)
    screenFX.hit('255,210,150', 0.06)
    if (player.hp <= 0) playerDie()
    return
  }

  damagePlayer(e.damage, e, dir)
}

function damagePlayer(amount, enemy, dir) {
  if (player.dead) return
  player.hp = Math.max(0, player.hp - amount)
  player.hurtPulse = 1
  state.combo = 0
  state.comboTimer = 0
  player.flow = Math.max(0, player.flow - 6)
  player.knock.x += dir.x * (0.8 + amount * 0.06)
  player.knock.z += dir.z * (0.8 + amount * 0.06)
  player.model.hitReaction(1, rand(-0.45, 0.45), 1 + amount / 18)
  player.model.flash(0xff3b2f, 1)
  const chest = player.model.chestWorld(_v2)
  fx.sparkBurst(chest, dir, { count: 12, color: 0xff5a3a, power: 1.1, blood: false })
  fx.spawnDecal(player.position, 0.9)
  audio.sfx('hurt', { pan: clamp((enemy.position.x - player.position.x) / 2.8, -1, 1) })
  cameraRig.addTrauma(0.3 + amount * 0.01)
  cameraRig.kickFov(-3.5)
  screenFX.hit('255,70,45', 0.22)
  screenFX.setDamage(1)
  if (player.hp <= 0) playerDie()
}

function playerDie() {
  if (player.dead) return
  player.dead = true
  player.hp = 0
  player.action = null
  player.blocking = false
  player.model.stopAction()
  player.model.setDead(1)
  player.model.flash(0xff3b2f, 1.2)
  state.combo = 0
  state.comboTimer = 0
  state.mode = 'dying'
  state.deathTimer = 2.15
  state.letterboxTimer = 0
  ui.showExecute(false)
  screenFX.setLetterbox(true)
  screenFX.setDamage(1)
  screenFX.hit('160,10,4', 0.4)
  cameraRig.punchIn(1.1)
  cameraRig.addTrauma(0.6)
  slowmo(0.32, 1.3)
  audio.sfx('lose')
  audio.stopMusic()
}

/* ------------------------------------------------------------------ */
/* FINISHER / WAVE FLOW                                                */
/* ------------------------------------------------------------------ */

function startFinisher(target) {
  if (!target || !target.alive || player.dead) return
  const dx = target.position.x - player.position.x
  const dz = target.position.z - player.position.z
  const dist = Math.hypot(dx, dz) || 1
  player.yaw = Math.atan2(dx, dz)
  if (dist > 1.65) {
    player.position.x = target.position.x - (dx / dist) * 1.25
    player.position.z = target.position.z - (dz / dist) * 1.25
    player.position.x = clamp(player.position.x, -HALL_X, HALL_X)
    player.position.z = clamp(player.position.z, -HALL_Z, HALL_Z)
  }
  target.state = 'execute'
  target.stateTimer = 2.2
  target.model.stopAction()
  if (target.hasToken) releaseEnemyToken(target)
  target.executable = false
  player.invuln = Math.max(player.invuln, 2)
  ui.showExecute(false)
  startPlayerMove('finisher', { finisherTarget: target })
}

function checkWaveClear() {
  if (!state.waveActive) return
  if (state.spawnQueue.length > 0) return
  if (countAlive() > 0) return
  waveCleared()
}

function waveCleared() {
  if (!state.waveActive) return
  state.waveActive = false
  state.activeAttacks = 0
  const bonus = 1000 * state.wave
  state.score += bonus
  state.letterboxTimer = 1.6
  screenFX.setLetterbox(true)
  world.setShutters(true)
  audio.sfx('slam')
  cameraRig.addTrauma(0.35)
  audio.sfx('wave')
  ui.banner(
    `WAVE ${String(state.wave).padStart(2, '0')} CLEARED`,
    state.wave >= TOTAL_WAVES ? 'THE HALLWAY IS QUIET' : 'THE FLOOR IS QUIET',
    `+${formatScore(bonus)} SCORE`,
    2200,
  )
  ui.toast(`WAVE BONUS +${bonus}`, 1400)

  if (state.wave >= TOTAL_WAVES) {
    state.victoryTimer = 2.8
  } else {
    state.nextWaveTimer = 3.5
    audio.setIntensity(0.15)
  }
}

function showGameOver() {
  state.mode = 'gameover'
  const stats = {
    waves: Math.max(0, state.wave - 1),
    kills: state.kills,
    maxCombo: state.maxCombo,
    executions: state.executions,
    score: state.score,
    time: formatTime(state.realElapsed),
  }
  ui.showGameOver(stats)
  ui.showExecute(false)
  ui.hideBanner()
  document.getElementById('touch-ui').classList.add('hidden')
  audio.stopMusic()
  screenFX.setLetterbox(false)
}

function showVictory() {
  state.mode = 'victory'
  state.score += Math.round(player.hp * 28)
  const rank = computeFinalRank()
  const stats = {
    waves: TOTAL_WAVES,
    kills: state.kills,
    maxCombo: state.maxCombo,
    executions: state.executions,
    score: state.score,
    time: formatTime(state.realElapsed),
  }
  ui.showVictory(stats, rank)
  ui.showExecute(false)
  ui.hideBanner()
  document.getElementById('touch-ui').classList.add('hidden')
  audio.stopMusic()
  audio.sfx('win')
  screenFX.setLetterbox(false)
}

function computeFinalRank() {
  const perf = state.score + state.maxCombo * 180 + player.hp * 30 + state.executions * 250
  if (perf >= 15000) return 'S'
  if (perf >= 10000) return 'A'
  if (perf >= 6500) return 'B'
  return 'C'
}

function dynamicRank() {
  if (state.score >= 9000 || state.combo >= 14) return 'S'
  if (state.score >= 5500 || state.combo >= 9) return 'A'
  if (state.score >= 2500 || state.combo >= 5) return 'B'
  return 'C'
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

function slowmo(scale, duration) {
  state.slowScale = Math.min(state.slowScale, scale)
  state.slowTimer = Math.max(state.slowTimer, duration)
}

/* ------------------------------------------------------------------ */
/* HUD / CAMERA / UPDATE                                               */
/* ------------------------------------------------------------------ */

function syncHUD() {
  state.hudTimer += 1
  const t = state.comboTimer > 0 ? state.comboTimer / COMBO_WINDOW : 0
  const tag = state.combo >= 12 ? 'SAVAGE' : state.combo >= 7 ? 'RELENTLESS' : state.combo >= 3 ? 'FLOW' : 'FLOW'

  ui.setHealth(player.hp, player.maxHp)
  ui.setFlow(player.flow)
  ui.setWave(Math.max(1, state.wave), TOTAL_WAVES, hostilesLeft())
  ui.setScore(state.score)
  ui.setCombo(state.combo, t, tag)
  ui.setRank(dynamicRank())
  ui.showExecute(!!findExecuteTarget() && !player.action && state.mode === 'playing')
}

function updateCamera(dt) {
  const portrait = window.innerWidth / window.innerHeight < 0.95
  cameraRig.baseFov = portrait ? 69 : 58
  const lock = findNearestEnemy(6.2, true, 1.45)
  cameraRig.lockTarget = lock
  cameraRig.update(dt, player, {
    yaw: player.yaw,
    lockTarget: lock,
    turnRate: player.action ? 12 : 8,
    followRate: player.action?.name === 'dodge' ? 13 : 8.5,
    roll: player.action?.name === 'special' ? -0.035 : 0,
  })
}

function updateBars() {
  for (const e of enemies) {
    if (!e.bar) continue
    const ratio = clamp(e.hp / e.maxHp, 0, 1)
    const visible = e.alive && (ratio < 0.999 || e.barShow > 0)
    e.bar.group.visible = visible
    if (!visible) continue
    e.bar.group.position.set(e.position.x, 2.06, e.position.z)
    e.bar.group.quaternion.copy(camera.quaternion)
    e.bar.fill.scale.x = Math.max(0.001, ratio)
    e.bar.fillMat.color.setHex(ratio < 0.28 ? 0xffc247 : e.kind === 'brute' ? 0xff8a3d : 0xff3b2f)
  }
}

function updateGame(rawDt) {
  let dt = rawDt
  if (state.slowTimer > 0) {
    state.slowTimer -= rawDt
    dt *= state.slowScale
    if (state.slowTimer <= 0) state.slowScale = 1
  }

  state.elapsed += dt
  state.realElapsed += rawDt
  state.menuTime = 0

  if (state.mode === 'playing') {
    if (state.wave === 0) {
      state.startTimer -= rawDt
      if (state.startTimer <= 0) beginWave(1)
    } else if (state.nextWaveTimer > 0) {
      state.nextWaveTimer -= rawDt
      if (state.nextWaveTimer <= 0) beginWave(state.wave + 1)
    } else if (state.victoryTimer > 0) {
      state.victoryTimer -= rawDt
      if (state.victoryTimer <= 0) {
        showVictory()
        return
      }
    }
    updateSpawning(dt)

    if (state.comboTimer > 0) {
      state.comboTimer -= dt
      if (state.comboTimer <= 0) {
        state.combo = 0
        state.comboTimer = 0
      }
    }
  }

  if (state.letterboxTimer > 0) {
    state.letterboxTimer -= rawDt
    if (state.letterboxTimer <= 0 && !player.action) screenFX.setLetterbox(false)
  }

  updatePlayer(dt)
  updateEnemies(dt)
  updateBars()
  updateCamera(dt)
  world.update(rawDt, state.elapsed, player.position.z)
  fx.update(dt, camera)
  screenFX.update(rawDt)

  const missing = 1 - player.hp / player.maxHp
  screenFX.setDamage(clamp(missing * 0.45 + player.hurtPulse * 0.55, 0, 1))

  syncHUD()

  if (state.mode === 'dying') {
    state.deathTimer -= rawDt
    if (state.deathTimer <= 0) showGameOver()
  }
}

function updateMenu(rawDt) {
  state.menuTime += rawDt
  const t = state.menuTime
  const model = menuModels[state.char]
  if (model) {
    const baseYaw = state.char === 'lin' ? 0.04 : 0.1
    model.group.rotation.y = baseYaw + Math.sin(t * 0.27) * 0.045
    model.group.position.y = Math.sin(t * 0.9) * 0.004
    model.update(rawDt, { time: t, speed: 0 })
  }

  camera.fov = 50
  camera.updateProjectionMatrix()
  camera.position.set(
    1.9 + Math.sin(t * 0.12) * 0.34,
    1.6 + Math.sin(t * 0.19) * 0.055,
    6.15 + Math.sin(t * 0.09) * 0.22,
  )
  camera.lookAt(-0.02 + Math.sin(t * 0.1) * 0.12, 1.16, 1.18)
  camera.rotateZ(Math.sin(t * 0.15) * 0.008)

  world.update(rawDt, t, 1.3)
  fx.update(rawDt, camera)
  screenFX.update(rawDt)

  if (input.consume('confirm')) startRun(ui.selected)
}

function updatePaused(rawDt) {
  // keep the ambience alive but the fight frozen
  screenFX.update(rawDt * 0.35)
  if (input.consume('pause')) resumeGame()
}

function updateEnd(rawDt) {
  world.update(rawDt, state.elapsed, player.position.z)
  fx.update(rawDt, camera)
  screenFX.update(rawDt)
  if (player.model) {
    player.model.update(rawDt, { time: state.elapsed, speed: 0 })
  }
  updateBars()
}

/* ------------------------------------------------------------------ */
/* LOOP                                                                */
/* ------------------------------------------------------------------ */

const clock = new THREE.Clock()

function resize() {
  const w = window.innerWidth
  const h = window.innerHeight
  camera.aspect = w / Math.max(1, h)
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, state.quality === 'high' ? (input.isTouch ? 1.8 : 2) : 1))
  renderer.setSize(w, h)
}

window.addEventListener('resize', resize)

function frame() {
  requestAnimationFrame(frame)
  const raw = Math.min(0.05, clock.getDelta())
  input.update()

  if (state.mode === 'menu') {
    updateMenu(raw)
  } else if (state.mode === 'playing' || state.mode === 'dying') {
    if (input.consume('pause')) {
      pauseGame()
    } else {
      updateGame(raw)
    }
  } else if (state.mode === 'paused') {
    updatePaused(raw)
  } else if (state.mode === 'gameover' || state.mode === 'victory') {
    updateEnd(raw)
  }

  input.endFrame()
  renderer.render(scene, camera)
}

/* ------------------------------------------------------------------ */
/* BOOT                                                                */
/* ------------------------------------------------------------------ */

function showFatal(message) {
  const el = document.getElementById('fatal')
  if (!el) return
  el.classList.remove('hidden')
  el.textContent = `THE HALLWAY WENT DARK\n\n${message}`
  el.style.whiteSpace = 'pre-wrap'
}

window.addEventListener('error', (ev) => {
  console.error(ev.error || ev.message)
  showFatal(ev.error?.stack || ev.message || 'Unknown renderer error')
})
window.addEventListener('unhandledrejection', (ev) => {
  console.error(ev.reason)
  showFatal(ev.reason?.stack || String(ev.reason))
})

const unlockAudio = () => {
  audio.init().then(() => {
    if (state.mode !== 'menu') {
      audio.startMusic()
      audio.setIntensity(0.22 + state.wave * 0.1)
    }
  }).catch(() => {})
}
window.addEventListener('pointerdown', unlockAudio, { once: true })
window.addEventListener('keydown', unlockAudio, { once: true })

// A tiny handle for automated visual checks and manual debugging.
window.__RED_HOUR__ = {
  state, player, enemies, world, cameraRig, audio, input, ui, fx,
  renderer, camera, scene, startRun, beginWave, spawnEnemy, applyQuality, toggleQuality,
  startPlayerMove, startFinisher,
}

function boot() {
  state.char = ui.selected
  ui.select(state.char)
  ui.setQuality(state.quality)
  ui.setMuted(audio.muted)
  buildMenuModels()
  resize()
  applyQuality()
  camera.position.set(1.9, 1.6, 6.15)
  camera.lookAt(0, 1.16, 1.18)
  camera.fov = 50
  camera.updateProjectionMatrix()
  world.setMenuMode(true)
  world.setShutters(false, true)
  requestAnimationFrame(frame)
  setTimeout(() => ui.setLoadingDone(), 750)
}

boot()
