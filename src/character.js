import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { attachCharacterVisual } from './character_visuals.js';

/* ============================================================
   Procedural fighters: low-cost anatomical rigs, layered
   clothing, hand-built faces and a keyframed pose system.
   Character local forward is +Z. Root sits on the floor.
   ============================================================ */

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));

const geoCache = new Map();
function cacheGeo(key, make) {
  let g = geoCache.get(key);
  if (!g) { g = make(); geoCache.set(key, g); }
  return g;
}
const capsuleGeo = (r, len) => cacheGeo(`cap${r}-${len}`, () => new THREE.CapsuleGeometry(r, len, 4, 10));
const sphereGeo = () => cacheGeo('sphere', () => new THREE.SphereGeometry(1, 14, 10));

/* The head is one smoothly tapered ellipsoid rather than a stack of
   intersecting spheres, so the jaw and chin read as a single form. */
const HEAD_RX = 0.081;
const HEAD_RY = 0.112;
const HEAD_RZ = 0.09;
const HEAD_CY = 0.02;

function headProfile(ny) {
  const low = Math.max(0, -ny);
  const high = Math.max(0, ny);
  return {
    w: 1 - 0.12 * low - 0.50 * Math.pow(low, 3.2) - 0.055 * Math.pow(high, 2.2),
    d: 1 - 0.16 * Math.pow(low, 1.6) - 0.05 * Math.pow(high, 2.2),
  };
}

const headGeo = () => cacheGeo('headDeformed', () => {
  const g = new THREE.SphereGeometry(1, 48, 32);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const ny = p.getY(i);
    const { w, d } = headProfile(ny);
    p.setX(i, p.getX(i) * w);
    p.setZ(i, p.getZ(i) * d);
  }
  g.computeVertexNormals();
  return g;
});

