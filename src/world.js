import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  mulberry32, randRange, terrainHeight, makeSnowTextures, makeDotTexture, TAU, clamp, lerp
} from './util.js';

export const ROAD_WIDTH = 8.6;
const WORLD_RADIUS = 126;

function roadRadius(a) {
  return 62 + 8 * Math.sin(a * 3 + 0.7) + 3.5 * Math.cos(a * 5);
}

export function roadPoint(a) {
  const r = roadRadius(a);
  const x = Math.cos(a) * r;
  const z = Math.sin(a) * r;
  return new THREE.Vector3(x, terrainHeight(x, z), z);
}

function ribbonGeometry(points, width, yOffset, uScale = 1) {
  const n = points.length;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const next = points[(i + 1) % n];
    const tx = next.x - prev.x;
    const tz = next.z - prev.z;
    const len = Math.hypot(tx, tz) || 1;
    const sx = tz / len;
    const sz = -tx / len;
    const p = points[i];
    for (const side of [-1, 1]) {
      const x = p.x + sx * side * width * 0.5;
      const z = p.z + sz * side * width * 0.5;
      positions.push(x, terrainHeight(x, z) + yOffset, z);
      uvs.push(side < 0 ? 0 : 1, i * uScale);
    }
    const a = i * 2;
    const b = ((i + 1) % n) * 2;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function colorizeCone(geo, bottom, top, exp = 1.4) {
  const pos = geo.attributes.position;
  const colors = [];
  geo.computeBoundingBox();
  const minY = geo.boundingBox.min.y;
  const maxY = geo.boundingBox.max.y;
  const cBottom = new THREE.Color(bottom);
  const cTop = new THREE.Color(top);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) - minY) / (maxY - minY || 1);
    const eased = Math.pow(t, exp);
    c.copy(cBottom).lerp(cTop, eased);
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
}

function buildPineGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.15, 0.36, 4.4, 6, 1);
  trunk.translate(0, 2.2, 0);
  colorizeCone(trunk, 0x1c140f, 0x35271c);
  parts.push(trunk);

  const layers = [
    { r: 2.35, h: 3.0, y: 3.2 },
    { r: 1.8, h: 2.7, y: 4.7 },
    { r: 1.2, h: 2.3, y: 6.1 }
  ];
  for (const layer of layers) {
    const cone = new THREE.ConeGeometry(layer.r, layer.h, 8, 1, false);
    cone.translate(0, layer.y, 0);
    colorizeCone(cone, 0x091a14, 0x93a9b1, 2.8);
    parts.push(cone);
  }
  return mergeGeometries(parts, false);
}

function buildDeadTreeGeometry(rng) {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.12, 0.3, 6.5, 5);
  trunk.translate(0, 3.25, 0);
  colorizeCone(trunk, 0x17120f, 0x3b3129);
  parts.push(trunk);
  for (let i = 0; i < 7; i++) {
    const h = 2.4 + rng() * 3.6;
    const branch = new THREE.CylinderGeometry(0.03, 0.09, 1.8 + rng() * 1.4, 4);
    branch.translate(0, 0.9 + (rng() * 0.4), 0);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0, rng() * TAU, (0.55 + rng() * 0.7) * (rng() > 0.5 ? 1 : -1))
    );
    m.compose(new THREE.Vector3(0, h, 0), q, new THREE.Vector3(1, 1, 1));
    branch.applyMatrix4(m);
    colorizeCone(branch, 0x161210, 0x453a30);
    parts.push(branch);
  }
  return mergeGeometries(parts, false);
}

