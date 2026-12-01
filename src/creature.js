import * as THREE from 'three';
import { terrainHeight, clamp } from './util.js';

function boneCylinder(from, to, radius, material, radial = 6) {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius * 0.7, radius, len, radial, 1);
  geo.translate(0, len / 2, 0);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(from);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  return mesh;
}

export class Creature {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);

    this.mode = 'hidden';
    this.timer = 0;
    this.walkPhase = 0;
    this.speed = 0;
    this.attackCooldown = 0;
    this.events = [];
    this.lunge = 0;
    this.spawnIndex = 0;

    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0b, roughness: 0.92, metalness: 0.05
    });
    this.ribMat = new THREE.MeshStandardMaterial({
      color: 0x8f8877, roughness: 0.82, metalness: 0.1
    });
    this.boneMat = new THREE.MeshStandardMaterial({
      color: 0xb3ab98, roughness: 0.75, metalness: 0.08
    });
    this.antlerMat = new THREE.MeshStandardMaterial({
      color: 0x6b6151, roughness: 0.85, metalness: 0.05
    });
    this.eyeMat = new THREE.MeshBasicMaterial({ color: 0xff2a12, toneMapped: false });

    this._build();
  }

  _build() {
    // root bob container
    this.root = new THREE.Group();
    this.group.add(this.root);

    // torso, hunched forward
    this.torso = new THREE.Group();
    this.torso.position.y = 1.55;
    this.torso.rotation.x = 0.32;
    this.root.add(this.torso);

    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), this.bodyMat);
    chest.scale.set(0.72, 1.25, 0.6);
    chest.position.y = 0.42;
    chest.castShadow = true;
    this.torso.add(chest);

    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.5, 9, 7), this.bodyMat);
    belly.scale.set(0.62, 1.1, 0.52);
    belly.position.y = -0.55;
    this.torso.add(belly);

    // ribs
    for (let i = 0; i < 5; i++) {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(0.46 - i * 0.035, 0.025, 4, 12, Math.PI * 1.25),
        this.ribMat
      );
      rib.position.set(0, 0.55 - i * 0.19, 0.02);
      rib.rotation.set(Math.PI / 2, 0, -0.25);
      this.torso.add(rib);
    }
    // spine spikes
    for (let i = 0; i < 6; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.36, 5), this.boneMat);
      spike.position.set(0, 0.75 - i * 0.24, -0.35);
      spike.rotation.x = -0.85;
      this.torso.add(spike);
    }

    // shoulders + long arms
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.6, 0.85, 0);
      this.torso.add(shoulder);

      const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.2, 7, 6), this.bodyMat);
      shoulder.add(shoulderCap);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.13, 1.3, 6), this.bodyMat);
      upper.position.y = -0.65;
      upper.castShadow = true;
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.y = -1.3;
      shoulder.add(elbow);
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 1.25, 5), this.bodyMat);
      lower.position.y = -0.62;
      lower.castShadow = true;
      elbow.add(lower);

      const hand = new THREE.Group();
      hand.position.y = -1.28;
      elbow.add(hand);
      for (let f = 0; f < 3; f++) {
        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.44, 4), this.boneMat);
        claw.position.set((f - 1) * 0.06, -0.16, 0.03);
        claw.rotation.x = Math.PI + (f - 1) * 0.17;
        hand.add(claw);
      }

      this.arms.push({ shoulder, elbow, side });
    }

    // digitigrade legs
    this.legs = [];
    for (const side of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.32, 1.35, 0);
      this.root.add(hip);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 1.05, 6), this.bodyMat);
      thigh.position.y = -0.5;
      thigh.castShadow = true;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -1.0;
      hip.add(knee);
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.0, 5), this.bodyMat);
      shin.position.y = -0.48;
      shin.rotation.x = 0.28;
      shin.castShadow = true;
      knee.add(shin);

      const ankle = new THREE.Group();
      ankle.position.set(0, -0.92, 0.26);
      knee.add(ankle);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.5), this.bodyMat);
      foot.position.set(0, -0.08, 0.16);
      ankle.add(foot);

      this.legs.push({ hip, knee, ankle, side });
    }

    // neck + deer skull
    const neck = new THREE.Group();
    neck.position.set(0, 1.02, 0.14);
    this.torso.add(neck);
    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.65, 6), this.bodyMat);
    neckMesh.position.y = 0.2;
    neck.add(neckMesh);

    this.head = new THREE.Group();
    this.head.position.set(0, 0.62, 0.1);
    this.head.rotation.x = -0.1;
    neck.add(this.head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.27, 8, 7), this.boneMat);
    skull.scale.set(0.85, 1.0, 1.2);
    this.head.add(skull);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.19, 0.55), this.boneMat);
    snout.position.set(0, -0.11, 0.32);
    this.head.add(snout);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.07, 0.46), this.boneMat);
    jaw.position.set(0, -0.23, 0.3);
    this.head.add(jaw);

    // hollow eye sockets
    for (const side of [-1, 1]) {
      const socket = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), this.bodyMat);
      socket.position.set(side * 0.12, 0.03, 0.2);
      this.head.add(socket);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), this.eyeMat);
      eye.position.set(side * 0.12, 0.025, 0.255);
      this.head.add(eye);
    }
    const eyeLight = new THREE.PointLight(0xff2010, 6, 11, 2);
    eyeLight.position.set(0, 0.03, 0.3);
    this.head.add(eyeLight);
    this.eyeLight = eyeLight;

    // antlers
    for (const side of [-1, 1]) {
      const a = new THREE.Group();
      a.position.set(side * 0.13, 0.22, 0);
      this.head.add(a);
      const segments = [
        [new THREE.Vector3(0, 0, 0), new THREE.Vector3(side * 0.22, 0.42, -0.05), 0.035],
        [new THREE.Vector3(side * 0.22, 0.42, -0.05), new THREE.Vector3(side * 0.48, 0.86, 0.02), 0.03],
        [new THREE.Vector3(side * 0.48, 0.86, 0.02), new THREE.Vector3(side * 0.5, 1.28, -0.08), 0.024],
        [new THREE.Vector3(side * 0.3, 0.62, 0), new THREE.Vector3(side * 0.15, 0.98, 0.18), 0.02],
        [new THREE.Vector3(side * 0.42, 0.78, 0), new THREE.Vector3(side * 0.7, 0.92, -0.2), 0.018],
        [new THREE.Vector3(side * 0.36, 0.72, 0), new THREE.Vector3(side * 0.24, 1.05, -0.25), 0.018]
      ];
      for (const [from, to, r] of segments) {
        a.add(boneCylinder(from, to, r, this.antlerMat, 5));
      }
    }

    this.group.scale.setScalar(1.14);
    this.group.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
  }

  _placeAtCar(car, distance, side = 1, behind = false) {
    const f = car.forwardVector;
    const r = car.rightVector;
    const angleJitter = (Math.random() - 0.5) * 0.7;
    const dx = f.x * (behind ? -1 : 1) * distance + r.x * side * distance * Math.tan(angleJitter) * 0.6;
    const dz = f.z * (behind ? -1 : 1) * distance + r.z * side * distance * Math.tan(angleJitter) * 0.6;
    const x = car.pos.x + dx;
    const z = car.pos.z + dz;
    this.group.position.set(x, terrainHeight(x, z), z);
    this.group.rotation.y = Math.atan2(car.pos.x - x, car.pos.z - z);
  }

  watch(car) {
    this.mode = 'watch';
    this.timer = 9 + Math.random() * 5;
    const side = Math.random() > 0.5 ? 1 : -1;
    this._placeAtCar(car, 30 + Math.random() * 9, side, false);
    this.group.visible = true;
    this.speed = 0;
    this.events.push({ type: 'appear' });
  }

  hunt(car) {
    this.mode = 'hunt';
    this.timer = 0;
    this.attackCooldown = 4;
    this._placeAtCar(car, 48, Math.random() > 0.5 ? 1 : -1, true);
    this.group.visible = true;
    this.speed = 9;
    this.events.push({ type: 'hunt-start' });
  }

  vanish() {
    this.group.visible = false;
    this.mode = 'hidden';
    this.timer = 0;
    this.events.push({ type: 'vanish' });
  }

  poseForDeath(car) {
    this.mode = 'death';
    const f = car.forwardVector;
    const x = car.pos.x + f.x * 7.5;
    const z = car.pos.z + f.z * 7.5;
    this.group.position.set(x, terrainHeight(x, z), z);
    this.group.rotation.y = Math.atan2(car.pos.x - x, car.pos.z - z);
    this.group.scale.setScalar(1.3);
    this.group.visible = true;
    this.deathPhase = 0;
  }

  reposition(car) {
    this._placeAtCar(car, 46, Math.random() > 0.5 ? 1 : -1, true);
    this.speed = 9;
  }

  forceAttack(car) {
    this.group.position.set(car.pos.x - car.forwardVector.x * 4.6, terrainHeight(car.pos.x, car.pos.z), car.pos.z - car.forwardVector.z * 4.6);
    this.group.rotation.y = Math.atan2(car.pos.x - this.group.position.x, car.pos.z - this.group.position.z);
    this.attackCooldown = 7;
  }

  update(dt, car, elapsed) {
    if (this.mode === 'hidden') {
      this.group.visible = false;
      return;
    }
    this.group.visible = true;
    const dx = car.pos.x - this.group.position.x;
    const dz = car.pos.z - this.group.position.z;
    const dist = Math.hypot(dx, dz);

    this.group.rotation.y = Math.atan2(dx, dz);

    if (this.mode === 'watch') {
      this.timer -= dt;
      this.walkPhase += dt * 1.1;
      this.speed = 0;
      this.root.position.y = Math.sin(elapsed * 0.9) * 0.04;
      this.torso.rotation.z = Math.sin(elapsed * 0.7) * 0.05;
      this.head.rotation.y = Math.sin(elapsed * 0.5) * 0.2;
      for (const arm of this.arms) {
        arm.shoulder.rotation.x = Math.sin(elapsed * 0.8 + arm.side) * 0.08;
        arm.shoulder.rotation.z = arm.side * 0.12;
      }
      if (this.timer <= 0 || dist < 17) {
        this.vanish();
      }
      return;
    }

    if (this.mode === 'death') {
      this.deathPhase = (this.deathPhase || 0) + dt;
      const ux = dx / (dist || 1);
      const uz = dz / (dist || 1);
      const creep = clamp((this.deathPhase - 1.2) * 1.4, 0, 2.4);
      this.group.position.x += ux * creep * dt;
      this.group.position.z += uz * creep * dt;
      this.group.position.y = terrainHeight(this.group.position.x, this.group.position.z);
      this.walkPhase += 1.6 * dt;
      const s = Math.sin(this.walkPhase);
      this.root.position.y = Math.abs(s) * 0.1;
      this.torso.rotation.x = 0.5;
      this.head.rotation.z = Math.sin(this.walkPhase * 0.7) * 0.22;
      this.head.rotation.x = -0.34;
      for (let i = 0; i < this.arms.length; i++) {
        const arm = this.arms[i];
        arm.shoulder.rotation.x = -1.25 + Math.sin(this.walkPhase + i) * 0.12;
        arm.shoulder.rotation.z = arm.side * 0.32;
        arm.elbow.rotation.x = 0.35;
      }
      for (let i = 0; i < this.legs.length; i++) {
        const leg = this.legs[i];
        leg.hip.rotation.x = s * 0.28 * leg.side;
        leg.knee.rotation.x = 0.35;
      }
      this.eyeLight.intensity = 14 + Math.sin(this.deathPhase * 30) * 5;
      return;
    }

    if (this.mode === 'hunt') {
      this.attackCooldown = Math.max(0, this.attackCooldown - dt);
      const shards = this.shards || 0;
      const baseSpeed = 8.2 + shards * 1.7;
      const targetSpeed = baseSpeed + clamp((dist - 15) * 0.04, -1, 2);
      this.speed += (targetSpeed - this.speed) * Math.min(1, dt * 1.4);
      const ux = dx / (dist || 1);
      const uz = dz / (dist || 1);
      this.group.position.x += ux * this.speed * dt;
      this.group.position.z += uz * this.speed * dt;
      this.group.position.y = terrainHeight(this.group.position.x, this.group.position.z);
      this.walkPhase += this.speed * dt * 1.1;

      // animate a loping run
      const s = Math.sin(this.walkPhase);
      const c = Math.cos(this.walkPhase);
      for (let i = 0; i < this.arms.length; i++) {
        const arm = this.arms[i];
        arm.shoulder.rotation.x = s * 0.95 * arm.side;
        arm.shoulder.rotation.z = arm.side * (0.2 + 0.1 * Math.sin(this.walkPhase * 2));
        arm.elbow.rotation.x = 0.3 + Math.abs(c) * 0.5;
      }
      for (let i = 0; i < this.legs.length; i++) {
        const leg = this.legs[i];
        leg.hip.rotation.x = -s * 0.75 * leg.side;
        leg.knee.rotation.x = 0.45 + Math.max(0, c * leg.side) * 0.7;
      }
      this.root.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.16;
      this.torso.rotation.x = 0.38 + Math.abs(s) * 0.1;
      this.torso.rotation.z = s * 0.06;
      this.head.rotation.x = -0.2 + Math.sin(this.walkPhase * 2) * 0.08;
      this.eyeLight.intensity = 7 + Math.sin(elapsed * 17) * 2;

      if (dist < 4.4 && this.attackCooldown <= 0) {
        this.attackCooldown = 8;
        this.events.push({ type: 'attack', damage: 34 });
        this._placeAtCar(car, 46, Math.random() > 0.5 ? 1 : -1, true);
        this.speed = 10;
      }

      // world bounds
      if (Math.hypot(this.group.position.x, this.group.position.z) > 150) {
        this._placeAtCar(car, 45, 1, true);
      }
      return;
    }
  }

  consumeEvents() {
    const e = this.events;
    this.events = [];
    return e;
  }
}