const hairShellGeo = (pulled) => cacheGeo(`hairShell-${pulled ? 1 : 0}`, () => {
  const segs = 56;
  const rings = 20;
  const pos = [];
  const uv = [];
  const idx = [];
  const PART = -0.38;
  // Pulled-back hair exposes the forehead but still covers the sides and nape.
  const edge = pulled ? (theta) => Math.PI * (
    0.31
    + 0.012 * Math.sin(theta - 0.5)
    + 0.44 * Math.pow((1 - Math.cos(theta)) * 0.5, 1.4)
    + 0.004 * Math.sin(7 * theta + 0.4)
  ) : (theta) => Math.PI * (
    0.34
    + 0.012 * Math.sin(theta - 0.5)
    + 0.44 * Math.pow((1 - Math.cos(theta)) * 0.5, 1.4)
    + 0.004 * Math.sin(7 * theta + 0.4)
  );
  pos.push(0, HEAD_CY + HEAD_RY * 1.095, 0);
  uv.push(0.5, 1);
  for (let r = 1; r <= rings; r++) {
    const t = r / rings;
    for (let s = 0; s < segs; s++) {
      const theta = (s / segs) * TAU;
      const phi = edge(theta) * t;
      const ny = Math.cos(phi);
      const { w, d } = headProfile(ny);
      const sin = Math.sin(phi);
      // fuller at the crown, tighter at the hairline, with a soft lumpiness
      const vol = 1.035 + 0.055 * Math.pow(1 - t, 1.6);
      const lump = 1 + 0.012 * Math.sin(3 * theta + 1.1) * Math.sin(phi * 2.4);
      // a shallow part groove breaks the surface of revolution
      const part = 1 - 0.035 * Math.exp(-Math.pow((theta - PART) / 0.055, 2));
      pos.push(
        sin * Math.sin(theta) * w * HEAD_RX * vol * lump * part,
        HEAD_CY + ny * HEAD_RY * (1.03 + 0.05 * Math.pow(1 - t, 1.6)),
        sin * Math.cos(theta) * d * HEAD_RZ * vol * lump * part,
      );
      // pulled hair flows front-to-back around the skull; short hair flows down
      if (pulled) uv.push(1 - t, s / segs);
      else uv.push(s / segs, 1 - t);
    }
  }
  for (let s = 0; s < segs; s++) {
    idx.push(0, 1 + s, 1 + (s + 1) % segs);
  }
  for (let r = 1; r < rings; r++) {
    const start = 1 + (r - 1) * segs;
    const next = 1 + r * segs;
    for (let s = 0; s < segs; s++) {
      const s2 = (s + 1) % segs;
      const a = start + s, b = start + s2, c = next + s, d = next + s2;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
});

const noseGeo = () => cacheGeo('nose', () => {
  const g = new THREE.CapsuleGeometry(1, 1.4, 8, 18);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const ny = clamp(p.getY(i) / 1.7, -1, 1);
    const t = clamp((1 - ny) * 0.5, 0, 1);
    const widen = 0.45 + 0.9 * t * t;
    const forward = 0.2 + 0.8 * t * t;
    p.setX(i, p.getX(i) * widen);
    p.setZ(i, p.getZ(i) * forward);
  }
  g.computeVertexNormals();
  return g;
});
const lowSphereGeo = () => cacheGeo('sphereLow', () => new THREE.SphereGeometry(1, 10, 7));
const boxGeo = () => cacheGeo('box', () => new THREE.BoxGeometry(1, 1, 1));
const roundBoxGeo = (w, h, d, r) => cacheGeo(`rb${w}-${h}-${d}-${r}`, () => new RoundedBoxGeometry(w, h, d, 2, r));
const cylGeo = (rt, rb, h, seg = 10) => cacheGeo(`cyl${rt}-${rb}-${h}-${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg));
const coneGeo = () => cacheGeo('cone', () => new THREE.ConeGeometry(1, 1, 6));

const torsoGeo = cacheGeo('torso', () => {
  const pts = [
    [0.112, -0.30], [0.128, -0.27], [0.132, -0.22], [0.137, -0.15],
    [0.148, -0.07], [0.162, 0.01], [0.174, 0.09], [0.174, 0.14],
    [0.163, 0.19], [0.140, 0.235], [0.104, 0.262], [0.060, 0.272],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, 14);
  g.scale(1, 1, 0.72);
  return g;
});

const pelvisGeo = cacheGeo('pelvis', () => {
  const g = new THREE.SphereGeometry(1, 12, 8);
  g.scale(0.155, 0.112, 0.114);
  return g;
});

/* ---- shared face bits ---- */
const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xd8d2c6 });
const irisMat = new THREE.MeshBasicMaterial({ color: 0x1a1512 });
const mouthMat = new THREE.MeshBasicMaterial({ color: 0x4a2a26 });

function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.rotation.set(rx, ry, rz);
  m.castShadow = false;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

/* ============================================================
   Pose library
   ============================================================ */
const D = (d) => d * Math.PI / 180;

const GUARD = {
  hips: [0, 0, 0], spine: [0.04, -0.1, 0], chest: [0.02, -0.06, 0], neck: [0, 0.04, 0], head: [0, 0.06, 0],
  shoulderL: [D(-24), D(-10), D(10)], elbowL: [D(-114), 0, D(4)], wristL: [D(4), 0, D(-6)],
  shoulderR: [D(-28), D(10), D(-12)], elbowR: [D(-112), 0, D(-4)], wristR: [D(2), 0, D(6)],
  hipL: [D(-8), 0, D(5)], kneeL: [D(14), 0, 0], ankleL: [D(-6), 0, 0],
  hipR: [D(7), 0, D(-5)], kneeR: [D(11), 0, 0], ankleR: [D(-4), 0, 0],
};

const IDLE = {
  ...GUARD,
  spine: [0.02, -0.04, 0], chest: [0.01, -0.02, 0],
  shoulderL: [D(-20), D(-8), D(12)], elbowL: [D(-52), 0, D(2)],
  shoulderR: [D(-12), D(8), D(-14)], elbowR: [D(-32), 0, D(-2)],
};

const pose = (over) => ({ ...GUARD, ...over });

const ATTACK_POSES = {
  chainR: [
    { t: 0, p: GUARD },
    { t: 0.2, p: pose({ spine: [0.02, -0.22, 0], chest: [0.01, -0.16, 0], shoulderR: [D(-46), D(10), D(-30)], elbowR: [D(-112), 0, 0] }) },
    { t: 0.42, p: pose({ spine: [0.06, D(24), 0], chest: [0.03, D(18), 0], shoulderR: [D(-86), D(2), D(-6)], elbowR: [D(-4), 0, 0], wristR: [0, 0, 0], shoulderL: [D(-58), D(-10), D(26)], elbowL: [D(-108), 0, 0], hipL: [D(-14), 0, D(5)], kneeL: [D(20), 0, 0] }) },
    { t: 0.64, p: pose({ spine: [0.06, D(20), 0], chest: [0.03, D(16), 0], shoulderR: [D(-86), D(2), D(-6)], elbowR: [D(-10), 0, 0], shoulderL: [D(-56), D(-10), D(26)], elbowL: [D(-104), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  chainL: [
    { t: 0, p: GUARD },
    { t: 0.2, p: pose({ spine: [0.02, D(20), 0], chest: [0.01, D(14), 0], shoulderL: [D(-46), D(-10), D(30)], elbowL: [D(-112), 0, 0] }) },
    { t: 0.42, p: pose({ spine: [0.06, D(-24), 0], chest: [0.03, D(-18), 0], shoulderL: [D(-86), D(-2), D(6)], elbowL: [D(-4), 0, 0], wristL: [0, 0, 0], shoulderR: [D(-58), D(10), D(-26)], elbowR: [D(-108), 0, 0], hipR: [D(-14), 0, D(-5)], kneeR: [D(20), 0, 0] }) },
    { t: 0.64, p: pose({ spine: [0.06, D(-20), 0], chest: [0.03, D(-16), 0], shoulderL: [D(-86), D(-2), D(6)], elbowL: [D(-10), 0, 0], shoulderR: [D(-56), D(10), D(-26)], elbowR: [D(-104), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  palm: [
    { t: 0, p: GUARD },
    { t: 0.24, p: pose({ spine: [-0.08, 0, 0], shoulderL: [D(-30), D(-4), D(18)], elbowL: [D(-126), 0, 0], shoulderR: [D(-30), D(4), D(-18)], elbowR: [D(-126), 0, 0] }) },
    { t: 0.45, p: pose({ spine: [D(16), 0, 0], chest: [D(10), 0, 0], shoulderL: [D(-88), D(-8), D(4)], elbowL: [D(-14), 0, 0], wristL: [D(-20), 0, 0], shoulderR: [D(-88), D(8), D(-4)], elbowR: [D(-14), 0, 0], wristR: [D(-20), 0, 0], hipL: [D(-20), 0, D(5)], kneeL: [D(24), 0, 0], hipR: [D(14), 0, D(-5)], kneeR: [D(8), 0, 0] }) },
    { t: 0.68, p: pose({ spine: [D(14), 0, 0], chest: [D(8), 0, 0], shoulderL: [D(-86), D(-8), D(4)], elbowL: [D(-20), 0, 0], shoulderR: [D(-86), D(8), D(-4)], elbowR: [D(-20), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  lowKick: [
    { t: 0, p: GUARD },
    { t: 0.22, p: pose({ spine: [D(-6), D(-8), 0], hipR: [D(-30), 0, D(-8)], kneeR: [D(62), 0, 0] }) },
    { t: 0.44, p: pose({ spine: [D(-16), D(-16), 0], chest: [D(-6), D(-10), 0], hipR: [D(-62), 0, D(-14)], kneeR: [D(4), 0, 0], ankleR: [D(-16), 0, 0], hipL: [D(-6), 0, D(5)], kneeL: [D(24), 0, 0], shoulderL: [D(-40), D(-12), D(30)], elbowL: [D(-80), 0, 0], shoulderR: [D(-38), D(12), D(-30)], elbowR: [D(-76), 0, 0] }) },
    { t: 0.66, p: pose({ spine: [D(-12), D(-12), 0], hipR: [D(-58), 0, D(-12)], kneeR: [D(16), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  gyaku: [
    { t: 0, p: GUARD },
    { t: 0.24, p: pose({ spine: [0, D(-24), 0], chest: [0, D(-16), 0], shoulderR: [D(-34), D(12), D(-34)], elbowR: [D(-120), 0, 0], shoulderL: [D(-40), D(-10), D(26)], elbowL: [D(-100), 0, 0] }) },
    { t: 0.47, p: pose({ spine: [D(8), D(38), 0], chest: [D(4), D(26), 0], shoulderR: [D(-88), 0, D(-4)], elbowR: [0, 0, 0], wristR: [0, 0, 0], shoulderL: [D(36), D(18), D(42)], elbowL: [D(-126), 0, 0], hipL: [D(-22), 0, D(5)], kneeL: [D(30), 0, 0], hipR: [D(16), 0, D(-5)], kneeR: [D(8), 0, 0] }) },
    { t: 0.7, p: pose({ spine: [D(6), D(34), 0], chest: [D(3), D(22), 0], shoulderR: [D(-86), 0, D(-4)], elbowR: [D(-6), 0, 0], shoulderL: [D(34), D(18), D(42)], elbowL: [D(-122), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  kizami: [
    { t: 0, p: GUARD },
    { t: 0.18, p: pose({ spine: [0, D(16), 0], shoulderL: [D(-40), D(-8), D(24)], elbowL: [D(-100), 0, 0] }) },
    { t: 0.4, p: pose({ spine: [D(4), D(-20), 0], chest: [D(2), D(-14), 0], shoulderL: [D(-84), D(-4), D(8)], elbowL: [D(-6), 0, 0], shoulderR: [D(-58), D(10), D(-26)], elbowR: [D(-106), 0, 0], hipR: [D(-10), 0, D(-5)], kneeR: [D(18), 0, 0] }) },
    { t: 0.62, p: pose({ spine: [D(4), D(-16), 0], shoulderL: [D(-82), D(-4), D(8)], elbowL: [D(-12), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  shuto: [
    { t: 0, p: GUARD },
    { t: 0.22, p: pose({ spine: [0, D(-18), 0], shoulderR: [D(-118), D(20), D(-46)], elbowR: [D(-84), 0, 0], wristR: [D(20), 0, D(-30)] }) },
    { t: 0.44, p: pose({ spine: [D(6), D(34), 0], chest: [D(2), D(22), 0], shoulderR: [D(-76), D(2), D(18)], elbowR: [D(-18), 0, 0], wristR: [0, D(30), D(40)], shoulderL: [D(-46), D(-10), D(28)], elbowL: [D(-100), 0, 0], hipL: [D(-18), 0, D(5)], kneeL: [D(26), 0, 0] }) },
    { t: 0.68, p: pose({ spine: [D(4), D(30), 0], shoulderR: [D(-74), D(2), D(16)], elbowR: [D(-26), 0, 0], wristR: [0, D(30), D(40)] }) },
    { t: 1, p: GUARD },
  ],
  mawashi: [
    { t: 0, p: GUARD },
    { t: 0.24, p: pose({ spine: [D(-8), D(-24), 0], chest: [D(-4), D(-16), 0], hipR: [D(-46), 0, D(-42)], kneeR: [D(78), 0, 0], hipL: [0, 0, D(8)], kneeL: [D(16), 0, 0] }) },
    { t: 0.46, p: pose({ spine: [D(-24), D(-38), 0], chest: [D(-10), D(-24), 0], hipR: [D(-86), 0, D(-58)], kneeR: [D(6), 0, 0], ankleR: [D(-10), 0, D(-20)], hipL: [D(6), 0, D(10)], kneeL: [D(30), 0, 0], shoulderL: [D(-26), D(-18), D(50)], elbowL: [D(-58), 0, 0], shoulderR: [D(-20), D(20), D(-54)], elbowR: [D(-52), 0, 0] }) },
    { t: 0.68, p: pose({ spine: [D(-20), D(-32), 0], hipR: [D(-82), 0, D(-52)], kneeR: [D(16), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  enemyPunchR: [
    { t: 0, p: GUARD },
    { t: 0.3, p: pose({ spine: [0, -0.22, 0], shoulderR: [D(-36), D(10), D(-32)], elbowR: [D(-110), 0, 0] }) },
    { t: 0.52, p: pose({ spine: [D(8), D(22), 0], chest: [D(4), D(16), 0], shoulderR: [D(-84), 0, D(-8)], elbowR: [D(-8), 0, 0], shoulderL: [D(-54), D(-8), D(24)], elbowL: [D(-100), 0, 0], hipL: [D(-12), 0, D(5)], kneeL: [D(20), 0, 0] }) },
    { t: 0.72, p: pose({ spine: [D(6), D(18), 0], shoulderR: [D(-80), 0, D(-8)], elbowR: [D(-16), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  enemySlash: [
    { t: 0, p: GUARD },
    { t: 0.34, p: pose({ spine: [D(-4), D(-40), 0], chest: [D(-2), D(-24), 0], shoulderR: [D(-132), D(24), D(-30)], elbowR: [D(-60), 0, 0], wristR: [D(-20), 0, D(-10)], shoulderL: [D(-30), D(-10), D(34)], elbowL: [D(-70), 0, 0], hipL: [D(-10), 0, D(5)], kneeL: [D(24), 0, 0] }) },
    { t: 0.52, p: pose({ spine: [D(14), D(46), 0], chest: [D(6), D(30), 0], shoulderR: [D(-64), D(-6), D(30)], elbowR: [D(-20), 0, 0], wristR: [D(16), 0, D(24)], shoulderL: [D(-48), D(-10), D(28)], elbowL: [D(-96), 0, 0], hipL: [D(-22), 0, D(5)], kneeL: [D(30), 0, 0], hipR: [D(18), 0, D(-5)], kneeR: [D(8), 0, 0] }) },
    { t: 0.72, p: pose({ spine: [D(10), D(40), 0], chest: [D(4), D(26), 0], shoulderR: [D(-58), D(-6), D(34)], elbowR: [D(-28), 0, 0], wristR: [D(16), 0, D(24)] }) },
    { t: 1, p: GUARD },
  ],
  enemyHeavy: [
    { t: 0, p: GUARD },
    { t: 0.38, p: pose({ spine: [D(-10), D(-30), 0], shoulderR: [D(-146), D(30), D(-44)], elbowR: [D(-72), 0, 0], shoulderL: [D(-40), D(-16), D(40)], elbowL: [D(-90), 0, 0] }) },
    { t: 0.58, p: pose({ spine: [D(22), D(38), 0], chest: [D(8), D(24), 0], shoulderR: [D(-58), D(-10), D(36)], elbowR: [D(-12), 0, 0], wristR: [D(20), 0, D(26)], hipL: [D(-26), 0, D(5)], kneeL: [D(34), 0, 0], hipR: [D(20), 0, D(-5)], kneeR: [D(6), 0, 0] }) },
    { t: 0.76, p: pose({ spine: [D(18), D(34), 0], shoulderR: [D(-54), D(-10), D(38)], elbowR: [D(-22), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  block: [
    { t: 0, p: GUARD },
    { t: 0.18, p: pose({ spine: [D(-6), 0, 0], chest: [D(-4), 0, 0], shoulderL: [D(-72), D(-16), D(40)], elbowL: [D(-118), 0, 0], wristL: [D(-14), 0, D(-18)], shoulderR: [D(-74), D(16), D(-40)], elbowR: [D(-116), 0, 0], wristR: [D(-14), 0, D(18)], hipL: [D(-10), 0, D(5)], kneeL: [D(24), 0, 0], hipR: [D(10), 0, D(-5)], kneeR: [D(20), 0, 0] }) },
    { t: 1, p: pose({ spine: [D(-6), 0, 0], chest: [D(-4), 0, 0], shoulderL: [D(-72), D(-16), D(40)], elbowL: [D(-118), 0, 0], wristL: [D(-14), 0, D(-18)], shoulderR: [D(-74), D(16), D(-40)], elbowR: [D(-116), 0, 0], wristR: [D(-14), 0, D(18)], hipL: [D(-10), 0, D(5)], kneeL: [D(24), 0, 0], hipR: [D(10), 0, D(-5)], kneeR: [D(20), 0, 0] }) },
  ],
  dodge: [
    { t: 0, p: GUARD },
    { t: 0.25, p: pose({ spine: [D(26), 0, D(-8)], chest: [D(12), 0, 0], hips: [0, 0, D(6)], shoulderL: [D(-52), D(-14), D(34)], elbowL: [D(-92), 0, 0], shoulderR: [D(-56), D(14), D(-34)], elbowR: [D(-90), 0, 0], hipL: [D(-38), 0, D(5)], kneeL: [D(52), 0, 0], hipR: [D(28), 0, D(-5)], kneeR: [D(44), 0, 0] }) },
    { t: 0.6, p: pose({ spine: [D(20), 0, D(-4)], shoulderL: [D(-50), D(-14), D(34)], elbowL: [D(-88), 0, 0], shoulderR: [D(-54), D(14), D(-34)], elbowR: [D(-86), 0, 0], hipL: [D(-28), 0, D(5)], kneeL: [D(40), 0, 0], hipR: [D(22), 0, D(-5)], kneeR: [D(34), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  hit: [
    { t: 0, p: GUARD },
    { t: 0.2, p: pose({ spine: [D(-18), D(-10), D(4)], chest: [D(-8), 0, 0], head: [D(-22), 0, D(-8)], shoulderL: [D(-30), D(-18), D(40)], elbowL: [D(-58), 0, 0], shoulderR: [D(-26), D(18), D(-44)], elbowR: [D(-52), 0, 0], hipL: [D(6), 0, D(5)], kneeL: [D(22), 0, 0], hipR: [D(-8), 0, D(-5)], kneeR: [D(26), 0, 0] }) },
    { t: 0.5, p: pose({ spine: [D(-8), D(-4), 0], head: [D(-10), 0, D(-4)], shoulderL: [D(-40), D(-14), D(34)], elbowL: [D(-72), 0, 0], shoulderR: [D(-36), D(14), D(-38)], elbowR: [D(-68), 0, 0] }) },
    { t: 1, p: GUARD },
  ],
  victory: [
    { t: 0, p: GUARD },
    { t: 0.35, p: pose({ spine: [D(-8), 0, 0], shoulderL: [D(-168), D(-10), D(10)], elbowL: [D(-24), 0, 0], shoulderR: [D(-168), D(10), D(-10)], elbowR: [D(-24), 0, 0], head: [D(-8), 0, 0] }) },
    { t: 1, p: pose({ spine: [D(-8), 0, 0], shoulderL: [D(-168), D(-10), D(10)], elbowL: [D(-24), 0, 0], shoulderR: [D(-168), D(10), D(-10)], elbowR: [D(-24), 0, 0], head: [D(-8), 0, 0] }) },
  ],
};

const POSE_KEYS = Object.keys(GUARD);

function lerpPose(a, b, t) {
  const out = {};
  for (const k of POSE_KEYS) {
    const av = a[k] || [0, 0, 0], bv = b[k] || [0, 0, 0];
    out[k] = [av[0] + (bv[0] - av[0]) * t, av[1] + (bv[1] - av[1]) * t, av[2] + (bv[2] - av[2]) * t];
  }
  return out;
}

function sampleKeys(keys, t) {
  t = clamp(t, 0, 1);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const span = Math.max(0.0001, b.t - a.t);
      const f = (t - a.t) / span;
      const e = f * f * (3 - 2 * f);
      return lerpPose(a.p, b.p, e);
    }
  }
  return keys[keys.length - 1].p;
}

/* ============================================================
   Materials & palette
   ============================================================ */
const PALETTES = {
  lin: {
    skin: 0xc68b68, hair: 0x120e0d, top: 0x1b1c1f, top2: 0x101113, pants: 0x191a1d,
    shoes: 0x0c0c0d, accent: 0xb3242a, wrap: 0xd6c9b2, sole: 0x0a0a0a,
  },
  kenta: {
    skin: 0xc08a64, hair: 0x0e0c0b, top: 0xd9d2c2, top2: 0xc9c1af, pants: 0x232426,
    shoes: 0x121212, accent: 0xb3242a, wrap: 0xd8cdb6, sole: 0x0b0b0b,
  },
  thug: {
    skin: 0x9a6849, hair: 0x0d0b0a, top: 0x3c4146, top2: 0x2a2d31, pants: 0x2b2f3a,
    shoes: 0x171718, accent: 0x8f2328, wrap: 0xb5a58e, sole: 0x0b0b0b,
  },
  machete: {
    skin: 0xb07a56, hair: 0x0b0a09, top: 0x26292b, top2: 0x1b1d1f, pants: 0x252a30,
    shoes: 0x131313, accent: 0xa1282c, wrap: 0xb7a891, sole: 0x0a0a0a,
  },
  bruiser: {
    skin: 0x8d5d40, hair: 0x0a0908, top: 0x4a4440, top2: 0x35312e, pants: 0x2c2f34,
    shoes: 0x141414, accent: 0x9c2027, wrap: 0xa99882, sole: 0x0a0a0a,
  },
  enforcer: {
    skin: 0xa87350, hair: 0x0b0a09, top: 0x1d1f21, top2: 0x141516, pants: 0x1f2226,
    shoes: 0x0e0e0f, accent: 0xc22a2e, wrap: 0xc0ae93, sole: 0x090909,
  },
};

const hairTexCache = new Map();
function makeHairTexture(color) {
  if (hairTexCache.has(color)) return hairTexCache.get(color);
  const S = 192;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const base = '#' + color.toString(16).padStart(6, '0');
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);

  // broad tonal patches keep the mass from reading as one flat colour
  for (let i = 0; i < 28; i++) {
    const x = Math.random() * S;
    const y = Math.random() * S;
    const r = 18 + Math.random() * 58;
    const light = Math.random() < 0.45;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, light ? 'rgba(120,92,70,.09)' : 'rgba(0,0,0,.10)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    for (const ox of [-S, 0, S]) {
      g.save();
      g.translate(ox, 0);
      g.fillRect(x - r, y - r, r * 2, r * 2);
      g.restore();
    }
  }

  // fine strands: draw each one three times so the texture tiles around the head
  for (let i = 0; i < 520; i++) {
    const x = Math.random() * S;
    const drift = (Math.random() - 0.5) * 24;
    const light = Math.random() < 0.4;
    g.strokeStyle = light ? 'rgba(180,145,112,.028)' : 'rgba(0,0,0,.055)';
    g.lineWidth = 0.4 + Math.random() * 1.1;
    for (const ox of [-S, 0, S]) {
      g.beginPath();
      g.moveTo(x + ox, -6);
      g.quadraticCurveTo(x + ox + drift, S * 0.45, x + ox + drift * 1.6, S + 6);
      g.stroke();
    }
  }

  // a little directional sheen along the crown
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * S;
    g.strokeStyle = 'rgba(255,232,200,.04)';
    g.lineWidth = 0.6 + Math.random() * 1.4;
    for (const ox of [-S, 0, S]) {
      g.beginPath();
      g.moveTo(x + ox, Math.random() * S * 0.3);
      g.quadraticCurveTo(x + ox + 10, S * 0.5, x + ox + 3, S);
      g.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.0, 2.0);
  hairTexCache.set(color, tex);
  return tex;
}

function makeMaterials(pal) {
  const mk = (color, opts = {}) => new THREE.MeshLambertMaterial({ color, ...opts });
  const skin = new THREE.MeshPhongMaterial({ color: pal.skin, shininess: 10, specular: 0x2a1a10, emissive: 0x0a0605 });
  const nose = new THREE.MeshPhongMaterial({
    color: new THREE.Color(pal.skin).multiplyScalar(0.9),
    shininess: 2, specular: 0x1a1008, emissive: 0x080403,
  });
  const skinDark = new THREE.MeshPhongMaterial({
    color: new THREE.Color(pal.skin).multiplyScalar(0.7),
    shininess: 18, specular: 0x2a1a10, emissive: 0x060302,
  });
  const lip = new THREE.MeshPhongMaterial({
    color: new THREE.Color(pal.skin).multiplyScalar(0.58).lerp(new THREE.Color(0x8a3c3c), 0.32),
    shininess: 34, specular: 0x5a2a2a, emissive: 0x050202,
  });
  return {
    skin, skinDark, lip, nose,
    hair: new THREE.MeshPhongMaterial({ color: pal.hair, shininess: 8, specular: 0x120e0a, emissive: 0x030202 }),
    hairShell: new THREE.MeshPhongMaterial({
      map: makeHairTexture(pal.hair), shininess: 5, specular: 0x0c0907, emissive: 0x020202,
    }),
    top: mk(pal.top, { emissive: 0x050505 }),
    top2: mk(pal.top2, { emissive: 0x040404 }),
    pants: mk(pal.pants, { emissive: 0x040404 }),
    shoes: new THREE.MeshPhongMaterial({ color: pal.shoes, shininess: 30, specular: 0x2a2a2a, emissive: 0x030303 }),
    accent: mk(pal.accent, { emissive: 0x070202 }),
    wrap: mk(pal.wrap),
    sole: mk(pal.sole),
    metal: new THREE.MeshPhongMaterial({ color: 0xb9bec2, shininess: 110, specular: 0xffffff, emissive: 0x000000 }),
    metalDark: new THREE.MeshPhongMaterial({ color: 0x54595c, shininess: 80, specular: 0x9a9a9a }),
    blade: new THREE.MeshPhongMaterial({ color: 0xc3c9cc, shininess: 140, specular: 0xffffff, emissive: 0x000000 }),
    shadow: new THREE.MeshBasicMaterial({ color: 0x160b06, transparent: true, opacity: 0.4, depthWrite: false }),
  };
}

/* ============================================================
   Face
   ============================================================ */
const faceTexCache = new Map();

function makeFaceTexture(pal, opts) {
  const key = `${pal.skin}-${opts.beard ? 1 : 0}-${opts.mask ? 1 : 0}-${opts.hair}`;
  if (faceTexCache.has(key)) return faceTexCache.get(key);
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const W = S, H = S;

  const soft = (x, y, r, color) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, color);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const ellipse = (x, y, rx, ry, fill, rot = 0) => {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    g.fillStyle = fill; g.fill(); g.restore();
  };

  // soft planes of the face
  soft(W * 0.5, H * 0.37, W * 0.12, 'rgba(255,240,220,.07)');
  soft(W * 0.22, H * 0.64, W * 0.18, 'rgba(84,42,26,.06)');
  soft(W * 0.78, H * 0.64, W * 0.18, 'rgba(84,42,26,.06)');
  soft(W * 0.29, H * 0.52, W * 0.12, 'rgba(48,24,14,.08)');
  soft(W * 0.71, H * 0.52, W * 0.12, 'rgba(48,24,14,.08)');
  soft(W * 0.24, H * 0.67, W * 0.085, 'rgba(150,70,50,.07)');
  soft(W * 0.76, H * 0.67, W * 0.085, 'rgba(150,70,50,.07)');
  soft(W * 0.15, H * 0.78, W * 0.07, 'rgba(60,28,16,.07)');
  soft(W * 0.85, H * 0.78, W * 0.07, 'rgba(60,28,16,.07)');

  const eye = (x, y, w, h, tilt) => {
    g.save();
    g.translate(x, y);
    g.rotate(tilt);
    g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(236,230,218,.97)'; g.fill();
    const ir = w * 0.46;
    const grd = g.createRadialGradient(0, 0, ir * 0.12, 0, 0, ir);
    grd.addColorStop(0, '#7a5638'); grd.addColorStop(0.65, '#3a2418'); grd.addColorStop(1, '#1a100a');
    g.beginPath(); g.arc(0, 0, ir, 0, Math.PI * 2); g.fillStyle = grd; g.fill();
    g.beginPath(); g.arc(0, 0, ir * 0.4, 0, Math.PI * 2); g.fillStyle = '#080504'; g.fill();
    g.beginPath(); g.arc(-ir * 0.3, -ir * 0.3, ir * 0.16, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
    // upper lid and lower lid
    g.beginPath(); g.ellipse(0, -h * 0.12, w * 1.01, h * 0.72, 0, Math.PI, Math.PI * 2);
    g.strokeStyle = 'rgba(38,20,13,.72)'; g.lineWidth = 2.8; g.stroke();
    g.beginPath(); g.ellipse(0, h * 0.16, w * 0.98, h * 0.66, 0, 0, Math.PI);
    g.strokeStyle = 'rgba(38,20,13,.3)'; g.lineWidth = 1.4; g.stroke();
    // crease above the lid
    g.beginPath(); g.ellipse(0, -h * 0.95, w * 0.92, h * 0.75, 0, Math.PI * 1.05, Math.PI * 1.95);
    g.strokeStyle = 'rgba(56,28,18,.22)'; g.lineWidth = 1.6; g.stroke();
    g.restore();
  };
  eye(W * 0.29, H * 0.50, W * 0.062, H * 0.023, -0.07);
  eye(W * 0.71, H * 0.50, W * 0.062, H * 0.023, 0.07);

  const brow = (x, y, flip) => {
    g.save(); g.translate(x, y); g.scale(flip, 1);
    g.beginPath(); g.moveTo(-W * 0.062, 0);
    g.quadraticCurveTo(0, -H * 0.026, W * 0.070, H * 0.018);
    g.quadraticCurveTo(0, -H * 0.006, -W * 0.062, 0);
    g.fillStyle = 'rgba(20,13,10,.9)'; g.fill(); g.restore();
  };
  brow(W * 0.29, H * 0.425, 1);
  brow(W * 0.71, H * 0.425, -1);

  // nose: bridge highlight, side shadow, tip and nostrils
  const ng = g.createLinearGradient(0, H * 0.42, 0, H * 0.70);
  ng.addColorStop(0, 'rgba(255,240,220,0)');
  ng.addColorStop(0.5, 'rgba(255,236,214,.13)');
  ng.addColorStop(1, 'rgba(255,236,214,0)');
  g.fillStyle = ng; g.fillRect(W * 0.465, H * 0.42, W * 0.07, H * 0.28);
  soft(W * 0.57, H * 0.60, W * 0.075, 'rgba(66,32,18,.12)');
  soft(W * 0.5, H * 0.645, W * 0.06, 'rgba(255,226,200,.10)');
  soft(W * 0.5, H * 0.69, W * 0.055, 'rgba(44,21,13,.16)');

  // lips
  g.save();
  g.beginPath();
  g.moveTo(W * 0.365, H * 0.754);
  g.quadraticCurveTo(W * 0.44, H * 0.736, W * 0.5, H * 0.750);
  g.quadraticCurveTo(W * 0.56, H * 0.736, W * 0.635, H * 0.754);
  g.quadraticCurveTo(W * 0.56, H * 0.780, W * 0.5, H * 0.772);
  g.quadraticCurveTo(W * 0.44, H * 0.780, W * 0.365, H * 0.754);
  g.fillStyle = 'rgba(118,56,52,.84)'; g.fill();
  g.beginPath();
  g.moveTo(W * 0.373, H * 0.757);
  g.quadraticCurveTo(W * 0.5, H * 0.826, W * 0.627, H * 0.757);
  g.quadraticCurveTo(W * 0.5, H * 0.797, W * 0.373, H * 0.757);
  g.fillStyle = 'rgba(150,80,70,.58)'; g.fill();
  g.beginPath();
  g.moveTo(W * 0.373, H * 0.757);
  g.quadraticCurveTo(W * 0.5, H * 0.776, W * 0.627, H * 0.757);
  g.strokeStyle = 'rgba(38,17,13,.82)'; g.lineWidth = 2; g.stroke();
  g.restore();
  // philtrum + chin crease
  soft(W * 0.5, H * 0.712, W * 0.018, 'rgba(70,34,20,.06)');
  soft(W * 0.5, H * 0.805, W * 0.03, 'rgba(70,34,20,.06)');

  // jaw + chin shadow
  soft(W * 0.5, H * 0.885, W * 0.1, 'rgba(78,38,24,.08)');
  if (opts.beard) {
    g.save();
    g.globalAlpha = 0.16; g.fillStyle = '#24160f';
    g.beginPath(); g.ellipse(W * 0.5, H * 0.83, W * 0.2, H * 0.13, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  if (opts.scar) {
    g.save();
    g.strokeStyle = 'rgba(110,42,36,.55)'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(W * 0.71, H * 0.42); g.lineTo(W * 0.77, H * 0.55); g.stroke();
    g.restore();
  }

  // fine skin mottling keeps the decal from looking airbrushed
  g.save();
  g.beginPath(); g.ellipse(W * 0.5, H * 0.56, W * 0.4, H * 0.42, 0, 0, TAU); g.clip();
  for (let i = 0; i < 1600; i++) {
    const a = 0.012 + Math.random() * 0.03;
    g.fillStyle = Math.random() < 0.5 ? `rgba(96,52,34,${a})` : `rgba(255,238,218,${a})`;
    g.fillRect(Math.random() * W, Math.random() * H, 1, 1);
  }
  g.restore();

  // fade the decal into the cheeks at the sides
  g.globalCompositeOperation = 'destination-out';
  const leftFade = g.createLinearGradient(0, 0, W * 0.06, 0);
  leftFade.addColorStop(0, 'rgba(0,0,0,1)');
  leftFade.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = leftFade;
  g.fillRect(0, 0, W * 0.06, H);
  const rightFade = g.createLinearGradient(W, 0, W * 0.94, 0);
  rightFade.addColorStop(0, 'rgba(0,0,0,1)');
  rightFade.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rightFade;
  g.fillRect(W * 0.94, 0, W * 0.06, H);
  const bottomFade = g.createLinearGradient(0, H, 0, H * 0.94);
  bottomFade.addColorStop(0, 'rgba(0,0,0,1)');
  bottomFade.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = bottomFade;
  g.fillRect(0, H * 0.94, W, H * 0.06);
  g.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  faceTexCache.set(key, tex);
  return tex;
}

function makeFacePatch(pal, opts) {
  const geo = new THREE.PlaneGeometry(1, 1, 18, 18);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2;
    const y = pos.getY(i) * 0.185 + 0.0175;
    const ny = (y - HEAD_CY) / HEAD_RY;
    const { w, d } = headProfile(ny);
    const r = Math.sqrt(Math.max(0.03, 1 - ny * ny));
    const cos = u * 0.94;
    pos.setXYZ(
      i,
      u * HEAD_RX * w * r * 0.94,
      y,
      HEAD_RZ * d * r * Math.sqrt(Math.max(0.004, 1 - cos * cos)) + 0.0028,
    );
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshPhongMaterial({
    map: makeFaceTexture(pal, opts), transparent: true, depthWrite: false,
    shininess: 8, specular: 0x1a1008, emissive: 0x0a0605,
    polygonOffset: true, polygonOffsetFactor: -2,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 1;
  return mesh;
}

function buildHead(parent, mats, opts, pal) {
  const head = new THREE.Group();
  parent.add(head);

  addMesh(head, headGeo(), mats.skin, 0, HEAD_CY, 0, HEAD_RX, HEAD_RY, HEAD_RZ);
  addMesh(head, sphereGeo(), mats.skin, 0.079, 0.006, -0.012, 0.004, 0.014, 0.009, 0, -0.2, 0.06); // ears
  addMesh(head, sphereGeo(), mats.skin, -0.079, 0.006, -0.012, 0.004, 0.014, 0.009, 0, 0.2, -0.06);

  // a curved face decal carries the eyes, brows, nose and mouth;
  // the small bridge and tip keep the profile readable from the side.
  head.add(makeFacePatch(pal, opts));
  addMesh(head, noseGeo(), mats.nose, 0, 0.008, 0.0875, 0.0085, 0.0065, 0.008);
  // inner ear
  addMesh(head, sphereGeo(), mats.skinDark, 0.081, 0.005, -0.009, 0.0022, 0.0075, 0.005, 0, -0.2, 0.06);
  addMesh(head, sphereGeo(), mats.skinDark, -0.081, 0.005, -0.009, 0.0022, 0.0075, 0.005, 0, 0.2, -0.06);

  if (opts.beard) {
    addMesh(head, sphereGeo(), mats.hair, 0, -0.081, 0.02, 0.05, 0.022, 0.04);
  }

  // hair styles
  const hairMat = mats.hairShell;
  const pulled = opts.hair === 'ponytail' || opts.hair === 'bun';
  if (opts.hair === 'ponytail' || opts.hair === 'bun' || opts.hair === 'short' || opts.hair === 'bandana' || opts.hair === 'hood') {
    addMesh(head, hairShellGeo(pulled), hairMat, 0, 0, 0);
    // gathered hair at the back of the skull
    addMesh(head, sphereGeo(), hairMat, 0, pulled ? 0.012 : -0.012, pulled ? -0.062 : -0.052,
      pulled ? 0.06 : 0.075, pulled ? 0.055 : 0.072, pulled ? 0.032 : 0.042);
  }
  if (!pulled && opts.hair !== 'bald' && opts.hair !== 'hood') {
    // a short temple taper softens the hairline beside the ear
    addMesh(head, sphereGeo(), hairMat, 0.073, 0.035, 0.016, 0.009, 0.016, 0.012);
    addMesh(head, sphereGeo(), hairMat, -0.073, 0.035, 0.016, 0.009, 0.016, 0.012);
  }
  if (opts.hair === 'ponytail') {
    const tail = new THREE.Group();
    tail.position.set(0, 0.0, -0.09);
    head.add(tail);
    addMesh(tail, cylGeo(0.026, 0.026, 0.016, 8), mats.accent, 0, -0.004, -0.018, 1, 1, 1, 0.35, 0, 0);
    addMesh(tail, capsuleGeo(0.019, 0.065), mats.hair, 0, -0.03, -0.02, 1, 1, 1, 0.35, 0, 0);
    const tail2 = new THREE.Group();
    tail2.position.set(0, -0.08, -0.035);
    tail.add(tail2);
    addMesh(tail2, capsuleGeo(0.014, 0.09), mats.hair, 0, -0.055, -0.008, 1, 1, 1, 0.18, 0, 0);
    opts._ponytail = tail2;
  }
  if (opts.hair === 'bun') {
    addMesh(head, sphereGeo(), mats.hair, 0, 0.09, -0.075, 0.045, 0.045, 0.045);
  }
  if (opts.hair === 'bandana') {
    addMesh(head, cylGeo(0.088, 0.088, 0.034, 16), mats.accent, 0, 0.048, -0.004, 1, 1, 1, 0.08, 0, 0);
    addMesh(head, boxGeo(), mats.accent, 0, 0.02, -0.095, 0.028, 0.085, 0.011, 0.3, 0, 0.15);
  }
  if (opts.mask) {
    addMesh(head, boxGeo(), mats.top2, 0, -0.045, 0.077, 0.115, 0.065, 0.03, 0, 0, 0);
  }
  if (opts.headband) {
    addMesh(head, cylGeo(0.087, 0.087, 0.03, 16), mats.accent, 0, 0.048, 0, 1, 1, 1, 0.1, 0, 0);
    addMesh(head, boxGeo(), mats.accent, 0.008, 0.02, -0.097, 0.026, 0.09, 0.009, 0.4, 0, 0.2);
  }
  if (opts.hood) {
    addMesh(head, new THREE.SphereGeometry(1, 22, 16, Math.PI * 0.18, Math.PI * 1.64, 0, Math.PI * 0.78), mats.top2,
      0, 0.025, -0.012, 0.108, 0.128, 0.112);
  }
  return head;
}

/* ============================================================
   Fighter model
   ============================================================ */
export class FighterModel {
  constructor(options = {}) {
    this.opts = options;
    const pal = PALETTES[options.palette] || PALETTES.thug;
    this.mats = makeMaterials(pal);
    this.flashMats = Object.values(this.mats);
    this.flash = 0;
    this.disposed = false;
    this.glbVisual = null;
    this.time = Math.random() * 10;
    this.stepPhase = 0;
    this.lookYaw = 0;
    this.lookPitch = 0;

    const root = new THREE.Group();
    this.root = root;
    const body = new THREE.Group();
    this.body = body;
    root.add(body);

    const hips = new THREE.Group();
    hips.position.y = 0.85;
    body.add(hips);
    this.hips = hips;

    addMesh(hips, pelvisGeo, this.mats.pants, 0, 0, 0);

    const spine = new THREE.Group();
    spine.position.y = 0.03;
    hips.add(spine);
    this.spine = spine;

    const chest = new THREE.Group();
    chest.position.y = 0.30;
    spine.add(chest);
    this.chest = chest;

    // torso + clothing shell
    addMesh(chest, torsoGeo, this.mats.skin, 0, 0, 0);
    const shell = addMesh(chest, torsoGeo, this.mats.top, 0, 0, 0);
    shell.scale.set(1.035, 1.004, 1.045);
    // collarbone / upper chest detail
    addMesh(chest, sphereGeo(), this.mats.top, 0.075, 0.19, 0.075, 0.08, 0.035, 0.03);
    addMesh(chest, sphereGeo(), this.mats.top, -0.075, 0.19, 0.075, 0.08, 0.035, 0.03);

    // outfit details
    if (options.outfit === 'gi') {
      addMesh(chest, boxGeo(), this.mats.top2, 0.05, 0.13, 0.132, 0.042, 0.27, 0.012, 0, 0, -0.42);
      addMesh(chest, boxGeo(), this.mats.top2, -0.05, 0.13, 0.132, 0.042, 0.27, 0.012, 0, 0, 0.42);
      addMesh(chest, boxGeo(), this.mats.top, 0, 0.02, 0.14, 0.17, 0.05, 0.014);
      // black belt
      addMesh(hips, cylGeo(0.153, 0.16, 0.07, 12), this.mats.hair, 0, 0.03, 0, 1, 1, 0.74);
      addMesh(hips, boxGeo(), this.mats.hair, 0, 0.0, 0.115, 0.1, 0.032, 0.028, 0, 0, 0.1);
      addMesh(hips, boxGeo(), this.mats.hair, 0.02, -0.09, 0.11, 0.03, 0.14, 0.018, 0.1, 0, 0.15);
      addMesh(hips, boxGeo(), this.mats.hair, -0.025, -0.08, 0.105, 0.026, 0.12, 0.016, 0.05, 0, -0.2);
      addMesh(hips, boxGeo(), this.mats.accent, 0.015, -0.01, 0.13, 0.03, 0.05, 0.01, 0, 0, 0.2);
    } else if (options.outfit === 'wingchun') {
      // mandarin collar hugging the base of the neck
      addMesh(chest, cylGeo(0.044, 0.054, 0.062, 20), this.mats.top2, 0, 0.252, -0.004, 1, 1, 0.9);
      addMesh(chest, boxGeo(), this.mats.accent, 0.03, 0.232, 0.126, 0.012, 0.075, 0.01, 0, 0, -0.5);
      addMesh(chest, boxGeo(), this.mats.accent, -0.03, 0.232, 0.126, 0.012, 0.075, 0.01, 0, 0, 0.5);
      addMesh(chest, boxGeo(), this.mats.accent, 0.064, 0.14, 0.134, 0.012, 0.24, 0.012, 0, 0, -0.38);
      addMesh(chest, boxGeo(), this.mats.accent, -0.064, 0.14, 0.134, 0.012, 0.24, 0.012, 0, 0, 0.38);
      addMesh(hips, cylGeo(0.15, 0.157, 0.058, 12), this.mats.accent, 0, 0.02, 0, 1, 1, 0.74);
      addMesh(hips, roundBoxGeo(0.02, 0.18, 0.012, 0.006), this.mats.accent, 0.1, -0.1, 0.083, 1, 1, 1, 0.1, 0.3, 0.18);
      addMesh(hips, roundBoxGeo(0.017, 0.09, 0.01, 0.005), this.mats.accent, 0.11, -0.21, 0.072, 1, 1, 1, 0.15, 0.3, 0.25);
    } else if (options.outfit === 'hoodie') {
      // kangaroo pocket + drawstrings
      addMesh(chest, boxGeo(), this.mats.top2, 0, -0.15, 0.118, 0.22, 0.12, 0.02);
      addMesh(chest, boxGeo(), this.mats.wrap, 0.03, 0.12, 0.136, 0.007, 0.14, 0.007, 0.1, 0, 0.1);
      addMesh(chest, boxGeo(), this.mats.wrap, -0.03, 0.12, 0.136, 0.007, 0.14, 0.007, 0.1, 0, -0.1);
    } else if (options.outfit === 'tank') {
      addMesh(chest, boxGeo(), this.mats.skin, 0, 0.15, 0.122, 0.075, 0.16, 0.02);
      addMesh(chest, sphereGeo(), this.mats.skin, 0.078, 0.2, 0.062, 0.062, 0.032, 0.038);
      addMesh(chest, sphereGeo(), this.mats.skin, -0.078, 0.2, 0.062, 0.062, 0.032, 0.038);
    }

    // anatomy accents: shoulder slope, collarbones and abdominal plane
    const bare = options.outfit === 'tank';
    const bodyMat = bare ? this.mats.skin : this.mats.top;
    addMesh(chest, sphereGeo(), bodyMat, 0.066, 0.246, -0.012, 0.078, 0.038, 0.052);
    addMesh(chest, sphereGeo(), bodyMat, -0.066, 0.246, -0.012, 0.078, 0.038, 0.052);
    if (bare) {
      addMesh(chest, capsuleGeo(0.0085, 0.085), this.mats.skinDark, 0.052, 0.204, 0.106, 1, 1, 1, 0, 0, Math.PI / 2);
      addMesh(chest, capsuleGeo(0.0085, 0.085), this.mats.skinDark, -0.052, 0.204, 0.106, 1, 1, 1, 0, 0, Math.PI / 2);
      for (let i = 0; i < 3; i++) {
        const y = -0.055 - i * 0.048;
        addMesh(chest, sphereGeo(), this.mats.skin, 0.032, y, 0.113, 0.034, 0.021, 0.018);
        addMesh(chest, sphereGeo(), this.mats.skin, -0.032, y, 0.113, 0.034, 0.021, 0.018);
      }
      addMesh(chest, sphereGeo(), this.mats.skinDark, 0, -0.02, 0.118, 0.012, 0.09, 0.012);
    }

    // neck + head
    const neck = new THREE.Group();
    neck.position.y = 0.278;
    chest.add(neck);
    this.neck = neck;
    addMesh(neck, cylGeo(0.036, 0.045, 0.085, 10), this.mats.skin, 0, 0.02, 0);
    const head = buildHead(neck, this.mats, options, pal);
    head.position.y = 0.105;
    this.head = head;
    this.ponytail = options._ponytail || null;

    // arms
    const shoulderGeo = sphereGeo();
    const armL = this.buildArm(1);
    const armR = this.buildArm(-1);
    this.shoulderL = armL.shoulder; this.elbowL = armL.elbow; this.wristL = armL.wrist;
    this.shoulderR = armR.shoulder; this.elbowR = armR.elbow; this.wristR = armR.wrist;
    this.handL = armL.hand; this.handR = armR.hand;

    // legs
    this.hipL = this.buildLeg(1); this.hipR = this.buildLeg(-1);
    this.kneeL = this.hipL.userData.knee; this.ankleL = this.hipL.userData.ankle;
    this.kneeR = this.hipR.userData.knee; this.ankleR = this.hipR.userData.ankle;

    // weapon
    if (options.weapon === 'machete') this.buildMachete(armR.hand);

    // ground shadow
    const shadowTex = makeShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.4, depthWrite: false, color: 0x000000 });
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), shadowMat);
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.012;
    this.shadow.renderOrder = 1;
    root.add(this.shadow);

    this.joints = {
      hips, spine, chest, neck, head,
      shoulderL: armL.shoulder, elbowL: armL.elbow, wristL: armL.wrist,
      shoulderR: armR.shoulder, elbowR: armR.elbow, wristR: armR.wrist,
      hipL: this.hipL, kneeL: this.kneeL, ankleL: this.ankleL,
      hipR: this.hipR, kneeR: this.kneeR, ankleR: this.ankleR,
    };
    // initial rotations
    for (const [name, joint] of Object.entries(this.joints)) {
      const p = GUARD[name] || [0, 0, 0];
      joint.rotation.set(p[0], p[1], p[2]);
    }
    this.curPose = { ...GUARD };
    this.baseY = 0.84;

    if (options.scale) root.scale.setScalar(options.scale);
    if (options.visual) attachCharacterVisual(this, options.visual);
  }

  buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(0.178 * side, 0.228, 0);
    this.chest.add(shoulder);
    addMesh(shoulder, sphereGeo(), this.mats.top, 0, -0.004, 0, 0.048, 0.045, 0.047); // deltoid / sleeve cap
    addMesh(shoulder, capsuleGeo(0.05, 0.17), this.mats.skin, 0, -0.145, 0);
    addMesh(shoulder, sphereGeo(), this.mats.skin, 0, -0.155, 0.022, 0.043, 0.065, 0.039); // bicep
    if (this.opts.outfit === 'gi') {
      addMesh(shoulder, capsuleGeo(0.056, 0.18), this.mats.top, 0, -0.145, 0);
      addMesh(shoulder, cylGeo(0.056, 0.052, 0.035, 8), this.mats.top2, 0, -0.272, 0);
    }
    const elbow = new THREE.Group();
    elbow.position.y = -0.285;
    shoulder.add(elbow);
    addMesh(elbow, sphereGeo(), this.mats.skin, 0, 0, 0, 0.048, 0.052, 0.048);
    addMesh(elbow, sphereGeo(), this.mats.skin, 0, -0.004, -0.032, 0.02, 0.032, 0.016); // ulna
    addMesh(elbow, capsuleGeo(0.043, 0.17), this.mats.skin, 0, -0.125, 0);
    addMesh(elbow, sphereGeo(), this.mats.skin, 0, -0.055, 0.018, 0.042, 0.055, 0.037);
    if (this.opts.outfit === 'wingchun' || this.opts.outfit === 'gi') {
      addMesh(elbow, cylGeo(0.048, 0.045, 0.115, 8), this.mats.wrap, 0, -0.2, 0);
      addMesh(elbow, boxGeo(), this.mats.top2, 0, -0.085, 0.028, 0.088, 0.01, 0.028, 0.25, 0, 0);
    }
    const wrist = new THREE.Group();
    wrist.position.y = -0.26;
    elbow.add(wrist);
    addMesh(wrist, sphereGeo(), this.mats.skin, 0, 0, 0, 0.034, 0.03, 0.034);
    // fist
    const fist = new THREE.Group();
    wrist.add(fist);
    addMesh(fist, roundBoxGeo(0.066, 0.072, 0.056, 0.02), this.mats.skin, 0, -0.045, 0.002);
    addMesh(fist, roundBoxGeo(0.065, 0.036, 0.052, 0.014), this.mats.skin, 0, -0.08, 0.006);
    addMesh(fist, sphereGeo(), this.mats.skin, 0, -0.073, 0.028, 0.062, 0.02, 0.025); // knuckles
    for (let i = -1; i <= 1; i++) {
      addMesh(fist, boxGeo(), this.mats.skinDark, i * 0.017, -0.088, 0.03, 0.0035, 0.03, 0.008);
    }
    addMesh(fist, capsuleGeo(0.015, 0.026), this.mats.skin, 0.0, -0.056, 0.032, 1, 1, 1, 0, 0, 0.9);
    return { shoulder, elbow, wrist, hand: fist };
  }

  buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(0.098 * side, -0.025, 0);
    this.hips.add(hip);
    addMesh(hip, capsuleGeo(0.08, 0.21), this.mats.pants, 0, -0.19, 0);
    addMesh(hip, sphereGeo(), this.mats.pants, 0, -0.19, 0.018, 0.068, 0.11, 0.058);
    addMesh(hip, boxGeo(), this.mats.pants, 0, -0.04, 0.055, 0.125, 0.012, 0.04, 0.1, 0, 0);
    const knee = new THREE.Group();
    knee.position.y = -0.39;
    hip.add(knee);
    addMesh(knee, sphereGeo(), this.mats.pants, 0, 0, 0, 0.067, 0.064, 0.067);
    addMesh(knee, boxGeo(), this.mats.pants, 0, -0.018, 0.052, 0.1, 0.012, 0.032, 0.18, 0, 0);
    addMesh(knee, capsuleGeo(0.055, 0.21), this.mats.pants, 0, -0.16, 0);
    addMesh(knee, sphereGeo(), this.mats.pants, 0, -0.09, -0.024, 0.05, 0.085, 0.042);
    const ankle = new THREE.Group();
    ankle.position.y = -0.35;
    knee.add(ankle);
    addMesh(ankle, roundBoxGeo(0.1, 0.072, 0.24, 0.03), this.mats.shoes, 0, -0.043, 0.045);
    addMesh(ankle, roundBoxGeo(0.106, 0.02, 0.25, 0.01), this.mats.sole, 0, -0.082, 0.045);
    addMesh(ankle, sphereGeo(), this.mats.shoes, 0, -0.058, 0.158, 0.05, 0.026, 0.048);
    addMesh(ankle, sphereGeo(), this.mats.shoes, 0, -0.034, -0.058, 0.044, 0.044, 0.038);
    addMesh(ankle, boxGeo(), this.mats.wrap, 0, -0.02, 0.062, 0.086, 0.012, 0.11, 0.08, 0, 0);
    addMesh(ankle, capsuleGeo(0.048, 0.06), this.mats.shoes, 0, 0.005, -0.005);
    hip.userData.knee = knee;
    hip.userData.ankle = ankle;
    return hip;
  }

  buildMachete(hand) {
    const g = new THREE.Group();
    g.position.set(0, -0.07, 0.015);
    g.rotation.set(0.1, 0, 0);
    hand.add(g);
    addMesh(g, cylGeo(0.016, 0.018, 0.13, 6), this.mats.metalDark, 0, 0.02, 0);
    addMesh(g, boxGeo(), this.mats.metalDark, 0, -0.045, 0.01, 0.062, 0.014, 0.026);
    const shape = new THREE.Shape();
    shape.moveTo(-0.026, 0);
    shape.lineTo(0.03, 0);
    shape.lineTo(0.036, -0.35);
    shape.lineTo(0.014, -0.46);
    shape.lineTo(-0.03, -0.44);
    shape.lineTo(-0.032, -0.08);
    shape.lineTo(-0.026, 0);
    const bladeGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.007, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.002, bevelSegments: 1, steps: 1 });
    bladeGeo.translate(0, 0, -0.0035);
    const blade = new THREE.Mesh(bladeGeo, this.mats.blade);
    blade.position.y = -0.052;
    g.add(blade);
    addMesh(g, boxGeo(), this.mats.metal, 0.031, -0.1, 0, 0.006, 0.36, 0.008);
    this.weapon = g;
    this.blade = blade;
    return g;
  }

  setFlash(strength = 1) {
    this.flash = Math.max(this.flash, strength);
    this.glbVisual?.setFlash(strength);
  }

  animate(dt, ctx = {}) {
    this.time += dt;
    const t = this.time;
    const state = ctx.state || 'idle';
    const speed = clamp(ctx.speed || 0, 0, 1);
    const rate = ctx.rate || 12;

    let base = GUARD;
    if (state === 'idle') base = IDLE;
    else if (state === 'guard') base = GUARD;
    else if (state === 'block') base = sampleKeys(ATTACK_POSES.block, 1);
    else if (state === 'dodge') base = sampleKeys(ATTACK_POSES.dodge, 0.35);
    else if (state === 'hit') base = sampleKeys(ATTACK_POSES.hit, 0.22);
    else if (state === 'victory') base = sampleKeys(ATTACK_POSES.victory, 1);

    // locomotion: a planted heel-to-toe cycle with pelvis/shoulder counter-rotation
    const moving = speed > 0.04 && state !== 'attack' && state !== 'block';
    if (moving) {
      const cadence = 8.5 + speed * 6.5;
      this.stepPhase += dt * cadence;
      const s = Math.sin(this.stepPhase);
      const c = Math.cos(this.stepPhase);
      const amp = 0.36 * speed;
      const liftL = Math.max(0, -s);
      const liftR = Math.max(0, s);
      const plantL = Math.max(0, s);
      const plantR = Math.max(0, -s);
      base = {
        ...base,
        hips: [base.hips[0] + 0.025 * speed, base.hips[1] + s * 0.085 * speed, base.hips[2] + c * 0.028 * speed],
        spine: [base.spine[0] + 0.06 * speed, base.spine[1] - s * 0.05 * speed, base.spine[2] - c * 0.015 * speed],
        chest: [base.chest[0], base.chest[1] - s * 0.075 * speed, base.chest[2]],
        hipL: [base.hipL[0] - s * amp - 0.045, 0, base.hipL[2]],
        hipR: [base.hipR[0] + s * amp - 0.045, 0, base.hipR[2]],
        kneeL: [base.kneeL[0] + liftL * 0.58 * speed, 0, 0],
        kneeR: [base.kneeR[0] + liftR * 0.58 * speed, 0, 0],
        ankleL: [base.ankleL[0] + liftL * 0.2 - plantL * 0.16, 0, 0],
        ankleR: [base.ankleR[0] + liftR * 0.2 - plantR * 0.16, 0, 0],
        shoulderL: [base.shoulderL[0] - s * 0.09 * speed, base.shoulderL[1], base.shoulderL[2] + s * 0.025 * speed],
        shoulderR: [base.shoulderR[0] + s * 0.09 * speed, base.shoulderR[1], base.shoulderR[2] - s * 0.025 * speed],
        elbowL: [base.elbowL[0] + plantL * 0.06 * speed, 0, 0],
        elbowR: [base.elbowR[0] + plantR * 0.06 * speed, 0, 0],
      };
    } else if (state !== 'attack') {
      this.stepPhase *= Math.pow(0.02, dt);
    }

    // subtle weight shift while standing still
    if (!moving && state !== 'attack') {
      const shift = Math.sin(t * 0.58) * 0.012;
      base = {
        ...base,
        hips: [base.hips[0], base.hips[1] + Math.sin(t * 0.29) * 0.018, base.hips[2] + shift],
        spine: [base.spine[0], base.spine[1] - Math.sin(t * 0.29) * 0.01, base.spine[2] - shift * 0.35],
      };
    }

    // attack overrides
    if (ctx.attackPose && ATTACK_POSES[ctx.attackPose]) {
      base = sampleKeys(ATTACK_POSES[ctx.attackPose], ctx.attackT || 0);
    }

    // torso follows the turn instead of the whole body snapping
    if (ctx.turn) {
      const tw = clamp(ctx.turn, -0.8, 0.8);
      base = {
        ...base,
        chest: [base.chest[0], base.chest[1] + tw * 0.16, base.chest[2]],
        spine: [base.spine[0], base.spine[1] + tw * 0.07, base.spine[2]],
      };
    }

    // hit flinch overlay
    if (ctx.hit > 0) {
      const h = Math.sin(clamp(ctx.hit, 0, 1) * Math.PI);
      base = {
        ...base,
        spine: [base.spine[0] - 0.28 * h, base.spine[1] - 0.12 * h, base.spine[2]],
        chest: [base.chest[0] - 0.12 * h, base.chest[1], base.chest[2]],
        head: [base.head[0] - 0.3 * h, base.head[1], base.head[2]],
        shoulderL: [base.shoulderL[0] + 0.3 * h, base.shoulderL[1], base.shoulderL[2] + 0.15 * h],
        shoulderR: [base.shoulderR[0] + 0.3 * h, base.shoulderR[1], base.shoulderR[2] - 0.15 * h],
      };
    }

    // breathing / idle sway
    const breathe = Math.sin(t * 1.55) * 0.012;
    const sway = Math.sin(t * 0.85) * 0.012;
    base = {
      ...base,
      spine: [base.spine[0] + breathe, base.spine[1] + sway, base.spine[2]],
      chest: [base.chest[0] + breathe * 0.6, base.chest[1] - sway * 0.5, base.chest[2]],
      shoulderL: [base.shoulderL[0] - breathe * 0.8, base.shoulderL[1], base.shoulderL[2]],
      shoulderR: [base.shoulderR[0] - breathe * 0.8, base.shoulderR[1], base.shoulderR[2]],
    };

    // head tracking toward target
    if (ctx.lookAt) {
      const dx = ctx.lookAt.x - this.root.position.x;
      const dz = ctx.lookAt.z - this.root.position.z;
      const worldYaw = Math.atan2(dx, dz);
      let rel = worldYaw - this.root.rotation.y;
      while (rel > Math.PI) rel -= TAU;
      while (rel < -Math.PI) rel += TAU;
      const dy = ctx.lookAt.y - (this.root.position.y + 1.45);
      this.lookYaw = damp(this.lookYaw, clamp(rel, -0.8, 0.8) * 0.62, 8, dt);
      this.lookPitch = damp(this.lookPitch, clamp(-Math.atan2(dy, Math.max(1, Math.hypot(dx, dz))) * 0.6, -0.35, 0.35), 8, dt);
    } else {
      const scan = state === 'idle' ? Math.sin(t * 0.37) * 0.16 : 0;
      this.lookYaw = damp(this.lookYaw, scan, state === 'idle' ? 1.6 : 5, dt);
      this.lookPitch = damp(this.lookPitch, 0, 5, dt);
    }
    base = {
      ...base,
      head: [base.head[0] + this.lookPitch, base.head[1] + this.lookYaw, base.head[2]],
      neck: [base.neck[0], base.neck[1] + this.lookYaw * 0.35, base.neck[2]],
    };

    // apply with damped joints
    const attackRate = ctx.attackPose ? 30 : rate;
    for (const k of POSE_KEYS) {
      const joint = this.joints[k];
      if (!joint) continue;
      const p = base[k] || [0, 0, 0];
      joint.rotation.x = damp(joint.rotation.x, p[0], attackRate, dt);
      joint.rotation.y = damp(joint.rotation.y, p[1], attackRate, dt);
      joint.rotation.z = damp(joint.rotation.z, p[2], attackRate, dt);
    }

    // body bob + lateral weight transfer
    const bob = (moving ? Math.abs(Math.sin(this.stepPhase * 2)) * 0.028 * speed : 0)
      + Math.sin(t * 1.5) * 0.004 + (state === 'dodge' ? -0.07 : 0);
    this.body.position.y = damp(this.body.position.y, bob, 14, dt);
    const sideSway = moving ? Math.sin(this.stepPhase) * 0.014 * speed : Math.sin(t * 0.58) * 0.005;
    this.body.position.x = damp(this.body.position.x, sideSway, 8, dt);
    this.hips.position.y = damp(this.hips.position.y, this.baseY - (ctx.crouch || 0), 10, dt);

    // ponytail secondary motion
    if (this.ponytail) {
      this.tailLag = damp(this.tailLag || 0, clamp(-(ctx.turn || 0) * 0.55, -0.45, 0.45), 4.5, dt);
      this.ponytail.rotation.x = Math.sin(t * 2.2) * 0.07 + speed * 0.24 + Math.sin(this.stepPhase * 2) * 0.035 * speed;
      this.ponytail.rotation.z = Math.sin(t * 1.6 + 1) * 0.1 + this.tailLag;
    }

    // hit flash
    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 7);
      const f = this.flash * this.flash;
      for (const m of this.flashMats) {
        if (!m.emissive) continue;
        m.emissive.setRGB(f * 0.85, f * 0.28, f * 0.16);
      }
    }
    if (this.weaponGlow > 0) {
      this.weaponGlow = Math.max(0, this.weaponGlow - dt * 2.2);
      if (this.mats.blade) this.mats.blade.emissive.setRGB(this.weaponGlow * 0.9, this.weaponGlow * 0.12, this.weaponGlow * 0.08);
    }

    if (ctx.lean) {
      this.body.rotation.z = damp(this.body.rotation.z, ctx.lean, 10, dt);
      this.body.rotation.x = damp(this.body.rotation.x, (ctx.leanX || 0), 10, dt);
    } else {
      this.body.rotation.z = damp(this.body.rotation.z, 0, 8, dt);
      this.body.rotation.x = damp(this.body.rotation.x, 0, 8, dt);
    }

    this.glbVisual?.update(dt, ctx);
  }

  setWeaponGlow(v) { this.weaponGlow = Math.max(this.weaponGlow || 0, v); }

  getHandPosition(side = 'R', target = new THREE.Vector3()) {
    const hand = side === 'R' ? this.handR : this.handL;
    return hand.getWorldPosition(target);
  }

  dispose() {
    this.disposed = true;
    this.glbVisual?.dispose();
    this.glbVisual = null;
    // shared geometry stays cached; materials are per fighter
    for (const m of Object.values(this.mats)) m.dispose?.();
  }
}

/* radial soft shadow texture */
let shadowTexture;
function makeShadowTexture() {
  if (shadowTexture) return shadowTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 8, 64, 64, 62);
  grd.addColorStop(0, 'rgba(0,0,0,0.95)');
  grd.addColorStop(0.55, 'rgba(0,0,0,0.5)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  shadowTexture = new THREE.CanvasTexture(c);
  return shadowTexture;
}

export const CHARACTER_PRESETS = {
  lin: {
    palette: 'lin', outfit: 'wingchun', hair: 'ponytail', headband: false, weapon: null,
    name: 'LIN', style: 'WING CHUN', maxHp: 120, speed: 3.55, visual: 'lin',
  },
  kenta: {
    palette: 'kenta', outfit: 'gi', hair: 'short', headband: false, weapon: null,
    name: 'YURI BOYKA', style: 'UNDISPUTED · MMA', maxHp: 132, speed: 3.25, visual: 'boyka',
  },
  thug: {
    palette: 'thug', outfit: 'tank', hair: 'short', weapon: null, visual: 'thug',
    name: 'THUG', style: 'STREET', maxHp: 34, speed: 2.75,
  },
  machete: {
    palette: 'machete', outfit: 'hoodie', hair: 'hood', mask: true, weapon: 'machete', visual: 'thug',
    name: 'MACHETE', style: 'BUTCHER', maxHp: 38, speed: 2.85,
  },
  bruiser: {
    palette: 'bruiser', outfit: 'tank', hair: 'bald', beard: true, weapon: null, visual: 'thug',
    name: 'BRUISER', style: 'BRAWLER', maxHp: 58, speed: 2.45, scale: 1.12,
  },
  enforcer: {
    palette: 'enforcer', outfit: 'hoodie', hair: 'bandana', mask: true, weapon: 'machete', visual: 'enforcer',
    name: 'THE BUTCHER', style: 'ENFORCER', maxHp: 90, speed: 2.95, scale: 1.08,
  },
};
