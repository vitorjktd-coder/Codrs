import {
  THREE, addPart, mergePart, box, cyl, capsule, sphere, loft, tube,
  makeFloorTexture, makeWallTexture, makeCeilingTexture, makeGlowTexture,
  makeBloodTexture, makeBloodDecalTexture, makeGraffitiTexture, makeSignTexture,
  makePosterTexture, makeShadowTexture, clamp, damp, lerp, seeded, rand, TAU, glowSprite,
} from './lib.js'

export class World {
  constructor(scene, renderer) {
    this.scene = scene
    this.renderer = renderer
    this.length = 44
    this.width = 6
    this.height = 3.25
    this.halfW = this.width / 2
    this.shutterZ = 18.7
    this.playerZ = 0
    this.time = 0
    this.onFlicker = null
    this.flickerCooldown = 0
    this.shuttersClosed = false
    this.shutterTarget = 3.16
    this.menuMode = true
    this.fixtures = []
    this.dust = null
    this.cones = []
    this.menuLights = []

    this.tex = {
      floor: makeFloorTexture(),
      wall: makeWallTexture(),
      ceiling: makeCeilingTexture(),
      glow: makeGlowTexture(),
      shadow: makeShadowTexture(),
      blood: makeBloodDecalTexture(3),
      splat: makeBloodTexture(7),
    }
    this.tex.floor.anisotropy = 8
    this.tex.wall.anisotropy = 8
    this.tex.ceiling.anisotropy = 4

    this._buildShell()
    this._buildDetails()
    this._buildCeiling()
    this._buildDoorsAndDecals()
    this._buildProps()
    this._buildShutters()
    this._buildLights()
    this._buildDust()
    this.setMenuMode(true)
  }

  /* ------------------------------------------------------------------ */
  /* SHELL                                                               */
  /* ------------------------------------------------------------------ */

  _buildShell() {
    const L = this.length, W = this.width, H = this.height

    const floorMat = new THREE.MeshStandardMaterial({
      map: this.tex.floor, bumpMap: this.tex.floor, bumpScale: 0.018,
      color: 0x9a9e96, roughness: 0.58, metalness: 0.18, envMapIntensity: 0.55,
    })
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, L), floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.scene.add(floor)
    this.floor = floor

