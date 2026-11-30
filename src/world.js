import * as THREE from 'three';

/* ============================================================
   RED CORRIDOR — abandoned wing of the Golden Dragon Hotel.
   Procedural textures, instanced debris, practical fluorescents.
   ============================================================ */

const TAU = Math.PI * 2;
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

function canvasTex(w, h, draw, repeat = [1, 1], srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function noise(g, w, h, amount, alpha, size = 1) {
  for (let i = 0; i < amount; i++) {
    const v = Math.random() * 255 | 0;
    g.fillStyle = `rgba(${v},${v},${v},${alpha * Math.random()})`;
    g.fillRect(Math.random() * w, Math.random() * h, size * (0.5 + Math.random()), size * (0.5 + Math.random()));
  }
}

/* ---------------- textures ---------------- */
function floorTexture() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#242523';
    g.fillRect(0, 0, w, h);
    const tile = 128;
    for (let y = 0; y < h; y += tile) {
      for (let x = 0; x < w; x += tile) {
        const v = 30 + Math.random() * 18;
        g.fillStyle = `rgb(${v | 0},${(v + 1) | 0},${(v - 1) | 0})`;
        g.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        // mottling
        for (let i = 0; i < 22; i++) {
          g.fillStyle = `rgba(${Math.random() * 30 + 20 | 0},${Math.random() * 28 + 20 | 0},${Math.random() * 24 + 18 | 0},${0.1 + Math.random() * 0.2})`;
          g.beginPath();
          g.ellipse(x + Math.random() * tile, y + Math.random() * tile, 2 + Math.random() * 20, 1 + Math.random() * 12, Math.random() * 3, 0, TAU);
          g.fill();
        }
        if (Math.random() < 0.14) { // cracked tile
          g.strokeStyle = 'rgba(8,8,8,.65)';
          g.lineWidth = 1;
          g.beginPath();
          let px = x + Math.random() * tile, py = y + 2;
          g.moveTo(px, py);
          for (let s = 0; s < 5; s++) { px += rnd(-18, 18); py += rnd(12, 30); g.lineTo(px, py); }
          g.stroke();
        }
      }
    }
    // grout
    g.strokeStyle = 'rgba(7,8,7,.85)';
    g.lineWidth = 4;
    for (let i = 0; i <= w; i += tile) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    // oil stains
    for (let i = 0; i < 12; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = rnd(10, 70);
      const grd = g.createRadialGradient(x, y, 1, x, y, r);
      grd.addColorStop(0, `rgba(9,8,6,${rnd(0.2, 0.5)})`);
      grd.addColorStop(1, 'rgba(9,8,6,0)');
      g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    noise(g, w, h, 9000, 0.1, 1.5);
  }, [3, 26]);
}

function wallTexture() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#343630';
    g.fillRect(0, 0, w, h);
    // plaster patches
    for (let i = 0; i < 70; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      g.fillStyle = `rgba(${rnd(45, 72) | 0},${rnd(46, 70) | 0},${rnd(38, 58) | 0},${rnd(0.08, 0.3)})`;
      g.beginPath();
      g.ellipse(x, y, rnd(10, 70), rnd(6, 40), Math.random() * 3, 0, TAU);
      g.fill();
    }
    // peeled sections showing brick
    for (let i = 0; i < 9; i++) {
      const x = Math.random() * w, y = Math.random() * h * 0.8;
      const pw = rnd(25, 90), ph = rnd(18, 60);
      g.fillStyle = 'rgba(24,20,17,.8)';
      g.beginPath();
      g.moveTo(x, y);
      for (let s = 0; s < 7; s++) g.lineTo(x + Math.cos(s / 7 * TAU) * pw * rnd(0.5, 1), y + Math.sin(s / 7 * TAU) * ph * rnd(0.5, 1));
      g.closePath(); g.fill();
      g.strokeStyle = 'rgba(16,14,12,.5)'; g.lineWidth = 1;
      for (let b = 0; b < 5; b++) { g.beginPath(); g.moveTo(x - pw * 0.5, y + b * ph / 5); g.lineTo(x + pw * 0.5, y + b * ph / 5); g.stroke(); }
    }
    // vertical water streaks
    for (let i = 0; i < 26; i++) {
      const x = Math.random() * w;
      const grd = g.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, `rgba(12,14,12,${rnd(0.1, 0.32)})`);
      grd.addColorStop(0.7, `rgba(12,14,12,${rnd(0.04, 0.15)})`);
      grd.addColorStop(1, 'rgba(12,14,12,0)');
      g.fillStyle = grd;
      g.fillRect(x, 0, rnd(1, 8), h);
    }
    // bottom grime
    const grd = g.createLinearGradient(0, h * 0.62, 0, h);
    grd.addColorStop(0, 'rgba(9,9,8,0)');
    grd.addColorStop(1, 'rgba(9,9,8,.72)');
    g.fillStyle = grd; g.fillRect(0, h * 0.62, w, h * 0.38);
    noise(g, w, h, 7000, 0.12, 1.4);
  }, [10, 2]);
}

function ceilingTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#252622'; g.fillRect(0, 0, w, h);
    noise(g, w, h, 3500, 0.14, 2);
    for (let i = 0; i < 10; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      const grd = g.createRadialGradient(x, y, 1, x, y, rnd(15, 60));
      grd.addColorStop(0, 'rgba(8,8,7,.5)'); grd.addColorStop(1, 'rgba(8,8,7,0)');
      g.fillStyle = grd; g.beginPath(); g.arc(x, y, 60, 0, TAU); g.fill();
    }
  }, [4, 20]);
}

function metalTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#2c3032'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      g.fillStyle = `rgba(${rnd(30, 80) | 0},${rnd(30, 70) | 0},${rnd(30, 60) | 0},${rnd(0.05, 0.25)})`;
      g.fillRect(0, Math.random() * h, w, rnd(0.5, 2));
    }
    for (let i = 0; i < 16; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = rnd(3, 20);
      const grd = g.createRadialGradient(x, y, 1, x, y, r);
      grd.addColorStop(0, 'rgba(70,40,20,.5)'); grd.addColorStop(1, 'rgba(70,40,20,0)');
      g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    noise(g, w, h, 2500, 0.12, 1);
  }, [1, 1]);
}

function radialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.45, 'rgba(255,255,255,.35)');
  grd.addColorStop(1, outer);
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function shaftTexture() {
  return canvasTex(128, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, 'rgba(255,255,255,.7)');
    grd.addColorStop(0.35, 'rgba(255,255,255,.18)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    const grd2 = g.createLinearGradient(0, 0, w, 0);
    grd2.addColorStop(0, 'rgba(0,0,0,1)'); grd2.addColorStop(0.25, 'rgba(0,0,0,0)');
    grd2.addColorStop(0.75, 'rgba(0,0,0,0)'); grd2.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = grd2; g.fillRect(0, 0, w, h);
  });
}

function bloodTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    const x = 128 + rnd(-40, 40), y = 128 + rnd(-34, 34), r = rnd(6, 34);
    g.fillStyle = `rgba(${rnd(70, 120) | 0},${rnd(4, 16) | 0},${rnd(6, 16) | 0},${rnd(0.4, 0.9)})`;
    g.beginPath(); g.ellipse(x, y, r, r * rnd(0.5, 1), Math.random() * 3, 0, TAU); g.fill();
  }
  for (let i = 0; i < 16; i++) {
    g.strokeStyle = `rgba(${rnd(70, 110) | 0},8,8,${rnd(0.3, 0.7)})`;
    g.lineWidth = rnd(1, 4);
    g.beginPath();
    g.moveTo(128 + rnd(-30, 30), 128 + rnd(-20, 20));
    g.lineTo(128 + rnd(-90, 90), 128 + rnd(-90, 90));
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function graffitiTexture(text, color, size = 78) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 256);
  g.translate(256, 140);
  g.rotate(rnd(-0.06, 0.06));
  g.font = `900 ${size}px Impact, "Arial Black", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let i = 0; i < 9; i++) {
    g.fillStyle = color;
    g.globalAlpha = rnd(0.05, 0.14);
    g.fillText(text, rnd(-4, 4), rnd(-4, 4));
  }
  g.globalAlpha = 0.82;
  g.fillStyle = color;
  g.fillText(text, 0, 0);
  // drips
  g.globalAlpha = 0.55;
  for (let i = 0; i < 10; i++) {
    const x = rnd(-200, 200);
    g.fillRect(x, 40, rnd(1, 3), rnd(10, 60));
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function signTexture(text, color = '#ff2b22', bg = '#0b0a09') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; g.strokeRect(6, 6, 244, 116);
  g.font = '900 62px "Arial Narrow", Impact, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; g.shadowColor = color; g.shadowBlur = 18;
  g.fillText(text, 128, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function numberTexture(num) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 96;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 96);
  g.font = '700 52px "Arial Narrow", Arial, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(210,200,170,.62)';
  g.fillText(num, 64, 50);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function posterTexture(kind) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 360;
  const g = c.getContext('2d');
  if (kind === 0) {
    g.fillStyle = '#b9b2a0'; g.fillRect(0, 0, 256, 360);
    g.fillStyle = '#242220'; g.font = '900 40px "Arial Narrow", sans-serif'; g.textAlign = 'center';
    g.fillText('MISSING', 128, 56);
    g.fillStyle = '#3c3a35'; g.fillRect(48, 80, 160, 180);
    g.fillStyle = '#5a564c'; g.beginPath(); g.arc(128, 150, 42, 0, TAU); g.fill();
    g.fillRect(86, 190, 84, 70);
    g.fillStyle = '#2a2825'; g.font = '600 14px Arial'; g.fillText('HAVE YOU SEEN HIM?', 128, 290);
    g.font = '11px Arial'; g.fillText('LAST SEEN · 4TH FLOOR · 03:00', 128, 312);
  } else {
    g.fillStyle = '#8f1a18'; g.fillRect(0, 0, 256, 360);
    g.fillStyle = '#0e0d0c'; g.fillRect(12, 12, 232, 336);
    g.fillStyle = '#d8cbb2'; g.font = '900 46px "Arial Narrow", sans-serif'; g.textAlign = 'center';
    g.fillText('NO', 128, 90); g.fillText('ENTRY', 128, 140);
    g.strokeStyle = '#c22a26'; g.lineWidth = 5;
    g.beginPath(); g.arc(128, 236, 58, 0, TAU); g.stroke();
    g.beginPath(); g.moveTo(88, 196); g.lineTo(168, 276); g.stroke();
    g.fillStyle = 'rgba(216,203,178,.5)'; g.font = '11px Arial';
    g.fillText('AUTHORIZED PERSONNEL', 128, 330);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ============================================================
   World
   ============================================================ */
export class World {
  constructor(scene, opts = {}) {
    this.scene = scene;
    this.time = 0;
    this.fixtures = [];
    this.anims = [];
    this.mobile = !!opts.mobile;
    this.bounds = { x: 2.42, zMin: -24, zMax: 24 };
    this.spawnZ = -14;
    this.build();
  }

  build() {
    const S = this.scene;
    const length = 60;
    const halfW = 3.2;
    const height = 3.45;

    S.fog = new THREE.Fog(0x080a0b, 11, 46);
    S.background = new THREE.Color(0x060808);

    // lights
    const hemi = new THREE.HemisphereLight(0x5d7884, 0x15100c, 0.95);
    S.add(hemi);
    this.hemi = hemi;

    const ambient = new THREE.AmbientLight(0x2d3a40, 0.55);
    S.add(ambient);

    const dir = new THREE.DirectionalLight(0x9fb6c2, 0.85);
    dir.position.set(-6, 8, 6);
    S.add(dir);

    const dir2 = new THREE.DirectionalLight(0xffcfa0, 0.35);
    dir2.position.set(5, 5, -8);
    S.add(dir2);

    const floorTex = floorTexture();
    const wallTex = wallTexture();
    const ceilTex = ceilingTexture();
    const metalTex = metalTexture();

    const floorMat = new THREE.MeshPhongMaterial({ map: floorTex, color: 0x9a9a96, shininess: 48, specular: 0x2c3030 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, length), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0);
    S.add(floor);

    const wallMat = new THREE.MeshLambertMaterial({ map: wallTex, color: 0x8b8c84 });
    const wallGeo = new THREE.PlaneGeometry(length, height);
    const wallL = new THREE.Mesh(wallGeo, wallMat);
    wallL.rotation.y = Math.PI / 2;
    wallL.position.set(-halfW, height / 2, 0);
    S.add(wallL);
    const wallR = new THREE.Mesh(wallGeo, wallMat);
    wallR.rotation.y = -Math.PI / 2;
    wallR.position.set(halfW, height / 2, 0);
    S.add(wallR);

    const ceilMat = new THREE.MeshLambertMaterial({ map: ceilTex, color: 0x6a6b64 });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, length), ceilMat);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.y = height;
    S.add(ceil);

    // end walls
    const endMat = new THREE.MeshLambertMaterial({ map: wallTex.clone(), color: 0x6d6e68 });
    endMat.map.repeat.set(1, 1);
    for (const z of [-length / 2, length / 2]) {
      const end = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, height), endMat);
      end.position.set(0, height / 2, z);
      end.rotation.y = z < 0 ? 0 : Math.PI;
      S.add(end);
    }

    // wainscot
    const wainMat = new THREE.MeshPhongMaterial({ map: metalTex, color: 0x5f615c, shininess: 18, specular: 0x191a19 });
    for (const side of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(length, 1.05), wainMat);
      strip.rotation.y = side * Math.PI / 2;
      strip.position.set(side * (halfW - 0.012), 0.53, 0);
      S.add(strip);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, length), new THREE.MeshPhongMaterial({ color: 0x2c2d29, shininess: 30 }));
      rail.position.set(side * (halfW - 0.03), 1.07, 0);
      S.add(rail);
    }

    // pilasters + ceiling beams
    const pillarMat = new THREE.MeshLambertMaterial({ color: 0x4c4d47 });
    const beamMat = new THREE.MeshLambertMaterial({ color: 0x2a2b28 });
    const pillarGeo = new THREE.BoxGeometry(0.34, height, 0.46);
    const beamGeo = new THREE.BoxGeometry(halfW * 2, 0.28, 0.34);
    for (let z = -27; z <= 27; z += 6) {
      for (const side of [-1, 1]) {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(side * (halfW - 0.12), height / 2, z);
        S.add(p);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.54), beamMat);
        trim.position.set(side * (halfW - 0.14), 1.12, z);
        S.add(trim);
      }
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(0, height - 0.14, z);
      S.add(beam);
    }

    this.buildPipes(S, halfW, height);
    this.buildDoors(S, halfW, height);
    this.buildWindows(S, halfW, height);
    this.buildLights(S, height);
    this.buildProps(S, halfW, height);
    this.buildDecals(S, halfW, height);
    this.buildEnd(S, halfW, height, length);
    this.buildDust(S, halfW, height, length);
    this.buildDebris(S, halfW);
  }

  buildPipes(S, halfW, height) {
    const pipeMat = new THREE.MeshPhongMaterial({ color: 0x3b3d3a, shininess: 50, specular: 0x555555 });
    const rustMat = new THREE.MeshLambertMaterial({ color: 0x4a3326 });
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const y = 2.25 + i * 0.28;
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.035 + i * 0.012, 0.035 + i * 0.012, 58, 6), i === 1 ? rustMat : pipeMat);
        pipe.rotation.x = Math.PI / 2;
        pipe.position.set(side * (halfW - 0.18 - i * 0.05), y, 0);
        S.add(pipe);
      }
      // brackets
      for (let z = -27; z < 28; z += 9) {
        const br = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.05), pipeMat);
        br.position.set(side * (halfW - 0.2), 2.4, z);
        S.add(br);
      }
    }
    // hanging cable loops
    const cableMat = new THREE.MeshBasicMaterial({ color: 0x0c0c0c });
    for (let i = 0; i < 5; i++) {
      const z = -22 + i * 10 + rnd(-2, 2);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-halfW + 0.3, 3.2, z),
        new THREE.Vector3(-1.4 + rnd(-.4, .4), 2.5 + rnd(-.3, .2), z + rnd(-1, 1)),
        new THREE.Vector3(0.2 + rnd(-.5, .5), 2.72 + rnd(-.2, .3), z + rnd(-1.2, 1.2)),
        new THREE.Vector3(halfW - 0.3, 3.15, z + rnd(-1, 1)),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.012, 3, false), cableMat);
      S.add(tube);
    }
    // broken dangling tube
    const broken = new THREE.Group();
    broken.position.set(0.9, 3.32, 5.4);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.9, 3), cableMat);
    wire.position.y = -0.45; broken.add(wire);
    const tubeMat = new THREE.MeshBasicMaterial({ color: 0x7a807c });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.1, 6), tubeMat);
    tube.position.set(0, -1.0, 0); tube.rotation.z = 0.7; broken.add(tube);
    S.add(broken);
  }

  buildDoors(S, halfW, height) {
    const doorMat = new THREE.MeshPhongMaterial({ map: metalTexture(), color: 0x6f716b, shininess: 22, specular: 0x222222 });
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x272825 });
    const darkMat = new THREE.MeshBasicMaterial({ color: 0x030303 });
    const doors = [
      { z: -19, side: -1, num: '07', open: false },
      { z: -11, side: 1, num: '09', open: false },
      { z: -3, side: -1, num: '11', open: true },
      { z: 8, side: 1, num: '12', open: false },
      { z: 16, side: -1, num: '14', open: false },
      { z: 23, side: 1, num: '16', open: true },
    ];
    for (const d of doors) {
      const g = new THREE.Group();
      g.position.set(d.side * (halfW - 0.02), 0, d.z);
      g.rotation.y = d.side > 0 ? Math.PI : 0;
      // recess / dark room
      if (d.open) {
        const room = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.25), darkMat);
        room.position.set(-d.side * 0.03, 1.12, 0);
        room.rotation.y = d.side > 0 ? Math.PI : 0;
        g.add(room);
        const red = new THREE.PointLight(0x7a0d0d, this.mobile ? 1.1 : 1.5, 3.2, 2);
        red.position.set(-d.side * 0.6, 1.7, 0);
        g.add(red);
        this.anims.push({ kind: 'light', light: red, seed: rnd(0, 10) });
      }
      // frame
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.42, 1.32), frameMat);
      frame.position.set(-d.side * 0.01, 1.21, 0);
      g.add(frame);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.18, 1.08), doorMat);
      door.position.set(-d.side * 0.06, 1.09, 0);
      if (d.open) { door.rotation.y = d.side * 0.95; door.position.x = -d.side * 0.05; }
      g.add(door);
      // panel details
      for (const yy of [0.55, 1.62]) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.55, 0.62), frameMat);
        panel.position.set(-d.side * 0.1, yy, 0);
        if (!d.open) g.add(panel);
      }
      const handle = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 5), new THREE.MeshPhongMaterial({ color: 0x9c9282, shininess: 80 }));
      handle.position.set(-d.side * 0.14, 1.03, 0.38);
      g.add(handle);
      const numTex = numberTexture(d.num);
      const num = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.15), new THREE.MeshBasicMaterial({ map: numTex, transparent: true }));
      num.position.set(-d.side * 0.13, 2.06, 0);
      num.rotation.y = d.side > 0 ? -Math.PI / 2 : Math.PI / 2;
      g.add(num);
      S.add(g);
    }
    // crime scene tape across open door
    const tapeMat = new THREE.MeshBasicMaterial({ color: 0xd9b32a, side: THREE.DoubleSide });
    for (let i = 0; i < 2; i++) {
      const tape = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.1), tapeMat);
      tape.position.set(-halfW + 0.3, 1.45 + i * 0.28, -3.05 + i * 0.05);
      tape.rotation.set(0.1, Math.PI / 2, 0.06);
      S.add(tape);
    }
  }

  buildWindows(S, halfW, height) {
    const glassMat = new THREE.MeshBasicMaterial({ color: 0x27455a });
    const glowMat = new THREE.MeshBasicMaterial({ map: radialTexture('rgba(120,180,215,.9)', 'rgba(30,60,90,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const woodMat = new THREE.MeshLambertMaterial({ color: 0x3d2c1e });
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x2a2b28 });
    const shaftMat = new THREE.MeshBasicMaterial({ map: shaftTexture(), color: 0x9fc7df, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const winZ = [-16, 1, 18];
    for (const z of winZ) {
      const g = new THREE.Group();
      g.position.set(halfW - 0.02, 0, z);
      // opening
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.35), glassMat);
      glass.position.set(-0.02, 2.0, 0);
      glass.rotation.y = -Math.PI / 2;
      g.add(glass);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.0), glowMat);
      glow.position.set(-0.15, 2.0, 0);
      glow.rotation.y = -Math.PI / 2;
      g.add(glow);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.55, 2.1), frameMat);
      frame.position.set(0.02, 2.0, 0);
      g.add(frame);
      // boards
      for (let i = 0; i < 4; i++) {
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.15, 2.0), woodMat);
        board.position.set(-0.09, 1.45 + i * 0.4, rnd(-0.1, 0.1));
        board.rotation.x = rnd(-0.1, 0.1);
        g.add(board);
      }
      // floor light pool
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.4), new THREE.MeshBasicMaterial({
        map: radialTexture('rgba(90,150,190,.5)', 'rgba(20,40,60,0)'), transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(-1.7, 0.018, z);
      S.add(pool);
      // volumetric shaft
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 4.6), shaftMat);
      shaft.position.set(1.7, 2.15, z);
      shaft.rotation.set(0, -Math.PI / 2, -0.62);
      S.add(shaft);
      S.add(g);
    }
  }

  buildLights(S, height) {
    const housingMat = new THREE.MeshLambertMaterial({ color: 0x2b2d2a });
    const tubeGeo = new THREE.BoxGeometry(0.07, 0.045, 1.28);
    const housingGeo = new THREE.BoxGeometry(0.28, 0.1, 1.5);
    const glowMat = new THREE.SpriteMaterial({ map: radialTexture('rgba(255,235,190,.85)', 'rgba(255,200,120,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.5 });
    const lightPositions = [
      { z: 23, color: 0xffd9a0, mode: 'steady' },
      { z: 16, color: 0xffcf92, mode: 'flicker' },
      { z: 9, color: 0xffd9a0, mode: 'dying' },
      { z: 2, color: 0xffcf92, mode: 'flicker' },
      { z: -5, color: 0xffd9a0, mode: 'steady' },
      { z: -12, color: 0xffc78a, mode: 'flicker' },
      { z: -19, color: 0xffd9a0, mode: 'dying' },
      { z: -26, color: 0xffcf92, mode: 'steady' },
    ];
    const litIndex = new Set(this.mobile ? [0, 3, 5, 7] : [0, 1, 2, 3, 4, 5, 6, 7]);
    lightPositions.forEach((cfg, i) => {
      const z = cfg.z;
      const g = new THREE.Group();
      g.position.set(0, height - 0.18, z);
      const housing = new THREE.Mesh(housingGeo, housingMat);
      g.add(housing);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16, 3), housingMat);
      wire.position.y = 0.13; g.add(wire);
      const tubeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.color) });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      tube.position.y = -0.065;
      g.add(tube);
      const glow = new THREE.Sprite(glowMat.clone());
      glow.scale.set(2.2, 2.2, 1);
      glow.position.y = -0.2;
      g.add(glow);
      let light = null;
      if (litIndex.has(i)) {
        light = new THREE.PointLight(cfg.color, 26, 15, 2);
        light.position.set(0, -0.35, 0);
        g.add(light);
      }
      S.add(g);
      this.fixtures.push({
        group: g, tube, tubeMat, glow, light, base: 1,
        color: new THREE.Color(cfg.color), mode: cfg.mode,
        seed: i * 3.7 + rnd(0, 2), z,
        intensity: 1,
      });
    });
    // floor pools under lights
    const poolMat = new THREE.MeshBasicMaterial({
      map: radialTexture('rgba(255,210,150,.55)', 'rgba(120,80,40,0)'),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.3,
    });
    for (const f of this.fixtures) {
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.2), poolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(0, 0.016, f.z);
      S.add(pool);
      f.pool = pool;
    }
    // red exit glow at far end
    const exitLight = new THREE.PointLight(0xff1a10, 9, 8, 2);
    exitLight.position.set(0, 2.6, -28.5);
    S.add(exitLight);
    this.exitLight = exitLight;
  }

  buildProps(S, halfW, height) {
    const metal = new THREE.MeshPhongMaterial({ color: 0x4e5352, shininess: 40, specular: 0x3a3a3a });
    const rust = new THREE.MeshLambertMaterial({ color: 0x4a3528 });
    const dark = new THREE.MeshLambertMaterial({ color: 0x1c1c1b });
    const plastic = new THREE.MeshLambertMaterial({ color: 0x17191a });

    // lockers near player start
    for (let i = 0; i < 4; i++) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.85, 0.46), metal);
      l.position.set(-halfW + 0.36, 0.93, 20.2 + i * 0.48);
      S.add(l);
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.2, 0.3), dark);
      vent.position.set(-halfW + 0.58, 1.55, 20.2 + i * 0.48);
      S.add(vent);
    }
    // crates
    const crate = (x, z, s = 1, ry = 0) => {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.55 * s, 0.45 * s, 0.55 * s), rust);
      c.position.set(x, 0.225 * s, z); c.rotation.y = ry; S.add(c);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.58 * s, 0.04, 0.58 * s), dark);
      edge.position.set(x, 0.45 * s, z); edge.rotation.y = ry; S.add(edge);
    };
    crate(-2.65, 13.2, 1.1, 0.2);
    crate(-2.55, 12.6, 0.8, -0.3);
    crate(2.6, -8.4, 1.2, 0.5);
    crate(2.5, -7.8, 0.7, 0.1);
    crate(-2.6, -16.5, 0.9, 0.4);

    // overturned chair
    const chair = new THREE.Group();
    chair.position.set(1.95, 0.12, 6.4);
    chair.rotation.set(1.35, 0.4, 0.2);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), dark);
    chair.add(seat);
    for (const [sx, sz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.04), metal);
      leg.position.set(sx, -0.25, sz); chair.add(leg);
    }
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.05), dark);
    back.position.set(0, 0.3, -0.23); chair.add(back);
    S.add(chair);

    // trash bags
    for (const [x, z, s] of [[-2.4, -5.5, 0.45], [-2.2, -5.9, 0.32], [2.45, 17.4, 0.4], [2.1, 18.0, 0.3]]) {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), plastic);
      bag.scale.set(s, s * 1.25, s);
      bag.position.set(x, s * 1.15, z);
      S.add(bag);
      const tie = new THREE.Mesh(new THREE.ConeGeometry(s * 0.3, s * 0.4, 5), plastic);
      tie.position.set(x, s * 2.2, z);
      S.add(tie);
    }

    // fallen locker / debris slabs
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 1.8), metal);
    slab.position.set(2.35, 0.06, -3.0); slab.rotation.set(0, 0.3, 0.06); S.add(slab);

    // puddles — kept away from the spawn point so the camera never sits
    // directly over one and reads it as a dark dome at the bottom of frame.
    const puddleMat = new THREE.MeshPhongMaterial({ color: 0x0a1114, shininess: 70, specular: 0x56666e, transparent: true, opacity: 0.55 });
    const puddles = [[-1.4, -2.2, 1.7, 0.9], [1.9, -13, 1.0, 0.5], [-0.6, 20, 0.9, 0.5], [0.2, -20, 1.3, 0.6], [1.6, 16.8, 1.0, 0.55]];
    for (const [x, z, sx, sz] of puddles) {
      const p = new THREE.Mesh(new THREE.CircleGeometry(1, 18), puddleMat);
      p.rotation.x = -Math.PI / 2;
      p.scale.set(sx, sz, 1);
      p.position.set(x, 0.012, z);
      S.add(p);
      const sheen = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), new THREE.MeshBasicMaterial({
        map: radialTexture('rgba(150,190,210,.25)', 'rgba(30,50,60,0)'), transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      sheen.rotation.x = -Math.PI / 2;
      sheen.position.set(x, 0.014, z);
      sheen.scale.set(sx, sz, 1);
      S.add(sheen);
    }

    // scattered papers
    const paperMat = new THREE.MeshLambertMaterial({ color: 0xb8b2a2, side: THREE.DoubleSide });
    for (let i = 0; i < 16; i++) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(rnd(0.14, 0.28), rnd(0.18, 0.3)), paperMat);
      p.rotation.set(-Math.PI / 2 + rnd(-0.15, 0.15), 0, rnd(0, TAU));
      p.position.set(rnd(-2.5, 2.5), 0.015 + i * 0.0004, rnd(-22, 22));
      S.add(p);
    }

    // barrier / caution post
    const barrier = new THREE.Group();
    barrier.position.set(-1.7, 0, -9.5);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.06), new THREE.MeshLambertMaterial({ color: 0xc4a12a }));
    bar.position.y = 0.95; barrier.add(bar);
    for (const x of [-1.05, 1.05]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.0, 0.5), metal);
      leg.position.set(x, 0.5, 0); barrier.add(leg);
    }
    S.add(barrier);
  }

  buildDecals(S, halfW, height) {
    const bloodMat = new THREE.MeshBasicMaterial({ map: bloodTexture(), transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const bloods = [
      [1.2, 0.02, -6.5, 1.7, -Math.PI / 2, 0],
      [-1.8, 0.02, 11.0, 1.1, -Math.PI / 2, 1],
      [0.4, 0.02, -18.0, 2.1, -Math.PI / 2, 2],
      [2.6, 0.02, 3.0, 0.9, -Math.PI / 2, 3],
    ];
    for (const [x, y, z, s, rx, i] of bloods) {
      const b = new THREE.Mesh(new THREE.PlaneGeometry(s, s), bloodMat);
      b.rotation.set(rx, 0, i * 1.3);
      b.position.set(x, y, z);
      S.add(b);
    }
    // blood on walls
    for (const [side, z, y, s] of [[-1, -7.2, 1.25, 1.2], [1, 9.8, 1.5, 0.9], [1, -14.5, 0.95, 1.4]]) {
      const b = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 1.3), bloodMat);
      b.position.set(side * (halfW - 0.02), y, z);
      b.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      S.add(b);
    }

    // graffiti
    const graffiti = [
      { side: -1, z: 5.2, y: 1.9, text: 'NO WAY OUT', color: '#8e1d1a', scale: 2.6 },
      { side: 1, z: -7.5, y: 1.6, text: 'THEY HEAR YOU', color: '#b8b09c', scale: 2.4 },
      { side: -1, z: -14.5, y: 1.2, text: 'RUN', color: '#a32420', scale: 1.7 },
      { side: 1, z: 13.8, y: 1.85, text: '13', color: '#c3b99f', scale: 1.3 },
    ];
    for (const g of graffiti) {
      const tex = graffitiTexture(g.text, g.color);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(g.scale, g.scale * 0.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.88, depthWrite: false }));
      m.position.set(g.side * (halfW - 0.025), g.y, g.z);
      m.rotation.y = g.side > 0 ? -Math.PI / 2 : Math.PI / 2;
      S.add(m);
    }

    // posters
    for (const [side, z, kind, y] of [[-1, 1.2, 0, 1.55], [1, -1.5, 1, 1.65], [1, 21.0, 0, 1.4]]) {
      const tex = posterTexture(kind);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.73), new THREE.MeshLambertMaterial({ map: tex, color: 0x9a968a }));
      p.position.set(side * (halfW - 0.025), y, z);
      p.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      p.rotation.z = rnd(-0.06, 0.06);
      S.add(p);
    }

    // handprints
    const hpMat = new THREE.MeshBasicMaterial({ color: 0x6e0f10, transparent: true, opacity: 0.55, depthWrite: false });
    for (let i = 0; i < 5; i++) {
      const x = 1.8 + rnd(-0.2, 0.3), z = -11.5 + i * 0.35;
      const hp = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.24), hpMat);
      hp.position.set(x, 1.25 + rnd(-0.15, 0.3), z);
      hp.rotation.y = -Math.PI / 2;
      S.add(hp);
    }
  }

  buildEnd(S, halfW, height, length) {
    // double exit doors far end
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x222320 });
    const doorMat = new THREE.MeshPhongMaterial({ map: metalTexture(), color: 0x5a5c57, shininess: 30 });
    const g = new THREE.Group();
    g.position.set(0, 0, -length / 2 + 0.03);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 0.12), frameMat);
    frame.position.y = 1.3; g.add(frame);
    for (const side of [-1, 1]) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(1.04, 2.35, 0.08), doorMat);
      d.position.set(side * 0.53, 1.18, 0.06);
      g.add(d);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.08), new THREE.MeshPhongMaterial({ color: 0x8e8a7d, shininess: 80 }));
      bar.position.set(side * 0.53, 1.05, 0.12);
      g.add(bar);
    }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshBasicMaterial({ map: signTexture('EXIT'), transparent: true }));
    sign.position.set(0, 2.82, 0.1);
    g.add(sign);
    const signGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,40,25,.55)', 'rgba(120,0,0,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    signGlow.scale.set(3.4, 3.4, 1);
    signGlow.position.set(0, 2.8, 0.2);
    g.add(signGlow);
    S.add(g);

    // near end: boarded door
    const boards = new THREE.Group();
    boards.position.set(0, 0, length / 2 - 0.03);
    boards.rotation.y = Math.PI;
    const door = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.4, 0.1), new THREE.MeshLambertMaterial({ color: 0x2c2a25 }));
    door.position.y = 1.2; boards.add(door);
    for (let i = 0; i < 6; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.08), new THREE.MeshLambertMaterial({ color: 0x4a3828 }));
      b.position.set(0, 0.4 + i * 0.38, 0.08);
      b.rotation.z = rnd(-0.06, 0.06);
      boards.add(b);
    }
    S.add(boards);
  }

  buildDust(S, halfW, height, length) {
    const count = this.mobile ? 180 : 320;
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rnd(-halfW + 0.2, halfW - 0.2);
      pos[i * 3 + 1] = rnd(0.2, height - 0.2);
      pos[i * 3 + 2] = rnd(-length / 2, length / 2);
      seed[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xcfc2a4, size: 0.017, transparent: true, opacity: 0.4,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    });
    this.dust = new THREE.Points(geo, mat);
    this.dust.frustumCulled = false;
    this.dustSeeds = seed;
    S.add(this.dust);
  }

  buildDebris(S, halfW) {
    const count = this.mobile ? 46 : 80;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshLambertMaterial({ color: 0x3a3833 });
    const inst = new THREE.InstancedMesh(geo, mat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const nearWall = Math.random() < 0.7;
      const x = nearWall ? (Math.random() < 0.5 ? -1 : 1) * rnd(1.7, 2.85) : rnd(-1.6, 1.6);
      p.set(x, rnd(0.01, 0.06), rnd(-24, 24));
      e.set(rnd(-0.15, 0.15), rnd(0, TAU), rnd(-0.15, 0.15));
      q.setFromEuler(e);
      const sc = rnd(0.04, 0.22);
      s.set(sc * rnd(0.5, 1.4), rnd(0.015, 0.055), sc * rnd(0.6, 1.8));
      m.compose(p, q, s);
      inst.setMatrixAt(i, m);
    }
    inst.instanceMatrix.needsUpdate = true;
    S.add(inst);
  }

  /* ---------------- runtime ---------------- */
  update(dt, time, camera) {
    this.time = time;
    const t = time;

    for (const f of this.fixtures) {
      let v = 1;
      if (f.mode === 'steady') {
        v = 0.94 + Math.sin(t * 1.7 + f.seed) * 0.035 + Math.sin(t * 7.1 + f.seed * 2) * 0.012;
      } else if (f.mode === 'flicker') {
        const a = Math.sin(t * 9.3 + f.seed) * Math.sin(t * 3.7 + f.seed * 3.1);
        const b = Math.sin(t * 23.7 + f.seed * 7.7);
        v = a > 0.42 ? 1 : (b > 0.5 ? 0.55 : 0.12);
        if (Math.sin(t * 0.31 + f.seed) > 0.86) v = 0.08;
      } else if (f.mode === 'dying') {
        const gate = Math.sin(t * 0.7 + f.seed);
        v = gate > 0.15 ? (Math.sin(t * 31 + f.seed) > 0.2 ? 0.85 : 0.18) : 0.05;
      }
      v = Math.max(0.02, v);
      f.intensity = v;
      if (f.light) f.light.intensity = 26 * v;
      f.tubeMat.color.copy(f.color).multiplyScalar(0.25 + v * 0.95);
      f.glow.material.opacity = 0.16 + v * 0.42;
      if (f.pool) f.pool.material.opacity = 0.08 + v * 0.22;
    }

    // emergency exit flicker
    if (this.exitLight) {
      const v = 0.72 + Math.sin(t * 2.2) * 0.08 + (Math.sin(t * 13.1) > 0.92 ? -0.5 : 0);
      this.exitLight.intensity = 9 * v;
    }

    for (const a of this.anims) {
      if (a.kind === 'light') a.light.intensity = 1.5 * (0.4 + Math.abs(Math.sin(t * 2.1 + a.seed)) * 0.6);
    }

    // dust drift
    if (this.dust) {
      const arr = this.dust.geometry.attributes.position.array;
      const n = this.dustSeeds.length;
      for (let i = 0; i < n; i++) {
        const s = this.dustSeeds[i];
        arr[i * 3] += Math.sin(t * 0.25 + s * 9) * 0.0016;
        arr[i * 3 + 1] += (0.0022 + s * 0.003) * (0.4 + Math.sin(t * 0.6 + s * 5) * 0.6) * dt * 30;
        arr[i * 3 + 2] += Math.cos(t * 0.2 + s * 7) * 0.0014;
        if (arr[i * 3 + 1] > 3.4) arr[i * 3 + 1] = 0.2;
      }
      this.dust.geometry.attributes.position.needsUpdate = true;
    }
  }

  /** nearest fixture light intensity for ambience */
  averageLight() {
    if (!this.fixtures.length) return 1;
    let s = 0;
    for (const f of this.fixtures) s += f.intensity;
    return s / this.fixtures.length;
  }
}
