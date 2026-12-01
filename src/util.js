// Shared helpers: deterministic RNG, value noise, procedural textures.
import * as THREE from 'three';

export function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));
export const randRange = (rng, a, b) => a + (b - a) * rng();
export const TAU = Math.PI * 2;

// Terrain height used everywhere (visual mesh and car physics share it).
export function terrainHeight(x, z) {
  return (
    0.62 * Math.sin(x * 0.052) * Math.cos(z * 0.047) +
    0.34 * Math.sin(x * 0.13 + z * 0.11) +
    0.17 * Math.sin(x * 0.31 - z * 0.27) +
    0.06 * Math.sin(x * 0.9) * Math.cos(z * 0.8)
  );
}

function hash2(x, y) {
  let h = x * 374761393 + y * 668265263;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

function fbm(x, y, octaves = 4) {
  let total = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    total += valueNoise(x * freq, y * freq) * amp;
    freq *= 2.03;
    amp *= 0.5;
  }
  return total;
}

export function makeSnowTextures(renderer, qualityTier = 0) {
  // Smaller generated textures cut upload size and memory on phones. The road
  // and ground use the same maps, so 256 px still reads well under fog.
  const size = qualityTier === 0 ? 512 : qualityTier === 1 ? 384 : 256;
  const height = new Float32Array(size * size);
  let min = 1e9;
  let max = -1e9;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm(x * 0.02, y * 0.02, 5) * 0.7 + fbm(x * 0.13, y * 0.13, 3) * 0.3;
      height[y * size + x] = n;
      min = Math.min(min, n);
      max = Math.max(max, n);
    }
  }
  for (let i = 0; i < height.length; i++) height[i] = (height[i] - min) / (max - min);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d');
  const colorImage = cctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const h = height[i];
    const grain = (Math.random() - 0.5) * 18;
    colorImage.data[i * 4 + 0] = clamp(212 + h * 36 + grain, 0, 255);
    colorImage.data[i * 4 + 1] = clamp(224 + h * 30 + grain, 0, 255);
    colorImage.data[i * 4 + 2] = clamp(236 + h * 20 + grain, 0, 255);
    colorImage.data[i * 4 + 3] = 255;
  }
  cctx.putImageData(colorImage, 0, 0);
  // sparse ice crystals
  for (let i = 0; i < 700; i++) {
    cctx.fillStyle = `rgba(255,255,255,${0.12 + Math.random() * 0.2})`;
    const s = 0.5 + Math.random() * 1.6;
    cctx.fillRect(Math.random() * size, Math.random() * size, s, s);
  }

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = normalCanvas.height = size;
  const nctx = normalCanvas.getContext('2d');
  const normalImage = nctx.createImageData(size, size);
  const strength = 2.4;
  const idx = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (idx(x + 1, y) - idx(x - 1, y)) * strength;
      const dy = (idx(x, y + 1) - idx(x, y - 1)) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      normalImage.data[i + 0] = ((nx / len) * 0.5 + 0.5) * 255;
      normalImage.data[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      normalImage.data[i + 2] = ((nz / len) * 0.5 + 0.5) * 255;
      normalImage.data[i + 3] = 255;
    }
  }
  nctx.putImageData(normalImage, 0, 0);

  const maxAniso = Math.min(qualityTier === 0 ? 8 : qualityTier === 1 ? 4 : 2, renderer.capabilities.getMaxAnisotropy());
  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(120, 120);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(120, 120);
  normalMap.anisotropy = maxAniso;
  return { map, normalMap };
}

export function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.15, 'rgba(255,245,220,0.75)');
  g.addColorStop(0.5, 'rgba(255,220,160,0.18)');
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
