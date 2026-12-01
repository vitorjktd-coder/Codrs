import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, damp, lerp, terrainHeight } from './util.js';

const HEADLIGHT_WARM = 0xfff0d2;

function rounded(w, h, d, r = 0.08, seg = 2) {
  return new RoundedBoxGeometry(w, h, d, seg, r);
}

function beamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: { uOpacity: { value: 0.3 }, uColor: { value: new THREE.Color(1, 0.88, 0.64) } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float fade = pow(clamp(vUv.y, 0.0, 1.0), 2.1);
        float shimmer = 0.9 + 0.1 * sin(vUv.x * 17.0);
        gl_FragColor = vec4(uColor, fade * uOpacity * shimmer * 0.09);
      }
    `
  });
}

export class Car {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.pos = new THREE.Vector3(world.start.x, world.start.y, world.start.z);
    this.yaw = world.startYaw;
    this.vel = new THREE.Vector2(0, 0);
    this.longSpeed = 0;
    this.lateralSpeed = 0;
    this.steer = 0;
    this.wheelSpin = 0;
    this.lightsOn = true;
    this.lightLevel = 1;
    this.flickerTimer = 0;
    this.health = 100;
    this.hitCooldown = 0;
    this.accelSmooth = 0;
    this.forward = new THREE.Vector3(0, 0, -1);
    this.right = new THREE.Vector3(1, 0, 0);
    this.speedKmh = 0;
    this.offRoad = false;
    this.events = [];
    this.trackIndex = 0;
    this.lastTrack = new THREE.Vector2();
    this.shake = 0;
    this._trackWorld = new THREE.Vector3();
    this._exhaustWorld = new THREE.Vector3();

    this.group = new THREE.Group();
    this.group.rotation.order = 'YXZ';
    scene.add(this.group);
    this.body = new THREE.Group();
    this.group.add(this.body);

    this._buildMaterials();
    this._buildBody();
    this._buildWheels();
    this._buildLights();
    this._buildTracks();
    this._buildExhaust();

    this.pos.y = world.heightAt(this.pos.x, this.pos.z);
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
  }

  _buildMaterials() {
    this.mats = {
      paint: new THREE.MeshPhysicalMaterial({
        color: 0x8a333a,
        metalness: 0.42,
        roughness: 0.36,
        clearcoat: 0.85,
        clearcoatRoughness: 0.28,
        emissive: 0x180a0c,
        emissiveIntensity: 0.8
      }),
      paintDark: new THREE.MeshStandardMaterial({ color: 0x421318, metalness: 0.4, roughness: 0.55 }),
      trim: new THREE.MeshStandardMaterial({ color: 0x171b1e, roughness: 0.72, metalness: 0.25 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x101214, roughness: 0.96 }),
      rim: new THREE.MeshStandardMaterial({ color: 0x8b9499, roughness: 0.36, metalness: 0.85 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xb9c2c6, roughness: 0.22, metalness: 0.95 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0x142229,
        metalness: 0.55,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        emissive: 0x0a151c,
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.94
      }),
      snow: new THREE.MeshStandardMaterial({ color: 0xe8f2f7, roughness: 0.98 }),
      light: new THREE.MeshStandardMaterial({
        color: 0xfff6e2,
        emissive: HEADLIGHT_WARM,
        emissiveIntensity: 4.2,
        roughness: 0.2
      }),
      tail: new THREE.MeshStandardMaterial({
        color: 0x4a0805,
        emissive: 0xff1608,
        emissiveIntensity: 0.9,
        roughness: 0.3
      }),
      indicator: new THREE.MeshStandardMaterial({
        color: 0x5c3a09,
        emissive: 0xff9a1e,
        emissiveIntensity: 1.3,
        roughness: 0.4
      }),
      stripe: new THREE.MeshStandardMaterial({ color: 0xd7d0c2, roughness: 0.55, metalness: 0.05 })
    };
  }

  _buildBody() {
    const m = this.mats;
    // The body is rigid, so merge every piece that shares a material. This
    // cuts roughly 60 draw calls from the car without changing its silhouette.
    const batches = new Map();
    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, rz);
      mesh.updateMatrix();
      let parts = batches.get(mat);
      if (!parts) batches.set(mat, parts = []);
      parts.push({ geo, matrix: mesh.matrix.clone() });
    };

    // main hull
    add(rounded(1.98, 0.62, 4.32, 0.14, 3), m.paint, 0, 0.83, 0);
    // lower rocker panels, darker, weathered
    add(rounded(2.02, 0.24, 4.0, 0.05), m.paintDark, 0, 0.5, 0);
    // hood
    add(rounded(1.88, 0.2, 1.4, 0.07), m.paint, 0, 1.14, -1.44);
    // boot
    add(rounded(1.88, 0.18, 0.92, 0.06), m.paint, 0, 1.13, 1.72);

    // cabin
    add(rounded(1.82, 0.62, 2.28, 0.12, 3), m.paint, 0, 1.4, 0.22);
    // roof
    add(rounded(1.76, 0.09, 2.2, 0.04), m.paint, 0, 1.72, 0.2);

    // glass
    add(new THREE.BoxGeometry(1.62, 0.52, 0.045), m.glass, 0, 1.42, -0.94, 0.19, 0, 0);
    // sloped rear hatch glass
    add(new THREE.BoxGeometry(1.66, 0.58, 0.045), m.glass, 0, 1.46, 1.47, -0.38, 0, 0);
    // chrome window surrounds
    add(new THREE.BoxGeometry(1.72, 0.045, 0.035), m.chrome, 0, 1.7, 1.36, -0.38, 0, 0);
    add(new THREE.BoxGeometry(1.76, 0.05, 0.045), m.chrome, 0, 1.19, 1.59, -0.38, 0, 0);
    add(new THREE.BoxGeometry(1.7, 0.04, 0.04), m.chrome, 0, 1.67, -0.98);
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.045, 0.6, 0.05), m.chrome, side * 0.85, 1.45, 1.46, -0.38, 0, 0);
    }
    // snow shelf under the rear glass
    add(new THREE.BoxGeometry(1.5, 0.035, 0.16), m.snow, 0, 1.16, 1.63);
    // rear plate + hatch handle
    add(new THREE.BoxGeometry(0.66, 0.24, 0.02), m.trim, 0, 0.86, 2.235);
    add(new THREE.BoxGeometry(0.6, 0.2, 0.03), m.stripe, 0, 0.86, 2.245);
    add(new THREE.BoxGeometry(0.46, 0.055, 0.045), m.chrome, 0, 1.16, 2.22);
    add(new THREE.BoxGeometry(1.5, 0.06, 0.09), m.trim, 0, 1.72, 1.46, -0.3, 0, 0);
    // faded side stripes
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.012, 0.055, 2.5), m.stripe, side * 0.992, 0.9, 0.25);
      add(new THREE.BoxGeometry(0.012, 0.02, 2.5), m.stripe, side * 0.992, 0.84, 0.25);
      // mud flaps
      add(new THREE.BoxGeometry(0.34, 0.26, 0.025), m.trim, side * 1.02, 0.28, 1.86);
    }
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.045, 0.46, 1.92), m.glass, side * 0.915, 1.43, 0.25);
      // window divider
      add(new THREE.BoxGeometry(0.06, 0.5, 0.07), m.trim, side * 0.925, 1.42, 0.28);
      // side mirrors
      add(rounded(0.2, 0.13, 0.13, 0.04), m.trim, side * 1.06, 1.3, -0.78);
      add(new THREE.BoxGeometry(0.16, 0.04, 0.05), m.trim, side * 0.98, 1.27, -0.78);
      // door handles
      add(new THREE.BoxGeometry(0.04, 0.045, 0.24), m.chrome, side * 1.0, 1.05, 0.72);
      add(new THREE.BoxGeometry(0.04, 0.045, 0.24), m.chrome, side * 1.0, 1.05, -0.38);
    }

    // bumpers + grille
    add(rounded(2.06, 0.3, 0.28, 0.06), m.trim, 0, 0.72, -2.18);
    add(rounded(2.06, 0.3, 0.28, 0.06), m.trim, 0, 0.72, 2.18);
    add(new THREE.BoxGeometry(1.46, 0.3, 0.1), m.trim, 0, 0.99, -2.22);
    for (let i = 0; i < 4; i++) {
      add(new THREE.BoxGeometry(1.4, 0.028, 0.06), m.chrome, 0, 0.89 + i * 0.07, -2.26);
    }
    // skid plate
    add(new THREE.BoxGeometry(1.5, 0.07, 0.5), m.chrome, 0, 0.48, -2.1);

    // headlights and indicators
    for (const side of [-1, 1]) {
      add(rounded(0.42, 0.24, 0.1, 0.04), m.light, side * 0.66, 0.99, -2.23);
      add(rounded(0.16, 0.16, 0.08, 0.03), m.indicator, side * 1.0, 0.9, -2.2);
      add(rounded(0.38, 0.13, 0.08, 0.03), m.tail, side * 0.66, 1.0, 2.21);
      add(new THREE.BoxGeometry(0.4, 0.025, 0.03), m.chrome, side * 0.66, 0.92, 2.22);
    }

    // roof rack
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.05, 0.06, 1.9), m.chrome, side * 0.72, 1.8, 0.22);
      add(new THREE.BoxGeometry(0.05, 0.1, 0.05), m.trim, side * 0.72, 1.76, -0.65);
      add(new THREE.BoxGeometry(0.05, 0.1, 0.05), m.trim, side * 0.72, 1.76, 1.05);
    }
    add(new THREE.BoxGeometry(1.5, 0.04, 0.05), m.trim, 0, 1.8, -0.6);
    add(new THREE.BoxGeometry(1.5, 0.04, 0.05), m.trim, 0, 1.8, 0.45);
    // cargo box + snow
    add(rounded(0.74, 0.2, 0.95, 0.05), m.trim, 0, 1.9, 0.35);
    add(rounded(0.72, 0.035, 0.93, 0.02), m.snow, 0, 2.01, 0.35);
    add(rounded(1.68, 0.045, 2.02, 0.03), m.snow, 0, 1.76, 0.2);
    add(rounded(1.7, 0.028, 1.2, 0.02), m.snow, 0, 1.255, -1.42);
    add(new THREE.BoxGeometry(0.06, 0.025, 0.99), m.trim, -0.3, 2.025, 0.35);
    add(new THREE.BoxGeometry(0.06, 0.025, 0.99), m.trim, 0.3, 2.025, 0.35);

    // racing stripes
    add(new THREE.BoxGeometry(0.14, 0.012, 1.4), m.stripe, -0.22, 1.245, -1.44);
    add(new THREE.BoxGeometry(0.14, 0.012, 1.4), m.stripe, 0.22, 1.245, -1.44);
    add(new THREE.BoxGeometry(0.14, 0.012, 2.2), m.stripe, -0.22, 1.775, 0.2);
    add(new THREE.BoxGeometry(0.14, 0.012, 2.2), m.stripe, 0.22, 1.775, 0.2);

    // antenna, exhaust
    add(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 4), m.chrome, 0.82, 1.85, 1.1, 0, 0, 0.22);
    add(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 8), m.trim, -0.55, 0.42, 2.2, Math.PI / 2, 0, 0);

    // fender flares
    for (const side of [-1, 1]) {
      for (const z of [-1.44, 1.36]) {
        add(rounded(0.16, 0.18, 1.0, 0.05), m.trim, side * 1.01, 0.66, z);
      }
    }

    for (const [mat, parts] of batches) {
      const geos = parts.map(({ geo, matrix }) => {
        const g = geo.index ? geo.toNonIndexed() : geo.clone();
        return g.applyMatrix4(matrix);
      });
      const merged = mergeGeometries(geos, false);
      if (merged) {
        for (const geo of geos) geo.dispose();
        for (const { geo } of parts) geo.dispose();
        const mesh = new THREE.Mesh(merged, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.body.add(mesh);
      } else {
        // Keep the car visible even if a future geometry is non-indexable.
        for (const { geo, matrix } of parts) {
          const mesh = new THREE.Mesh(geo, mat);
          mesh.matrixAutoUpdate = false;
          mesh.matrix.copy(matrix);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          this.body.add(mesh);
        }
      }
    }

    // contact shadow
    const shadowTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
      g.addColorStop(0, 'rgba(0,0,0,0.75)');
      g.addColorStop(0.5, 'rgba(0,0,0,0.35)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    const contact = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 5.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex, transparent: true, opacity: 0.55, depthWrite: false, color: 0x000000
      })
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.set(0, 0.03, 0);
    contact.renderOrder = 2;
    this.body.add(contact);
    this.contactShadow = contact;
  }

  _buildWheels() {
    this.wheels = [];
    const tireGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.36, 24, 1);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.375, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.39, 10);
    hubGeo.rotateZ(Math.PI / 2);
    const spokeGeo = new THREE.BoxGeometry(0.36, 0.36, 0.055);

    const positions = [
      { x: -1.035, z: -1.44, front: true },
      { x: 1.035, z: -1.44, front: true },
      { x: -1.035, z: 1.38, front: false },
      { x: 1.035, z: 1.38, front: false }
    ];
    for (const p of positions) {
      const pivot = new THREE.Group();
      pivot.position.set(p.x, 0.44, p.z);
      pivot.rotation.order = 'YXZ';
      this.group.add(pivot);

      const wheelGroup = new THREE.Group();
      pivot.add(wheelGroup);

      const tire = new THREE.Mesh(tireGeo, this.mats.rubber);
      tire.castShadow = true;
      wheelGroup.add(tire);
      const rim = new THREE.Mesh(rimGeo, this.mats.rim);
      wheelGroup.add(rim);
      const hub = new THREE.Mesh(hubGeo, this.mats.chrome);
      wheelGroup.add(hub);
      for (let i = 0; i < 5; i++) {
        const spoke = new THREE.Mesh(spokeGeo, this.mats.rim);
        spoke.rotation.x = (i / 5) * Math.PI * 2;
        spoke.position.y = i === 0 ? 0 : 0;
        spoke.scale.set(1, 1, 1);
        // offset each spoke radially in the wheel's YZ plane
        spoke.position.set(0, Math.cos((i / 5) * Math.PI * 2) * 0.14, Math.sin((i / 5) * Math.PI * 2) * 0.14);
        spoke.rotation.x = (i / 5) * Math.PI * 2;
        spoke.scale.set(1, 0.7, 0.55);
        wheelGroup.add(spoke);
      }
      // snow packed onto the tire tread
      const snowRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.04, 5, 18),
        this.mats.snow
      );
      snowRing.rotation.y = Math.PI / 2;
      snowRing.scale.set(1, 0.55, 1);
      wheelGroup.add(snowRing);

      this.wheels.push({ pivot, wheelGroup, front: p.front, side: Math.sign(p.x) });
    }
  }

  _buildLights() {
    const target = new THREE.Object3D();
    target.position.set(0, 0.2, -30);
    this.group.add(target);

    const main = new THREE.SpotLight(HEADLIGHT_WARM, 600, 70, 0.58, 0.62, 1.35);
    main.position.set(0, 1.05, -2.1);
    main.target = target;
    main.castShadow = true;
    main.shadow.mapSize.set(1024, 1024);
    main.shadow.camera.near = 0.6;
    main.shadow.camera.far = 62;
    main.shadow.bias = -0.0012;
    main.shadow.normalBias = 0.03;
    this.group.add(main);
    this.mainSpot = main;

    this.sideSpots = [];
    for (const side of [-1, 1]) {
      const t = new THREE.Object3D();
      t.position.set(side * 0.35, 0.1, -28);
      this.group.add(t);
      const s = new THREE.SpotLight(HEADLIGHT_WARM, 155, 55, 0.52, 0.7, 1.3);
      s.position.set(side * 0.66, 1.0, -2.18);
      s.target = t;
      this.group.add(s);
      this.sideSpots.push(s);
    }

    this.beams = [];
    const coneGeo = new THREE.ConeGeometry(4.2, 33, 28, 1, true);
    coneGeo.translate(0, -16.5, 0);
    coneGeo.rotateX(Math.PI / 2);
    for (const side of [-1, 1]) {
      const mat = beamMaterial();
      mat.uniforms.uOpacity.value = 0.3;
      const beam = new THREE.Mesh(coneGeo, mat);
      beam.position.set(side * 0.66, 1.0, -2.18);
      beam.rotation.x = -0.05;
      beam.renderOrder = 3;
      this.group.add(beam);
      this.beams.push(beam);
    }

    // bloom-friendly glow at the lamps
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 64;
    const gctx = glowCanvas.getContext('2d');
    const grd = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,250,235,1)');
    grd.addColorStop(0.25, 'rgba(255,235,190,0.6)');
    grd.addColorStop(1, 'rgba(255,220,150,0)');
    gctx.fillStyle = grd;
    gctx.fillRect(0, 0, 64, 64);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    this.lampGlows = [];
    for (const side of [-1, 1]) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex, color: 0xffedc4, transparent: true, opacity: 0.9,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      sprite.scale.setScalar(0.62);
      sprite.position.set(side * 0.66, 0.99, -2.3);
      this.group.add(sprite);
      this.lampGlows.push(sprite);

      const tailSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex, color: 0xff2a10, transparent: true, opacity: 0.22,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      tailSprite.scale.setScalar(0.26);
      tailSprite.position.set(side * 0.66, 1.0, 2.29);
      this.group.add(tailSprite);
    }

    // faint cabin fill + taillight wash on the snow behind
    this.fillLight = new THREE.PointLight(0x9fc0da, 9, 14, 1.8);
    this.fillLight.position.set(0, 3.6, 1.4);
    this.group.add(this.fillLight);
    this.rimLight = new THREE.PointLight(0x8fb4d0, 4, 8, 2);
    this.rimLight.position.set(0, 1.6, 4.4);
    this.group.add(this.rimLight);
    this.tailLight = new THREE.PointLight(0xff2a14, 2.6, 6, 2);
    this.tailLight.position.set(0, 0.9, 2.55);
    this.group.add(this.tailLight);

    // cold moon-rim that reveals the car's silhouette from behind
    const rimTarget = new THREE.Object3D();
    rimTarget.position.set(0, 1.1, 0);
    this.group.add(rimTarget);
    this.rimSpot = new THREE.SpotLight(0x9cc6e8, 120, 20, 0.9, 0.95, 1.5);
    this.rimSpot.position.set(0, 7.5, 7.5);
    this.rimSpot.target = rimTarget;
    this.group.add(this.rimSpot);
  }

  _buildTracks() {
    const geo = new THREE.BoxGeometry(0.34, 0.012, 0.9);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x516676,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    const count = 900;
    this.tracks = new THREE.InstancedMesh(geo, mat, count);
    this.tracks.frustumCulled = false;
    this.tracks.renderOrder = 1;
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < count; i++) this.tracks.setMatrixAt(i, zero);
    this.trackCount = count;
    this.trackIndex = 0;
    this.scene.add(this.tracks);
    this._trackDummy = new THREE.Object3D();
  }

  _buildExhaust() {
    this.exhaustCount = 54;
    const positions = new Float32Array(this.exhaustCount * 3);
    const life = new Float32Array(this.exhaustCount);
    const size = new Float32Array(this.exhaustCount);
    for (let i = 0; i < this.exhaustCount; i++) {
      positions[i * 3 + 1] = -999;
      life[i] = 0;
      size[i] = 0.3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aLife', new THREE.BufferAttribute(life, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {},
      vertexShader: /* glsl */ `
        attribute float aLife;
        attribute float aSize;
        varying float vAlpha;
        void main() {
          vAlpha = aLife;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (240.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.04, d) * vAlpha * 0.12;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vec3(0.7, 0.77, 0.83), a);
        }
      `
    });
    this.exhaust = new THREE.Points(geo, mat);
    this.exhaust.frustumCulled = false;
    this.scene.add(this.exhaust);
    this.exhaustData = { positions, life, size, vel: new Float32Array(this.exhaustCount * 3), index: 0, timer: 0 };
  }

  _updateExhaust(dt, throttle) {
    const d = this.exhaustData;
    const arr = d.positions;
    for (let i = 0; i < this.exhaustCount; i++) {
      if (d.life[i] <= 0) continue;
      d.life[i] -= dt * 0.62;
      const i3 = i * 3;
      arr[i3] += d.vel[i3] * dt;
      arr[i3 + 1] += d.vel[i3 + 1] * dt;
      arr[i3 + 2] += d.vel[i3 + 2] * dt;
      d.size[i] += dt * 0.5;
      if (d.life[i] <= 0) arr[i3 + 1] = -999;
    }
    d.timer -= dt;
    if (d.timer <= 0) {
      d.timer = throttle > 0 ? 0.18 : 0.65;
      const i = d.index;
      d.index = (d.index + 1) % this.exhaustCount;
      const p = this.group.localToWorld(this._exhaustWorld.set(-0.55, 0.34, 2.28));
      const f = this.forwardVector;
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
      d.vel[i * 3] = -f.x * (0.5 + Math.random() * 0.5) + (Math.random() - 0.5) * 0.35;
      d.vel[i * 3 + 1] = 0.7 + Math.random() * 0.6;
      d.vel[i * 3 + 2] = -f.z * (0.5 + Math.random() * 0.5) + (Math.random() - 0.5) * 0.35;
      d.life[i] = 1;
      d.size[i] = 0.2 + Math.random() * 0.16;
    }
    this.exhaust.geometry.attributes.position.needsUpdate = true;
    this.exhaust.geometry.attributes.aLife.needsUpdate = true;
    this.exhaust.geometry.attributes.aSize.needsUpdate = true;
  }

  dropTrack(x, z) {
    const d = this._trackDummy;
    d.position.set(x, terrainHeight(x, z) + 0.055, z);
    d.rotation.set(0, this.yaw, 0);
    d.scale.set(1, 1, 1);
    d.updateMatrix();
    this.tracks.setMatrixAt(this.trackIndex, d.matrix);
    // Upload only the instances that changed, not all 900 tire tracks. Let the
    // renderer clear the range after upload so two wheels in one frame both send.
    if (this.tracks.visible) {
      const attr = this.tracks.instanceMatrix;
      attr.addUpdateRange(this.trackIndex * 16, 16);
      attr.needsUpdate = true;
    }
    this.trackIndex = (this.trackIndex + 1) % this.trackCount;
  }

  setQuality(tier) {
    this.qualityTier = tier;
    // Headlight spots are gameplay-critical. Fill/rim vanity lights are not.
    this.rimSpot.visible = tier < 1;
    this.fillLight.visible = tier < 1;
    this.rimLight.visible = tier < 1;
    this.tailLight.visible = tier < 2;
    this.tracks.visible = tier < 2;
    this.exhaust.visible = tier < 2;
  }

  get forwardVector() {
    return this.forward.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
  }

  get rightVector() {
    return this.right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
  }

  consumeEvents() {
    const e = this.events;
    this.events = [];
    return e;
  }

  update(dt, input, world) {
    const fwd = this.forwardVector;
    const right = this.rightVector;

    // ----- steering -----------------------------------------------------
    const targetSteer = input.steer;
    this.steer = damp(this.steer, targetSteer, 9, dt);

    let long = this.vel.x * fwd.x + this.vel.y * fwd.z;
    let lat = this.vel.x * right.x + this.vel.y * right.z;

    this.offRoad = world.roadDist(this.pos.x, this.pos.z) > 5.6;
    const throttle = input.throttle;
    const handbrake = input.handbrake;

    // ----- longitudinal -------------------------------------------------
    const maxSpeed = this.offRoad ? 27 : 33;
    if (throttle > 0) {
      const accel = 9.2 * (1 - clamp(long / maxSpeed, 0, 1) * 0.85);
      long += accel * throttle * dt;
    } else if (throttle < 0) {
      if (long > 0.4) long -= 17 * dt; // brake
      else long -= 5.2 * (1 - clamp(-long / 9, 0, 1) * 0.8) * dt;
    }
    if (handbrake) long *= Math.exp(-dt * 2.2);
    long *= Math.exp(-dt * (this.offRoad ? 0.62 : 0.2));
    long = clamp(long, -10, Math.max(12, maxSpeed));

    // ----- yaw ----------------------------------------------------------
    const speedFactor = clamp(Math.abs(long) / 4.5, 0, 1);
    const highSpeedDamp = 1 - clamp(Math.abs(long) / 42, 0, 0.5);
    const dir = long < 0 ? -1 : 1;
    let yawRate = this.steer * 1.45 * speedFactor * highSpeedDamp * dir;
    if (handbrake && Math.abs(long) > 4) yawRate += this.steer * 0.7 * dir;
    this.yaw += yawRate * dt;

    // ----- grip / drift -------------------------------------------------
    const grip = handbrake ? 1.55 : this.offRoad ? 4.4 : 6.8;
    lat *= Math.exp(-dt * grip);
    // cornering pushes some speed sideways
    lat += -yawRate * long * dt * (handbrake ? 0.9 : 0.42);
    lat = clamp(lat, -14, 14);

    const newFwd = this.forwardVector;
    const newRight = this.rightVector;
    this.vel.set(
      newFwd.x * long + newRight.x * lat,
      newFwd.z * long + newRight.z * lat
    );

    // ----- integrate ----------------------------------------------------
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.y * dt;

    // collisions
    this.hitCooldown = Math.max(0, this.hitCooldown - dt);
    const hit = world.resolveCollision(this.pos, 1.15);
    if (hit) {
      const vn = this.vel.x * hit.nx + this.vel.y * hit.nz;
      if (vn < 0) {
        this.vel.x -= hit.nx * vn * 1.6;
        this.vel.y -= hit.nz * vn * 1.6;
      }
      this.vel.multiplyScalar(0.55);
      if (this.hitCooldown <= 0) {
        const impact = Math.abs(vn);
        if (impact > 2.2) {
          this.events.push({ type: 'hit', impact, object: hit.type });
          this.shake = Math.min(1.2, 0.35 + impact * 0.05);
          this.health = Math.max(0, this.health - clamp(impact * 0.32, 0, 7));
          this.hitCooldown = 0.5;
        }
        this.hitCooldown = 0.5;
      }
    }
    if (world.clampToWorld(this.pos)) {
      this.vel.multiplyScalar(-0.18);
      if (this.hitCooldown <= 0) {
        this.events.push({ type: 'boundary' });
        this.hitCooldown = 2.5;
      }
    }

    this.longSpeed = this.vel.x * newFwd.x + this.vel.y * newFwd.z;
    this.lateralSpeed = this.vel.x * newRight.x + this.vel.y * newRight.z;
    this.speedKmh = Math.abs(this.longSpeed) * 3.6;

    // ----- terrain orientation -----------------------------------------
    this.pos.y = world.heightAt(this.pos.x, this.pos.z);
    const hF = world.heightAt(this.pos.x + newFwd.x * 1.45, this.pos.z + newFwd.z * 1.45);
    const hB = world.heightAt(this.pos.x - newFwd.x * 1.45, this.pos.z - newFwd.z * 1.45);
    const hR = world.heightAt(this.pos.x + newRight.x * 1.0, this.pos.z + newRight.z * 1.0);
    const hL = world.heightAt(this.pos.x - newRight.x * 1.0, this.pos.z - newRight.z * 1.0);
    const pitch = Math.atan2(hF - hB, 2.9);
    const roll = Math.atan2(hR - hL, 2.0);

    this.accelSmooth = damp(this.accelSmooth, throttle > 0 ? 1 : 0, 3, dt);
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
    this.group.rotation.x = damp(this.group.rotation.x, pitch, 8, dt);
    this.group.rotation.z = damp(this.group.rotation.z, roll, 8, dt);

    this.body.position.y = Math.sin(performance.now() * 0.007) * Math.min(0.012, Math.abs(this.longSpeed) * 0.001);
    this.body.rotation.x = damp(this.body.rotation.x, -this.accelSmooth * 0.025 + clamp(-this.longSpeed * 0.0007, -0.02, 0.02), 6, dt);
    this.body.rotation.z = damp(this.body.rotation.z, -clamp(this.lateralSpeed * 0.012, -0.06, 0.06), 6, dt);

    // ----- wheels -------------------------------------------------------
    this.wheelSpin -= (this.longSpeed * dt) / 0.42;
    for (const w of this.wheels) {
      w.pivot.rotation.y = w.front ? this.steer * 0.5 : 0;
      w.wheelGroup.rotation.x = this.wheelSpin;
    }

    // ----- tire tracks --------------------------------------------------
    if (Math.abs(this.longSpeed) > 1.2) {
      const wheelWorld = this._trackWorld;
      const rearOffset = 1.36;
      this._lastTrackPos = this._lastTrackPos || {};
      for (const side of [-1, 1]) {
        wheelWorld.set(
          this.pos.x - newFwd.x * rearOffset + newRight.x * side * 1.0,
          0,
          this.pos.z - newFwd.z * rearOffset + newRight.z * side * 1.0
        );
        let last = this._lastTrackPos[side];
        if (!last) last = this._lastTrackPos[side] = { x: 9999, z: 9999 };
        if (Math.hypot(wheelWorld.x - last.x, wheelWorld.z - last.z) > 0.72) {
          this.dropTrack(wheelWorld.x, wheelWorld.z);
          last.x = wheelWorld.x;
          last.z = wheelWorld.z;
        }
      }
    }

    this._updateExhaust(dt, throttle);

    // ----- headlights / flicker ----------------------------------------
    this.flickerTimer = Math.max(0, this.flickerTimer - dt);
    let flickerTarget = 1;
    if (this.flickerTimer > 0) {
      const t = performance.now() * 0.02;
      flickerTarget = 0.15 + 0.85 * (Math.sin(t * 7.3) > -0.35 ? 1 : 0.2);
    }
    this.lightLevel = damp(this.lightLevel, this.lightsOn ? flickerTarget : 0, 16, dt);
    const lvl = this.lightLevel;
    this.mainSpot.intensity = 600 * lvl;
    for (const s of this.sideSpots) s.intensity = 155 * lvl;
    for (const b of this.beams) b.material.uniforms.uOpacity.value = 0.3 * lvl;
    for (const g of this.lampGlows) g.material.opacity = 0.6 * lvl;
    this.mats.light.emissiveIntensity = 4.2 * lvl;
    this.contactShadow.material.opacity = 0.55;

    // lights off should also hide beams entirely
    for (const b of this.beams) b.visible = this.lightsOn;
    for (const g of this.lampGlows) g.visible = this.lightsOn;

    this.shake = Math.max(0, this.shake - dt * 2.4);
  }
}
