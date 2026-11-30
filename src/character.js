import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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

function makeMaterials(pal) {
  const mk = (color, opts = {}) => new THREE.MeshLambertMaterial({ color, ...opts });
  const skin = new THREE.MeshPhongMaterial({ color: pal.skin, shininess: 16, specular: 0x2a1b12, emissive: 0x000000 });
  return {
    skin,
    hair: new THREE.MeshPhongMaterial({ color: pal.hair, shininess: 42, specular: 0x3a3028, emissive: 0x000000 }),
    top: mk(pal.top),
    top2: mk(pal.top2),
    pants: mk(pal.pants),
    shoes: new THREE.MeshPhongMaterial({ color: pal.shoes, shininess: 26, specular: 0x222222 }),
    accent: mk(pal.accent),
    wrap: mk(pal.wrap),
    sole: mk(pal.sole),
    metal: new THREE.MeshPhongMaterial({ color: 0xb9bec2, shininess: 110, specular: 0xffffff, emissive: 0x000000 }),
    metalDark: new THREE.MeshPhongMaterial({ color: 0x54595c, shininess: 80, specular: 0x9a9a9a }),
    blade: new THREE.MeshPhongMaterial({ color: 0xc3c9cc, shininess: 140, specular: 0xffffff, emissive: 0x000000 }),
  };
}

/* ============================================================
   Face
   ============================================================ */
