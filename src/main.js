import * as THREE from 'three';
import { World } from './world.js';
import { Car } from './car.js';
import { Creature } from './creature.js';
import { Effects } from './effects.js';
import { HUD } from './hud.js';
import { AudioEngine } from './audio.js';
import { clamp, damp, lerp, formatTime } from './util.js';

// Three practical quality levels. The low tier deliberately drops the most
// expensive mobile costs first: post-processing, shadows, light count and
// particle density. Geometry stays instanced so draw calls remain low.
const QUALITY_PROFILES = [
  { label: 'HIGH', pixelRatio: 1.5, postScale: 1, shadows: true, shadowEvery: 1, snow: 3200 },
  { label: 'BALANCED', pixelRatio: 1.0, postScale: 0.85, shadows: true, shadowEvery: 2, snow: 1800 },
  { label: 'LOW', pixelRatio: 0.85, postScale: 0, shadows: false, shadowEvery: 0, snow: 900 }
];

class Game {
  constructor() {
    this.el = {
      stage: document.getElementById('stage'),
      startBtn: document.getElementById('start-btn'),
      restartBtn: document.getElementById('restart-btn'),
      bootError: document.getElementById('boot-error')
    };

    this.state = 'title';
    this.keys = {};
    this.touch = {};
    this.cameraMode = 'chase';
    this.shards = 0;
    this.fear = 0.06;
    this.time = 0;
    this.gameTime = 0;
    this.distance = 0;
    this.scareTimer = 28 + Math.random() * 18;
    this.deathTimer = 0;
    this.winTimer = 0;
    this.camTime = 0;
    this.hud = new HUD();
    this.audio = new AudioEngine();
    this._lookAt = new THREE.Vector3();
    this._desired = new THREE.Vector3();
    this._tmp = new THREE.Vector3();
    this._tmp2 = new THREE.Vector3();
    this._shakeTime = 0;
    this._frame = 0;

    const params = new URLSearchParams(window.location.search);
    const forced = params.get('quality');
    this.qualityLocked = forced === 'high' || forced === 'low';
    this.qualityTier = forced === 'low' ? 2 : forced === 'high' ? 0 : this._detectQualityTier();
    this.qualityProfile = QUALITY_PROFILES[this.qualityTier];
    this._perfTime = 0;
    this._perfFrames = 0;
    this._qualityCooldown = 2.5;

    this._initRenderer();
    this._initScene();
    this._applyQuality();
    this._initFade();
    this._bindEvents();
    this._titleCamera(true);
    this._loop = this._loop.bind(this);
    this.clock = new THREE.Clock();
    requestAnimationFrame(this._loop);

    window.__game = this;
  }

  // Start weak devices on a cheaper tier instead of waiting for jank. This uses
  // hints only (never fingerprints): coarse pointer, screen size, RAM and cores.
  _detectQualityTier() {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    const memory = Number(navigator.deviceMemory) || 8;
    const cores = Number(navigator.hardwareConcurrency) || 8;
    const screenWidth = window.screen?.width || window.innerWidth;
    const shortSide = Math.min(screenWidth, window.screen?.height || window.innerHeight);
    // Screen width is the useful phone/tablet signal. A 1280x720 laptop has a
    // short side but is still a desktop, so height alone must not demote it.
    const mobile = coarse || screenWidth <= 820;

    if (mobile) {
      if (memory <= 3 || cores <= 3 || shortSide <= 360) return 2;
      return 1;
    }
    if (memory <= 2 || cores <= 2) return 1;
    return 0;
  }

