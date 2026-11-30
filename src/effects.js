import * as THREE from 'three';

/* ============================================================
   Combat effects: pooled sparks, blood, impact rings, slash
   crescents, dust and floor decals. No post-processing cost.
   ============================================================ */

function radialTex(inner, outer, size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.4, inner);
  grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function ringTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  const grd = g.createRadialGradient(64, 64, 20, 64, 64, 62);
  grd.addColorStop(0, 'rgba(255,255,255,0)');
  grd.addColorStop(0.62, 'rgba(255,255,255,.05)');
  grd.addColorStop(0.8, 'rgba(255,255,255,.95)');
  grd.addColorStop(0.9, 'rgba(255,180,110,.5)');
  grd.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = grd;
  g.beginPath(); g.arc(64, 64, 64, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function arcTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  g.translate(128, 128);
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.arc(0, 0, 100 - i * 12, -1.35, 1.25);
    g.strokeStyle = i === 0 ? 'rgba(255,220,180,.15)' : i === 1 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,1)';
    g.lineWidth = i === 2 ? 5 : 16;
    g.stroke();
  }
  // streak shards
  for (let i = 0; i < 14; i++) {
    const a = -1.3 + Math.random() * 2.5;
    const r0 = 82 + Math.random() * 12;
    g.strokeStyle = `rgba(255,240,220,${0.15 + Math.random() * 0.5})`;
    g.lineWidth = 1 + Math.random() * 2;
    g.beginPath();
    g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    g.lineTo(Math.cos(a) * (r0 + 10 + Math.random() * 30), Math.sin(a) * (r0 + 10 + Math.random() * 30));
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function bloodTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  for (let i = 0; i < 24; i++) {
    const x = 128 + (Math.random() - 0.5) * 90, y = 128 + (Math.random() - 0.5) * 80;
    const r = 5 + Math.random() * 34;
    g.fillStyle = `rgba(${60 + Math.random() * 55 | 0},${3 + Math.random() * 10 | 0},${5 + Math.random() * 10 | 0},${0.35 + Math.random() * 0.55})`;
    g.beginPath();
    g.ellipse(x, y, r, r * (0.4 + Math.random() * 0.7), Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  for (let i = 0; i < 10; i++) {
    g.strokeStyle = `rgba(${70 + Math.random() * 40 | 0},6,7,${0.3 + Math.random() * 0.4})`;
    g.lineWidth = 1 + Math.random() * 3;
    g.beginPath();
    g.moveTo(128 + (Math.random() - 0.5) * 50, 128 + (Math.random() - 0.5) * 40);
    g.lineTo(128 + (Math.random() - 0.5) * 180, 128 + (Math.random() - 0.5) * 180);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.sparkTex = radialTex('rgba(255,255,255,1)', 'rgba(255,140,40,0)');
    this.smokeTex = radialTex('rgba(190,180,165,.65)', 'rgba(90,85,75,0)');
    this.ringTex = ringTex();
    this.arcTex = arcTex();
    this.bloodTex = bloodTex();

    this.sparks = this.makeParticles(460, this.sparkTex, THREE.AdditiveBlending, 0.07);
    this.blood = this.makeParticles(260, radialTex('rgba(255,255,255,1)', 'rgba(120,20,20,0)', 64), THREE.NormalBlending, 0.05);
    this.rings = [];
    this.slashes = [];
    this.dust = [];
    this.decals = [];
    this.trails = [];
    this.decalIndex = 0;

    for (let i = 0; i < 10; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.ringTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.userData = { life: 0, max: 1, scale: 1 };
      scene.add(s);
      this.rings.push(s);
    }
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.arcTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.userData = { life: 0, max: 1, spin: 0 };
      scene.add(s);
      this.slashes.push(s);
    }
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.smokeTex, transparent: true, opacity: 0, depthWrite: false, color: 0x9b9488 });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.userData = { life: 0, max: 1, vy: 0, vx: 0, vz: 0 };
      scene.add(s);
      this.dust.push(s);
    }
    const decalGeo = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({ map: this.bloodTex, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
      const m = new THREE.Mesh(decalGeo, mat);
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      m.renderOrder = 2;
      scene.add(m);
      this.decals.push({ mesh: m, life: 0, max: 1 });
    }
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.arcTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.userData = { life: 0, max: 0.12 };
      scene.add(s);
      this.trails.push(s);
    }
  }

  makeParticles(count, map, blending, size) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) pos[i * 3 + 1] = -100;
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size, map, transparent: true, opacity: 1, vertexColors: true,
      depthWrite: false, blending, sizeAttenuation: true, alphaTest: 0.01,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    return {
      points, pos, col,
      vel: new Float32Array(count * 3),
      life: new Float32Array(count),
      max: new Float32Array(count),
      base: new Float32Array(count * 3),
      cursor: 0, count,
    };
  }

  emit(sys, x, y, z, vx, vy, vz, life, color, gravity = 9.8) {
    const i = sys.cursor;
    sys.cursor = (sys.cursor + 1) % sys.count;
    sys.pos[i * 3] = x; sys.pos[i * 3 + 1] = y; sys.pos[i * 3 + 2] = z;
    sys.vel[i * 3] = vx; sys.vel[i * 3 + 1] = vy; sys.vel[i * 3 + 2] = vz;
    sys.life[i] = life; sys.max[i] = life;
    sys.base[i * 3] = color.r; sys.base[i * 3 + 1] = color.g; sys.base[i * 3 + 2] = color.b;
    sys.col[i * 3] = color.r; sys.col[i * 3 + 1] = color.g; sys.col[i * 3 + 2] = color.b;
    sys.points.geometry.attributes.position.needsUpdate = true;
    sys.points.geometry.attributes.color.needsUpdate = true;
  }

  impact(position, strength = 1, opts = {}) {
    const p = position;
    const ring = this.rings.find((r) => !r.visible) || this.rings[0];
    ring.visible = true;
    ring.position.copy(p);
    ring.scale.setScalar(0.25);
    ring.material.opacity = 0.9;
    ring.material.color.setHex(opts.color || 0xffd9a0);
    ring.userData.life = 0.24; ring.userData.max = 0.24;
    ring.userData.scale = (0.9 + strength * 0.7);

    const sparkCount = Math.round(7 + strength * 9);
    const c = new THREE.Color(opts.color || 0xffd2a0);
    const white = new THREE.Color(0xfff4e0);
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.3 + Math.random() * 1.4;
      const sp = 1.6 + Math.random() * 3.4 * strength;
      this.emit(this.sparks, p.x, p.y, p.z,
        Math.cos(a) * sp, up * 2.6, Math.sin(a) * sp,
        0.16 + Math.random() * 0.3, Math.random() < 0.4 ? white : c);
    }
    if (opts.blood) {
      const bc = new THREE.Color(0x7a0d0e);
      for (let i = 0; i < Math.round(6 + strength * 8); i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.5 + Math.random() * 2.2;
        this.emit(this.blood, p.x, p.y - 0.1, p.z,
          Math.cos(a) * sp, 0.4 + Math.random() * 1.8, Math.sin(a) * sp,
          0.35 + Math.random() * 0.5, bc);
      }
    }
  }

  slash(position, opts = {}) {
    const s = this.slashes.find((x) => !x.visible) || this.slashes[0];
    s.visible = true;
    s.position.copy(position);
    s.position.y += opts.yOffset || 0.2;
    s.material.opacity = 0.95;
    s.material.color.setHex(opts.color || 0xffe1b8);
    s.material.rotation = opts.rotation ?? Math.random() * Math.PI * 2;
    s.scale.setScalar(opts.scale || 2.1);
    s.userData.life = 0.19;
    s.userData.max = 0.19;
    s.userData.spin = (Math.random() - 0.5) * 4;
  }

  trail(position, opts = {}) {
    const s = this.trails.find((x) => !x.visible) || this.trails[0];
    s.visible = true;
    s.position.copy(position);
    s.material.opacity = 0.5;
    s.material.color.setHex(opts.color || 0xffcf9a);
    s.material.rotation = opts.rotation ?? Math.random() * Math.PI;
    s.scale.set(opts.scaleX || 1.2, opts.scaleY || 0.5, 1);
    s.userData.life = 0.1;
    s.userData.max = 0.1;
  }

  dustBurst(position, count = 5, color = 0x8c8578) {
    for (let i = 0; i < count; i++) {
      const s = this.dust.find((x) => !x.visible) || this.dust[0];
      s.visible = true;
      s.position.set(position.x + (Math.random() - 0.5) * 0.5, 0.12 + Math.random() * 0.2, position.z + (Math.random() - 0.5) * 0.5);
      s.material.opacity = 0.16;
      s.material.color.setHex(color);
      s.scale.setScalar(0.35 + Math.random() * 0.4);
      s.userData.life = 0.5 + Math.random() * 0.4;
      s.userData.max = s.userData.life;
      s.userData.vy = 0.25 + Math.random() * 0.4;
      s.userData.vx = (Math.random() - 0.5) * 0.6;
      s.userData.vz = (Math.random() - 0.5) * 0.6;
    }
  }

  bloodPool(position, scale = 1) {
    const d = this.decals[this.decalIndex];
    this.decalIndex = (this.decalIndex + 1) % this.decals.length;
    d.mesh.visible = true;
    d.mesh.position.set(position.x + (Math.random() - 0.5) * 0.4, 0.014 + this.decalIndex * 0.0002, position.z + (Math.random() - 0.5) * 0.4);
    d.mesh.rotation.z = Math.random() * Math.PI * 2;
    d.mesh.scale.setScalar((0.8 + Math.random() * 0.8) * scale);
    d.mesh.material.opacity = 0.82;
    d.life = 30; d.max = 30;
  }

  reset() {
    for (const sys of [this.sparks, this.blood]) {
      sys.life.fill(0);
      for (let i = 0; i < sys.count; i++) {
        sys.pos[i * 3 + 1] = -100;
        sys.col[i * 3] = sys.col[i * 3 + 1] = sys.col[i * 3 + 2] = 0;
      }
      sys.points.geometry.attributes.position.needsUpdate = true;
      sys.points.geometry.attributes.color.needsUpdate = true;
    }
    for (const s of [...this.rings, ...this.slashes, ...this.trails, ...this.dust]) {
      s.visible = false;
      s.material.opacity = 0;
    }
    for (const d of this.decals) {
      d.mesh.visible = false;
      d.life = 0;
    }
  }

  update(dt) {
    if (dt <= 0) return;
    // sparks
    for (const sys of [this.sparks, this.blood]) {
      const { pos, col, vel, life, max, base, count } = sys;
      for (let i = 0; i < count; i++) {
        if (life[i] <= 0) continue;
        life[i] -= dt;
        if (life[i] <= 0) { pos[i * 3 + 1] = -100; col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0; continue; }
        vel[i * 3 + 1] -= 9.8 * dt;
        pos[i * 3] += vel[i * 3] * dt;
        pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
        pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
        if (pos[i * 3 + 1] < 0.02) {
          pos[i * 3 + 1] = 0.02;
          vel[i * 3 + 1] *= -0.28;
          vel[i * 3] *= 0.55; vel[i * 3 + 2] *= 0.55;
        }
        if (sys === this.sparks) {
          const f = Math.max(0, life[i] / max[i]);
          col[i * 3] = base[i * 3] * f;
          col[i * 3 + 1] = base[i * 3 + 1] * f;
          col[i * 3 + 2] = base[i * 3 + 2] * f;
        }
      }
      sys.points.geometry.attributes.position.needsUpdate = true;
      sys.points.geometry.attributes.color.needsUpdate = true;
    }

    for (const r of this.rings) {
      if (!r.visible) continue;
      r.userData.life -= dt;
      const f = Math.max(0, r.userData.life / r.userData.max);
      if (f <= 0) { r.visible = false; continue; }
      const s = r.userData.scale * (1.1 - f * 0.7);
      r.scale.setScalar(s);
      r.material.opacity = f * 0.9;
    }

    for (const s of this.slashes) {
      if (!s.visible) continue;
      s.userData.life -= dt;
      const f = Math.max(0, s.userData.life / s.userData.max);
      if (f <= 0) { s.visible = false; continue; }
      s.material.opacity = f * 0.95;
      s.material.rotation += s.userData.spin * dt;
      s.scale.setScalar((s.scale.x) * (1 + dt * 1.6));
    }

    for (const s of this.trails) {
      if (!s.visible) continue;
      s.userData.life -= dt;
      const f = Math.max(0, s.userData.life / s.userData.max);
      if (f <= 0) { s.visible = false; continue; }
      s.material.opacity = f * 0.5;
    }

    for (const s of this.dust) {
      if (!s.visible) continue;
      s.userData.life -= dt;
      const f = Math.max(0, s.userData.life / s.userData.max);
      if (f <= 0) { s.visible = false; continue; }
      s.position.x += s.userData.vx * dt;
      s.position.y += s.userData.vy * dt;
      s.position.z += s.userData.vz * dt;
      s.userData.vy *= 0.97;
      s.scale.setScalar((s.scale.x) * (1 + dt * 1.1));
      s.material.opacity = f * 0.18;
    }

    for (const d of this.decals) {
      if (!d.mesh.visible) continue;
      d.life -= dt;
      if (d.life <= 0) { d.mesh.visible = false; continue; }
      if (d.life < 4) d.mesh.material.opacity = 0.82 * (d.life / 4);
    }
  }
}