function buildHead(parent, mats, opts) {
  const head = new THREE.Group();
  parent.add(head);

  addMesh(head, sphereGeo(), mats.skin, 0, 0.02, 0, 0.097, 0.112, 0.1); // cranium
  addMesh(head, sphereGeo(), mats.skin, 0, -0.048, 0.016, 0.078, 0.062, 0.082); // jaw
  addMesh(head, sphereGeo(), mats.skin, 0, -0.085, 0.052, 0.052, 0.032, 0.048); // chin
  addMesh(head, sphereGeo(), mats.skin, 0.096, 0.012, -0.002, 0.018, 0.033, 0.016); // ears
  addMesh(head, sphereGeo(), mats.skin, -0.096, 0.012, -0.002, 0.018, 0.033, 0.016);

  // eyes
  addMesh(head, sphereGeo(), eyeWhiteMat, 0.036, 0.022, 0.086, 0.021, 0.014, 0.011);
  addMesh(head, sphereGeo(), eyeWhiteMat, -0.036, 0.022, 0.086, 0.021, 0.014, 0.011);
  addMesh(head, sphereGeo(), irisMat, 0.037, 0.021, 0.095, 0.0095, 0.0095, 0.004);
  addMesh(head, sphereGeo(), irisMat, -0.037, 0.021, 0.095, 0.0095, 0.0095, 0.004);
  // brows
  const browMat = new THREE.MeshBasicMaterial({ color: opts.browColor ?? 0x171210 });
  addMesh(head, boxGeo(), browMat, 0.038, 0.043, 0.091, 0.046, 0.008, 0.012, 0, 0, -0.1);
  addMesh(head, boxGeo(), browMat, -0.038, 0.043, 0.091, 0.046, 0.008, 0.012, 0, 0, 0.1);
  // nose
  addMesh(head, coneGeo(), mats.skin, 0, 0.002, 0.098, 0.017, 0.05, 0.022, Math.PI / 2.1, 0, 0);
  // mouth
  addMesh(head, boxGeo(), mouthMat, 0, -0.046, 0.094, 0.042, 0.006, 0.006);

  if (opts.beard) {
    addMesh(head, sphereGeo(), mats.hair, 0, -0.072, 0.045, 0.062, 0.045, 0.058);
    addMesh(head, sphereGeo(), mats.hair, 0, -0.048, 0.083, 0.04, 0.012, 0.012);
  }

  // hair styles
  const hairMat = mats.hair;
  if (opts.hair === 'ponytail' || opts.hair === 'bun' || opts.hair === 'short' || opts.hair === 'bandana' || opts.hair === 'hood') {
    const cap = addMesh(head, new THREE.SphereGeometry(1, 12, 8, 0, TAU, 0, Math.PI * 0.63), hairMat,
      0, 0.026, -0.008, 0.104, 0.113, 0.106);
    cap.rotation.x = -0.12;
    addMesh(head, sphereGeo(), hairMat, 0, -0.005, -0.055, 0.095, 0.09, 0.055);
  }
  if (opts.hair === 'ponytail') {
    const tail = new THREE.Group();
    tail.position.set(0, 0.015, -0.095);
    head.add(tail);
    addMesh(tail, capsuleGeo(0.028, 0.09), hairMat, 0, -0.03, -0.02, 1, 1, 1, 0.35, 0, 0);
    const tail2 = new THREE.Group();
    tail2.position.set(0, -0.1, -0.04);
    tail.add(tail2);
    addMesh(tail2, capsuleGeo(0.022, 0.12), hairMat, 0, -0.07, -0.01, 1, 1, 1, 0.18, 0, 0);
    opts._ponytail = tail2;
  }
  if (opts.hair === 'bun') {
    addMesh(head, sphereGeo(), hairMat, 0, 0.09, -0.08, 0.05, 0.05, 0.05);
  }
  if (opts.hair === 'bandana') {
    addMesh(head, cylGeo(0.109, 0.109, 0.038, 12), mats.accent, 0, 0.05, -0.004, 1, 1, 1, 0.08, 0, 0);
    addMesh(head, boxGeo(), mats.accent, 0, 0.02, -0.11, 0.03, 0.09, 0.012, 0.3, 0, 0.15);
  }
  if (opts.mask) {
    addMesh(head, boxGeo(), mats.top2, 0, -0.045, 0.079, 0.14, 0.072, 0.035, 0, 0, 0);
  }
  if (opts.headband) {
    addMesh(head, cylGeo(0.108, 0.108, 0.032, 12), mats.accent, 0, 0.048, 0, 1, 1, 1, 0.1, 0, 0);
    addMesh(head, boxGeo(), mats.accent, 0.01, 0.02, -0.112, 0.028, 0.1, 0.01, 0.4, 0, 0.2);
  }
  if (opts.hood) {
    addMesh(head, new THREE.SphereGeometry(1, 12, 8, 0, TAU, 0, Math.PI * 0.7), mats.top2,
      0, 0.03, -0.03, 0.135, 0.15, 0.14);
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
      // high collar, red piping, sash
      addMesh(chest, cylGeo(0.08, 0.105, 0.075, 10), this.mats.top2, 0, 0.265, -0.004, 1, 1, 0.8);
      addMesh(chest, boxGeo(), this.mats.accent, 0, 0.24, 0.095, 0.05, 0.09, 0.016, 0, 0, 0);
      addMesh(chest, boxGeo(), this.mats.accent, 0.064, 0.14, 0.134, 0.012, 0.24, 0.012, 0, 0, -0.38);
      addMesh(chest, boxGeo(), this.mats.accent, -0.064, 0.14, 0.134, 0.012, 0.24, 0.012, 0, 0, 0.38);
      addMesh(hips, cylGeo(0.15, 0.157, 0.058, 12), this.mats.accent, 0, 0.02, 0, 1, 1, 0.74);
      addMesh(hips, boxGeo(), this.mats.accent, 0.06, -0.1, 0.088, 0.026, 0.19, 0.014, 0.1, 0, 0.18);
      addMesh(hips, boxGeo(), this.mats.accent, 0.095, -0.22, 0.075, 0.022, 0.1, 0.012, 0.2, 0, 0.25);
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

    // neck + head
    const neck = new THREE.Group();
    neck.position.y = 0.285;
    chest.add(neck);
    this.neck = neck;
    addMesh(neck, cylGeo(0.042, 0.05, 0.09, 8), this.mats.skin, 0, 0.03, 0);
    const head = buildHead(neck, this.mats, options);
    head.position.y = 0.115;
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
  }

  buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(0.178 * side, 0.228, 0);
    this.chest.add(shoulder);
    addMesh(shoulder, sphereGeo(), this.mats.top, 0, -0.004, 0, 0.072, 0.068, 0.07); // deltoid / sleeve cap
    addMesh(shoulder, capsuleGeo(0.055, 0.17), this.mats.skin, 0, -0.145, 0);
    addMesh(shoulder, sphereGeo(), this.mats.skin, 0, -0.155, 0.022, 0.047, 0.07, 0.042); // bicep
    if (this.opts.outfit === 'gi') {
      addMesh(shoulder, capsuleGeo(0.061, 0.18), this.mats.top, 0, -0.145, 0);
      addMesh(shoulder, cylGeo(0.06, 0.056, 0.035, 8), this.mats.top2, 0, -0.272, 0);
    }
    const elbow = new THREE.Group();
    elbow.position.y = -0.285;
    shoulder.add(elbow);
    addMesh(elbow, sphereGeo(), this.mats.skin, 0, 0, 0, 0.048, 0.052, 0.048);
    addMesh(elbow, capsuleGeo(0.043, 0.17), this.mats.skin, 0, -0.125, 0);
    addMesh(elbow, sphereGeo(), this.mats.skin, 0, -0.055, 0.018, 0.042, 0.055, 0.037);
    if (this.opts.outfit === 'wingchun' || this.opts.outfit === 'gi') {
      addMesh(elbow, cylGeo(0.048, 0.045, 0.115, 8), this.mats.wrap, 0, -0.2, 0);
    }
    const wrist = new THREE.Group();
    wrist.position.y = -0.26;
    elbow.add(wrist);
    // fist
    const fist = new THREE.Group();
    wrist.add(fist);
    addMesh(fist, roundBoxGeo(0.066, 0.072, 0.056, 0.02), this.mats.skin, 0, -0.045, 0.002);
    addMesh(fist, roundBoxGeo(0.065, 0.036, 0.052, 0.014), this.mats.skin, 0, -0.08, 0.006);
    addMesh(fist, capsuleGeo(0.015, 0.026), this.mats.skin, 0.0, -0.056, 0.032, 1, 1, 1, 0, 0, 0.9);
    return { shoulder, elbow, wrist, hand: fist };
  }

  buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(0.098 * side, -0.025, 0);
    this.hips.add(hip);
    addMesh(hip, capsuleGeo(0.08, 0.21), this.mats.pants, 0, -0.19, 0);
    addMesh(hip, sphereGeo(), this.mats.pants, 0, -0.19, 0.018, 0.068, 0.11, 0.058);
    const knee = new THREE.Group();
    knee.position.y = -0.39;
    hip.add(knee);
    addMesh(knee, sphereGeo(), this.mats.pants, 0, 0, 0, 0.067, 0.064, 0.067);
    addMesh(knee, capsuleGeo(0.055, 0.21), this.mats.pants, 0, -0.16, 0);
    addMesh(knee, sphereGeo(), this.mats.pants, 0, -0.09, -0.024, 0.05, 0.085, 0.042);
    const ankle = new THREE.Group();
    ankle.position.y = -0.35;
    knee.add(ankle);
    addMesh(ankle, roundBoxGeo(0.1, 0.072, 0.24, 0.03), this.mats.shoes, 0, -0.043, 0.045);
    addMesh(ankle, roundBoxGeo(0.106, 0.02, 0.25, 0.01), this.mats.sole, 0, -0.082, 0.045);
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
  }

  setFlash(strength = 1) { this.flash = Math.max(this.flash, strength); }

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

    // movement cycle
    if (speed > 0.04 && state !== 'attack' && state !== 'block') {
      this.stepPhase += dt * (5.5 + speed * 5);
      const s = Math.sin(this.stepPhase);
      const c = Math.cos(this.stepPhase);
      const amp = 0.32 * speed;
      base = {
        ...base,
        hipL: [base.hipL[0] - s * amp - 0.05, 0, base.hipL[2]],
        hipR: [base.hipR[0] + s * amp - 0.05, 0, base.hipR[2]],
        kneeL: [base.kneeL[0] + Math.max(0, -s) * 0.45 * speed, 0, 0],
        kneeR: [base.kneeR[0] + Math.max(0, s) * 0.45 * speed, 0, 0],
        ankleL: [base.ankleL[0] - Math.max(0, -s) * 0.2 * speed, 0, 0],
        ankleR: [base.ankleR[0] - Math.max(0, s) * 0.2 * speed, 0, 0],
        spine: [base.spine[0] + 0.05 * speed, base.spine[1] + s * 0.05 * speed, base.spine[2] + c * 0.02 * speed],
        chest: [base.chest[0], base.chest[1] - s * 0.05 * speed, base.chest[2]],
        shoulderL: [base.shoulderL[0] - s * 0.08 * speed, base.shoulderL[1], base.shoulderL[2]],
        shoulderR: [base.shoulderR[0] + s * 0.08 * speed, base.shoulderR[1], base.shoulderR[2]],
      };
    } else if (state !== 'attack') {
      this.stepPhase *= Math.pow(0.0001, dt);
    }

    // attack overrides
    if (ctx.attackPose && ATTACK_POSES[ctx.attackPose]) {
      base = sampleKeys(ATTACK_POSES[ctx.attackPose], ctx.attackT || 0);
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
      this.lookYaw = damp(this.lookYaw, 0, 5, dt);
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

    // body bob
    const bob = (speed > 0.04 && state !== 'attack' ? Math.abs(Math.sin(this.stepPhase * 2)) * 0.022 * speed : 0)
      + Math.sin(t * 1.5) * 0.004 + (state === 'dodge' ? -0.07 : 0);
    this.body.position.y = damp(this.body.position.y, bob, 14, dt);
    this.hips.position.y = damp(this.hips.position.y, this.baseY - (ctx.crouch || 0), 10, dt);

    // ponytail secondary motion
    if (this.ponytail) {
      this.ponytail.rotation.x = Math.sin(t * 2.3) * 0.1 + speed * 0.2;
      this.ponytail.rotation.z = Math.sin(t * 1.7 + 1) * 0.12;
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
  }

  setWeaponGlow(v) { this.weaponGlow = Math.max(this.weaponGlow || 0, v); }

  getHandPosition(side = 'R', target = new THREE.Vector3()) {
    const hand = side === 'R' ? this.handR : this.handL;
    return hand.getWorldPosition(target);
  }

  dispose() {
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
    name: 'LIN', style: 'WING CHUN', maxHp: 120, speed: 3.55,
  },
  kenta: {
    palette: 'kenta', outfit: 'gi', hair: 'short', headband: true, weapon: null,
    name: 'KENTA', style: 'KYOKUSHIN KARATE', maxHp: 132, speed: 3.2,
  },
  thug: {
    palette: 'thug', outfit: 'tank', hair: 'short', weapon: null,
    name: 'THUG', style: 'STREET', maxHp: 34, speed: 2.75,
  },
  machete: {
    palette: 'machete', outfit: 'hoodie', hair: 'hood', mask: true, weapon: 'machete',
    name: 'MACHETE', style: 'BUTCHER', maxHp: 38, speed: 2.85,
  },
  bruiser: {
    palette: 'bruiser', outfit: 'tank', hair: 'bald', beard: true, weapon: null,
    name: 'BRUISER', style: 'BRAWLER', maxHp: 58, speed: 2.45, scale: 1.12,
  },
  enforcer: {
    palette: 'enforcer', outfit: 'hoodie', hair: 'bandana', mask: true, weapon: 'machete',
    name: 'THE BUTCHER', style: 'ENFORCER', maxHp: 90, speed: 2.95, scale: 1.08,
  },
};
