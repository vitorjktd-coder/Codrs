import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const FinalGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uDamage: { value: 0 },
    uFear: { value: 0 },
    uCold: { value: 0.5 },
    uResolution: { value: new THREE.Vector2(1280, 720) }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uDamage;
    uniform float uFear;
    uniform float uCold;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      vec2 p = uv - 0.5;
      float radial = length(p * vec2(1.12, 1.0));

      // subtle lens breathing when the thing is close
      float pulse = uFear * 0.0018 * sin(uTime * 5.0);
      uv += p * pulse;
      uv.x += sin(uv.y * 9.0 + uTime * 0.7) * 0.0004 * uFear;

      float ca = 0.0009 + uFear * 0.0022 + uDamage * 0.004;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + p * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - p * ca).b;

      // cold shadow grade
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(luma), 0.16 + uFear * 0.22);
      col.b *= 1.04;
      col.r *= 0.985;
      col += vec3(0.006, 0.014, 0.022) * (1.0 - luma);

      // vignette
      float vig = smoothstep(0.96, 0.22, radial);
      col *= mix(0.18, 1.0, vig);

      // icy corners
      float frost = smoothstep(0.5, 0.95, radial) * (0.35 + uCold * 0.65);
      float crystal = hash(floor(uv * uResolution * 0.35) + floor(uTime * 2.0));
      col += vec3(0.045, 0.075, 0.1) * frost * (0.6 + crystal * 0.5);

      // damage flash
      float dmgEdge = smoothstep(0.18, 0.8, radial);
      col += vec3(0.72, 0.03, 0.02) * uDamage * dmgEdge * (0.55 + 0.45 * sin(uTime * 22.0));

      // grain
      float g = hash(uv * uResolution + fract(uTime) * 91.7) - 0.5;
      col += g * (0.028 + uFear * 0.022);

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

export class Effects {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.composer = new EffectComposer(renderer);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth * 0.5, window.innerHeight * 0.5),
      0.42,
      0.6,
      0.8
    );
    this.composer.addPass(this.bloomPass);

    this.grade = new ShaderPass(FinalGradeShader);
    this.composer.addPass(this.grade);

    this.output = new OutputPass();
    this.composer.addPass(this.output);
    this.postEnabled = true;
    this.composerPixelRatio = 1;
    this._width = window.innerWidth;
    this._height = window.innerHeight;
    this._lastComposerSize = '';
  }

  setPostEnabled(enabled) {
    const changed = this.postEnabled !== enabled;
    this.postEnabled = enabled;
    if (enabled && changed) this._resizeComposer();
  }

  setPixelRatio(ratio) {
    this.composerPixelRatio = ratio;
    if (this.postEnabled) this._resizeComposer();
  }

  setSize(w, h) {
    this._width = w;
    this._height = h;
    this.grade.uniforms.uResolution.value.set(w, h);
    if (this.postEnabled) this._resizeComposer();
  }

  // Skip allocating full-resolution render targets when post-processing is off.
  _resizeComposer() {
    const key = `${this._width}x${this._height}@${this.composerPixelRatio}`;
    if (key === this._lastComposerSize) return;
    this._lastComposerSize = key;
    this.composer.setPixelRatio(this.composerPixelRatio);
    this.composer.setSize(this._width, this._height);
  }

  update(time, damage, fear, cold = 0.5) {
    this.grade.uniforms.uTime.value = time;
    this.grade.uniforms.uDamage.value = damage;
    this.grade.uniforms.uFear.value = fear;
    this.grade.uniforms.uCold.value = cold;
  }

  render(dt) {
    if (this.postEnabled) {
      this.composer.render(dt);
    } else {
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.scene, this.camera);
    }
  }
}