function makeSignTexture() {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1c2a24';
  ctx.fillRect(0, 0, 640, 320);
  const grd = ctx.createLinearGradient(0, 0, 0, 320);
  grd.addColorStop(0, 'rgba(210,225,220,0.08)');
  grd.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 640, 320);
  ctx.strokeStyle = 'rgba(214,228,224,0.6)';
  ctx.lineWidth = 5;
  ctx.strokeRect(16, 16, 608, 288);
  ctx.fillStyle = 'rgba(232,241,235,0.92)';
  ctx.textAlign = 'center';
  ctx.font = 'bold 72px "Courier New", monospace';
  ctx.fillText('HOLLOW PINES', 320, 132);
  ctx.font = 'bold 42px "Courier New", monospace';
  ctx.fillStyle = 'rgba(222,234,228,0.8)';
  ctx.fillText('POPULATION  0', 320, 204);
  ctx.font = '32px "Courier New", monospace';
  ctx.fillStyle = 'rgba(210,225,220,0.6)';
  ctx.fillText('NEXT SERVICES  40 MI', 320, 256);
  // weathering
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(10,18,15,${0.05 + Math.random() * 0.15})`;
    ctx.fillRect(Math.random() * 640, Math.random() * 320, 2 + Math.random() * 26, 1 + Math.random() * 3);
  }
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = 'rgba(6,12,10,0.8)';
    ctx.beginPath();
    ctx.arc(60 + Math.random() * 520, 40 + Math.random() * 240, 3 + Math.random() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makePlanetTexture(qualityTier = 0) {
  const w = qualityTier === 0 ? 1024 : 512;
  const h = w / 2;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(77);
  for (let y = 0; y < h; y++) {
    const t = y / h;
    const band = Math.sin(t * Math.PI * 26 + Math.sin(t * 11) * 2.2) * 0.5 + 0.5;
    const band2 = Math.sin(t * Math.PI * 61 + 1.1) * 0.5 + 0.5;
    const mixv = band * 0.65 + band2 * 0.35;
    const r = Math.round(74 + mixv * 96 + band2 * 22);
    const g = Math.round(88 + mixv * 92 + band * 10);
    const b = Math.round(92 + mixv * 82);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, w, 1);
  }
  // wind-sheared cloud streaks
  for (let i = 0; i < 190; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const rw = 30 + rng() * 240;
    const rh = 1 + rng() * 7;
    const light = rng() > 0.5;
    ctx.globalAlpha = 0.03 + rng() * 0.08;
    ctx.fillStyle = light ? '#dde5dc' : '#3d4c4c';
    ctx.beginPath();
    ctx.ellipse(x, y, rw, rh, 0, 0, Math.PI * 2);
    ctx.fill();
    if (x + rw > w) {
      ctx.beginPath();
      ctx.ellipse(x - w, y, rw, rh, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // a pale cyclonic storm
  ctx.globalAlpha = 0.5;
  const gx = w * 0.63;
  const gy = h * 0.61;
  const grd = ctx.createRadialGradient(gx, gy, 2, gx, gy, 54);
  grd.addColorStop(0, 'rgba(190,150,126,0.9)');
  grd.addColorStop(0.5, 'rgba(150,118,102,0.45)');
  grd.addColorStop(1, 'rgba(120,100,95,0)');
  ctx.fillStyle = grd;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1.8, 0.65);
  ctx.beginPath();
  ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function buildSky() {
  const geo = new THREE.SphereGeometry(430, 40, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vDir;
      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
                   mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      void main() {
        vec3 dir = normalize(vDir);
        float h = max(dir.y, 0.0);
        vec3 horizon = vec3(0.075, 0.115, 0.145);
        vec3 zenith = vec3(0.006, 0.014, 0.032);
        vec3 col = mix(horizon, zenith, pow(h, 0.55));
        col += vec3(0.02, 0.075, 0.085) * exp(-abs(dir.y - 0.035) * 15.0);

        // distant aurora ribbons
        float az = atan(dir.z, dir.x);
        float band = sin(az * 3.0 + uTime * 0.018 + sin(az * 5.0 - uTime * 0.012) * 1.7);
        // keep every azimuth frequency an integer so the band is seamless
        float band2 = sin(az * 8.0 - uTime * 0.03 + 2.1);
        float aurora = smoothstep(0.35, 0.95, band * 0.5 + 0.5);
        aurora *= smoothstep(0.03, 0.22, dir.y) * (1.0 - smoothstep(0.35, 0.72, dir.y));
        vec3 auroraColor = mix(vec3(0.06, 0.55, 0.4), vec3(0.38, 0.16, 0.56), band2 * 0.5 + 0.5);
        col += auroraColor * aurora * 0.38;

        // stars
        vec2 sp = vec2(az * 95.0, dir.y * 150.0);
        float n = hash12(floor(sp));
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.7 + n * 91.0);
        float star = step(0.9972, n) * smoothstep(0.02, 0.18, dir.y);
        col += vec3(0.75, 0.85, 1.0) * star * twinkle * 1.4;

        // faint nebula (sampled from the continuous view direction)
        float cloud = noise(vec2(dir.x, dir.z) * 3.2 + vec2(0.7, 1.3 + dir.y * 0.6));
        col += vec3(0.05, 0.04, 0.1) * smoothstep(0.48, 1.0, cloud) * smoothstep(0.0, 0.45, dir.y);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  return new THREE.Mesh(geo, mat);
}

function buildPortalMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uActive: { value: 0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uActive;
      varying vec2 vUv;
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p) * 2.0;
        float a = atan(p.y, p.x);
        float swirl = sin(a * 5.0 + r * 11.0 - uTime * 1.6) * 0.5 + 0.5;
        float bands = noise(vec2(a * 2.0 + uTime * 0.25, r * 5.0 - uTime * 0.7));
        vec3 col = mix(vec3(0.15, 0.6, 0.85), vec3(0.55, 0.25, 0.95), swirl * 0.65 + bands * 0.35);
        col += vec3(0.6, 1.0, 1.0) * pow(1.0 - r, 3.0) * 0.8;
        float edge = smoothstep(1.0, 0.72, r);
        float alpha = edge * (0.22 + 0.5 * swirl * bands) * (0.25 + uActive * 1.35);
        gl_FragColor = vec4(col * (0.6 + uActive), alpha);
      }
    `
  });
}

