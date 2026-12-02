import * as THREE from 'three';
import { FighterModel, CHARACTER_PRESETS } from './character.js';
import { World } from './world.js';
import { Effects } from './effects.js';
import { CameraRig } from './camera.js';

/* ============================================================
   RED CORRIDOR — game director
   ============================================================ */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));
const rand = (a, b) => a + Math.random() * (b - a);

function angleDelta(a, b) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}
function dampAngle(a, b, l, dt) { return a + angleDelta(a, b) * (1 - Math.exp(-l * dt)); }

const forward = (yaw, out = { x: 0, z: 0 }) => { out.x = Math.sin(yaw); out.z = Math.cos(yaw); return out; };

/* ---------------- move sets ---------------- */
const PLAYER_MOVES = {
  wingchun: {
    light: [
      { name: 'CHAIN PUNCH', pose: 'chainR', dur: 0.30, active: 0.10, dmg: 9, range: 2.05, arc: 1.05, knock: 1.1, fx: 0.55, lunge: 2.0 },
      { name: 'CHAIN PUNCH', pose: 'chainL', dur: 0.28, active: 0.09, dmg: 9, range: 2.05, arc: 1.05, knock: 1.1, fx: 0.55, lunge: 2.0 },
      { name: 'DOUBLE PALM', pose: 'palm', dur: 0.44, active: 0.17, dmg: 15, range: 2.15, arc: 1.2, knock: 2.6, fx: 1.15, lunge: 2.8, finisher: true },
    ],
    heavy: { name: 'LOW SWEEP', pose: 'lowKick', dur: 0.64, active: 0.24, dmg: 20, range: 2.35, arc: 1.3, knock: 3.2, fx: 1.5, lunge: 2.4, heavy: true },
    label: 'WING CHUN',
  },
  karate: {
    light: [
      { name: 'LEAD JAB', pose: 'kizami', dur: 0.33, active: 0.11, dmg: 11, range: 2.1, arc: 1.0, knock: 1.4, fx: 0.7, lunge: 2.2 },
      { name: 'CROSS', pose: 'gyaku', dur: 0.37, active: 0.14, dmg: 13, range: 2.15, arc: 1.0, knock: 1.8, fx: 0.85, lunge: 2.4 },
      { name: 'HOOK', pose: 'shuto', dur: 0.42, active: 0.16, dmg: 15, range: 2.15, arc: 1.15, knock: 2.2, fx: 1.0, lunge: 2.3, finisher: true },
    ],
    heavy: { name: 'HEAD KICK', pose: 'mawashi', dur: 0.74, active: 0.27, dmg: 26, range: 2.5, arc: 1.4, knock: 3.8, fx: 1.8, lunge: 2.2, heavy: true },
    label: 'MMA',
  },
};

const ENEMY_MOVES = {
  thug: { name: 'HOOK', pose: 'enemyPunchR', dur: 0.82, active: 0.45, dmg: 8, range: 1.85, arc: 0.95, knock: 1.4, fx: 0.5, lunge: 1.2 },
  machete: { name: 'SLASH', pose: 'enemySlash', dur: 1.06, active: 0.58, dmg: 13, range: 2.3, arc: 1.15, knock: 2.0, fx: 1.0, lunge: 1.7, weapon: true },
  bruiser: { name: 'HAMMER', pose: 'enemyPunchR', dur: 1.02, active: 0.6, dmg: 15, range: 2.0, arc: 1.0, knock: 2.6, fx: 1.2, lunge: 1.3 },
  enforcer: { name: 'CLEAVER', pose: 'enemyHeavy', dur: 0.98, active: 0.54, dmg: 18, range: 2.4, arc: 1.2, knock: 2.8, fx: 1.5, lunge: 1.6, weapon: true },
};

const WAVES = [
  { types: ['thug', 'thug', 'machete'], cap: 3, heal: 26 },
  { types: ['thug', 'machete', 'thug', 'machete', 'bruiser', 'thug'], cap: 4, heal: 22 },
  { types: ['machete', 'thug', 'bruiser', 'machete', 'thug', 'machete', 'bruiser', 'thug', 'machete', 'enforcer'], cap: 5, heal: 0 },
];

const RANKS = [
  [30, 'LEGEND'], [20, 'UNTOUCHABLE'], [12, 'RELENTLESS'], [7, 'BRUTAL'], [3, 'CLEAN'],
];

/* ---------------- shared sprites ---------------- */
let warningTex;
function getWarningTex() {
  if (warningTex) return warningTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 64, 64);
  g.font = '900 58px "Arial Narrow", Impact, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#ff2e22';
  g.shadowColor = '#ff2e22'; g.shadowBlur = 10;
  g.fillText('!', 32, 34);
  warningTex = new THREE.CanvasTexture(c);
  warningTex.colorSpace = THREE.SRGBColorSpace;
  return warningTex;
}