  _initRenderer() {
    const tier = this.qualityTier;
    this.renderer = new THREE.WebGLRenderer({
      antialias: tier === 0,
      powerPreference: 'high-performance',
      stencil: false
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PROFILES[0].pixelRatio));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = tier < 2;
    this.renderer.shadowMap.type = tier === 0 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = tier === 0;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.el.stage.appendChild(this.renderer.domElement);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x07121b, 0.0225);
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 700);
    this.scene.add(this.camera);

    this.world = new World(this.scene, this.renderer, this.qualityTier);
    this.car = new Car(this.scene, this.world);
    this.creature = new Creature(this.scene, this.world);
    this.effects = new Effects(this.renderer, this.scene, this.camera);
    this.effects.setPostEnabled(this.qualityTier < 2);
    this.effects.setSize(window.innerWidth, window.innerHeight);

    this.camera.position.set(this.car.pos.x + 8, this.car.pos.y + 4, this.car.pos.z + 8);
    this.camera.lookAt(this.car.pos.x, this.car.pos.y + 1, this.car.pos.z);
  }

  _initFade() {
    const fade = document.createElement('div');
    fade.id = 'fade-overlay';
    Object.assign(fade.style, {
      position: 'fixed',
      inset: '0',
      background: '#000',
      opacity: '0',
      transition: 'opacity 1.6s ease',
      pointerEvents: 'none',
      zIndex: '9'
    });
    document.body.appendChild(fade);
    this.fade = fade;
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._resize());
    window.addEventListener('blur', () => {
      this.keys = {};
      this.touch = {};
      document.querySelectorAll('[data-touch].active').forEach((b) => b.classList.remove('active'));
      if (this.state === 'playing') this._togglePause(true);
    });
    document.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys[e.code] = true;

      if (e.code === 'KeyM') {
        this.audio.setMuted(!this.audio.muted);
        this.hud.toast(this.audio.muted ? 'AUDIO MUTED' : 'AUDIO ON');
      }
      if (e.code === 'KeyF' && this.state === 'playing') {
        this.car.lightsOn = !this.car.lightsOn;
        this.hud.toast(this.car.lightsOn ? 'HEADLIGHTS ON' : 'HEADLIGHTS OFF');
      }
      if (e.code === 'KeyC' && this.state === 'playing') {
        this.cameraMode = this.cameraMode === 'chase' ? 'hood' : 'chase';
        this.hud.toast(this.cameraMode === 'hood' ? 'HOOD CAMERA' : 'CHASE CAMERA');
      }
      if (e.code === 'Escape') {
        if (this.state === 'playing') this._togglePause(true);
        else if (this.state === 'paused') this._togglePause(false);
      }
      if (e.code === 'Enter' || e.code === 'NumpadEnter') {
        if (this.state === 'title') this.startGame();
        else if (this.state === 'over' || this.state === 'won') this._restart();
      }
      if (e.code === 'KeyR') {
        if (this.state === 'paused' || this.state === 'over' || this.state === 'won') this._restart();
      }
    });
    document.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    this.el.startBtn.addEventListener('click', () => this.startGame());
    this.el.restartBtn.addEventListener('click', () => this._restart());

    this.renderer.domElement.addEventListener('mousedown', () => {
      if (this.state === 'title') this.startGame();
    });

    for (const btn of document.querySelectorAll('[data-touch]')) {
      const key = btn.dataset.touch;
      const set = (on) => {
        this.touch[key] = on;
        btn.classList.toggle('active', on);
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.setPointerCapture?.(e.pointerId);
        set(true);
      });
      btn.addEventListener('pointerup', (e) => { e.preventDefault(); set(false); });
      btn.addEventListener('pointercancel', () => set(false));
      btn.addEventListener('pointerleave', () => set(false));
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    }
  }

  _togglePause(pause) {
    if (pause && this.state === 'playing') {
      this.state = 'paused';
      this.hud.showPause(true);
    } else if (!pause && this.state === 'paused') {
      this.state = 'playing';
      this.hud.showPause(false);
      this.clock.getDelta();
    }
  }

  _restart() {
    this.fade.style.background = '#000';
    this.fade.style.opacity = '1';
    setTimeout(() => window.location.reload(), 350);
  }

  startGame() {
    if (this.state !== 'title') return;
    this.state = 'playing';
    this.gameTime = 0;
    this.hud.hideTitle();
    this.hud.show();
    this.hud.setHealth(this.car.health);
    this.hud.setObjective('RECOVER THE SIGNAL SHARDS', 0, 3);
    this.hud.hideEnd();
    this.audio.init();
    if (this.audio.ctx && this.audio.ctx.state === 'suspended') this.audio.ctx.resume();
    this.audio.radioStatic(0.8, 0.07);
    this.audio.sting();
    this.fade.style.background = '#000';
    this.fade.style.opacity = '1';
    setTimeout(() => { this.fade.style.opacity = '0'; }, 60);

    this.hud.radio("Dispatch, this is eleven. The road's gone. I'm in the trees. I can't find the highway.", { hold: 4.5 });
    setTimeout(() => {
      if (this.state !== 'playing') return;
      this.hud.radio('Three signals left in the snow. Find them. They will open the way home.', { hold: 5 });
    }, 6200);

    // snap camera behind car right away
    this._updateCamera(0.16, true);
  }

  _collectShard(shard) {
    shard.active = false;
    this.shards++;
    this.creature.shards = this.shards;
    this.hud.setObjective(
      this.shards >= 3 ? 'RETURN TO THE RIFT' : 'RECOVER THE SIGNAL SHARDS',
      this.shards,
      3
    );
    this.hud.setHealth(this.car.health);
    this.audio.chime();
    this.audio.radioStatic(0.5, 0.1);
    this.hud.flashStatic(0.4);
    this.hud.toast(
      this.shards >= 3
        ? 'SIGNAL SHARD 3/3 · THE RIFT IS OPEN'
        : `SIGNAL SHARD ${this.shards}/3 · ${this.shards === 1 ? 'THE TREES ARE LISTENING' : 'SOMETHING IS RUNNING'}`,
      4
    );

    if (this.shards === 1) {
      this.hud.radio('That is one. The frequency is opening. Do not stop for anything.', { hold: 4.5 });
      setTimeout(() => this.creature.watch(this.car), 1600);
      this.scareTimer = 24 + Math.random() * 14;
    } else if (this.shards === 2) {
      this.hud.radio('It can hear the engine. It knows where you are.', { unknown: true, hold: 5 });
      setTimeout(() => {
        if (this.state === 'playing') {
          this.creature.hunt(this.car);
          this.car.flickerTimer = 1.2;
          this.audio.sting();
          this.hud.flashStatic(0.7);
        }
      }, 900);
    } else {
      this.world.activateRift();
      this.hud.radio('The rift is in the centre of the ring. Drive into the light. Do not look in the mirror.', { hold: 6 });
      this.audio.portalHum();
      this.car.flickerTimer = 0.8;
    }
  }

  _handleCreatureEvents() {
    for (const ev of this.creature.consumeEvents()) {
      if (ev.type === 'appear') {
        this.audio.whisper();
        this.hud.flashStatic(0.25);
      } else if (ev.type === 'vanish') {
        this.audio.creak(0.07);
        this.hud.flashStatic(0.2);
      } else if (ev.type === 'hunt-start') {
        this.audio.scream();
        this.hud.toast("DON'T LET IT REACH THE CAR", 3.2);
      } else if (ev.type === 'attack') {
        this.car.health = clamp(this.car.health - ev.damage, 0, 100);
        this.hud.setHealth(this.car.health);
        this.hud.flashDamage(1);
        this.hud.flashStatic(0.9);
        this.audio.scream();
        this.car.shake = 1.3;
        this.fear = 1;
        this.car.flickerTimer = 1.4;
        this.hud.radio("IT TOUCHED THE CAR. DRIVE. DON'T STOP.", { unknown: true, hold: 4 });
        if (this.car.health <= 0) this._startDeath();
      }
    }
  }

  _startDeath() {
    if (this.state !== 'playing') return;
    this.state = 'dying';
    this.deathTimer = 3.4;
    this.creature.poseForDeath(this.car);
    this.audio.scream();
    this.hud.hideHUD();
    this.fade.style.background = '#000';
    setTimeout(() => { this.fade.style.opacity = '1'; }, 1500);
  }

  _showDeathEnd() {
    this.state = 'over';
    this.fade.style.opacity = '0';
    this.hud.showEnd(false, {
      time: formatTime(this.gameTime),
      shards: this.shards,
      distance: this.distance,
      hull: this.car.health
    });
  }

  _startWin() {
    if (this.state !== 'playing') return;
    this.state = 'winning';
    this.winTimer = 3.6;
    this.hud.hideHUD();
    this.audio.portalHum();
    this.audio.chime();
    this.hud.flashStatic(0.5);
    this.fade.style.background = '#dff4ff';
    setTimeout(() => { this.fade.style.opacity = '0.85'; }, 1500);
  }

  _showWinEnd() {
    this.state = 'won';
    this.fade.style.opacity = '0';
    this.hud.showEnd(true, {
      time: formatTime(this.gameTime),
      shards: this.shards,
      distance: this.distance,
      hull: this.car.health
    });
  }

  _resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this._applyQuality();
  }

  _applyQuality() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const tier = this.qualityTier;
    const profile = QUALITY_PROFILES[tier];
    this.qualityProfile = profile;
    const base = window.devicePixelRatio || 1;
    const pixelRatio = Math.min(base, profile.pixelRatio);

    this.renderer.shadowMap.enabled = profile.shadows;
    this.renderer.shadowMap.autoUpdate = profile.shadowEvery === 1;
    if (profile.shadows) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(w, h);

    this.world.setQuality(tier);
    this.car.setQuality(tier);

    this.effects.setPostEnabled(tier < 2);
    this.effects.setPixelRatio(Math.max(0.7, pixelRatio * profile.postScale));
    this.effects.setSize(w, h);
  }

  _trackPerformance(rawDt) {
    if (this.qualityLocked || this.qualityTier >= 2 || document.hidden) return;
    // Ignore tab-away pauses, shader compilation and physical warm-up.
    if (rawDt > 0.5 || this._qualityCooldown > 0) {
      if (rawDt > 0.5) {
        this._perfTime = 0;
        this._perfFrames = 0;
      }
      this._qualityCooldown -= rawDt;
      return;
    }
    this._perfTime += rawDt;
    this._perfFrames++;
    if (this._perfTime < 2.6) return;

    const fps = this._perfFrames / this._perfTime;
    this._perfTime = 0;
    this._perfFrames = 0;
    const threshold = this.qualityTier === 0 ? 38 : 27;
    if (fps < threshold) {
      this.qualityTier++;
      this._qualityCooldown = 2.5;
      this._applyQuality();
      if (this.qualityTier >= 2) {
        this.hud.toast('LOW-POWER MODE · VISUAL EFFECTS REDUCED', 3.5);
      }
    }
  }

  // Keep the chase camera out of tree trunks when the car leaves the road.
  _avoidCameraObstacles(desired, anchor) {
    const dx = desired.x - anchor.x;
    const dz = desired.z - anchor.z;
    const len2 = dx * dx + dz * dz;
    if (len2 < 0.001) return;
    const len = Math.sqrt(len2);
    let minT = 1;

    for (const c of this.world.colliders) {
      if (c.type !== 'tree' && c.type !== 'dead') continue;
      const px = c.x - anchor.x;
      const pz = c.z - anchor.z;
      const t = (px * dx + pz * dz) / len2;
      if (t <= 0.06 || t >= minT) continue;
      const cx = anchor.x + dx * t;
      const cz = anchor.z + dz * t;
      const perp = Math.hypot(c.x - cx, c.z - cz);
      const radius = c.r + 0.6;
      if (perp >= radius) continue;
      const back = Math.sqrt(Math.max(0, radius * radius - perp * perp)) / len;
      minT = Math.max(0.1, Math.min(minT, t - back));
    }

    if (minT < 1) {
      desired.x = anchor.x + dx * minT;
      desired.z = anchor.z + dz * minT;
      desired.y += (1 - minT) * 0.5;
    }
  }

  _titleCamera(snap = false) {
    const fwd = this.car.forwardVector;
    const right = this.car.rightVector;
    const drift = Math.sin(this.camTime * 0.13) * 1.1;
    this._desired.set(
      this.car.pos.x - fwd.x * 9.5 + right.x * (3.2 + drift),
      this.car.pos.y + 3.3,
      this.car.pos.z - fwd.z * 9.5 + right.z * (3.2 + drift)
    );
    this._tmp.set(
      this.car.pos.x + fwd.x * 8.5,
      this.car.pos.y + 1.55,
      this.car.pos.z + fwd.z * 8.5
    );
    if (snap) {
      this.camera.position.copy(this._desired);
      this._lookAt.copy(this._tmp);
      this.camera.lookAt(this._lookAt);
    } else {
      this.camera.position.lerp(this._desired, 1 - Math.exp(-1.2 * 0.016));
      this._lookAt.lerp(this._tmp, 1 - Math.exp(-2.4 * 0.016));
      this.camera.lookAt(this._lookAt);
    }
  }

  _updateCamera(dt, snap = false) {
    const car = this.car;
    const fwd = car.forwardVector;
    const right = car.rightVector;
    const speedNorm = clamp(car.speedKmh / 120, 0, 1);

    if (this.state === 'title') {
      const drift = Math.sin(this.camTime * 0.13) * 1.1;
      this._desired.set(
        car.pos.x - fwd.x * 9.5 + right.x * (3.2 + drift),
        car.pos.y + 3.3 + Math.sin(this.camTime * 0.3) * 0.12,
        car.pos.z - fwd.z * 9.5 + right.z * (3.2 + drift)
      );
      this._tmp.set(car.pos.x + fwd.x * 8.5, car.pos.y + 1.55, car.pos.z + fwd.z * 8.5);
      this._avoidCameraObstacles(this._desired, car.pos);
      const rate = snap ? 1 : 1 - Math.exp(-1.5 * dt);
      this.camera.position.lerp(this._desired, rate);
      this._lookAt.lerp(this._tmp, snap ? 1 : 1 - Math.exp(-2.2 * dt));
      this.camera.fov = damp(this.camera.fov, 56, 2, dt);
      this.camera.updateProjectionMatrix();
      this.camera.lookAt(this._lookAt);
      return;
    }

    if (this.state === 'dying') {
      const cp = this.creature.group.position;
      this._desired.set(
        car.pos.x - fwd.x * 5.5 + right.x * 4.4,
        car.pos.y + 2.3,
        car.pos.z - fwd.z * 5.5 + right.z * 4.4
      );
      this._tmp.set(cp.x, cp.y + 1.9, cp.z);
      this.camera.position.lerp(this._desired, 1 - Math.exp(-2.4 * dt));
      this._lookAt.lerp(this._tmp, 1 - Math.exp(-3.2 * dt));
      this.camera.lookAt(this._lookAt);
      return;
    }

    if (this.state === 'winning') {
      const a = this.camTime * 0.5;
      this._desired.set(
        this.world.rift.position.x + Math.cos(a) * 12,
        this.world.rift.position.y + 4.2,
        this.world.rift.position.z + Math.sin(a) * 12
      );
      this._tmp.set(this.world.rift.position.x, this.world.rift.position.y + 4, this.world.rift.position.z);
      this.camera.position.lerp(this._desired, 1 - Math.exp(-1.8 * dt));
      this._lookAt.lerp(this._tmp, 1 - Math.exp(-2.8 * dt));
      this.camera.fov = damp(this.camera.fov, 60, 2, dt);
      this.camera.updateProjectionMatrix();
      this.camera.lookAt(this._lookAt);
      return;
    }

    if (this.cameraMode === 'hood') {
      const localPos = this._tmp.set(0.34, 1.62, -0.12);
      car.group.localToWorld(localPos);
      const localLook = this._tmp2.set(0.24, 1.38, -40);
      car.group.localToWorld(localLook);
      this.camera.position.lerp(localPos, 1 - Math.exp(-30 * dt));
      this._lookAt.lerp(localLook, 1 - Math.exp(-20 * dt));
      this.camera.fov = damp(this.camera.fov, 72, 3, dt);
    } else {
      const dist = 8.1 + speedNorm * 1.6;
      this._desired.set(
        car.pos.x - fwd.x * dist + right.x * 0.25,
        car.pos.y + 3.35 + speedNorm * 0.35,
        car.pos.z - fwd.z * dist + right.z * 0.25
      );
      this._tmp.set(
        car.pos.x + fwd.x * (5.6 + speedNorm * 6),
        car.pos.y + 1.15,
        car.pos.z + fwd.z * (5.6 + speedNorm * 6)
      );
      this._avoidCameraObstacles(this._desired, car.pos);
      this.camera.position.lerp(this._desired, snap ? 1 : 1 - Math.exp(-4.6 * dt));
      this._lookAt.lerp(this._tmp, snap ? 1 : 1 - Math.exp(-6.5 * dt));
      this.camera.fov = damp(this.camera.fov, 62 + speedNorm * 9, 2.5, dt);
    }
    this.camera.updateProjectionMatrix();

    // shake (impacts + dread)
    this._shakeTime += dt;
    const fearShake = this.state === 'playing' ? this.fear * 0.018 : 0;
    const shake = car.shake * 0.32 + fearShake;
    this.camera.position.x += Math.sin(this._shakeTime * 47.1) * shake;
    this.camera.position.y += Math.sin(this._shakeTime * 61.7 + 1.3) * shake * 0.8;
    this.camera.position.z += Math.cos(this._shakeTime * 53.3) * shake;
    this.camera.lookAt(this._lookAt);
  }

  _updateFear(dt) {
    let target = 0.05;
    if (this.creature.mode === 'hunt' && this.creature.group.visible) {
      const d = this.creature.group.position.distanceTo(this.car.pos);
      target = clamp(1.05 - d / 52, 0.2, 1);
    } else if (this.creature.mode === 'watch' && this.creature.group.visible) {
      const d = this.creature.group.position.distanceTo(this.car.pos);
      target = clamp(0.42 - d / 130, 0.1, 0.42);
    }
    if (this.car.health < 45) target = Math.max(target, 0.25 + (45 - this.car.health) / 120);
    if (this.state === 'dying') target = 1;
    this.fear = damp(this.fear, target, 1.8, dt);
    this.hud.setFear(this.fear);
  }

  _checkShards() {
    if (this.shards >= 3) return;
    for (const s of this.world.shards) {
      if (!s.active) continue;
      const dx = this.car.pos.x - s.position.x;
      const dz = this.car.pos.z - s.position.z;
      if (dx * dx + dz * dz < 5.4 * 5.4) {
        this._collectShard(s);
        break;
      }
    }
  }

  _updatePlaying(dt) {
    this.gameTime += dt;

    // input
    let throttle = (this.keys.KeyW || this.keys.ArrowUp ? 1 : 0) + (this.keys.KeyS || this.keys.ArrowDown ? -1 : 0);
    let steer = (this.keys.KeyA || this.keys.ArrowLeft ? 1 : 0) + (this.keys.KeyD || this.keys.ArrowRight ? -1 : 0);
    if (this.touch.gas) throttle += 1;
    if (this.touch.brake) throttle -= 1;
    if (this.touch.left) steer += 1;
    if (this.touch.right) steer -= 1;
    throttle = clamp(throttle, -1, 1);
    steer = clamp(steer, -1, 1);
    const handbrake = !!this.keys.Space;

    this.car.update(dt, { throttle, steer, handbrake }, this.world);
    this.distance += Math.abs(this.car.longSpeed) * dt / 1000;

    for (const ev of this.car.consumeEvents()) {
      if (ev.type === 'hit') {
        this.audio.thud(ev.impact);
        this.hud.flashDamage(clamp(ev.impact * 0.06, 0.2, 0.7));
        this.hud.setHealth(this.car.health);
        this.car.flickerTimer = Math.max(this.car.flickerTimer, 0.3 + Math.random() * 0.3);
      } else if (ev.type === 'boundary') {
        this.hud.toast('THE ROAD LOOPS BACK ON ITSELF', 3);
        this.hud.flashStatic(0.5);
        this.audio.radioStatic(0.5, 0.08);
      }
    }

    this.creature.update(dt, this.car, this.time);
    this._handleCreatureEvents();
    this._checkShards();
    this._updateFear(dt);

    // add shard target info to compass
    let target = null;
    let isRift = false;
    if (this.shards < 3) {
      let best = Infinity;
      for (const s of this.world.shards) {
        if (!s.active) continue;
        const d = s.position.distanceToSquared(this.car.pos);
        if (d < best) { best = d; target = s; }
      }
    } else {
      target = { position: this.world.rift.position };
      isRift = true;
    }
    if (target) {
      const dx = target.position.x - this.car.pos.x;
      const dz = target.position.z - this.car.pos.z;
      const dist = Math.hypot(dx, dz);
      const targetYaw = Math.atan2(-dx, -dz);
      let diff = targetYaw - this.car.yaw;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      this.hud.updateCompass(-diff, dist, isRift, this.car.yaw);
    }

    this.hud.setSpeed(this.car.speedKmh, this.car.longSpeed < -0.5, this.car.offRoad);
    this.hud.setHealth(this.car.health);

    // random dread
    this.scareTimer -= dt;
    if (this.scareTimer <= 0 && this.creature.mode !== 'hunt') {
      this.scareTimer = 30 + Math.random() * 30;
      this.audio.whisper();
      this.audio.creak(0.06);
      this.hud.flashStatic(0.3);
      this.car.flickerTimer = 0.9;
      if (Math.random() > 0.55) this.hud.radio('...is anyone still listening...', { unknown: true, hold: 3 });
    }
    if (this.creature.mode === 'hunt') {
      const d = this.creature.group.position.distanceTo(this.car.pos);
      if (d < 20 && Math.random() < dt * 0.8) this.car.flickerTimer = 0.25;
      if (d > 100) {
        this.creature.reposition(this.car);
      }
    }

    if (this.shards >= 3) {
      const d = Math.hypot(this.car.pos.x - this.world.rift.position.x, this.car.pos.z - this.world.rift.position.z);
      if (d < 9.5) this._startWin();
    }

    if (this.car.health <= 0) this._startDeath();
  }

  _loop() {
    requestAnimationFrame(this._loop);
    const rawDt = this.clock.getDelta();
    this._frame++;
    this._trackPerformance(rawDt);
    const dt = Math.min(rawDt, 0.05);
    this.time += dt;
    this.camTime += dt;

    // Balanced mode refreshes the moving moon shadow every other frame.
    if (this.qualityProfile.shadowEvery === 2 && this._frame % 2 === 0) {
      this.renderer.shadowMap.needsUpdate = true;
    }

    if (this.state === 'title') {
      this.world.update(dt, this.time, this.car.pos, this.car);
      this.car.update(dt, { throttle: 0, steer: 0, handbrake: 0 }, this.world);
      this._updateCamera(dt);
      this.hud.update(dt);
      this.effects.update(this.time, 0, 0.04, 0.45);
    } else if (this.state === 'playing') {
      this._updatePlaying(dt);
      this.world.update(dt, this.time, this.car.pos, this.car);
      this._updateCamera(dt);
      this.hud.update(dt);
      this.audio.update(dt, {
        speed: this.car.speedKmh,
        throttle: (this.keys.KeyW || this.keys.ArrowUp || this.touch.gas) ? 1 : 0,
        fear: this.fear
      });
      this.effects.update(this.time, this.hud.damage, this.fear, 0.5 + this.fear * 0.35);
    } else if (this.state === 'paused') {
      this.hud.update(dt);
      this.effects.update(this.time, this.hud.damage, this.fear, 0.5);
    } else if (this.state === 'dying') {
      this.deathTimer -= dt;
      this.creature.update(dt, this.car, this.time);
      this.world.update(dt, this.time, this.car.pos, this.car);
      this._updateCamera(dt);
      this.hud.update(dt);
      this.audio.update(dt, { speed: 0, throttle: 0, fear: 1 });
      this.effects.update(this.time, 0.4 + Math.sin(this.time * 9) * 0.2, 1, 0.9);
      if (this.deathTimer <= 0) this._showDeathEnd();
    } else if (this.state === 'winning') {
      this.winTimer -= dt;
      this.world.update(dt, this.time, this.car.pos, this.car);
      this._updateCamera(dt);
      this.hud.update(dt);
      this.effects.update(this.time, 0, 0.1, 0.2);
      if (this.winTimer <= 0) this._showWinEnd();
    } else {
      // over / won — let the world keep breathing behind the end card
      this.world.update(dt, this.time, this.car.pos, this.car);
      this.hud.update(dt);
      this.effects.update(this.time, 0, 0.2, 0.5);
    }

    this.effects.render(dt);
  }
}

function boot() {
  try {
    new Game();
  } catch (err) {
    console.error(err);
    const box = document.getElementById('boot-error');
    if (box) {
      box.classList.remove('hidden');
      box.textContent = `THE FOREST FAILED TO LOAD.\n\n${err && err.message ? err.message : err}\n\nTry a browser with WebGL enabled.`;
    }
  }
}

boot();