export class Snowfall {
  constructor(scene, count = 2400) {
    this.count = count;
    this.activeCount = count;
    this.focus = new THREE.Vector3();
    const positions = new Float32Array(count * 3);
    this.speeds = new Float32Array(count);
    this.phases = new Float32Array(count);
    const rng = mulberry32(9182);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rng() - 0.5) * 120;
      positions[i * 3 + 1] = rng() * 34;
      positions[i * 3 + 2] = (rng() - 0.5) * 120;
      this.speeds[i] = 1.4 + rng() * 2.6;
      this.phases[i] = rng() * TAU;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.1,
      map: makeDotTexture(),
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      sizeAttenuation: true,
      color: 0xe8f3ff
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.positions = positions;
    this.base = positions.slice();
    scene.add(this.points);
  }

  setDensity(count) {
    this.activeCount = Math.max(0, Math.min(this.count, Math.round(count)));
    this.points.geometry.setDrawRange(0, this.activeCount);
  }

  update(dt, time, focus) {
    this.focus.copy(focus);
    const arr = this.positions;
    const windX = 1.4 + Math.sin(time * 0.32) * 1.1;
    const windZ = Math.cos(time * 0.21) * 0.9;
    for (let i = 0; i < this.activeCount; i++) {
      const i3 = i * 3;
      const phase = this.phases[i];
      arr[i3] += (windX + Math.sin(time * 1.7 + phase) * 0.7) * dt;
      arr[i3 + 1] -= this.speeds[i] * dt;
      arr[i3 + 2] += windZ * dt;
      if (arr[i3] - focus.x > 60) arr[i3] -= 120;
      if (arr[i3] - focus.x < -60) arr[i3] += 120;
      if (arr[i3 + 2] - focus.z > 60) arr[i3 + 2] -= 120;
      if (arr[i3 + 2] - focus.z < -60) arr[i3 + 2] += 120;
      if (arr[i3 + 1] < -1) arr[i3 + 1] += 30;
    }
    const pos = this.points.geometry.attributes.position;
    pos.clearUpdateRanges();
    if (this.activeCount > 0) pos.addUpdateRange(0, this.activeCount * 3);
    pos.needsUpdate = true;
  }
}

export class World {
  constructor(scene, renderer, qualityTier = 0) {
    this.scene = scene;
    this.renderer = renderer;
    this.qualityTier = qualityTier;
    this.rng = mulberry32(1337);
    this.colliders = [];
    this.shards = [];
    this.eyes = [];
    this.roadSamples = [];

    const rng = this.rng;

    // --- road path -------------------------------------------------------
    const N = 260;
    this.roadPoints = [];
    this.roadSamples = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      const r = roadRadius(a);
      this.roadPoints.push(roadPoint(a));
      for (let k = 0; k < 2; k++) {
        const aa = a + (k / 2) * (TAU / N);
        const rr = roadRadius(aa);
        this.roadSamples.push(new THREE.Vector2(Math.cos(aa) * rr, Math.sin(aa) * rr));
      }
    }
    this._buildRoadGrid();