export class Game {
  constructor(canvas, ui, audio, input) {
    this.canvas = canvas;
    this.ui = ui;
    this.audio = audio;
    this.input = input;
    this.mobile = input.isTouch || window.innerWidth < 820;
    this.state = 'title';
    this.selected = 'wingchun';
    this.time = 0;
    this.clock = new THREE.Clock();
    this.entities = [];
    this.enemies = [];
    this.titleModels = [];
    this.target = null;
    this.hitstop = 0;
    this.slowmo = 0;
    this.slowmoScale = 1;
    this.slowmoOn = false;
    this.combo = 0;
    this.comboTimer = 0;
    this.chainTimer = 0;
    this.bestCombo = 0;
    this.score = 0;
    this.wave = 0;
    this.wavePhase = 'idle';
    this.waveQueue = [];
    this.spawnTimer = 0;
    this.breakTimer = 0;
    this.maxAttackers = 2;
    this.furyAnnounced = false;
    this.hudTimer = 0;
    this.targetTimer = 0;
    this.stepTimer = 0;
    this.fpsAccum = 0;
    this.fpsFrames = 0;
    this.fpsTimer = 0;
    this.endShown = false;
    this.debug = new URLSearchParams(location.search).has('debug');
    this.quality = 1;
    this.lowFpsTime = 0;
    this.highFpsTime = 0;

    this.initRenderer();
    this.world = new World(this.scene, { mobile: this.mobile });
    this.effects = new Effects(this.scene);
    this.cameraRig = new CameraRig(this.camera, this.world, { mobile: this.mobile });

    this.fillLight = new THREE.PointLight(0xffd9b4, 20, 16, 2);
    this.scene.add(this.fillLight);

    // warm front key that follows the fighter — gives skin and clothing
    // a readable edge against the near-black corridor.
    this.rimLight = new THREE.PointLight(0xffb27a, 2.4, 7, 2);
    this.scene.add(this.rimLight);

    this.makeTargetRing();
    this.buildTitle();

    input.onPause = () => this.togglePause();
    input.onMute = () => this.toggleMute();

    window.addEventListener('resize', () => this.resize());
    this.resize();
    this.ui.showFps(this.debug);
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  initRenderer() {
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.mobile,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.mobile ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer = renderer;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 80);
    this.camera.position.set(0, 1.6, 17.4);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.mobile = this.input.isTouch || w < 820;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.mobile ? 1.5 : 1.75) * this.quality);
    this.cameraRig?.setFov();
  }

  /* ============================================================
     TITLE
     ============================================================ */
  buildTitle() {
    const positions = { wingchun: -0.82, karate: 0.82 };
    for (const key of ['wingchun', 'karate']) {
      const preset = CHARACTER_PRESETS[key === 'wingchun' ? 'lin' : 'kenta'];
      const model = new FighterModel(preset);
      model.characterKey = key === 'wingchun' ? 'lin' : 'kenta';
      model.root.position.set(positions[key], 0, 11.6);
      model.root.rotation.y = 0;
      this.scene.add(model.root);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xd3262b, transparent: true, opacity: 0.1, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.014, 4, 40), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(positions[key], 0.018, 11.6);
      this.scene.add(ring);
      this.titleModels.push({ key, model, ring, baseX: positions[key] });
    }
    this.cameraRig.setTitle();
    this.ui.showTitle();
    this.ui.selectCard(this.selected);
    this.updateTitleHighlight();
  }

  updateTitleHighlight() {
    for (const t of this.titleModels) {
      const sel = t.key === this.selected;
      t.ring.material.opacity = sel ? 0.75 : 0.08;
      t.ring.scale.setScalar(sel ? 1.12 : 0.9);
      t.ring.material.color.setHex(sel ? 0xd3262b : 0x555555);
    }
  }

  selectFighter(key) {
    if (!['wingchun', 'karate'].includes(key)) return;
    this.selected = key;
    this.ui.selectCard(key);
    this.updateTitleHighlight();
    this.audio.ui();
  }

  removeTitle() {
    for (const t of this.titleModels) {
      this.scene.remove(t.model.root);
      this.scene.remove(t.ring);
      t.model.dispose();
      t.ring.geometry.dispose();
      t.ring.material.dispose();
    }
    this.titleModels = [];
  }

  updateTitle(dt) {
    this.time += dt;
    this.world.update(dt, this.time, this.camera);
    for (const t of this.titleModels) {
      const sel = t.key === this.selected;
      const targetX = t.baseX + (sel ? 0 : 0);
      t.model.root.position.x = damp(t.model.root.position.x, targetX, 3, dt);
      t.model.root.position.z = damp(t.model.root.position.z, sel ? 11.25 : 11.75, 3, dt);
      t.model.animate(dt, {
        state: sel ? 'guard' : 'idle',
        speed: 0,
        lookAt: { x: this.camera.position.x, y: 1.55, z: this.camera.position.z },
        rate: 7,
      });
      t.ring.position.x = t.model.root.position.x;
      t.ring.position.z = t.model.root.position.z;
      const p = 1 + Math.sin(this.time * 2.4 + (sel ? 0 : 1.3)) * (sel ? 0.05 : 0.01);
      t.ring.scale.setScalar((sel ? 1.12 : 0.9) * p);
    }
    this.cameraRig.update(dt, {});
  }

  /* ============================================================
     RUN LIFECYCLE
     ============================================================ */
  startRun(key = this.selected) {
    this.audio.ensure();
    this.selected = key;
    this.removeTitle();
    this.clearRun();
    this.input.reset();
    this.state = 'playing';
    this.time = 0;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.chainTimer = 0;
    this.bestCombo = 0;
    this.furyAnnounced = false;
    this.endShown = false;
    this.hitstop = 0;
    this.slowmo = 0;
    this.slowmoOn = false;
    this.wave = 0;
    this.wavePhase = 'idle';
    this.waveQueue = [];
    this.breakTimer = 0;

    const presetKey = key === 'wingchun' ? 'lin' : 'kenta';
    const preset = CHARACTER_PRESETS[presetKey];
    this.player = this.createEntity(presetKey, 'player', 0, 9.5, Math.PI);
    this.player.focus = 0;
    this.player.comboIndex = 0;
    this.player.comboTimer = 0;
    this.player.dodgeCooldown = 0;
    this.player.buffered = null;
    this.player.deathTimer = 0;
    this.player.furyAnnounced = false;
    this.scene.add(this.player.model.root);

    this.cameraRig.mode = 'game';
    this.cameraRig.yaw = Math.PI;
    this.cameraRig.yawOffset = 0;
    this.cameraRig.pitch = 0.1;
    this.cameraRig.snap();

    this.ui.setFighter(preset, key);
    this.ui.startHUD(this.input.isTouch || this.mobile);
    this.ui.updateHUD({ hp: this.player.hp, maxHp: this.player.maxHp, focus: 0, wave: 1, enemiesLeft: 3, score: 0, rank: '—' });
    this.ui.showHint(this.input.isTouch
      ? 'TAP <b>拳</b> TO STRIKE · HOLD TO CHAIN · <b>踢</b> HEAVY · HOLD <b>格</b> TO GUARD · <b>闪</b> DODGE'
      : '<kbd>J</kbd> STRIKE · HOLD TO CHAIN · <kbd>K</kbd> HEAVY · <kbd>SPACE</kbd> HOLD TO GUARD · <kbd>SHIFT</kbd> DODGE · <kbd>F</kbd> FURY', 11000);
    this.audio.setPlaying(true);
    this.audio.setTension(0.3);
    this.beginWave(1);
  }

  clearRun() {
    for (const e of this.entities) {
      if (!e || !e.model) continue;
      this.disposeEnemyUI(e);
      this.scene.remove(e.model.root);
      e.model.dispose();
    }
    this.entities = [];
    this.enemies = [];
    this.player = null;
    this.target = null;
    this.chainTimer = 0;
    if (this.targetRing) this.targetRing.visible = false;
    this.ui.target(null);
    this.ui.chain(0, 0, '');
    this.ui.setSlow(false);
    this.effects.reset?.();
  }

  quitToTitle() {
    this.input.reset();
    this.clearRun();
    this.ui.hideModals();
    this.state = 'title';
    this.buildTitle();
    this.audio.setPlaying(false);
    this.audio.setTension(0.2);
    this.ui.setSlow(false);
  }

  retry() {
    this.ui.hideModals();
    this.startRun(this.selected);
  }

  togglePause() {
    if (this.state === 'playing') {
      this.state = 'paused';
      this.ui.showPause({ wave: this.wave, waves: WAVES.length, score: this.score, bestCombo: this.bestCombo });
      this.audio.setPlaying(false);
      this.audio.ui();
      this.input.reset();
    } else if (this.state === 'paused') {
      this.state = 'playing';
      this.ui.hidePause();
      this.audio.setPlaying(true);
      this.audio.ui();
      this.input.reset();
    }
  }

  toggleMute() {
    this.audio.ensure();
    this.audio.setMuted(!this.audio.muted);
    this.ui.setMuted(this.audio.muted);
  }

  /* ============================================================
     ENTITIES
     ============================================================ */
  createEntity(presetKey, team, x, z, yaw) {
    const preset = CHARACTER_PRESETS[presetKey];
    const model = new FighterModel(preset);
    model.characterKey = presetKey;
    model.root.position.set(x, 0, z);
    model.root.rotation.y = yaw;
    const hpScale = team === 'enemy' ? 1 + Math.max(0, this.wave - 1) * 0.09 : 1;
    const e = {
      key: presetKey, preset, team, model,
      pos: model.root.position,
      vel: new THREE.Vector3(),
      yaw,
      prevYaw: yaw,
      hp: preset.maxHp * hpScale, maxHp: preset.maxHp * hpScale,
      speed: preset.speed * (team === 'enemy' ? 1 + Math.max(0, this.wave - 1) * 0.035 : 1),
      radius: preset.scale ? 0.4 * preset.scale : (presetKey === 'bruiser' ? 0.44 : 0.37),
      state: 'idle', hitstun: 0, invuln: 0,
      blocking: false, blockTimer: 0, blockChance: presetKey === 'bruiser' ? 0.28 : presetKey === 'enforcer' ? 0.32 : presetKey === 'machete' ? 0.2 : 0.12,
      attack: null, cooldown: rand(0.7, 1.5), aiTimer: rand(0.1, 0.4),
      strafeDir: Math.random() < 0.5 ? 1 : -1,
      dead: false, deathTimer: 0, fallSign: 1, removed: false,
      warning: null, hpBar: null,
      damageScale: team === 'enemy' ? 1 + Math.max(0, this.wave - 1) * 0.05 : 1,
    };
    if (team === 'enemy') {
      this.makeEnemyUI(e);
      this.enemies.push(e);
    }
    this.entities.push(e);
    return e;
  }

  makeEnemyUI(e) {
    const wMat = new THREE.SpriteMaterial({ map: getWarningTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const warning = new THREE.Sprite(wMat);
    warning.scale.set(0.24, 0.36, 1);
    warning.position.y = 2.18;
    warning.visible = false;
    e.model.root.add(warning);
    e.warning = warning;

    const group = new THREE.Group();
    group.position.y = 2.02;
    const bgMat = new THREE.SpriteMaterial({ color: 0x080606, transparent: true, opacity: 0.8, depthWrite: false });
    const fillMat = new THREE.SpriteMaterial({ color: 0xc7242a, transparent: true, opacity: 0.95, depthWrite: false });
    const bg = new THREE.Sprite(bgMat);
    bg.scale.set(0.6, 0.065, 1);
    const fill = new THREE.Sprite(fillMat);
    fill.scale.set(0.56, 0.032, 1);
    fill.position.z = 0.001;
    group.add(bg); group.add(fill);
    group.visible = false;
    e.model.root.add(group);
    e.hpBar = { group, bg, fill };
  }

  disposeEnemyUI(e) {
    if (e.warning) {
      e.warning.parent?.remove(e.warning);
      e.warning.material?.dispose();
      e.warning = null;
    }
    if (e.hpBar) {
      const { group, bg, fill } = e.hpBar;
      group.parent?.remove(group);
      bg?.material?.dispose();
      fill?.material?.dispose();
      e.hpBar = null;
    }
  }

  makeTargetRing() {
    const mat = new THREE.MeshBasicMaterial({ color: 0xff3a2b, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.018, 4, 40), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    ring.visible = false;
    this.scene.add(ring);
    this.targetRing = ring;
  }

  /* ============================================================
     WAVES
     ============================================================ */
  beginWave(n) {
    this.wave = n;
    const cfg = WAVES[n - 1];
    this.waveQueue = [...cfg.types];
    this.wavePhase = 'fighting';
    this.spawnTimer = 0.35;
    this.maxAttackers = n === 1 ? 2 : 3;
    const sub = `${cfg.types.length} HOSTILE${cfg.types.length > 1 ? 'S' : ''}`;
    const big = n === 1 ? "THEY'RE COMING" : n === 2 ? 'NO BACKUP' : 'THE BUTCHER';
    this.ui.banner(`WAVE ${n} / ${WAVES.length}`, big, sub);
    this.audio.gong();
    this.audio.setTension(0.35 + n * 0.18);
    this.furyAnnounced = false;
  }

  spawnEnemy(type) {
    const p = this.player;
    let z = p.pos.z - rand(9, 15);
    if (z < -24) z = p.pos.z + rand(9, 14);
    z = clamp(z, -24, 24);
    let x = rand(-1.9, 1.9);
    if (Math.abs(x - p.pos.x) < 0.7) x += x > 0 ? 0.8 : -0.8;
    x = clamp(x, -2.2, 2.2);
    const e = this.createEntity(type, 'enemy', x, z, Math.atan2(p.pos.x - x, p.pos.z - z));
    e.state = 'idle';
    e.cooldown = rand(0.8, 1.8);
    e.model.root.position.y = 0;
    this.scene.add(e.model.root);
    this.effects.dustBurst(e.pos, 4, 0x77746a);
  }

  updateWaves(dt) {
    if (this.wavePhase === 'fighting') {
      const alive = this.enemies.filter((e) => !e.dead).length;
      if (this.waveQueue.length && alive < WAVES[this.wave - 1].cap) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          const t = this.waveQueue.shift();
          this.spawnEnemy(t);
          this.spawnTimer = rand(0.5, 0.9);
        }
      }
      if (!this.waveQueue.length && alive === 0) this.waveCleared();
    } else if (this.wavePhase === 'break') {
      this.breakTimer -= dt;
      if (this.breakTimer <= 0) {
        if (this.wave >= WAVES.length) this.finishGame();
        else this.beginWave(this.wave + 1);
      }
    }
  }

  waveCleared() {
    this.wavePhase = 'break';
    const cfg = WAVES[this.wave - 1];
    const bonus = 800 * this.wave;
    this.score += bonus;
    const heal = cfg.heal;
    if (heal) this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal);
    this.combo = 0;
    this.comboTimer = 0;
    this.ui.updateCombo(0, 0);
    this.ui.banner(`WAVE ${this.wave}`, 'CLEARED', heal ? `+${heal} VITALITY · +${bonus} SCORE` : `+${bonus} SCORE`);
    this.audio.gong();
    this.audio.setTension(0.25);
    this.effects.dustBurst(this.player.pos, 8, 0x8a7a5a);
    if (this.wave >= WAVES.length) {
      this.breakTimer = 3.2;
    } else {
      this.breakTimer = 4.4;
      this.ui.showHint('CATCH YOUR BREATH · NEXT WAVE INCOMING', 3800);
    }
  }

  finishGame() {
    this.state = 'victory';
    this.wavePhase = 'done';
    this.player.state = 'victory';
    this.player.attack = null;
    this.score += 5000;
    this.cameraRig.celebration = true;
    this.audio.victory();
    this.audio.setPlaying(false);
    this.audio.setTension(0.15);
    this.ui.banner('SURVIVOR', 'THE CORRIDOR IS QUIET', 'NO ONE LEFT STANDING');
    this.ui.setSlow(false);
    this.endShown = false;
    this.endTimer = 2.4;
  }

  /* ============================================================
     MAIN LOOP
     ============================================================ */
  loop() {
    requestAnimationFrame(this.loop);
    const frameDt = this.clock.getDelta();
    const raw = Math.min(frameDt, 0.05);
    const fpsDt = Math.min(frameDt, 0.25);
    this.fpsAccum += fpsDt; this.fpsFrames++; this.fpsTimer += fpsDt;
    if (this.fpsTimer > 0.5) {
      const fps = this.fpsFrames / this.fpsAccum;
      this.fps = fps;
      if (this.debug) this.ui.fps(fps.toFixed(0));
      this.adaptQuality(fps);
      this.fpsTimer = 0; this.fpsAccum = 0; this.fpsFrames = 0;
    }

    if (this.state === 'title') {
      this.updateTitle(raw);
      this.audio.update(raw, 0.1);
    } else if (this.state === 'paused') {
      // frozen frame, but the corridor keeps breathing
      this.audio.update(raw, 0.1);
    } else {
      let sim = raw;
      if (this.hitstop > 0) {
        this.hitstop -= raw;
        sim = 0;
      } else if (this.slowmo > 0) {
        this.slowmo -= raw;
        sim = raw * this.slowmoScale;
        if (this.slowmo <= 0) {
          this.slowmo = 0;
          this.slowmoOn = false;
          this.ui.setSlow(false);
        }
      }
      this.time += raw;
      this.world.update(raw, this.time, this.camera);
      if (sim > 0) this.update(sim, raw);
      else this.updateCamera(raw);
      this.effects.update(sim);
      this.audio.update(raw, this.audioIntensity());
    }

    this.fillLight.position.copy(this.camera.position);
    this.fillLight.position.y += 0.55;
    if (this.player) {
      const f = forward(this.player.yaw);
      this.rimLight.position.set(this.player.pos.x + f.x * 1.25, 1.8, this.player.pos.z + f.z * 1.25);
    } else {
      this.rimLight.position.set(0, 1.95, 11.9);
    }
    this.renderer.render(this.scene, this.camera);
  }

  adaptQuality(fps) {
    // Keep phone GPUs above the interactive threshold without a visible
    // resolution pop on healthy devices. Desktop stays at full quality.
    if (!this.mobile || this.state === 'title' || document.hidden) return;
    if (fps < 35) {
      this.lowFpsTime += 0.5;
      this.highFpsTime = 0;
    } else if (fps > 56) {
      this.highFpsTime += 0.5;
      this.lowFpsTime = 0;
    } else {
      this.lowFpsTime = 0;
      this.highFpsTime = 0;
    }
    if (this.lowFpsTime >= 3 && this.quality > 0.75) {
      this.quality = Math.max(0.75, this.quality - 0.125);
      this.lowFpsTime = 0;
      this.resize();
    } else if (this.highFpsTime >= 6 && this.quality < 1) {
      this.quality = Math.min(1, this.quality + 0.125);
      this.highFpsTime = 0;
      this.resize();
    }
  }

  updateCamera(raw) {
    if (!this.player) return;
    const p = this.player;
    const orbit = this.input.takeOrbit();
    if (orbit.dx || orbit.dy) this.cameraRig.orbit(orbit.dx, orbit.dy);
    this.cameraRig.update(raw, {
      playerPos: p.pos,
      playerVel: p.vel,
      facingYaw: p.yaw,
      targetPos: this.target && !this.target.dead ? this.target.pos : null,
      special: p.state === 'special',
      celebration: this.state === 'victory',
    });
  }

  audioIntensity() {
    if (!this.player) return 0.2;
    const hp = this.player.hp / this.player.maxHp;
    const enemies = this.enemies.filter((e) => !e.dead).length;
    return clamp(0.25 + enemies * 0.08 + (1 - hp) * 0.3 + this.wave * 0.08, 0.1, 1);
  }

  update(dt, raw) {
    const p = this.player;
    if (!p) return;

    // timers
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = 0;
        this.ui.updateCombo(0, 0);
      }
    }
    if (this.slowmoOn && this.slowmo <= 0) { this.slowmoOn = false; this.ui.setSlow(false); }
    if (this.chainTimer > 0) {
      this.chainTimer -= dt;
      if (this.chainTimer <= 0) this.ui.chain(0, 0, '');
    }
    this.audio.setTension(clamp(1 - p.hp / p.maxHp, 0.15, 0.95));

    if (this.state === 'playing') {
      this.updatePlayer(dt);
    } else if (this.state === 'gameover') {
      this.updateDeathCamera(dt);
    } else if (this.state === 'victory') {
      this.updateVictory(dt);
    }

    this.updateEnemies(dt);
    this.separate();
    if (this.state === 'playing') this.updateWaves(dt);

    this.updateTarget(dt);
    this.updateCamera(raw);

    // score/rank
    const rank = this.rank();
    this.hudTimer -= raw;
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.08;
      const alive = this.enemies.filter((e) => !e.dead).length;
      this.ui.updateHUD({
        hp: p.hp, maxHp: p.maxHp, focus: p.focus || 0,
        wave: Math.max(1, this.wave), enemiesLeft: alive + this.waveQueue.length,
        score: this.score, rank,
      });
    }
    this.ui.updateCombo(this.combo, this.comboTimer, 2.4);
    if (this.combo >= 2) this.ui.el.comboNum.textContent = this.combo;

    if (this.state === 'victory' && this.endTimer > 0) {
      this.endTimer -= raw;
      if (this.endTimer <= 0 && !this.endShown) {
        this.endShown = true;
        this.ui.showVictory({ score: this.score, bestCombo: this.bestCombo, rank: this.rank(true) });
      }
    }
    if (this.state === 'gameover' && !this.endShown) {
      this.endTimer -= raw;
      if (this.endTimer <= 0) {
        this.endShown = true;
        this.ui.showGameOver({ wave: this.wave, waves: WAVES.length, score: this.score, bestCombo: this.bestCombo });
      }
    }
  }

  rank(forVictory = false) {
    const c = forVictory ? this.bestCombo : this.combo;
    for (const [n, label] of RANKS) if (c >= n) return label;
    return '—';
  }

  /* ============================================================
     PLAYER
     ============================================================ */
  updatePlayer(dt) {
    const p = this.player;
    const input = this.input;
    if (p.dead) { this.updatePlayerDeath(dt); return; }

    p.hitstun = Math.max(0, p.hitstun - dt);
    p.invuln = Math.max(0, p.invuln - dt);
    p.dodgeCooldown = Math.max(0, p.dodgeCooldown - dt);
    p.comboTimer = Math.max(0, p.comboTimer - dt);

    // queue inputs
    const wantsLight = input.consume('light');
    const wantsHeavy = input.consume('heavy');
    const wantsDodge = input.consume('dodge');
    const wantsFocus = input.consume('focus');

    // movement vector relative to camera
    const move = input.getMove();
    const camYaw = this.cameraRig.yaw;
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
    let dx = fx * move.y + (-fz) * move.x;
    let dz = fz * move.y + fx * move.x;
    const dLen = Math.hypot(dx, dz);
    if (dLen > 1) { dx /= dLen; dz /= dLen; }
    const moving = dLen > 0.08;
    p.moving = moving;

    if (p.state === 'attack') {
      // Light presses chain from the moment a swing starts, so mashing (or
      // simply holding strike) always continues the combo. Heavy only queues
      // once the current swing is committed, so it reads as a finisher.
      if (p.attack && !p.attack.buffered) {
        if (wantsHeavy && p.attack.t > p.attack.def.dur * 0.5) p.attack.buffered = 'heavy';
        else if (wantsLight || input.isHeld('light')) p.attack.buffered = 'light';
      }
      if (wantsDodge && p.attack && p.attack.t > p.attack.def.dur * 0.65) {
        p.attack = null;
        p.state = 'idle';
        this.startDodge(dx, dz, moving);
        this.animatePlayer(dt, 0);
        return;
      }
      this.updatePlayerAttack(dt);
      this.animatePlayer(dt, 0);
      return;
    }

    if (p.state === 'special') {
      this.updateSpecial(dt);
      this.animateSpecial(dt);
      return;
    }

    if (p.hitstun > 0) {
      p.state = 'hit';
      p.vel.x = damp(p.vel.x, 0, 6, dt);
      p.vel.z = damp(p.vel.z, 0, 6, dt);
      p.pos.x += p.vel.x * dt;
      p.pos.z += p.vel.z * dt;
      this.clampPos(p);
      this.animatePlayer(dt, 0);
      return;
    }

    // dodge state
    if (p.state === 'dodge') {
      p.dodgeTimer -= dt;
      p.pos.x += p.vel.x * dt;
      p.pos.z += p.vel.z * dt;
      p.vel.x = damp(p.vel.x, 0, 4.5, dt);
      p.vel.z = damp(p.vel.z, 0, 4.5, dt);
      this.clampPos(p);
      if (p.dodgeTimer <= 0) p.state = 'idle';
      this.animatePlayer(dt, 0);
      return;
    }

    // focus / dodge / attacks
    if (wantsFocus && p.focus >= 100) {
      this.startSpecial();
      this.animatePlayer(dt, 0);
      return;
    }
    if (wantsDodge && p.dodgeCooldown <= 0) {
      this.startDodge(dx, dz, moving);
      this.animatePlayer(dt, 0);
      return;
    }
    if (wantsHeavy) {
      this.startPlayerAttack('heavy');
      this.animatePlayer(dt, 0);
      return;
    }
    if (wantsLight) {
      this.startPlayerAttack('light');
      this.animatePlayer(dt, 0);
      return;
    }

    // blocking
    p.blocking = input.blocking;
    if (p.blocking) {
      p.blockTimer += dt;
      p.state = 'block';
    } else {
      p.blockTimer = 0;
      p.state = 'idle';
    }

    // locomotion
    const speed = p.speed * (p.blocking ? 0.42 : 1);
    let tx = moving ? dx * speed : 0;
    let tz = moving ? dz * speed : 0;
    p.vel.x = damp(p.vel.x, tx, 12, dt);
    p.vel.z = damp(p.vel.z, tz, 12, dt);
    p.pos.x += p.vel.x * dt;
    p.pos.z += p.vel.z * dt;
    this.clampPos(p);

    if (moving && !p.blocking) {
      const targetYaw = Math.atan2(dx, dz);
      p.yaw = dampAngle(p.yaw, targetYaw, 12, dt);
    } else if (this.target && !this.target.dead) {
      const ty = Math.atan2(this.target.pos.x - p.pos.x, this.target.pos.z - p.pos.z);
      p.yaw = dampAngle(p.yaw, ty, p.blocking ? 10 : 5, dt);
    }
    p.model.root.rotation.y = p.yaw;

    // footsteps
    const spd = Math.hypot(p.vel.x, p.vel.z);
    if (spd > 0.6) {
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) { this.stepTimer = 0.31; this.audio.step(); }
    }

    // focus ready announce
    if (p.focus >= 100 && !this.furyAnnounced) {
      this.furyAnnounced = true;
      this.ui.toast('FURY READY', this.input.isTouch ? 'TAP 怒' : 'PRESS F');
      this.audio.parry();
    }
    if (p.focus < 100) this.furyAnnounced = false;

    this.animatePlayer(dt, spd / Math.max(0.1, p.speed));
  }

  animatePlayer(dt, speed) {
    const p = this.player;
    let state = 'guard';
    if (p.state === 'block') state = 'block';
    else if (p.state === 'dodge') state = 'dodge';
    else if (p.hitstun > 0) state = 'hit';
    else if (p.state === 'victory') state = 'victory';
    const atk = p.attack;
    const f = forward(p.yaw);
    const fwdSpeed = p.vel.x * f.x + p.vel.z * f.z;
    const sideSpeed = p.vel.x * f.z - p.vel.z * f.x;
    const yawDelta = angleDelta(p.prevYaw ?? p.yaw, p.yaw);
    p.prevYaw = p.yaw;
    const turn = clamp(yawDelta / Math.max(dt, 0.016) * 0.09, -0.7, 0.7);
    this.player.model.animate(dt, {
      state: atk ? 'attack' : state,
      speed,
      attackPose: atk ? atk.def.pose : null,
      attackT: atk ? clamp(atk.t / atk.def.dur, 0, 1) : 0,
      hit: p.hitstun > 0 ? clamp(p.hitstun / 0.35, 0, 1) : 0,
      lookAt: this.target && !this.target.dead ? { x: this.target.pos.x, y: this.target.pos.y + 1.45, z: this.target.pos.z } : null,
      rate: 12,
      turn,
      lean: clamp(-sideSpeed * 0.045, -0.16, 0.16),
      leanX: clamp(fwdSpeed * 0.028, -0.1, 0.14),
    });
    p.model.root.rotation.y = p.yaw;
    p.model.root.position.copy(p.pos);
  }

  startDodge(dx, dz, moving) {
    const p = this.player;
    if (p.dodgeCooldown > 0) return;
    let vx, vz;
    if (moving) { vx = dx; vz = dz; }
    else { vx = -Math.sin(p.yaw); vz = -Math.cos(p.yaw); }
    const l = Math.hypot(vx, vz) || 1;
    vx /= l; vz /= l;
    p.state = 'dodge';
    p.dodgeTimer = 0.34;
    p.dodgeCooldown = 0.62;
    p.invuln = Math.max(p.invuln, 0.30);
    p.vel.set(vx * 7.6, 0, vz * 7.6);
    p.attack = null;
    this.effects.dustBurst(p.pos, 5, 0x8c8476);
    this.audio.whoosh(false);
    this.cameraRig.addShake(0.12);
    this.cameraRig.addFov(2.2);
    this.ui.speedlines(false);
  }

  startPlayerAttack(kind) {
    const p = this.player;
    if (p.state === 'attack' || p.state === 'special' || p.dead) return;
    const moves = PLAYER_MOVES[this.selected];
    let def;
    if (kind === 'heavy') {
      def = moves.heavy;
      p.comboIndex = 0;
    } else {
      if (p.comboTimer > 0) p.comboIndex = (p.comboIndex + 1) % moves.light.length;
      else p.comboIndex = 0;
      def = moves.light[p.comboIndex];
    }
    p.comboTimer = 0;
    p.state = 'attack';
    p.blocking = false;
    p.attack = { def, t: 0, resolved: false, buffered: null, trailT: 0 };
    p.hitstun = 0;
    // Show the three-step light chain so players can read where they are and
    // when the finisher is coming.
    if (kind === 'light') {
      const total = moves.light.length;
      this.chainTimer = def.dur + 0.9;
      this.ui.chain(p.comboIndex + 1, total, def.finisher ? 'FINISHER' : def.name);
    } else {
      this.chainTimer = 0;
      this.ui.chain(0, 0, '');
    }
    // snap toward nearest threat
    const t = this.findTarget(4.8);
    if (t) {
      p.yaw = Math.atan2(t.pos.x - p.pos.x, t.pos.z - p.pos.z);
      p.model.root.rotation.y = p.yaw;
    }
    const f = forward(p.yaw);
    p.vel.x += f.x * def.lunge;
    p.vel.z += f.z * def.lunge;
    this.audio.whoosh(!!def.heavy);
    this.cameraRig.addFov(def.heavy ? 3.4 : 1.2);
    this.cameraRig.addShake(def.heavy ? 0.14 : 0.05);
    if (def.heavy) this.ui.speedlines(false);
    // enemies may read the attack and guard
    for (const e of this.enemies) {
      if (e.dead || e.state === 'attack' || e.hitstun > 0) continue;
      const d = Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z);
      if (d < 3.2 && Math.random() < e.blockChance) {
        e.state = 'block'; e.blocking = true; e.blockTimer = 0.7;
      }
    }
  }

  updatePlayerAttack(dt) {
    const p = this.player;
    const a = p.attack;
    if (!a) { p.state = 'idle'; return; }
    const def = a.def;
    a.t += dt;
    p.pos.x += p.vel.x * dt;
    p.pos.z += p.vel.z * dt;
    p.vel.x = damp(p.vel.x, 0, 7, dt);
    p.vel.z = damp(p.vel.z, 0, 7, dt);
    this.clampPos(p);

    if (!a.resolved && a.t >= def.active) {
      a.resolved = true;
      this.resolvePlayerAttack(def);
    }

    // motion streak from the striking hand/foot
    if (a.t > def.active - 0.08 && a.t < def.active + 0.14) {
      a.trailT -= dt;
      if (a.trailT <= 0) {
        a.trailT = 0.035;
        const hand = def.pose === 'lowKick' || def.pose === 'mawashi' ? p.model.ankleR : p.model.handR;
        const wp = hand.getWorldPosition(new THREE.Vector3());
        this.effects.trail(wp, {
          scaleX: def.heavy ? 1.8 : 1.1,
          scaleY: def.heavy ? 0.8 : 0.42,
          rotation: Math.random() * Math.PI,
          color: this.selected === 'karate' ? 0xffd2a0 : 0xffe0b8,
        });
      }
    }

    if (a.t >= def.dur) {
      const buffered = a.buffered;
      p.attack = null;
      p.state = 'idle';
      p.comboTimer = 0.9;
      if (buffered) {
        this.startPlayerAttack(buffered);
      }
    }
  }

  resolvePlayerAttack(def) {
    const p = this.player;
    const f = forward(p.yaw);
    let hitAny = false;
    for (const e of this.enemies) {
      if (e.dead || e.removed || e.invuln > 0) continue;
      const dx = e.pos.x - p.pos.x;
      const dz = e.pos.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > def.range + e.radius) continue;
      const dot = (dx * f.x + dz * f.z) / Math.max(0.001, d);
      if (dot < Math.cos(def.arc)) continue;
      this.hitEnemy(e, def, dot);
      hitAny = true;
    }
  }

  hitEnemy(e, def, dot) {
    const p = this.player;
    const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z;
    const d = Math.max(0.001, Math.hypot(dx, dz));
    const nx = dx / d, nz = dz / d;
    const chest = e.model.chest.getWorldPosition(new THREE.Vector3());
    chest.y += 0.08;
    chest.x += nx * 0.1; chest.z += nz * 0.1;

    // enemy guard
    const facingPlayer = Math.cos(e.yaw - Math.atan2(-dx, -dz)) > 0.25;
    if (e.state === 'block' && facingPlayer) {
      const dmg = def.dmg * 0.22;
      e.hp -= dmg;
      this.effects.impact(chest, 0.5, { color: 0xaad8ff });
      this.audio.block();
      this.cameraRig.addShake(0.12);
      this.cameraRig.addFov(0.8);
      this.ui.flash(0.45);
      this.score += 20;
      e.vel.x += nx * 0.8; e.vel.z += nz * 0.8;
      if (e.hp <= 0) this.killEnemy(e, nx, nz);
      return;
    }

    const heavy = !!def.heavy;
    const finisher = !!def.finisher;
    const dmg = def.dmg * (this.selected === 'karate' ? 1.08 : 1) * (finisher ? 1.3 : 1);
    e.hp -= dmg;
    e.hitstun = heavy ? 0.6 : finisher ? 0.4 : 0.28;
    e.state = 'idle';
    e.attack = null;
    e.blocking = false;
    e.cooldown = Math.max(e.cooldown, 0.45);
    e.vel.x += nx * def.knock * (finisher ? 1.4 : 1);
    e.vel.z += nz * def.knock * (finisher ? 1.4 : 1);
    e.model.setFlash(1);

    this.effects.impact(chest, def.fx * (finisher ? 1.35 : 1), { blood: true, color: heavy ? 0xffb070 : 0xffd7a8 });
    if (heavy || finisher || def.pose === 'palm' || def.pose === 'shuto') {
      this.effects.slash(chest, { scale: (finisher ? 2.1 : 1.7) + def.fx * 0.4, color: 0xffd0a0 });
    }
    this.audio.flesh();
    this.audio.punch(def.fx);
    this.hitstop = Math.max(this.hitstop, heavy ? 0.085 : finisher ? 0.07 : 0.045);
    this.cameraRig.addShake(heavy ? 0.42 : finisher ? 0.3 : 0.16);
    this.cameraRig.addFov(heavy ? 4.5 : finisher ? 3.2 : 1.6);
    this.ui.flash(heavy ? 1.3 : finisher ? 1.1 : 0.7);
    if (heavy) { this.ui.speedlines(false); this.ui.slash(); }
    if (finisher) { this.score += 80; this.ui.speedlines(false); }
    this.cameraRig.addRoll(heavy ? 0.01 : finisher ? 0.008 : 0.004);

    this.registerHit(dmg, heavy);
    if (e.hp <= 0) this.killEnemy(e, nx, nz);
  }

  registerHit(dmg, heavy) {
    this.combo++;
    this.comboTimer = 2.4;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    this.score += Math.round((45 + dmg * 7) * (1 + Math.min(this.combo, 20) * 0.08));
    const p = this.player;
    p.focus = Math.min(100, p.focus + (heavy ? 11 : 7));
    this.ui.popCombo();
    this.ui.updateCombo(this.combo, this.comboTimer);
    if (this.combo === 5) this.ui.toast('BRUTAL', 'KEEP THE PRESSURE');
    if (this.combo === 12) this.ui.toast('RELENTLESS', 'DO NOT STOP');
    if (this.combo === 20) this.ui.toast('UNTOUCHABLE', 'THEY CANNOT TOUCH YOU');
    if (this.combo === 30) this.ui.toast('LEGEND', 'ONE-MAN WAVE');
  }

  startSpecial() {
    const p = this.player;
    if (p.state === 'special' || p.focus < 100) return;
    p.state = 'special';
    p.focus = 0;
    p.specialTimer = 0;
    p.specialHits = 0;
    p.attack = null;
    p.invuln = 2.2;
    p.blocking = false;
    this.furyAnnounced = false;
    this.slowmo = 1.7;
    this.slowmoScale = 0.42;
    this.slowmoOn = true;
    this.ui.setSlow(true);
    this.ui.toast('FURY', 'NO MERCY');
    this.ui.speedlines(true);
    this.ui.flash(1.6);
    this.cameraRig.addShake(0.35);
    this.cameraRig.addFov(5);
    this.audio.parry();
    this.audio.gong();
  }

  updateSpecial(dt) {
    const p = this.player;
    p.specialTimer += dt;
    const t = p.specialTimer;
    const target = this.findTarget(9);
    if (target) {
      const dx = target.pos.x - p.pos.x, dz = target.pos.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      p.yaw = dampAngle(p.yaw, Math.atan2(dx, dz), 14, dt);
      if (d > 1.25) {
        p.pos.x += (dx / d) * 9 * dt;
        p.pos.z += (dz / d) * 9 * dt;
      }
    }
    this.clampPos(p);

    const hitTimes = [0.22, 0.42, 0.62, 0.82, 1.02, 1.22, 1.42];
    while (p.specialHits < hitTimes.length && t >= hitTimes[p.specialHits]) {
      this.specialHit(p.specialHits);
      p.specialHits++;
    }
    if (t > 1.9) {
      p.state = 'idle';
      p.invuln = 0.4;
      p.comboTimer = 0.6;
      this.slowmo = Math.min(this.slowmo, 0.25);
      this.ui.setSlow(false);
    }
  }

  specialHit(index) {
    const p = this.player;
    const poses = ['chainR', 'chainL', 'chainR', 'palm', 'chainL', 'chainR', 'palm'];
    p.specialPose = poses[index % poses.length];
    p.specialPoseT = 0;
    const targets = this.enemies.filter((e) => !e.dead && Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z) < 2.8);
    if (!targets.length) {
      const t = this.findTarget(6);
      if (t) targets.push(t);
    }
    for (const e of targets) {
      const chest = e.model.chest.getWorldPosition(new THREE.Vector3());
      e.hp -= 9;
      e.hitstun = 0.35;
      e.state = 'idle';
      e.attack = null;
      e.model.setFlash(1.2);
      e.vel.x += (e.pos.x - p.pos.x) * 1.5;
      e.vel.z += (e.pos.z - p.pos.z) * 1.5;
      this.effects.impact(chest, 0.9, { blood: true, color: 0xffe0b0 });
      this.audio.flesh();
      this.audio.punch(1.2);
      this.hitstop = Math.max(this.hitstop, 0.055);
      this.cameraRig.addShake(0.3);
      this.cameraRig.addFov(2.5);
      this.ui.flash(0.9);
      this.registerHit(9, false);
      if (e.hp <= 0) this.killEnemy(e, 0, 0);
    }
  }

  animateSpecial(dt) {
    const p = this.player;
    const t = p.specialTimer;
    const hitTimes = [0.22, 0.42, 0.62, 0.82, 1.02, 1.22, 1.42];
    let pose = p.specialPose || 'chainR';
    let pt = 0;
    for (let i = 0; i < hitTimes.length; i++) {
      if (t >= hitTimes[i] && t < hitTimes[i] + 0.19) {
        pose = ['chainR', 'chainL', 'chainR', 'palm', 'chainL', 'chainR', 'palm'][i];
        pt = (t - hitTimes[i]) / 0.19;
        break;
      }
    }
    p.model.animate(dt, {
      state: 'attack', speed: 0,
      attackPose: pose,
      attackT: pt,
      lookAt: this.target ? { x: this.target.pos.x, y: 1.45, z: this.target.pos.z } : null,
      rate: 20,
    });
    p.model.root.rotation.y = p.yaw;
    p.model.root.position.copy(p.pos);
  }

  updatePlayerDeath(dt) {
    const p = this.player;
    p.deathTimer += dt;
    const t = p.deathTimer;
    if (t < 1.4) {
      p.model.root.rotation.x = damp(p.model.root.rotation.x, -1.35 * p.fallSign, 4.5, dt);
      p.model.root.position.y = damp(p.model.root.position.y, 0.08, 4, dt);
    } else {
      p.model.root.position.y = damp(p.model.root.position.y, 0.0, 2, dt);
    }
    p.model.animate(dt, { state: 'hit', hit: 1, speed: 0, rate: 5 });
    if (t > 0.5 && !p.pooled) {
      p.pooled = true;
      this.effects.bloodPool(p.pos, 1.3);
    }
    if (t > 1.8 && this.state === 'playing') {
      this.state = 'gameover';
      this.endTimer = 1.5;
      this.endShown = false;
      this.audio.setPlaying(false);
      this.audio.defeat();
      this.ui.setSlow(false);
      this.ui.toast('YOU FELL', 'THE CORRIDOR KEEPS ITS DEAD');
    }
  }

  updateDeathCamera(dt) {
    const p = this.player;
    p.deathTimer += dt;
    p.model.root.rotation.x = damp(p.model.root.rotation.x, -1.4 * p.fallSign, 3, dt);
    p.model.root.position.y = damp(p.model.root.position.y, 0.02, 2, dt);
    p.model.animate(dt, { state: 'hit', hit: 1, speed: 0, rate: 4 });
  }

  updateVictory(dt) {
    const p = this.player;
    p.model.animate(dt, { state: 'victory', speed: 0, rate: 4 });
    p.model.root.position.copy(p.pos);
  }

  diePlayer() {
    const p = this.player;
    if (p.dead) return;
    p.dead = true;
    p.state = 'dead';
    p.attack = null;
    p.hitstun = 0;
    p.deathTimer = 0;
    p.pooled = false;
    p.fallSign = Math.random() < 0.5 ? 1 : -1;
    p.yaw = p.yaw + Math.PI * 0.15;
    p.model.root.rotation.y = p.yaw;
    this.combo = 0;
    this.comboTimer = 0;
    this.ui.updateCombo(0, 0);
    this.slowmo = 1.1;
    this.slowmoScale = 0.35;
    this.slowmoOn = true;
    this.ui.setSlow(true);
    this.ui.damage();
    this.cameraRig.addShake(0.7);
    this.cameraRig.addFov(5);
    this.audio.death();
    this.effects.bloodPool(p.pos, 1.5);
  }

  /* ============================================================
     ENEMIES
     ============================================================ */
  updateEnemies(dt) {
    const p = this.player;
    if (!p) return;
    for (const e of this.enemies) {
      if (e.removed) continue;
      if (e.dead) { this.updateEnemyDeath(e, dt); continue; }
      e.hitstun = Math.max(0, e.hitstun - dt);
      e.invuln = Math.max(0, e.invuln - dt);
      e.cooldown = Math.max(0, e.cooldown - dt);
      if (e.state === 'block') {
        e.blockTimer -= dt;
        if (e.blockTimer <= 0) { e.state = 'idle'; e.blocking = false; }
      }

      if (e.state === 'attack') {
        this.updateEnemyAttack(e, dt);
      } else if (e.hitstun > 0) {
        e.vel.x = damp(e.vel.x, 0, 5, dt);
        e.vel.z = damp(e.vel.z, 0, 5, dt);
        e.pos.x += e.vel.x * dt;
        e.pos.z += e.vel.z * dt;
        this.clampPos(e);
      } else {
        this.enemyThink(e, dt);
      }

      // face the player
      if (!e.dead && this.state === 'playing' && e.state !== 'attack') {
        const desired = Math.atan2(p.pos.x - e.pos.x, p.pos.z - e.pos.z);
        e.yaw = dampAngle(e.yaw, desired, 6, dt);
      }
      e.model.root.rotation.y = e.yaw;
      this.animateEnemy(e, dt);
      this.updateEnemyUI(e);
    }
    this.enemies = this.enemies.filter((e) => !e.removed);
  }

  enemyThink(e, dt) {
    const p = this.player;
    const dx = p.pos.x - e.pos.x;
    const dz = p.pos.z - e.pos.z;
    const dist = Math.hypot(dx, dz);
    const nx = dx / Math.max(0.001, dist);
    const nz = dz / Math.max(0.001, dist);
    const def = ENEMY_MOVES[e.key] || ENEMY_MOVES.thug;

    e.aiTimer -= dt;
    if (e.aiTimer <= 0) {
      e.aiTimer = rand(0.22, 0.5);
      const attackers = this.enemies.filter((o) => !o.dead && o.state === 'attack').length;
      if (dist < def.range * 0.92 && e.cooldown <= 0 && attackers < this.maxAttackers && Math.random() < 0.82) {
        this.startEnemyAttack(e, def);
        return;
      }
      if (Math.random() < 0.12) e.strafeDir *= -1;
      if (this.state !== 'playing') return;
    }

    if (e.state === 'block') {
      e.vel.x = damp(e.vel.x, 0, 8, dt);
      e.vel.z = damp(e.vel.z, 0, 8, dt);
      e.pos.x += e.vel.x * dt; e.pos.z += e.vel.z * dt;
      this.clampPos(e);
      return;
    }

    let mx = 0, mz = 0;
    if (dist > 2.15) {
      mx = nx; mz = nz;
    } else if (dist < 1.05) {
      mx = -nx * 0.8; mz = -nz * 0.8;
    } else {
      const side = e.strafeDir;
      mx = -nz * side * 0.5 + nx * 0.08;
      mz = nx * side * 0.5 + nz * 0.08;
    }
    // avoid crowding the player
    if (this.state !== 'playing') { mx *= 0.2; mz *= 0.2; }
    const spd = e.speed * (dist > 6 ? 1.25 : dist > 3 ? 1.05 : 0.72);
    const l = Math.hypot(mx, mz) || 1;
    e.vel.x = damp(e.vel.x, (mx / l) * spd, 6, dt);
    e.vel.z = damp(e.vel.z, (mz / l) * spd, 6, dt);
    e.pos.x += e.vel.x * dt;
    e.pos.z += e.vel.z * dt;
    this.clampPos(e);
  }

  startEnemyAttack(e, def) {
    e.state = 'attack';
    e.attack = { def, t: 0, resolved: false };
    e.cooldown = def.dur + rand(0.9, 1.8);
    e.blocking = false;
    const p = this.player;
    e.yaw = Math.atan2(p.pos.x - e.pos.x, p.pos.z - e.pos.z);
    const f = forward(e.yaw);
    e.vel.x += f.x * def.lunge;
    e.vel.z += f.z * def.lunge;
    this.audio.whoosh(!!def.weapon);
    if (def.weapon) e.model.setWeaponGlow(1.3);
  }

  updateEnemyAttack(e, dt) {
    const a = e.attack;
    const def = a.def;
    a.t += dt;
    e.pos.x += e.vel.x * dt;
    e.pos.z += e.vel.z * dt;
    e.vel.x = damp(e.vel.x, 0, 6, dt);
    e.vel.z = damp(e.vel.z, 0, 6, dt);
    this.clampPos(e);

    if (def.weapon && a.t < def.active) e.model.setWeaponGlow(0.7);

    if (!a.resolved && a.t >= def.active) {
      a.resolved = true;
      this.resolveEnemyAttack(e, def);
    }
    if (a.t >= def.dur) {
      e.state = 'idle';
      e.attack = null;
      e.cooldown = Math.max(e.cooldown, 0.4);
    }
  }

  resolveEnemyAttack(e, def) {
    const p = this.player;
    if (p.dead) return;
    const dx = p.pos.x - e.pos.x;
    const dz = p.pos.z - e.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > def.range + 0.3) return;
    const f = forward(e.yaw);
    const dot = (dx * f.x + dz * f.z) / Math.max(0.001, d);
    if (dot < Math.cos(def.arc)) return;
    if (p.invuln > 0) {
      this.ui.toast('MISS', '');
      return;
    }
    if (def.weapon) {
      const chest = p.model.chest.getWorldPosition(new THREE.Vector3());
      this.effects.slash(chest, { scale: 2.2, color: 0xffb090 });
      this.ui.slash();
      this.audio.slash();
    }
    this.damagePlayer(def.dmg * e.damageScale, e, def);
  }

  damagePlayer(dmg, attacker, def) {
    const p = this.player;
    if (p.dead || p.invuln > 0) return;
    const dx = attacker.pos.x - p.pos.x;
    const dz = attacker.pos.z - p.pos.z;
    const d = Math.max(0.001, Math.hypot(dx, dz));
    const facing = Math.sin(p.yaw) * (dx / d) + Math.cos(p.yaw) * (dz / d);
    const blocking = p.blocking && facing > 0.15;

    if (blocking && p.blockTimer < 0.27) {
      // perfect parry
      p.blockTimer = 0.27;
      attacker.hitstun = 1.2;
      attacker.state = 'idle';
      attacker.attack = null;
      attacker.vel.x -= (dx / d) * 1.6;
      attacker.vel.z -= (dz / d) * 1.6;
      attacker.model.setFlash(0.9);
      p.focus = Math.min(100, p.focus + 22);
      this.score += 220;
      this.combo++;
      this.comboTimer = 2.4;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const chest = p.model.chest.getWorldPosition(new THREE.Vector3());
      this.effects.impact(chest, 1.1, { color: 0xffe7b0 });
      this.effects.slash(chest, { scale: 2.0, color: 0xfff0c0 });
      this.audio.parry();
      this.hitstop = 0.08;
      this.slowmo = 0.55;
      this.slowmoScale = 0.28;
      this.slowmoOn = true;
      this.ui.setSlow(true);
      this.ui.flash(1.6);
      this.ui.speedlines(true);
      this.ui.toast('PARRY', 'COUNTER');
      this.cameraRig.addShake(0.35);
      this.cameraRig.addFov(4.5);
      return;
    }

    if (blocking) {
      const chip = dmg * 0.16;
      p.hp -= chip;
      p.blockTimer = 0;
      const chest = p.model.chest.getWorldPosition(new THREE.Vector3());
      this.effects.impact(chest, 0.5, { color: 0x9cc8e0 });
      this.audio.block();
      this.cameraRig.addShake(0.18);
      this.ui.flash(0.35);
      this.ui.damage();
      if (p.hp <= 0) this.diePlayer();
      return;
    }

    p.hp -= dmg;
    p.hitstun = 0.38;
    p.state = 'hit';
    p.attack = null;
    p.blocking = false;
    p.vel.x += (dx / d) * 2.4;
    p.vel.z += (dz / d) * 2.4;
    const chest = p.model.chest.getWorldPosition(new THREE.Vector3());
    this.effects.impact(chest, 1.0, { blood: true, color: 0xff8a70 });
    this.audio.hurt();
    this.audio.punch(1.1);
    this.hitstop = 0.055;
    this.cameraRig.addShake(0.55);
    this.cameraRig.addFov(4);
    this.ui.damage();
    this.ui.flash(0.7);
    this.ui.speedlines(true);
    this.combo = 0;
    this.comboTimer = 0;
    this.ui.updateCombo(0, 0);
    if (p.hp <= 0) this.diePlayer();
  }

  animateEnemy(e, dt) {
    let state = 'idle';
    if (e.state === 'block') state = 'block';
    else if (e.hitstun > 0) state = 'hit';
    else if (e.state === 'attack') state = 'attack';
    const f = forward(e.yaw);
    const fwdSpeed = e.vel.x * f.x + e.vel.z * f.z;
    const sideSpeed = e.vel.x * f.z - e.vel.z * f.x;
    const yawDelta = angleDelta(e.prevYaw ?? e.yaw, e.yaw);
    e.prevYaw = e.yaw;
    const turn = clamp(yawDelta / Math.max(dt, 0.016) * 0.08, -0.6, 0.6);
    e.model.animate(dt, {
      state,
      speed: e.state === 'attack' ? 0 : Math.min(1, Math.hypot(e.vel.x, e.vel.z) / Math.max(1, e.speed)),
      attackPose: e.attack ? e.attack.def.pose : null,
      attackT: e.attack ? clamp(e.attack.t / e.attack.def.dur, 0, 1) : 0,
      hit: e.hitstun > 0 ? clamp(e.hitstun / 0.4, 0, 1) : 0,
      lookAt: this.player && !this.player.dead ? { x: this.player.pos.x, y: this.player.pos.y + 1.4, z: this.player.pos.z } : null,
      rate: e.state === 'attack' ? 18 : 9,
      turn,
      lean: clamp(-sideSpeed * 0.04, -0.14, 0.14),
      leanX: clamp(fwdSpeed * 0.025, -0.08, 0.12),
    });
    e.model.root.rotation.y = e.yaw;
    e.model.root.position.copy(e.pos);
  }

  updateEnemyUI(e) {
    if (e.hpBar) {
      const ratio = clamp(e.hp / e.maxHp, 0, 1);
      e.hpBar.group.visible = ratio < 0.999 && !e.dead;
      e.hpBar.fill.scale.x = Math.max(0.001, 0.56 * ratio);
      e.hpBar.fill.position.x = -0.28 + 0.28 * ratio;
      e.hpBar.group.position.y = 2.02;
    }
    if (e.warning) {
      const windup = e.state === 'attack' && e.attack && e.attack.t < e.attack.def.active && !e.dead;
      e.warning.visible = windup;
      if (windup) {
        const pulse = 1 + Math.sin(this.time * 18) * 0.16;
        e.warning.scale.set(0.24 * pulse, 0.36 * pulse, 1);
        e.warning.material.opacity = 0.6 + Math.sin(this.time * 18) * 0.35;
      }
    }
  }

  updateEnemyDeath(e, dt) {
    e.deathTimer += dt;
    const t = e.deathTimer;
    if (t < 1.1) {
      e.model.root.rotation.x = damp(e.model.root.rotation.x, -1.42 * e.fallSign, 5, dt);
    }
    if (t > 1.8) {
      e.model.root.position.y -= dt * 0.35;
      if (t > 3.4) {
        e.removed = true;
        this.disposeEnemyUI(e);
        this.scene.remove(e.model.root);
        e.model.dispose();
      }
    }
    if (t < 0.3) {
      e.model.animate(dt, { state: 'hit', hit: 1, speed: 0, rate: 5 });
    }
  }

  killEnemy(e, nx, nz) {
    if (e.dead) return;
    e.dead = true;
    e.hp = 0;
    e.state = 'dead';
    e.attack = null;
    e.deathTimer = 0;
    e.fallSign = Math.random() < 0.5 ? 1 : -1;
    e.vel.x = nx * 1.6;
    e.vel.z = nz * 1.6;
    if (e.warning) e.warning.visible = false;
    if (e.hpBar) e.hpBar.group.visible = false;
    const chest = e.model.chest.getWorldPosition(new THREE.Vector3());
    this.effects.impact(chest, 1.4, { blood: true, color: 0xffb080 });
    this.effects.bloodPool(e.pos, 0.9 + Math.random() * 0.6);
    this.audio.death();
    this.score += 700;
    const p = this.player;
    p.focus = Math.min(100, p.focus + 10);
    this.cameraRig.addShake(0.25);
    this.ui.flash(0.5);
    // death fall uses knockback direction
    if (Math.abs(nx) + Math.abs(nz) > 0.01) {
      e.fallSign = (nx * Math.sin(e.yaw) + nz * Math.cos(e.yaw)) > 0 ? -1 : 1;
    }
  }

  /* ============================================================
     TARGETING / COLLISION
     ============================================================ */
  findTarget(maxDist = 10) {
    const p = this.player;
    if (!p) return null;
    let best = null;
    let bestScore = 1e9;
    const f = forward(p.yaw);
    for (const e of this.enemies) {
      if (e.dead || e.removed) continue;
      const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > maxDist) continue;
      const dot = (dx * f.x + dz * f.z) / Math.max(0.001, d);
      if (dot < -0.35 && d > 2.2) continue;
      const score = d - dot * 2.2;
      if (score < bestScore) { bestScore = score; best = e; }
    }
    return best;
  }

  updateTarget(dt) {
    this.target = this.findTarget(11);
    const ring = this.targetRing;
    if (this.target && !this.target.dead && this.state !== 'title') {
      ring.visible = true;
      ring.position.x = this.target.pos.x;
      ring.position.z = this.target.pos.z;
      ring.position.y = 0.02;
      const pulse = 1 + Math.sin(this.time * 5) * 0.07;
      ring.scale.setScalar(pulse);
      ring.material.opacity = 0.55 + Math.sin(this.time * 5) * 0.18;
    } else {
      ring.visible = false;
    }
    this.targetTimer -= dt;
    if (this.targetTimer <= 0) {
      this.targetTimer = 0.25;
      this.ui.target(this.target && !this.target.dead && Math.hypot(this.target.pos.x - this.player.pos.x, this.target.pos.z - this.player.pos.z) < 7
        ? this.target.preset.name : null);
    }
  }

  separate() {
    const p = this.player;
    if (!p) return;
    const list = [p, ...this.enemies.filter((e) => !e.dead && !e.removed)];
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j];
        let dx = b.pos.x - a.pos.x;
        let dz = b.pos.z - a.pos.z;
        let d = Math.hypot(dx, dz);
        const min = a.radius + b.radius;
        if (d < min && d > 0.0001) {
          const overlap = min - d;
          dx /= d; dz /= d;
          if (a === p) {
            a.pos.x -= dx * overlap * 0.25; a.pos.z -= dz * overlap * 0.25;
            b.pos.x += dx * overlap * 0.75; b.pos.z += dz * overlap * 0.75;
          } else {
            a.pos.x -= dx * overlap * 0.5; a.pos.z -= dz * overlap * 0.5;
            b.pos.x += dx * overlap * 0.5; b.pos.z += dz * overlap * 0.5;
          }
        }
      }
    }
    for (const e of list) this.clampPos(e);
  }

  clampPos(e) {
    e.pos.x = clamp(e.pos.x, -2.5, 2.5);
    e.pos.z = clamp(e.pos.z, -23.7, 23.7);
  }
}
