import * as THREE from 'three';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));

function dampAngle(a, b, lambda, dt) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * (1 - Math.exp(-lambda * dt));
}

/* ============================================================
   Third-person camera: lock-on framing, handheld shake,
   FOV punches, orbit drag and a cinematic title dolly.
   ============================================================ */
export class CameraRig {
  constructor(camera, world, opts = {}) {
    this.camera = camera;
    this.world = world;
    this.mobile = !!opts.mobile;
    this.baseFov = opts.mobile ? 68 : 58;
    this.yaw = Math.PI;
    this.yawOffset = 0;
    this.pitch = 0.1;
    this.trauma = 0;
    this.fovKick = 0;
    this.roll = 0;
    this.time = 0;
    this.titleT = 0;
    this.mode = 'title';
    this.pos = new THREE.Vector3(0, 1.6, 17.4);
    this.look = new THREE.Vector3(0, 1.2, 11.4);
    this.lookSmooth = new THREE.Vector3(0, 1.2, 11.4);
    this.special = false;
    this.celebration = false;
    this.dragTimer = 0;
    this.lastOrbit = 0;
    this.shakeSeed = Math.random() * 100;
    this.snapRequested = true;
    this.setFov();
  }

  setFov() {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    // Portrait screens lose a lot of horizontal view, so widen the lens
    // and let the body further back to keep the player readable.
    this.baseFov = (this.mobile ? 70 : 58) + (aspect < 0.85 ? 6 : 0);
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  }

  orbit(dx, dy) {
    this.yawOffset -= dx * 0.0055;
    this.pitch = clamp(this.pitch + dy * 0.0035, -0.32, 0.55);
    this.yawOffset = clamp(this.yawOffset, -1.2, 1.2);
    this.lastOrbit = this.time;
  }

  addShake(amount) {
    this.trauma = Math.min(1.2, this.trauma + amount);
  }

  addFov(amount) {
    this.fovKick = Math.min(16, this.fovKick + amount);
  }

  addRoll(amount) {
    this.roll += amount;
  }

  setTitle() {
    this.mode = 'title';
    this.titleT = 0;
    this.snapRequested = true;
  }

  snap() { this.snapRequested = true; }

  updateTitle(dt) {
    this.time += dt;
    this.titleT += dt;
    const t = this.titleT;
    const dolly = 17.5 + Math.sin(t * 0.07) * 0.5;
    this.camera.position.set(Math.sin(t * 0.11) * 0.16, 1.62 + Math.sin(t * 0.4) * 0.015, dolly);
    this.lookSmooth.set(Math.sin(t * 0.09) * 0.05, 1.17, 11.4);
    this.camera.lookAt(this.lookSmooth);
    this.camera.rotation.z += Math.sin(t * 0.23) * 0.004;
    this.camera.fov = damp(this.camera.fov, 50 + Math.sin(t * 0.1) * 1.2, 2, dt);
    this.camera.updateProjectionMatrix();
    this.yaw = Math.PI;
    this.pos.copy(this.camera.position);
  }

  update(dt, ctx) {
    this.time += dt;
    if (this.mode === 'title') { this.updateTitle(dt); return; }
    const { playerPos, playerVel, facingYaw, targetPos, special, celebration } = ctx;
    this.special = !!special;
    this.celebration = !!celebration;

    let aimYaw = facingYaw;
    if (targetPos) {
      const dx = targetPos.x - playerPos.x;
      const dz = targetPos.z - playerPos.z;
      if (dx * dx + dz * dz > 0.04) aimYaw = Math.atan2(dx, dz);
    }
    if (special) aimYaw = this.yaw + 0.15 * Math.sin(this.time * 0.7);
    if (celebration) aimYaw = this.yaw + dt * 0.22;

    // gently recenter after the player stops dragging
    if (this.time - this.lastOrbit > 2.4 && !special) {
      this.yawOffset = damp(this.yawOffset, 0, 0.9, dt);
    }

    const desiredYaw = aimYaw + this.yawOffset;
    this.yaw = dampAngle(this.yaw, desiredYaw, special ? 3 : 4.6, dt);
    const dirX = Math.sin(this.yaw);
    const dirZ = Math.cos(this.yaw);

    const portrait = window.innerHeight > window.innerWidth * 1.15;
    const dist = special ? 3.1 : (celebration ? 3.7 : (this.mobile ? (portrait ? 4.0 : 4.2) : 3.95)) - this.pitch * 0.35;
    const height = special ? 1.55 : (this.mobile ? (portrait ? 1.85 : 2.0) : 1.82) + this.pitch * 2.1;
    let focusX = playerPos.x;
    let focusZ = playerPos.z;
    const focusY = playerPos.y + (this.mobile ? 1.05 : 1.0);
    // small look-ahead keeps the camera from lagging behind fast footwork
    if (playerVel) {
      focusX += playerVel.x * 0.07;
      focusZ += playerVel.z * 0.07;
    }

    let cx = focusX - dirX * dist;
    let cz = focusZ - dirZ * dist;
    let cy = focusY + height - 0.95;

    // keep camera inside the corridor
    cx = clamp(cx, -2.45, 2.45);
    cz = clamp(cz, -28.2, 28.2);
    cy = clamp(cy, 0.9, 3.15);

    const targetPosV = new THREE.Vector3(cx, cy, cz);
    const lam = this.snapRequested ? 1000 : 7.5;
    this.pos.x = damp(this.pos.x, targetPosV.x, lam, dt);
    this.pos.y = damp(this.pos.y, targetPosV.y, lam, dt);
    this.pos.z = damp(this.pos.z, targetPosV.z, lam, dt);
    this.snapRequested = false;

    const lookX = focusX + dirX * (special ? 0.3 : 1.15);
    const lookZ = focusZ + dirZ * (special ? 0.3 : 1.15);
    const lookY = focusY + 0.18;
    this.lookSmooth.x = damp(this.lookSmooth.x, lookX, 10, dt);
    this.lookSmooth.y = damp(this.lookSmooth.y, lookY, 10, dt);
    this.lookSmooth.z = damp(this.lookSmooth.z, lookZ, 10, dt);

    // shake
    this.trauma = Math.max(0, this.trauma - dt * 1.9);
    const sh = this.trauma * this.trauma;
    const st = this.time * 42 + this.shakeSeed;
    const ox = Math.sin(st * 1.1) * sh * 0.22 + Math.sin(st * 2.3) * sh * 0.09;
    const oy = Math.sin(st * 1.7 + 1.4) * sh * 0.16 + Math.cos(st * 3.1) * sh * 0.06;
    const oz = Math.sin(st * 1.3 + 2.2) * sh * 0.1;
    this.camera.position.set(this.pos.x + ox, this.pos.y + oy, this.pos.z + oz);
    this.lookSmooth.x += ox * 0.25;
    this.lookSmooth.y += oy * 0.25;
    this.camera.lookAt(this.lookSmooth);

    const roll = this.roll + Math.sin(st * 0.9) * sh * 0.05;
    this.camera.rotation.z += roll;
    this.roll = damp(this.roll, 0, 6, dt);

    this.fovKick = Math.max(0, this.fovKick - dt * 22);
    const targetFov = this.baseFov + this.fovKick + (special ? -4 : 0);
    this.camera.fov = damp(this.camera.fov, targetFov, 14, dt);
    this.camera.updateProjectionMatrix();
  }
}