    const wallMat = new THREE.MeshStandardMaterial({
      map: this.tex.wall, bumpMap: this.tex.wall, bumpScale: 0.02,
      color: 0xa6a79c, roughness: 0.86, metalness: 0.04, envMapIntensity: 0.25,
    })
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(L, H), wallMat)
      wall.rotation.y = side * -Math.PI / 2
      wall.position.set(side * (W / 2 + 0.015), H / 2, 0)
      this.scene.add(wall)
    }

    const ceilMat = new THREE.MeshStandardMaterial({
      map: this.tex.ceiling, color: 0x8f938d, roughness: 0.95, metalness: 0.02, envMapIntensity: 0.15,
    })
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, L), ceilMat)
    ceil.rotation.x = Math.PI / 2
    ceil.position.y = H
    this.scene.add(ceil)

    // end caps, lost in the fog
    const endMat = new THREE.MeshStandardMaterial({ color: 0x050708, roughness: 1 })
    for (const z of [-L / 2, L / 2]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(W + 2, H + 1), endMat)
      p.position.set(0, H / 2, z)
      if (z > 0) p.rotation.y = Math.PI
      this.scene.add(p)
    }

    // glossy puddles
    const puddleMat = new THREE.MeshStandardMaterial({
      color: 0x0a1013, roughness: 0.05, metalness: 0.95, transparent: true, opacity: 0.9,
      envMapIntensity: 1.8, depthWrite: false,
    })
    const puddleSpots = [
      [-1.1, -2.6, 1.5, 0.7], [1.8, 4.2, 1.1, 0.55], [-2.0, 9.4, 0.9, 0.5],
      [0.6, -10.8, 1.7, 0.8], [1.3, 13.2, 0.8, 0.4], [-0.4, 1.2, 0.7, 0.35],
    ]
    for (const [x, z, sx, sz] of puddleSpots) {
      const g = new THREE.CircleGeometry(1, 18)
      const m = new THREE.Mesh(g, puddleMat)
      m.rotation.x = -Math.PI / 2
      m.rotation.z = rand(0, TAU)
      m.position.set(x, 0.008, z)
      m.scale.set(sx, sz, 1)
      this.scene.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* WALL / CEILING DETAIL                                               */
  /* ------------------------------------------------------------------ */

  _buildDetails() {
    const parts = []
    const W = this.width, H = this.height, L = this.length
    const trim = '#262a26'
    const trimLight = '#3a3d35'

    // baseboards and chair rail
    for (const side of [-1, 1]) {
      addPart(parts, box(0.07, 0.19, L), trim, { pos: [side * 2.965, 0.095, 0], shade: 0.9 })
      addPart(parts, box(0.045, 0.055, L), trimLight, { pos: [side * 2.972, 0.95, 0], shade: 0.85 })
      addPart(parts, box(0.05, 0.06, L), trimLight, { pos: [side * 2.972, 2.62, 0], shade: 0.8 })
    }

    // pipes
    for (const side of [-1, 1]) {
      addPart(parts, cyl(0.045, 0.045, L, 8), '#3a3a32', {
        pos: [side * 2.9, 2.86, 0], rot: [Math.PI / 2, 0, 0], shade: 0.8, noise: 0.08,
      })
      addPart(parts, cyl(0.022, 0.022, L, 6), '#4a4238', {
        pos: [side * 2.92, 2.78, 0], rot: [Math.PI / 2, 0, 0], shade: 0.8,
      })
      for (let z = -20; z <= 20; z += 4) {
        addPart(parts, box(0.08, 0.05, 0.09), '#1d1f1c', { pos: [side * 2.94, 2.86, z], shade: 0.8 })
      }
    }
    // vertical pipes
    for (const [x, z] of [[-2.9, -8.4], [2.9, 7.6], [2.9, -14.2]]) {
      addPart(parts, cyl(0.05, 0.05, 3.1, 8), '#37362e', { pos: [x, 1.55, z], shade: 0.8 })
      addPart(parts, cyl(0.06, 0.06, 0.05, 8), '#25251f', { pos: [x, 1.1, z], shade: 0.8 })
    }

    // ceiling beams
    for (let z = -21; z <= 21; z += 2.2) {
      addPart(parts, box(W + 0.1, 0.14, 0.16), '#232521', { pos: [0, H - 0.09, z], shade: 0.85 })
    }
    // sprinkler pipe
    addPart(parts, cyl(0.03, 0.03, L, 6), '#2c2e28', { pos: [0, H - 0.28, 0], rot: [Math.PI / 2, 0, 0], shade: 0.8 })

    // hanging cables
    for (const [x, z, y] of [[-1.2, 3.0, 2.95], [0.8, -6.0, 2.92], [-2.2, -13.0, 2.9], [1.9, 11.0, 2.94]]) {
      const pts = [
        new THREE.Vector3(x, y, z),
        new THREE.Vector3(x + rand(-0.4, 0.4), y - rand(0.1, 0.3), z + 0.7),
        new THREE.Vector3(x + rand(-0.5, 0.5), y - rand(0.25, 0.5), z + 1.5),
      ]
      addPart(parts, tube(pts, 0.008, 4), '#0c0d0c', { shade: 0.9 })
    }

    // small wall vents
    for (const [side, z] of [[-1, 2.2], [1, -5.4], [-1, 12.6]]) {
      addPart(parts, box(0.02, 0.34, 0.5), '#22251f', { pos: [side * 2.99, 2.2, z], shade: 0.8 })
      for (let i = 0; i < 4; i++) {
        addPart(parts, box(0.03, 0.02, 0.46), '#151713', { pos: [side * 2.98, 2.08 + i * 0.075, z], shade: 0.8 })
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.72, metalness: 0.32, envMapIntensity: 0.5,
    })
    const mesh = mergePart(parts, mat)
    this.scene.add(mesh)
    this.detailMesh = mesh
  }

  _buildCeiling() {
    const H = this.height
    this.tubeMeshes = []
    const fixtureZ = [-18, -13.5, -9, -4.5, 0, 4.5, 9, 13.5, 18]
    const housingParts = []

    for (let i = 0; i < fixtureZ.length; i++) {
      const z = fixtureZ[i]
      // housing
      addPart(housingParts, box(1.35, 0.09, 0.28), '#24262a', { pos: [0, H - 0.055, z], shade: 0.85 })
      addPart(housingParts, box(1.4, 0.035, 0.32), '#15171a', { pos: [0, H - 0.02, z], shade: 0.8 })
      // end caps
      addPart(housingParts, box(0.06, 0.11, 0.3), '#1b1d20', { pos: [-0.69, H - 0.07, z], shade: 0.8 })
      addPart(housingParts, box(0.06, 0.11, 0.3), '#1b1d20', { pos: [0.69, H - 0.07, z], shade: 0.8 })

      // tubes (own mesh for flicker)
      const dead = i === 2 || i === 6
      const warm = i === 5 || i === 8
      const tubeColor = warm ? 0xffd7a3 : 0xd6ecff
      const tubeMat = new THREE.MeshStandardMaterial({
        color: tubeColor, emissive: tubeColor, emissiveIntensity: dead ? 0.03 : 2.6,
        roughness: 0.35, metalness: 0.0,
      })
      const tubes = []
      addPart(tubes, box(0.62, 0.045, 0.055), '#ffffff', { pos: [-0.34, H - 0.13, z], shade: 1 })
      addPart(tubes, box(0.62, 0.045, 0.055), '#ffffff', { pos: [0.34, H - 0.13, z], shade: 1 })
      const tubeMesh = mergePart(tubes, tubeMat)
      this.scene.add(tubeMesh)

      // glow sprite
      const glow = glowSprite(this.tex.glow, tubeColor, 2.8, dead ? 0 : 0.32)
      glow.position.set(0, H - 0.18, z)
      this.scene.add(glow)

      // volumetric cone
      const coneMat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(tubeColor) },
          uOpacity: { value: dead ? 0.0 : 0.075 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vN;
          varying vec3 vV;
          void main() {
            vUv = uv;
            vN = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uOpacity;
          varying vec2 vUv;
          varying vec3 vN;
          varying vec3 vV;
          void main() {
            float edge = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            float fall = pow(clamp(vUv.y, 0.0, 1.0), 1.6);
            float a = uOpacity * fall * (0.35 + 0.65 * edge);
            gl_FragColor = vec4(uColor, a);
          }
        `,
        transparent: true, depthWrite: false, side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      })
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 1.65, H - 0.2, 16, 1, true), coneMat)
      cone.position.set(0, (H - 0.2) / 2 + 0.02, z)
      this.scene.add(cone)
      this.cones.push(cone)

      this.fixtures.push({
        z, dead, warm, tubeMat, glow, cone, baseIntensity: warm ? 10 : 12,
        phase: i * 2.37 + 0.7, light: null, seed: i,
      })
      this.tubeMeshes.push(tubeMesh)
    }

    const housingMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.55, metalness: 0.55, envMapIntensity: 0.6,
    })
    const housing = mergePart(housingParts, housingMat)
    this.scene.add(housing)

    // emergency sconces (warm, steady)
    const sconceParts = []
    for (const [side, z] of [[-1, -15.5], [1, -6], [-1, 5], [1, 15.5]]) {
      addPart(sconceParts, box(0.07, 0.18, 0.34), '#2a2620', { pos: [side * 2.95, 2.22, z], shade: 0.8 })
      addPart(sconceParts, box(0.03, 0.1, 0.22), '#ff9d57', { pos: [side * 2.9, 2.22, z], shade: 1 })
    }
    const sconceMat = new THREE.MeshStandardMaterial({
      vertexColors: true, emissive: 0xff7a33, emissiveIntensity: 1.1, roughness: 0.5,
    })
    const sconce = mergePart(sconceParts, sconceMat)
    this.scene.add(sconce)
    this.sconceMat = sconceMat

    for (const [side, z] of [[-1, -15.5], [1, -6], [-1, 5], [1, 15.5]]) {
      const g = glowSprite(this.tex.glow, 0xff8a3d, 0.85, 0.3)
      g.position.set(side * 2.88, 2.22, z)
      this.scene.add(g)
    }

    // hanging bare bulb near z=8
    const bulbZ = 8.2
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.55, 4), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }))
    cable.position.set(-1.7, H - 0.35, bulbZ)
    this.scene.add(cable)
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffcf94, emissive: 0xff9d4d, emissiveIntensity: 3.4 })
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), bulbMat)
    bulb.position.set(-1.7, H - 0.65, bulbZ)
    this.scene.add(bulb)
    const bulbGlow = glowSprite(this.tex.glow, 0xffa55c, 1.5, 0.4)
    bulbGlow.position.copy(bulb.position)
    this.scene.add(bulbGlow)
    this.bulb = { mesh: bulb, mat: bulbMat, glow: bulbGlow, z: bulbZ }
  }

  /* ------------------------------------------------------------------ */
  /* DOORS / SIGNS / DECALS                                              */
  /* ------------------------------------------------------------------ */

  _buildDoorsAndDecals() {
    const parts = []
    const rng = seeded(4471)
    const doorZ = []
    for (let z = -16.2; z <= 16.3; z += 3.6) doorZ.push(z)

    for (let side of [-1, 1]) {
      for (let i = 0; i < doorZ.length; i++) {
        const z = doorZ[i]
        const x = side * 2.94
        const w = 0.95, h = 2.08
        const ajar = (side === 1 && i === 4) || (side === -1 && i === 7)
        const doorColor = i % 3 === 0 ? '#3b3a2e' : i % 3 === 1 ? '#33372f' : '#3a3028'
        // frame
        addPart(parts, box(0.09, h + 0.16, 0.11), '#25261f', { pos: [x - side * 0.02, h / 2 + 0.04, z - w / 2 - 0.07], shade: 0.8 })
        addPart(parts, box(0.09, h + 0.16, 0.11), '#25261f', { pos: [x - side * 0.02, h / 2 + 0.04, z + w / 2 + 0.07], shade: 0.8 })
        addPart(parts, box(0.09, 0.11, w + 0.24), '#25261f', { pos: [x - side * 0.02, h + 0.1, z], shade: 0.8 })

        if (ajar) {
          // dark opening
          addPart(parts, box(0.02, h, w), '#050606', { pos: [x - side * 0.06, h / 2, z], shade: 1 })
          addPart(parts, box(0.06, h, w), '#15161a', { pos: [x - side * 0.05, h / 2, z], shade: 0.7 })
        }

        // door panel
        const panelPos = [x - side * (ajar ? 0.12 : 0.045), h / 2, z]
        addPart(parts, box(0.05, h, w), doorColor, { pos: panelPos, rot: [0, ajar ? side * 0.5 : 0, 0], shade: 0.95, noise: 0.06 })
        // inset panels
        addPart(parts, box(0.06, 0.55, w - 0.22), shadeHexLocal(doorColor, 0.82), {
          pos: [x - side * 0.075, h * 0.72, z], rot: [0, ajar ? side * 0.5 : 0, 0], shade: 0.9,
        })
        addPart(parts, box(0.06, 0.6, w - 0.22), shadeHexLocal(doorColor, 0.82), {
          pos: [x - side * 0.075, h * 0.3, z], rot: [0, ajar ? side * 0.5 : 0, 0], shade: 0.9,
        })
        // handle
        addPart(parts, sphere(0.032, 8, 6), '#9a8a5e', { pos: [x - side * 0.1, 1.02, z + w * 0.32], scale: [1, 1, 0.8], shade: 1 })
        addPart(parts, cyl(0.014, 0.014, 0.08, 6), '#6d6042', { pos: [x - side * 0.07, 1.02, z + w * 0.32], rot: [0, 0, Math.PI / 2], shade: 0.9 })
        // number plate
        addPart(parts, box(0.012, 0.085, 0.13), '#8f8a76', { pos: [x - side * 0.08, 1.6, z - w * 0.32], shade: 1 })
        // scuffs
        if (rng() > 0.6) {
          addPart(parts, box(0.065, 0.04, 0.3), '#15150f', { pos: [x - side * 0.08, 0.55, z + (rng() - 0.5) * 0.4], shade: 0.7 })
        }
      }
    }

    // shutter housing + end signage mount
    for (const z of [-this.shutterZ, this.shutterZ]) {
      addPart(parts, box(6.1, 0.34, 0.4), '#20221f', { pos: [0, 3.14, z], shade: 0.8 })
      addPart(parts, box(6.1, 0.12, 0.46), '#141614', { pos: [0, 2.95, z], shade: 0.8 })
    }

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.74, metalness: 0.18, envMapIntensity: 0.4,
    })
    const mesh = mergePart(parts, mat)
    this.scene.add(mesh)

    // EXIT signs
    const signMat = new THREE.MeshStandardMaterial({
      map: makeSignTexture('EXIT', '#ff3b2f'), emissive: 0xff2a1a, emissiveIntensity: 1.6,
      roughness: 0.5, transparent: true,
    })
    for (const z of [-18.4, 18.4]) {
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.38), signMat)
      sign.position.set(0, 2.82, z - Math.sign(z) * 0.12)
      sign.rotation.y = z > 0 ? Math.PI : 0
      this.scene.add(sign)
      const glow = glowSprite(this.tex.glow, 0xff2a1a, 1.8, 0.25)
      glow.position.set(0, 2.82, z - Math.sign(z) * 0.16)
      this.scene.add(glow)
    }

    // graffiti
    const graff = [
      { text: 'NO WAY OUT', color: '#aebba6', x: -1, z: -3.2, y: 1.5, w: 3.2, h: 1.1, rot: -0.03 },
      { text: '出口', color: '#b13a2c', x: 1, z: 6.4, y: 1.7, w: 0.9, h: 1.7, vertical: true, rot: 0.02 },
      { text: 'RUN', color: '#c3b98d', x: 1, z: -11.6, y: 1.3, w: 2.0, h: 0.9, rot: 0.05 },
      { text: '死', color: '#8c2a22', x: -1, z: 13.2, y: 1.8, w: 1.1, h: 1.3, rot: -0.04 },
    ]
    for (const g of graff) {
      const tex = makeGraffitiTexture(g.text, g.color, g.vertical)
      const mat = new THREE.MeshStandardMaterial({
        map: tex, transparent: true, roughness: 1, metalness: 0, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2,
      })
      const m = new THREE.Mesh(new THREE.PlaneGeometry(g.w, g.h), mat)
      m.position.set(g.x * 2.975, g.y, g.z)
      m.rotation.y = g.x > 0 ? -Math.PI / 2 : Math.PI / 2
      m.rotation.z = g.rot
      this.scene.add(m)
    }

    // posters
    const posterTex = makePosterTexture()
    const posterMat = new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.95, metalness: 0, side: THREE.DoubleSide })
    for (const [side, z, y] of [[-1, -8.6, 1.55], [1, 2.0, 1.62], [-1, 16.0, 1.4]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.92), posterMat)
      m.position.set(side * 2.965, y, z)
      m.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2
      m.rotation.z = rand(-0.05, 0.05)
      this.scene.add(m)
    }

    // blood on the walls
    const bloodMat = new THREE.MeshStandardMaterial({
      map: this.tex.splat, transparent: true, depthWrite: false, roughness: 0.85,
      color: 0x8a1610, polygonOffset: true, polygonOffsetFactor: -2,
    })
    for (const [side, z, y, s] of [[1, 5.2, 1.35, 1.4], [-1, -9.4, 1.1, 1.1], [1, 12.2, 1.6, 0.9]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), bloodMat)
      m.position.set(side * 2.958, y, z)
      m.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2
      m.rotation.z = rand(0, TAU)
      this.scene.add(m)
    }
    // blood on the floor
    const floorBlood = new THREE.MeshStandardMaterial({
      map: this.tex.blood, transparent: true, depthWrite: false, roughness: 0.55,
      color: 0x8d1510, polygonOffset: true, polygonOffsetFactor: -2,
    })
    for (const [x, z, s] of [[0.4, 7.5, 1.5], [-1.2, -5.6, 1.1], [1.7, -13.8, 0.9], [0.1, 14.6, 1.2]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), floorBlood)
      m.rotation.x = -Math.PI / 2
      m.rotation.z = rand(0, TAU)
      m.position.set(x, 0.012, z)
      this.scene.add(m)
    }
  }

  /* ------------------------------------------------------------------ */
  /* PROPS                                                               */
  /* ------------------------------------------------------------------ */

  _buildProps() {
    const parts = []
    const rng = seeded(8823)

    // overturned service cart
    const cartX = 2.15, cartZ = 6.4
    addPart(parts, box(0.62, 0.05, 1.0), '#5b5a50', { pos: [cartX, 0.78, cartZ], rot: [0, 0.3, 0.35], shade: 0.8 })
    addPart(parts, box(0.6, 0.04, 0.9), '#4b4b43', { pos: [cartX, 0.5, cartZ], rot: [0, 0.3, 0.35], shade: 0.75 })
    for (const dz of [-0.42, 0.42]) {
      addPart(parts, cyl(0.018, 0.018, 0.7, 6), '#35352f', { pos: [cartX + 0.2, 0.5, cartZ + dz], rot: [0.6, 0, 0.3], shade: 0.7 })
    }
    for (const [dx, dz] of [[-0.22, -0.34], [-0.22, 0.34], [0.22, -0.34], [0.22, 0.34]]) {
      addPart(parts, cyl(0.06, 0.06, 0.03, 8), '#191919', { pos: [cartX + dx, 0.32, cartZ + dz], rot: [0, 0, Math.PI / 2], shade: 0.8 })
    }
    // spilled trays
    addPart(parts, box(0.35, 0.015, 0.5), '#6b6a5f', { pos: [1.2, 0.02, 5.7], rot: [0, 0.7, 0.05], shade: 0.9 })
    addPart(parts, box(0.3, 0.015, 0.44), '#55544c', { pos: [1.55, 0.03, 7.0], rot: [0, -0.4, 0.02], shade: 0.9 })

    // crates
    for (const [x, z, s, r] of [[-2.15, -11.6, 0.62, 0.2], [-2.35, -10.9, 0.5, -0.3], [-1.7, -11.2, 0.44, 0.6]]) {
      addPart(parts, box(s, s, s), '#4a3a28', { pos: [x, s / 2, z], rot: [0, r, 0], shade: 0.9, noise: 0.09 })
      addPart(parts, box(s + 0.02, 0.035, s + 0.02), '#2b2218', { pos: [x, s * 0.85, z], rot: [0, r, 0], shade: 0.8 })
      addPart(parts, box(s + 0.02, 0.035, s + 0.02), '#2b2218', { pos: [x, s * 0.2, z], rot: [0, r, 0], shade: 0.8 })
    }

    // broken chair
    addPart(parts, box(0.44, 0.04, 0.44), '#3a3126', { pos: [2.2, 0.46, 12.0], rot: [0.1, 0.4, 0.05], shade: 0.85 })
    addPart(parts, box(0.44, 0.5, 0.04), '#3a3126', { pos: [2.25, 0.7, 12.2], rot: [-0.15, 0.4, 0.05], shade: 0.8 })
    for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
      addPart(parts, box(0.035, 0.46, 0.035), '#2a2319', { pos: [2.2 + dx, 0.23, 12.0 + dz], rot: [0.05, 0, 0.04], shade: 0.8 })
    }

    // fire extinguisher
    addPart(parts, cyl(0.075, 0.075, 0.42, 10), '#8f1f17', { pos: [2.82, 0.22, -3.4], shade: 0.95 })
    addPart(parts, cyl(0.05, 0.05, 0.1, 8), '#1c1c1c', { pos: [2.82, 0.47, -3.4], shade: 0.8 })
    addPart(parts, tube([new THREE.Vector3(2.8, 0.45, -3.4), new THREE.Vector3(2.72, 0.3, -3.36), new THREE.Vector3(2.7, 0.15, -3.3)], 0.012, 4), '#121212', { shade: 0.8 })

    // trash bags
    for (let i = 0; i < 9; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const z = -17 + rng() * 33
      const x = side * (2.35 + rng() * 0.35)
      addPart(parts, sphere(0.22 + rng() * 0.12, 9, 7), '#141614', {
        pos: [x, 0.17 + rng() * 0.06, z], scale: [1.15, 0.85, 1.1], rot: [0, rng() * TAU, 0], shade: 0.8, noise: 0.1,
      })
    }

    // bottles and cans
    for (let i = 0; i < 14; i++) {
      const x = rand(-2.3, 2.3), z = rand(-16, 16)
      if (rng() > 0.5) {
        addPart(parts, cyl(0.032, 0.032, 0.18, 7), '#243026', { pos: [x, 0.09, z], rot: [0, 0, Math.PI / 2], shade: 0.8 })
      } else {
        addPart(parts, cyl(0.028, 0.028, 0.12, 7), '#5a5a52', { pos: [x, 0.06, z], rot: [0.2, 0, Math.PI / 2], shade: 0.8 })
      }
    }

    // scattered papers
    for (let i = 0; i < 30; i++) {
      addPart(parts, box(0.21, 0.002, 0.29), rng() > 0.6 ? '#a9a493' : '#8c887a', {
        pos: [rand(-2.6, 2.6), 0.006, rand(-18, 18)],
        rot: [0, rand(0, TAU), 0], shade: 0.9, noise: 0.06,
      })
    }

    // debris chunks
    for (let i = 0; i < 18; i++) {
      addPart(parts, box(rand(0.03, 0.12), rand(0.02, 0.05), rand(0.03, 0.12)), '#5b584c', {
        pos: [rand(-2.7, 2.7), 0.02, rand(-18, 18)], rot: [rand(0, 1), rand(0, TAU), rand(0, 1)], shade: 0.8,
      })
    }

    // a dropped machete near the far end (environmental storytelling)
    addPart(parts, box(0.02, 0.02, 0.6), '#6d7272', { pos: [1.9, 0.03, -15.0], rot: [0, 0.7, 0], shade: 1 })
    addPart(parts, box(0.05, 0.04, 0.14), '#171412', { pos: [1.98, 0.03, -15.28], rot: [0, 0.7, 0], shade: 0.9 })

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.78, metalness: 0.2, envMapIntensity: 0.45,
    })
    const mesh = mergePart(parts, mat)
    this.scene.add(mesh)
    this.propsMesh = mesh
  }

  /* ------------------------------------------------------------------ */
  /* SHUTTERS                                                            */
  /* ------------------------------------------------------------------ */

  _buildShutters() {
    this.shutters = []
    for (const z of [-this.shutterZ, this.shutterZ]) {
      const group = new THREE.Group()
      group.position.set(0, 3.16, z)
      const parts = []
      for (let i = 0; i < 22; i++) {
        const y = -0.07 - i * 0.145
        addPart(parts, box(5.9, 0.145, 0.07), i % 2 ? '#333632' : '#2c2f2b', { pos: [0, y, 0], shade: 0.85 })
        addPart(parts, box(5.9, 0.018, 0.085), '#191b19', { pos: [0, y + 0.068, 0], shade: 0.8 })
      }
      addPart(parts, box(5.9, 0.2, 0.1), '#1e201d', { pos: [0, -3.22, 0], shade: 0.8 })
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.62, envMapIntensity: 0.8 })
      const mesh = mergePart(parts, mat)
      group.add(mesh)
      this.scene.add(group)
      this.shutters.push({ group, z, closed: false })
    }
  }

  /* ------------------------------------------------------------------ */
  /* LIGHTS                                                              */
  /* ------------------------------------------------------------------ */

  _buildLights() {
    const scene = this.scene
    scene.fog = new THREE.FogExp2(0x070a0c, 0.041)
    scene.background = new THREE.Color(0x050708)

    this.hemi = new THREE.HemisphereLight(0x7d93a5, 0x17110e, 0.42)
    scene.add(this.hemi)

    this.key = new THREE.DirectionalLight(0xa9c2d8, 0.62)
    this.key.position.set(2.5, 8, 5)
    scene.add(this.key)
    this.rim = new THREE.DirectionalLight(0xff6b3a, 0.34)
    this.rim.position.set(-3, 3.5, -9)
    scene.add(this.rim)

    // practical point lights at alternating fixtures
    const lightZ = [-13.5, -4.5, 4.5, 13.5]
    for (let i = 0; i < lightZ.length; i++) {
      const z = lightZ[i]
      const fixture = this.fixtures.find((f) => Math.abs(f.z - z) < 0.01)
      const color = fixture && fixture.warm ? 0xffc58a : 0xcfe6ff
      const l = new THREE.PointLight(color, fixture && fixture.dead ? 0 : 11, 12, 2)
      l.position.set(0, 2.92, z)
      scene.add(l)
      if (fixture) fixture.light = l
      else this.fixtures.push({ z, dead: false, light: l, baseIntensity: 11, phase: i, tubeMat: null, glow: null, cone: null, warm: false })
    }

    // warm bulb light
    this.bulbLight = new THREE.PointLight(0xff9a4e, 7, 6.5, 2)
    this.bulbLight.position.set(-1.7, 2.55, 8.2)
    scene.add(this.bulbLight)

    // red end glow
    this.endLight = new THREE.PointLight(0xff2a1a, 5, 8, 2)
    this.endLight.position.set(0, 2.7, 18.1)
    scene.add(this.endLight)

    // menu lighting
    const ml1 = new THREE.PointLight(0xffd6a8, 24, 8, 2)
    ml1.position.set(-0.4, 2.5, 3.4)
    scene.add(ml1)
    const ml2 = new THREE.PointLight(0x7fd8ff, 18, 9, 2)
    ml2.position.set(2.2, 2.2, -1.6)
    scene.add(ml2)
    this.menuLights = [ml1, ml2]
    this.menuLights.forEach((l) => (l.visible = true))
  }

  /* ------------------------------------------------------------------ */
  /* DUST                                                                */
  /* ------------------------------------------------------------------ */

  _buildDust() {
    const count = 520
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    this.dustSeed = new Float32Array(count * 2)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rand(-2.9, 2.9)
      pos[i * 3 + 1] = rand(0.05, 3.15)
      pos[i * 3 + 2] = rand(-20, 20)
      this.dustSeed[i * 2] = rand(0, TAU)
      this.dustSeed[i * 2 + 1] = rand(0.2, 1)
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({
      size: 0.028, map: this.tex.glow, transparent: true, opacity: 0.34,
      color: 0xc9d4cf, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    })
    const points = new THREE.Points(geo, mat)
    points.frustumCulled = false
    this.scene.add(points)
    this.dust = points
  }

  /* ------------------------------------------------------------------ */
  /* MODES / ANIMATION                                                   */
  /* ------------------------------------------------------------------ */

  setMenuMode(on) {
    this.menuMode = on
    for (const l of this.menuLights) l.visible = on
    this.hemi.intensity = on ? 0.5 : 0.42
    this.key.intensity = on ? 0.9 : 0.62
    this.rim.intensity = on ? 0.6 : 0.34
    this.scene.fog.density = on ? 0.05 : 0.041
  }

  setShutters(closed, instant = false) {
    this.shuttersClosed = closed
    this.shutterTarget = closed ? 0 : 3.16
    if (instant) {
      for (const s of this.shutters) {
        s.group.position.y = this.shutterTarget
        s.closed = closed
      }
    }
  }

  update(dt, time, playerZ = 0) {
    this.time = time
    this.playerZ = playerZ
    const t = time

    // shutter motion
    for (const s of this.shutters) {
      const target = this.shuttersClosed ? 0 : 3.16
      const prev = s.group.position.y
      s.group.position.y = damp(s.group.position.y, target, 7, dt)
      if (this.shuttersClosed && !s.closed && s.group.position.y < 0.03) {
        s.closed = true
        if (this.onShutterSlam) this.onShutterSlam(s.z)
      }
      if (!this.shuttersClosed && s.closed && s.group.position.y > 2.6) s.closed = false
      if (Math.abs(prev - s.group.position.y) > 0.001 && this.onShutterMove) this.onShutterMove(s.z)
    }

    // fixture flicker
    this.flickerCooldown = Math.max(0, this.flickerCooldown - dt)
    for (const f of this.fixtures) {
      if (f.dead) {
        if (f.tubeMat) f.tubeMat.emissiveIntensity = 0.02 + Math.max(0, Math.sin(t * 0.7 + f.phase)) * 0.04
        continue
      }
      const n1 = Math.sin(t * 2.3 + f.phase * 3.1) * 0.5 + 0.5
      const n2 = Math.sin(t * 11.7 + f.phase * 8.3) * 0.5 + 0.5
      let flick = 0.86 + n1 * 0.1 + n2 * 0.04
      const drop = Math.sin(t * 0.63 + f.phase * 5.1)
      let blackout = 0
      if (drop > 0.975) {
        const burst = Math.sin(t * 34 + f.phase) > 0.2 ? 0.06 : 0.9
        flick *= burst
        blackout = 1
      }
      if (Math.sin(t * 7.3 + f.phase * 2.2) > 0.992) flick *= 0.25
      if (f.tubeMat) f.tubeMat.emissiveIntensity = 0.9 + flick * 4.6
      if (f.glow) f.glow.material.opacity = flick * 0.42
      if (f.cone) f.cone.material.uniforms.uOpacity.value = flick * 0.085
      if (f.light) f.light.intensity = f.baseIntensity * flick
      if (blackout && Math.abs(f.z - playerZ) < 11 && this.flickerCooldown <= 0) {
        this.flickerCooldown = 1.4 + Math.random() * 2.5
        if (this.onFlicker) this.onFlicker(f.z)
      }
    }

    // bulb flicker
    if (this.bulb) {
      const bf = 0.7 + Math.sin(t * 3.7) * 0.12 + Math.sin(t * 17) * 0.05 + (Math.sin(t * 0.9) > 0.96 ? -0.5 : 0)
      this.bulb.mat.emissiveIntensity = 1.5 + bf * 2.4
      this.bulb.glow.material.opacity = bf * 0.5
      this.bulbLight.intensity = 7 * clamp(bf, 0.2, 1.2)
    }
    this.endLight.intensity = 4.5 + Math.sin(t * 2.1) * 0.8

    // sconces pulse subtly
    if (this.sconceMat) this.sconceMat.emissiveIntensity = 1.0 + Math.sin(t * 1.3) * 0.12

    // dust drift
    if (this.dust) {
      const p = this.dust.geometry.attributes.position
      const arr = p.array
      for (let i = 0; i < arr.length / 3; i++) {
        const s = this.dustSeed[i * 2]
        arr[i * 3] += Math.sin(t * 0.2 + s) * 0.0015
        arr[i * 3 + 1] += Math.sin(t * 0.33 + s * 2.1) * 0.0012 + 0.0006
        arr[i * 3 + 2] += 0.0018 * this.dustSeed[i * 2 + 1]
        if (arr[i * 3 + 1] > 3.18) arr[i * 3 + 1] = 0.06
        if (arr[i * 3] > 2.9) arr[i * 3] = -2.9
        if (arr[i * 3] < -2.9) arr[i * 3] = 2.9
        if (arr[i * 3 + 2] > playerZ + 16) arr[i * 3 + 2] = playerZ - 16
        if (arr[i * 3 + 2] < playerZ - 16) arr[i * 3 + 2] = playerZ + 16
      }
      p.needsUpdate = true
    }
  }
}

function shadeHexLocal(hex, f) {
  const c = new THREE.Color(hex)
  c.multiplyScalar(f)
  return '#' + c.getHexString()
}