    // --- ground ----------------------------------------------------------
    const { map, normalMap } = makeSnowTextures(renderer, qualityTier);
    const groundSegments = qualityTier === 0 ? 190 : qualityTier === 1 ? 150 : 118;
    const groundGeo = new THREE.PlaneGeometry(340, 340, groundSegments, groundSegments);
    groundGeo.rotateX(-Math.PI / 2);
    const gpos = groundGeo.attributes.position;
    for (let i = 0; i < gpos.count; i++) {
      const x = gpos.getX(i);
      const z = gpos.getZ(i);
      gpos.setY(i, terrainHeight(x, z));
    }
    groundGeo.computeVertexNormals();
    const gcolors = [];
    for (let i = 0; i < gpos.count; i++) {
      const x = gpos.getX(i);
      const z = gpos.getZ(i);
      const streak = 0.9 + 0.1 * Math.sin(x * 0.19 + Math.sin(z * 0.13) * 2.1);
      const drift = 0.94 + 0.06 * Math.cos(z * 0.24 - x * 0.07);
      const v = Math.min(1, streak * drift);
      gcolors.push(v * 0.95, v * 0.99, v * 1.02);
    }
    groundGeo.setAttribute('color', new THREE.Float32BufferAttribute(gcolors, 3));
    const groundMat = new THREE.MeshStandardMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      color: 0xa9c0d0,
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0
    });
    this.ground = new THREE.Mesh(groundGeo, groundMat);
    this.ground.receiveShadow = true;
    scene.add(this.ground);

    // --- road ------------------------------------------------------------
    const roadGeo = ribbonGeometry(this.roadPoints, ROAD_WIDTH, 0.045, 0.35);
    const roadNormal = normalMap.clone();
    roadNormal.repeat.set(2.5, 2.5);
    roadNormal.needsUpdate = true;
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x6d7f8d,
      roughness: 0.94,
      metalness: 0.02,
      normalMap: roadNormal,
      normalScale: new THREE.Vector2(0.55, 0.55)
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.receiveShadow = true;
    scene.add(road);

    // packed tire ruts
    const leftRuts = ribbonGeometry(this.offsetPoints(1.35), 0.62, 0.075, 0.5);
    const rightRuts = ribbonGeometry(this.offsetPoints(-1.35), 0.62, 0.075, 0.5);
    const rutMat = new THREE.MeshStandardMaterial({ color: 0x43525f, roughness: 0.98 });
    scene.add(new THREE.Mesh(leftRuts, rutMat));
    scene.add(new THREE.Mesh(rightRuts, rutMat));

    // ploughed snow banks along the road edges
    const bankMap = map.clone();
    bankMap.repeat.set(3, 26);
    bankMap.needsUpdate = true;
    const bankNormal = normalMap.clone();
    bankNormal.repeat.set(3, 26);
    bankNormal.needsUpdate = true;
    const bankMat = new THREE.MeshStandardMaterial({
      color: 0xc4d5e0, map: bankMap, normalMap: bankNormal,
      normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.96
    });
    for (const side of [-1, 1]) {
      const bank = new THREE.Mesh(this.bankGeometry(side), bankMat);
      bank.receiveShadow = true;
      bank.castShadow = true;
      scene.add(bank);
    }

    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();

    // roadside reflector posts — depth cues and red eyes in the snow
    const postCount = 76;
    this.posts = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.055, 0.075, 1.25, 5),
      new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: 0.9 }),
      postCount
    );
    this.reflectors = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.07, 6, 5),
      new THREE.MeshStandardMaterial({
        color: 0x4a0a06, emissive: 0xff2c16, emissiveIntensity: 2.4, roughness: 0.4
      }),
      postCount
    );
    this.posts.castShadow = true;
    this.postCount = postCount;
    for (let i = 0; i < postCount; i++) {
      const t = (i / postCount) * TAU;
      const p = roadPoint(t);
      const prev = roadPoint(t - 0.01);
      const next = roadPoint(t + 0.01);
      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      const side = i % 2 === 0 ? 1 : -1;
      const off = 5.15;
      const x = p.x + (tz / len) * side * off;
      const z = p.z + (-tx / len) * side * off;
      dummy.position.set(x, terrainHeight(x, z) + 0.6, z);
      dummy.rotation.set((rng() - 0.5) * 0.12, rng() * TAU, (rng() - 0.5) * 0.12);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.posts.setMatrixAt(i, dummy.matrix);
      dummy.position.y = terrainHeight(x, z) + 1.18;
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.reflectors.setMatrixAt(i, dummy.matrix);
    }
    scene.add(this.posts);
    scene.add(this.reflectors);

    // weathered road sign near the starting point
    {
      const sp = this.startPos();
      const signX = sp.x - 11;
      const signZ = sp.z - 6.4;
      const sy = terrainHeight(signX, signZ);
      const g = new THREE.Group();
      g.position.set(signX, sy, signZ);
      g.rotation.y = Math.PI / 2 + 0.12;
      const wood = new THREE.MeshStandardMaterial({ color: 0x2c3530, roughness: 0.9 });
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(2.9, 1.45, 0.1),
        new THREE.MeshStandardMaterial({ map: makeSignTexture(), roughness: 0.85, metalness: 0.05 })
      );
      board.position.y = 2.25;
      board.castShadow = true;
      board.receiveShadow = true;
      g.add(board);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(2.98, 0.09, 0.24), new THREE.MeshStandardMaterial({ color: 0xdde9f0, roughness: 1 }));
      cap.position.set(0, 3.0, 0);
      g.add(cap);
      for (const px of [-1.1, 1.1]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 2.4, 6), wood);
        post.position.set(px, 1.2, 0);
        post.castShadow = true;
        g.add(post);
      }
      scene.add(g);
    }

    // --- forest ----------------------------------------------------------
    const pineGeo = buildPineGeometry();
    const pineMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.95,
      metalness: 0.0
    });
    const treeCount = 620;
    const clusters = [];
    for (let i = 0; i < 34; i++) {
      const a = rng() * TAU;
      const r = 26 + rng() * 96;
      clusters.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, r: 7 + rng() * 16 });
    }
    this.pines = new THREE.InstancedMesh(pineGeo, pineMat, treeCount);
    this.pines.castShadow = true;
    this.pines.receiveShadow = true;
    this.pines.instanceMatrix.setUsage(THREE.StaticDrawUsage);

    const shardAnchors = [1.9, 4.0, 5.85];
    const shardClear = [];
    for (const a of shardAnchors) {
      const p = roadPoint(a);
      const outward = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const off = 11.5 + rng() * 3;
      shardClear.push({ x: p.x + outward.x * off, z: p.z + outward.z * off });
    }
    this.shardClear = shardClear;

    let placed = 0;
    let guard = 0;
    while (placed < treeCount && guard++ < 9000) {
      let x;
      let z;
      let scale;
      let outer = false;
      if (placed < 500) {
        if (rng() < 0.58) {
          const c = clusters[Math.floor(rng() * clusters.length)];
          x = c.x + (rng() - 0.5) * c.r * 2;
          z = c.z + (rng() - 0.5) * c.r * 2;
        } else {
          const a = rng() * TAU;
          const r = 20 + Math.pow(rng(), 0.7) * 104;
          x = Math.cos(a) * r;
          z = Math.sin(a) * r;
        }
        scale = 0.7 + rng() * 1.0;
      } else {
        const a = rng() * TAU;
        const r = WORLD_RADIUS + 2 + rng() * 40;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        scale = 0.9 + rng() * 1.0;
        outer = true;
      }
      if (!outer) {
        if (Math.hypot(x, z) < 21) continue;
      }
      if (this.roadDist(x, z) < 8.2) continue;
      if (shardClear.some((s) => Math.hypot(x - s.x, z - s.z) < 14.5)) continue;
      if (Math.hypot(x, z - this.startPos().z) < 12) continue;

      dummy.position.set(x, terrainHeight(x, z) - 0.12, z);
      dummy.rotation.set(0, rng() * TAU, 0);
      dummy.scale.set(scale * (0.9 + rng() * 0.2), scale, scale * (0.9 + rng() * 0.2));
      dummy.updateMatrix();
      this.pines.setMatrixAt(placed, dummy.matrix);
      tint.setHSL(0.47 + rng() * 0.06, 0.05 + rng() * 0.1, 0.82 + rng() * 0.18);
      this.pines.setColorAt(placed, tint);
      if (!outer) {
        this.colliders.push({ x, z, r: 0.34 * scale + 0.55 * scale + 0.25, type: 'tree' });
      }
      placed++;
    }
    this.pines.count = placed;
    this.treePlaced = placed;
    scene.add(this.pines);

    // dead trees
    const deadGeo = buildDeadTreeGeometry(this.rng);
    const deadMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    const deadCount = 34;
    this.deadTrees = new THREE.InstancedMesh(deadGeo, deadMat, deadCount);
    this.deadTrees.castShadow = true;
    let dp = 0;
    guard = 0;
    while (dp < deadCount && guard++ < 4000) {
      const a = rng() * TAU;
      const r = 26 + rng() * 90;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (this.roadDist(x, z) < 8.5) continue;
      if (shardClear.some((s) => Math.hypot(x - s.x, z - s.z) < 12)) continue;
      const s = 0.8 + rng() * 0.7;
      dummy.position.set(x, terrainHeight(x, z) - 0.1, z);
      dummy.rotation.set(0, rng() * TAU, (rng() - 0.5) * 0.08);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      this.deadTrees.setMatrixAt(dp, dummy.matrix);
      this.colliders.push({ x, z, r: 0.55 * s, type: 'dead' });
      dp++;
    }
    this.deadTrees.count = dp;
    this.deadPlaced = dp;
    scene.add(this.deadTrees);

    // rocks / snow boulders
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x596772, roughness: 0.95, metalness: 0.03, flatShading: true
    });
    const rockCount = 58;
    this.rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    this.rocks.castShadow = true;
    this.rocks.receiveShadow = true;
    for (let i = 0; i < rockCount; i++) {
      let x, z;
      let tries = 0;
      do {
        const a = rng() * TAU;
        const r = 18 + rng() * 100;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        tries++;
      } while ((this.roadDist(x, z) < 7 || shardClear.some((s) => Math.hypot(x - s.x, z - s.z) < 9)) && tries < 30);
      const s = 0.35 + rng() * 1.15;
      dummy.position.set(x, terrainHeight(x, z) + s * 0.2, z);
      dummy.rotation.set(rng(), rng() * TAU, rng());
      dummy.scale.set(s * (1.1 + rng() * 0.6), s * (0.6 + rng() * 0.5), s * (1.1 + rng() * 0.6));
      dummy.updateMatrix();
      this.rocks.setMatrixAt(i, dummy.matrix);
      if (s > 0.7) this.colliders.push({ x, z, r: s * 1.05, type: 'rock' });
    }
    this.rockPlaced = rockCount;
    scene.add(this.rocks);

    // --- sky, planet, moonlight -----------------------------------------
    this.sky = buildSky();
    this.sky.renderOrder = -100;
    scene.add(this.sky);

    const planetMat = new THREE.ShaderMaterial({
      fog: false,
      uniforms: {
        uMap: { value: makePlanetTexture(this.qualityTier) },
        uSun: { value: new THREE.Vector3(-0.52, 0.46, 0.72).normalize() }
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vViewDir = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform vec3 uSun;
        varying vec2 vUv;
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        void main() {
          vec3 tex = texture2D(uMap, vUv).rgb;
          float ndl = clamp(dot(normalize(vNormalW), normalize(uSun)), 0.0, 1.0);
          float shade = 0.22 + 0.9 * pow(ndl, 0.65);
          float limb = pow(1.0 - clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0), 2.4);
          vec3 col = tex * shade;
          col += vec3(0.18, 0.34, 0.4) * limb * 0.7;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const planetDetail = this.qualityTier === 0 ? [48, 32] : this.qualityTier === 1 ? [32, 20] : [24, 14];
    const planet = new THREE.Mesh(new THREE.SphereGeometry(25, planetDetail[0], planetDetail[1]), planetMat);
    planet.position.set(-252, 30, 34);
    scene.add(planet);
    this.planet = planet;
    const ringDefs = [
      { inner: 30, outer: 38, opacity: 0.1 },
      { inner: 40, outer: 56, opacity: 0.24 },
      { inner: 57, outer: 60, opacity: 0.12 }
    ];
    for (const def of ringDefs) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x9fb2b4, transparent: true, opacity: def.opacity, side: THREE.DoubleSide,
        depthWrite: false, fog: false
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(def.inner, def.outer, 96), ringMat);
      ring.position.copy(planet.position);
      ring.rotation.set(-1.16, 0.35, 0.2);
      scene.add(ring);
    }
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeDotTexture(), color: 0x93b6c4, transparent: true, opacity: 0.32,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false
    }));
    halo.scale.set(120, 120, 1);
    halo.position.copy(planet.position);
    scene.add(halo);

    this.moonLight = new THREE.DirectionalLight(0xa9c6e8, 0.62);
    this.moonLight.position.set(-70, 90, -60);
    this.moonLight.castShadow = this.qualityTier < 2;
    const shadowSize = this.qualityTier === 0 ? 1024 : 512;
    const shadowExtent = this.qualityTier === 0 ? 55 : 44;
    this.moonLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.moonLight.shadow.camera.near = 1;
    this.moonLight.shadow.camera.far = 260;
    this.moonLight.shadow.camera.left = -shadowExtent;
    this.moonLight.shadow.camera.right = shadowExtent;
    this.moonLight.shadow.camera.top = shadowExtent;
    this.moonLight.shadow.camera.bottom = -shadowExtent;
    this.moonLight.shadow.bias = -0.0009;
    this.moonLight.shadow.normalBias = 0.04;
    scene.add(this.moonLight);
    scene.add(this.moonLight.target);

    const hemi = new THREE.HemisphereLight(0x4a6d8c, 0x060b10, 0.3);
    scene.add(hemi);
    const fill = new THREE.DirectionalLight(0x426078, 0.12);
    fill.position.set(60, 30, 80);
    scene.add(fill);

    // --- low mist --------------------------------------------------------
    const mistTex = makeDotTexture();
    this.mistLayers = [];
    for (let i = 0; i < 2; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: mistTex, transparent: true, opacity: 0.028, depthWrite: false,
        color: 0x9fb9c9, blending: THREE.NormalBlending, fog: true
      });
      const mist = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat);
      mist.rotation.x = -Math.PI / 2;
      mist.position.y = 0.9 + i * 1.2;
      mist.renderOrder = 1;
      scene.add(mist);
      this.mistLayers.push(mist);
    }

    // --- snowfall --------------------------------------------------------
    this.snowfall = new Snowfall(scene, 3200);
    this.snowfall.setDensity(this.qualityTier === 0 ? 3200 : this.qualityTier === 1 ? 1800 : 900);

    // --- eyes in the treeline -------------------------------------------
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff2b1c, fog: true });
    for (let i = 0; i < 14; i++) {
      const a = rng() * TAU;
      const r = 26 + rng() * 90;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (this.roadDist(x, z) < 7) continue;
      const g = new THREE.Group();
      const y = terrainHeight(x, z) + 1.4 + rng() * 1.6;
      for (const off of [-0.22, 0.22]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeMat);
        eye.position.set(off, 0, 0);
        g.add(eye);
      }
      g.position.set(x, y, z);
      g.lookAt(0, y, 0);
      scene.add(g);
      this.eyes.push({ group: g, phase: rng() * TAU });
    }

    // --- signal shards ---------------------------------------------------
    const shardMatBase = new THREE.MeshStandardMaterial({
      color: 0x501018,
      emissive: 0xff2a1a,
      emissiveIntensity: 2.6,
      roughness: 0.28,
      metalness: 0.35
    });
    const shardGlowTex = makeDotTexture();
    for (let i = 0; i < 3; i++) {
      const anchor = shardClear[i];
      const x = anchor.x;
      const z = anchor.z;
      const y = terrainHeight(x, z);
      const g = new THREE.Group();
      g.position.set(x, y, z);

      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.35, 0.65, 8),
        new THREE.MeshStandardMaterial({ color: 0x2b333b, roughness: 0.85 })
      );
      base.position.y = 0.32;
      base.castShadow = true;
      base.receiveShadow = true;
      g.add(base);
      const snowCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.98, 0.98, 0.09, 8),
        new THREE.MeshStandardMaterial({ color: 0xdfeaf1, roughness: 1 })
      );
      snowCap.position.y = 0.67;
      g.add(snowCap);

      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), shardMatBase.clone());
      crystal.position.y = 1.75;
      crystal.castShadow = true;
      g.add(crystal);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.86, 0.025, 6, 40),
        new THREE.MeshBasicMaterial({ color: 0xff4a35, transparent: true, opacity: 0.8, fog: false })
      );
      ring.position.y = 1.75;
      ring.rotation.x = Math.PI / 2.3;
      g.add(ring);

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 2.2, 26, 10, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0xff2f1e, transparent: true, opacity: 0.075,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
        })
      );
      beam.position.y = 13;
      g.add(beam);

      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: shardGlowTex, color: 0xff4d33, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      glow.scale.setScalar(4.4);
      glow.position.y = 1.75;
      g.add(glow);

      const light = new THREE.PointLight(0xff3a24, 26, 26, 1.8);
      light.position.y = 1.9;
      g.add(light);

      scene.add(g);
      this.shards.push({
        group: g, crystal, ring, beam, light, glow,
        position: new THREE.Vector3(x, y + 1.6, z),
        active: true, index: i, collectedAt: 0
      });
    }

    // --- rift in the centre ---------------------------------------------
    const rift = new THREE.Group();
    const rx = 0;
    const rz = 0;
    const ry = terrainHeight(0, 0);
    rift.position.set(rx, ry, rz);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x333b42, roughness: 0.8, metalness: 0.1 });
    const monolithL = new THREE.Mesh(new THREE.BoxGeometry(1.6, 8.4, 1.7), stoneMat);
    monolithL.position.set(-5.3, 4.0, 0);
    monolithL.rotation.z = 0.07;
    monolithL.castShadow = true;
    rift.add(monolithL);
    const monolithR = monolithL.clone();
    monolithR.position.x = 5.3;
    monolithR.rotation.z = -0.07;
    rift.add(monolithR);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(12.4, 1.25, 1.9), stoneMat);
    lintel.position.set(0, 8.25, 0);
    lintel.castShadow = true;
    rift.add(lintel);

    const runeMat = new THREE.MeshBasicMaterial({ color: 0x7fe7ff, transparent: true, opacity: 0.4, fog: false });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const rune = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.35), runeMat);
        rune.position.set(side * 4.52, 2.0 + i * 1.3, 0.55);
        rift.add(rune);
      }
    }
    const runeTop = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.12, 0.4), runeMat);
    runeTop.position.set(0, 7.55, 0.72);
    rift.add(runeTop);

    this.portalMat = buildPortalMaterial();
    const portal = new THREE.Mesh(new THREE.CircleGeometry(4.5, 64), this.portalMat);
    portal.position.set(0, 4.2, 0);
    rift.add(portal);
    this.portal = portal;

    const groundRing = new THREE.Mesh(
      new THREE.RingGeometry(5.5, 6.25, 72),
      new THREE.MeshBasicMaterial({ color: 0x6cdfef, transparent: true, opacity: 0.2, side: THREE.DoubleSide, fog: false })
    );
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.y = 0.08;
    rift.add(groundRing);
    this.groundRing = groundRing;

    const riftBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 3.4, 34, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x8fe6ff, transparent: true, opacity: 0.0,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
      })
    );
    riftBeam.position.y = 17;
    rift.add(riftBeam);
    this.riftBeam = riftBeam;

    this.riftLight = new THREE.PointLight(0x8fe8ff, 0, 60, 1.6);
    this.riftLight.position.set(0, 4, 0);
    rift.add(this.riftLight);

    scene.add(rift);
    this.rift = {
      group: rift,
      position: new THREE.Vector3(rx, ry, rz),
      active: false,
      activation: 0
    };

    this.start = this.startPos();
    this.startYaw = Math.PI / 2;

    this.time = 0;

    // distant frozen ridge to hide the ground seam
    const ridgeMat = new THREE.MeshBasicMaterial({ color: 0x0b141c, fog: true });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(26 + rng() * 24, 22 + rng() * 26, 4), ridgeMat);
      cone.position.set(Math.cos(a) * 205, -4, Math.sin(a) * 205);
      cone.rotation.y = rng() * TAU;
      scene.add(cone);
    }
  }

  bankGeometry(side) {
    const n = this.roadPoints.length;
    const lanes = [
      { off: 4.25, h: 0.02 },
      { off: 4.85, h: 0.34 },
      { off: 5.75, h: 0.42 },
      { off: 6.7, h: 0.05 }
    ];
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i < n; i++) {
      const prev = this.roadPoints[(i - 1 + n) % n];
      const next = this.roadPoints[(i + 1) % n];
      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      const sx = tz / len;
      const sz = -tx / len;
      const p = this.roadPoints[i];
      for (let j = 0; j < lanes.length; j++) {
        const lane = lanes[j];
        const x = p.x + sx * side * lane.off;
        const z = p.z + sz * side * lane.off;
        positions.push(x, terrainHeight(x, z) + lane.h, z);
        uvs.push(j / (lanes.length - 1), i * 0.12);
      }
      const base = i * lanes.length;
      const nextBase = ((i + 1) % n) * lanes.length;
      for (let j = 0; j < lanes.length - 1; j++) {
        const a = base + j;
        const b = nextBase + j;
        if (side > 0) indices.push(a, b, a + 1, b, b + 1, a + 1);
        else indices.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  offsetPoints(offset) {
    const n = this.roadPoints.length;
    return this.roadPoints.map((p, i) => {
      const prev = this.roadPoints[(i - 1 + n) % n];
      const next = this.roadPoints[(i + 1) % n];
      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      const sx = tz / len;
      const sz = -tx / len;
      return new THREE.Vector3(p.x + sx * offset, p.y, p.z + sz * offset);
    });
  }

  startPos() {
    return roadPoint(Math.PI / 2);
  }

  roadDist(x, z) {
    const cell = this.roadGridCell;
    const cx = Math.floor(x / cell);
    const cz = Math.floor(z / cell);
    let best = 1e9;
    // All gameplay thresholds are below 9 m, so a 3x3 neighbourhood is exact
    // wherever the answer matters. Far away, the sentinel is enough.
    for (let oz = -1; oz <= 1; oz++) {
      for (let ox = -1; ox <= 1; ox++) {
        const bucket = this.roadGrid.get((cx + ox + 512) * 2048 + (cz + oz + 512));
        if (!bucket) continue;
        for (const p of bucket) {
          const dx = p.x - x;
          const dz = p.y - z;
          const d = dx * dx + dz * dz;
          if (d < best) best = d;
        }
      }
    }
    return best === 1e9 ? cell * 2 : Math.sqrt(best);
  }

  heightAt(x, z) {
    return terrainHeight(x, z);
  }

  _buildRoadGrid() {
    const cell = 12;
    this.roadGrid = new Map();
    for (const p of this.roadSamples) {
      const key = (Math.floor(p.x / cell) + 512) * 2048 + (Math.floor(p.y / cell) + 512);
      let bucket = this.roadGrid.get(key);
      if (!bucket) this.roadGrid.set(key, bucket = []);
      bucket.push(p);
    }
    this.roadGridCell = cell;
  }

  // Apply the visual budget without rebuilding the world. Dropping instance
  // counts and dynamic lights is cheaper than recompiling the whole scene.
  setQuality(tier) {
    this.qualityTier = tier;
    if (!this.pines) return;
    this.snowfall.setDensity(tier === 0 ? 3200 : tier === 1 ? 1800 : 900);

    // Only trim the outer tree ring: its instances have no colliders, so
    // nothing becomes an invisible obstacle. Dead trees and rocks all collide.
    this.pines.count = tier === 0 ? this.treePlaced : tier === 1 ? Math.min(this.treePlaced, 560) : Math.min(this.treePlaced, 500);
    this.posts.count = tier === 0 ? this.postCount : tier === 1 ? Math.min(this.postCount, 72) : Math.min(this.postCount, 54);
    this.reflectors.count = this.posts.count;

    this.moonLight.castShadow = tier < 2;
    this.pines.castShadow = tier < 2;
    this.deadTrees.castShadow = tier < 2;
    this.rocks.castShadow = tier < 2;
    this.posts.castShadow = tier < 2;
    this.ground.receiveShadow = tier < 2;
    this.shards.forEach((s) => { s.light.visible = tier < 1; });
    this.riftLight.visible = tier < 1;
    this.mistLayers.forEach((m, i) => { m.visible = tier < 1 || i === 0; });
  }

  activateRift() {
    this.rift.active = true;
  }

  update(dt, elapsed, focus, car) {
    this.time = elapsed;
    this.sky.material.uniforms.uTime.value = elapsed;
    if (this.planet) this.planet.rotation.y += dt * 0.004;
    this.snowfall.update(dt, elapsed, focus);
    this.moonLight.target.position.set(focus.x, 0, focus.z);
    this.moonLight.position.set(focus.x - 70, 90, focus.z - 60);

    for (const s of this.shards) {
      if (!s.active) {
        s.group.visible = false;
        continue;
      }
      s.crystal.rotation.y += dt * 0.9;
      s.crystal.rotation.x = Math.sin(elapsed * 0.8 + s.index) * 0.18;
      s.crystal.position.y = 1.75 + Math.sin(elapsed * 1.4 + s.index * 2) * 0.12;
      s.ring.rotation.z += dt * 0.6;
      s.light.intensity = 18 + Math.sin(elapsed * 7 + s.index) * 6;
      s.beam.material.opacity = 0.06 + Math.sin(elapsed * 2.2 + s.index) * 0.016;
      s.glow.scale.setScalar(4.2 + Math.sin(elapsed * 3 + s.index) * 0.5);
    }

    const activationTarget = this.rift.active ? 1 : 0;
    this.rift.activation = lerp(this.rift.activation, activationTarget, 1 - Math.exp(-dt * 1.5));
    const act = this.rift.activation;
    this.portalMat.uniforms.uTime.value = elapsed;
    this.portalMat.uniforms.uActive.value = act;
    this.portal.rotation.z = elapsed * 0.06;
    if (car) {
      const targetYaw = Math.atan2(car.pos.x, car.pos.z);
      this.portal.rotation.y = lerp(this.portal.rotation.y, targetYaw, 1 - Math.exp(-dt * 1.2));
    }
    this.riftBeam.material.opacity = act * (0.05 + Math.sin(elapsed * 0.7) * 0.012);
    this.riftLight.intensity = act * (45 + Math.sin(elapsed * 2.3) * 10);
    this.groundRing.material.opacity = 0.12 + act * (0.4 + Math.sin(elapsed * 1.7) * 0.13);
    this.groundRing.rotation.z += dt * (0.1 + act * 0.5);

    for (let i = 0; i < this.eyes.length; i++) {
      const e = this.eyes[i];
      const d = car ? Math.hypot(car.pos.x - e.group.position.x, car.pos.z - e.group.position.z) : 999;
      const blink = Math.sin(elapsed * 1.3 + e.phase);
      const vis = d > 13 && blink > -0.93;
      e.group.visible = vis;
      if (vis) {
        const s = Math.max(0.4, Math.min(1, (d - 13) / 25));
        e.group.scale.setScalar(0.7 + s * 0.8);
      }
    }

    for (let i = 0; i < this.mistLayers.length; i++) {
      const m = this.mistLayers[i];
      m.position.x = focus.x + Math.sin(elapsed * 0.04 + i * 2) * 26;
      m.position.z = focus.z + Math.cos(elapsed * 0.035 + i) * 26;
      m.material.opacity = 0.045 + Math.sin(elapsed * 0.3 + i) * 0.012;
    }
  }

  // simple sphere-ish collision against world obstacles, called by the car
  resolveCollision(pos, radius) {
    let hit = null;
    for (const c of this.colliders) {
      const dx = pos.x - c.x;
      const dz = pos.z - c.z;
      const minD = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD) {
        const d = Math.sqrt(d2) || 0.001;
        const nx = dx / d;
        const nz = dz / d;
        const push = minD - d;
        pos.x += nx * push;
        pos.z += nz * push;
        hit = { nx, nz, type: c.type };
      }
    }
    return hit;
  }

  clampToWorld(pos) {
    const d = Math.hypot(pos.x, pos.z);
    if (d > WORLD_RADIUS) {
      const nx = pos.x / d;
      const nz = pos.z / d;
      pos.x = nx * WORLD_RADIUS;
      pos.z = nz * WORLD_RADIUS;
      return true;
    }
    return false;
  }
}

export { WORLD_RADIUS };
