import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js';

/* ============================================================
   Licensed character visuals.

   The gameplay rig stays procedural: it owns hit timing, hand and
   ankle positions, shadows and damage flashes. This layer swaps in
   a downloaded, skinned character on top of that rig, drives the
   authored animation for strikes, and manually layers locomotion
   and hit reactions over the base guard pose.
   ============================================================ */

const X_AXIS = new THREE.Vector3(1, 0, 0);
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const _q = new THREE.Quaternion();
const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _vA = new THREE.Vector3();

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (v, target, lambda, dt) => v + (target - v) * (1 - Math.exp(-lambda * dt));

// Mixamo rigs differ only in their numeric bone suffixes, so strip the prefix
// and trailing indices before comparing names across models.
function normalizeBoneName(name) {
  return name
    .replace(/^mixamorig:?/i, '')
    .replace(/_\d+(_\d+)*$/, '')
    .replace(/[\s:_-]+/g, '')
    .toLowerCase();
}

/* Attribution lives beside every GLB in public/models. */
const VISUALS = {
  lin: {
    file: 'lin_fighter.glb',
    height: 1.72,
    attackRange: [1.95, 3.15],
    maxMetalness: 0.18,
    materials: {
      Bodymat: { roughness: 0.62, metalness: 0.02 },
      Hairmat: { color: 0x241812, roughness: 0.6, metalness: 0 },
      Hatmat: { color: 0x1a191f, roughness: 0.72, metalness: 0.04 },
      Maskmat: { color: 0x22212a, roughness: 0.66, metalness: 0.04 },
      Glovemat: { color: 0xd9d2c4, roughness: 0.58, metalness: 0.02 },
      Shoesmat: { color: 0x0c0c0f, roughness: 0.55, metalness: 0.08 },
      Bottommat: { color: 0x16151a, roughness: 0.62, metalness: 0.08 },
      Topmat: { color: 0x242028, roughness: 0.55, metalness: 0.12 },
    },
  },
  boyka: {
    // Optimised from "Muay Thai Fighter" by Dakta.Grower.Nzl (CC BY), used as
    // the Yuri Boyka likeness. 53k tris, two draw calls, two 1k textures.
    file: 'boyka_fighter.glb',
    height: 1.86,
    rig: 'clip',
    clipBank: 'thug',
    maxMetalness: 0.12,
    materials: {
      Mat_Body: { roughness: 0.8, metalness: 0 },
      Mat_Accessories: { roughness: 0.64, metalness: 0.04 },
    },
  },
  thug: {
    file: 'thug_trim.glb',
    height: 1.82,
    rig: 'clip',
    maxMetalness: 0.04,
    materials: {
      body_upper: { roughness: 0.9, metalness: 0 },
      head: { roughness: 0.85, metalness: 0 },
      legs: { roughness: 0.9, metalness: 0 },
      shoes: { roughness: 0.72, metalness: 0.06 },
    },
    // Per-material tints keep skin and shoes natural while making the street
    // variants read as different people at a glance.
    materialTints: {
      machete: { body_upper: 0x5d6b82, legs: 0x3b4250, shoes: 0x2a2a2e },
      bruiser: { body_upper: 0xb8784e, legs: 0x6d4a30, shoes: 0x2f2a24 },
    },
  },
  enforcer: {
    file: 'enforcer_trim.glb',
    height: 1.88,
    rig: 'generic',
    weapon: 'machete',
    maxMetalness: 0.22,
    materials: {},
  },
};

const loader = new GLTFLoader();
const cache = new Map();

function applyMaterialConfig(material, config) {
  if (!material) return;
  if (material.isMeshStandardMaterial) {
    material.metalness = Math.min(material.metalness ?? 0, config.maxMetalness ?? 0.25);
    if (material.roughness !== undefined) material.roughness = Math.max(material.roughness, 0.45);
    material.envMapIntensity = 0.7;
  }
  const override = config.materials[material.name];
  if (!override) return;
  if (override.color !== undefined && material.color) material.color.setHex(override.color);
  if (override.roughness !== undefined) material.roughness = override.roughness;
  if (override.metalness !== undefined) material.metalness = override.metalness;
}

function prepareSource(root, config) {
  root.traverse((node) => {
    if (!node.isMesh) return;
    // The fighters already have a soft blob shadow. Skinned shadow casting is
    // expensive with this many corridor lights, so keep it off.
    node.castShadow = false;
    node.receiveShadow = false;
    node.frustumCulled = false;
    const mats = Array.isArray(node.material) ? node.material : [node.material];
    for (const material of mats) applyMaterialConfig(material, config);
  });
}

function load(key) {
  const config = VISUALS[key];
  if (!config) return Promise.resolve(null);
  if (cache.has(key)) return cache.get(key);
  const url = new URL(`models/${config.file}`, document.baseURI).href;
  const promise = loader.loadAsync(url)
    .then((gltf) => {
      prepareSource(gltf.scene, config);
      return gltf;
    })
    .catch((error) => {
      console.warn(`Character model “${key}” could not be loaded; using the procedural rig.`, error);
      return null;
    });
  cache.set(key, promise);
  return promise;
}

export function preloadCharacterVisuals() {
  return Promise.all(['lin', 'boyka', 'thug'].map(load));
}

export function preloadCharacterVisual(key) {
  return load(key);
}

export function attachCharacterVisual(fighter, key) {
  if (!VISUALS[key]) return;
  load(key).then((gltf) => {
    if (!gltf || fighter.disposed) return;
    try {
      fighter.glbVisual = new CharacterVisual(fighter, gltf, VISUALS[key]);
    } catch (error) {
      console.warn(`Character model “${key}” could not be mounted; keeping the procedural rig.`, error);
    }
  });
}

class CharacterVisual {
  constructor(fighter, gltf, config) {
    this.fighter = fighter;
    this.config = config;
    this.flash = 0;
    this.time = Math.random() * 4;
    this.stepPhase = 0;
    this.specialTime = 0;
    this.materials = [];
    this.bones = {};

    this.model = cloneSkeleton(gltf.scene);
    this.model.rotation.y = config.yaw || 0;

    this.model.traverse((node) => {
      if (!node.isMesh) return;
      node.castShadow = false;
      node.receiveShadow = false;
      node.frustumCulled = false;
      if (Array.isArray(node.material)) {
        node.material = node.material.map((material) => this.cloneMaterial(material));
      } else {
        node.material = this.cloneMaterial(node.material);
      }
    });

    this.collectBones();
    // Support points used to keep locomotion feet planted: ankles for heel
    // strike, toe bases for toe-off. Generic rigs may not expose toes.
    this.supportBones = [this.bones.leftFoot, this.bones.rightFoot, this.bones.leftToe, this.bones.rightToe]
      .filter(Boolean);

    // Bones are still in their bind pose here, before any action plays. These
    // rest rotations are the target side of the clip-bank retarget.
    this.restRotations = new Map();
    this.model.traverse((node) => {
      if (!node.isBone) return;
      const key = normalizeBoneName(node.name);
      if (!this.restRotations.has(key)) this.restRotations.set(key, node.quaternion.clone());
    });

    // Normalise the bind pose into a 1.7–1.9 m fighter with feet on the floor.
    this.model.updateMatrixWorld(true);
    _box.setFromObject(this.model).getSize(_size);
    const scale = config.height / Math.max(0.1, _size.y);
    this.model.scale.setScalar(scale);
    this.model.updateMatrixWorld(true);
    _box.setFromObject(this.model).getCenter(_center);
    this.model.position.x -= _center.x;
    this.model.position.z -= _center.z;
    this.model.position.y -= _box.min.y;

    this.group = new THREE.Group();
    this.group.add(this.model);
    fighter.root.add(this.group);
    fighter.body.visible = false;

    this.setupAnimation(gltf.animations);

    // A guard pose is usually a little shorter than the bind pose; lift the
    // model so the lowest visible vertex still rests on the floor.
    this.snapToFloor();
    // Remember where the idle pose sits, then measure how high its support
    // points are. Locomotion clips are retargeted from another skeleton and
    // have their hip translation stripped, so their legs lift both feet off
    // the floor. Tracking this reference lets us re-plant the support foot.
    this.baseY = this.model.position.y;
    this.restFootY = this.measureFootY();
    if (config.weapon === 'machete' || this.fighter.opts?.weapon === 'machete') this.attachWeapon();
  }

  // Lowest support-point position in the fighter's local space. Ankles cover
  // heel strike; toe bases cover toe-off, when the heel lifts and the ball of
  // the foot carries the weight. The GLB is mounted on the procedural root, so
  // local space ignores world placement and only the model's own vertical
  // offset (baseY + grounding correction) remains.
  measureFootY() {
    if (!this.supportBones?.length) return null;
    const root = this.fighter.root;
    root.updateMatrixWorld(true);
    let lowest = Infinity;
    for (const bone of this.supportBones) {
      _vA.copy(bone.getWorldPosition(_vA));
      root.worldToLocal(_vA);
      lowest = Math.min(lowest, _vA.y);
    }
    return lowest;
  }

  cloneMaterial(source) {
    if (!source) return source;
    const material = source.clone();
    applyMaterialConfig(material, this.config);
    const key = this.fighter.characterKey;
    const tint = this.config.materialTints?.[key]?.[material.name];
    if (tint !== undefined && tint !== 0xffffff && material.color) {
      material.color.multiply(new THREE.Color(tint));
    }
    if (material.emissive) material.userData.baseEmissive = material.emissive.clone();
    this.materials.push(material);
    return material;
  }

  collectBones() {
    if (this.config.rig === 'generic') this.collectGenericBones();
    else this.collectMixamoBones();
  }

  collectMixamoBones() {
    this.model.traverse((node) => {
      if (!node.isBone) return;
      const n = node.name;
      if (n.includes('Hips')) this.bones.hips = node;
      else if (n.includes('Spine1')) this.bones.spine1 = node;
      else if (n.includes('Spine2')) this.bones.spine2 = node;
      else if (n.includes('Spine_')) this.bones.spine = node;
      else if (n.includes('Neck')) this.bones.neck = node;
      else if (n.includes('Head_')) this.bones.head = node;
      else if (n.includes('LeftUpLeg')) this.bones.leftUpLeg = node;
      else if (n.includes('RightUpLeg')) this.bones.rightUpLeg = node;
      else if (n.includes('LeftLeg')) this.bones.leftLeg = node;
      else if (n.includes('RightLeg')) this.bones.rightLeg = node;
      else if (n.includes('LeftFoot')) this.bones.leftFoot = node;
      else if (n.includes('RightFoot')) this.bones.rightFoot = node;
      else if (n.includes('LeftToeBase')) this.bones.leftToe = node;
      else if (n.includes('RightToeBase')) this.bones.rightToe = node;
      else if (n.includes('LeftForeArm')) this.bones.leftForeArm = node;
      else if (n.includes('RightForeArm')) this.bones.rightForeArm = node;
      else if (n.includes('LeftHand_')) this.bones.leftHand = node;
      else if (n.includes('RightHand_')) this.bones.rightHand = node;
      else if (n.includes('LeftArm')) this.bones.leftArm = node;
      else if (n.includes('RightArm')) this.bones.rightArm = node;
    });
  }

  collectGenericBones() {
    this.model.traverse((node) => {
      if (!node.isBone) return;
      const n = node.name;
      if (n.startsWith('Hips')) this.bones.hips = node;
      else if (n.startsWith('Spine 1')) this.bones.spine1 = node;
      else if (n.startsWith('Chest')) this.bones.spine2 = node;
      else if (n.startsWith('Spine_')) this.bones.spine = node;
      else if (n.startsWith('Neck')) this.bones.neck = node;
      else if (n.startsWith('Head')) this.bones.head = node;
      else if (n.startsWith('Upper_Arm_L')) this.bones.leftArm = node;
      else if (n.startsWith('Lower_Arm_L')) this.bones.leftForeArm = node;
      else if (n.startsWith('Hand_L')) this.bones.leftHand = node;
      else if (n.startsWith('Upper_Arm_R')) this.bones.rightArm = node;
      else if (n.startsWith('Lower_Arm_R')) this.bones.rightForeArm = node;
      else if (n.startsWith('Hand_R')) this.bones.rightHand = node;
      else if (n.startsWith('Upper_Leg_L')) this.bones.leftUpLeg = node;
      else if (n.startsWith('Lower_Leg_L')) this.bones.leftLeg = node;
      else if (n.startsWith('Foot_L')) this.bones.leftFoot = node;
      else if (n.startsWith('Upper_Leg_R')) this.bones.rightUpLeg = node;
      else if (n.startsWith('Lower_Leg_R')) this.bones.rightLeg = node;
      else if (n.startsWith('Foot_R')) this.bones.rightFoot = node;
    });
  }

  setupAnimation(animations) {
    this.mixer = new THREE.AnimationMixer(this.model);
    if (this.config.rig === 'generic') {
      const find = (pattern) => animations.find((clip) => pattern.test(clip.name));
      this.idleAction = this.makeLoopAction(find(/idle/i));
      this.walkAction = this.makeLoopAction(find(/walk/i));
      this.runAction = this.makeLoopAction(find(/run/i));
      if (this.idleAction) this.idleAction.setEffectiveWeight(1);
      this.mixer.update(0);
      return;
    }

    if (this.config.rig === 'clip') {
      const find = (pattern) => animations.find((clip) => pattern.test(clip.name));
      this.idleAction = this.makeLoopAction(find(/^Idle$/i));
      this.walkAction = this.makeLoopAction(find(/^Walking$/i));
      this.runAction = this.makeLoopAction(find(/^Running$/i));
      this.punchAction = this.makeOneShot(find(/^Boxing_1$/i));
      this.punch2Action = this.makeOneShot(find(/^Boxing_2$/i) || find(/^Boxing_1$/i));
      this.hitAction = this.makeOneShot(find(/^Hit$/i));
      if (this.idleAction) this.idleAction.setEffectiveWeight(1);
      this.mixer.update(0);
      if (this.config.clipBank) this.mountClipBank(this.config.clipBank);
      return;
    }

    const clip = animations[0] || null;
    if (!clip) return;
    this.clip = clip;
    this.baseAction = this.makeAction(clip, 'guard', null, null);
    this.baseAction.play();
    this.baseAction.paused = true;
    this.baseAction.time = 0;
    this.baseAction.setEffectiveWeight(1);
    this.attackAction = this.makeAction(clip, 'attack', this.config.attackRange[0], this.config.attackRange[1]);
    this.attackAction.play();
    this.attackAction.paused = true;
    this.attackAction.time = 0;
    this.attackAction.setEffectiveWeight(0);
    this.mixer.update(0);
  }

  mountClipBank(key) {
    load(key).then((gltf) => {
      if (!gltf || !this.model || this.clipBankMounted) return;
      this.clipBankMounted = true;
      const clips = gltf.animations || [];
      const find = (pattern) => clips.find((clip) => pattern.test(clip.name));
      const walk = find(/^Walking$/i);
      const run = find(/^Running$/i);
      const punch1 = find(/^Boxing_1$/i);
      const punch2 = find(/^Boxing_2$/i);
      const kick = find(/^Kick_1$/i) || find(/^Kick_2$/i);
      const hit = find(/^Hit$/i);

      // The source skeletons share Mixamo-style names but not the same bind
      // orientation (the thug's hips are rotated 90°). Retargeting needs each
      // clip rotation expressed relative to its source bind pose and then
      // rebased onto this model's bind pose, otherwise the whole fighter tips
      // over as soon as a retargeted clip plays.
      const sourceRest = new Map();
      gltf.scene?.traverse((node) => {
        if (!node.isBone) return;
        const key = normalizeBoneName(node.name);
        if (!sourceRest.has(key)) sourceRest.set(key, node.quaternion.clone());
      });

      // These long clips contain several strikes. Crop each action around the
      // strike that matches the gameplay pose, so the impact frame lands near
      // the move's active window instead of flashing through the whole combo.
      const slice = (clip, name, start, end) => {
        if (!clip) return null;
        const fps = 30;
        const cut = THREE.AnimationUtils.subclip(
          clip,
          name,
          Math.max(0, Math.round(start * fps)),
          Math.min(Math.round(clip.duration * fps), Math.round(end * fps)),
          fps,
        );
        cut.name = name;
        return cut;
      };

      if (walk && !this.walkAction) this.walkAction = this.makeLoopAction(this.retargetClip(walk, 'Walk', sourceRest));
      if (run && !this.runAction) this.runAction = this.makeLoopAction(this.retargetClip(run, 'Run', sourceRest));
      const lead = this.retargetClip(punch1, 'Punch', sourceRest);
      const cross = this.retargetClip(punch1, 'Cross', sourceRest);
      const hook = this.retargetClip(punch2, 'Hook', sourceRest);
      const kickClip = this.retargetClip(kick, 'Kick', sourceRest);
      if (lead && !this.punchAction) this.punchAction = this.makeOneShot(slice(lead, 'Punch', 0.20, 0.68));
      if (cross && !this.punch2Action) this.punch2Action = this.makeOneShot(slice(cross, 'Cross', 0.37, 0.87));
      if (hook) this.hookAction = this.makeOneShot(slice(hook, 'Hook', 0.45, 0.95));
      if (kickClip) this.kickAction = this.makeOneShot(slice(kickClip, 'Kick', 0.29, 1.19));
      if (hit && !this.hitAction) {
        const hitClip = this.retargetClip(hit, 'Hit', sourceRest);
        this.hitAction = this.makeOneShot(slice(hitClip, 'Hit', 0.05, 0.65));
      }
    });
  }

  buildBoneNameMap() {
    if (this.boneNameMap) return this.boneNameMap;
    const map = new Map();
    this.model.traverse((node) => {
      if (node.isBone) map.set(normalizeBoneName(node.name), node.name);
    });
    this.boneNameMap = map;
    return map;
  }

  // Copies rotation tracks from a Mixamo clip onto this rig. Translation and
  // scale tracks are dropped so differently sized bind poses cannot drift.
  // Each rotation is rebased from the source bind pose to this rig's bind pose.
  retargetClip(source, name, sourceRest) {
    if (!source) return null;
    const map = this.buildBoneNameMap();
    const tracks = [];
    for (const track of source.tracks) {
      const dot = track.name.lastIndexOf('.');
      if (dot < 0) continue;
      if (track.name.slice(dot + 1) !== 'quaternion') continue;
      const boneKey = normalizeBoneName(track.name.slice(0, dot));
      const target = map.get(boneKey);
      if (!target) continue;
      const clone = track.clone();
      const srcRest = sourceRest?.get(boneKey);
      const dstRest = this.restRotations?.get(boneKey);
      if (srcRest && dstRest) {
        const inverseSource = srcRest.clone().invert();
        const q = new THREE.Quaternion();
        const values = clone.values;
        for (let i = 0; i < values.length; i += 4) {
          q.set(values[i], values[i + 1], values[i + 2], values[i + 3]);
          q.premultiply(inverseSource).premultiply(dstRest);
          values[i] = q.x;
          values[i + 1] = q.y;
          values[i + 2] = q.z;
          values[i + 3] = q.w;
        }
      }
      clone.name = `${target}.quaternion`;
      tracks.push(clone);
    }
    if (tracks.length < 8) return null;
    return new THREE.AnimationClip(name, source.duration, tracks);
  }

  makeLoopAction(clip) {
    if (!clip) return null;
    const action = this.mixer.clipAction(clip);
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.play();
    action.setEffectiveWeight(0);
    return action;
  }

  makeOneShot(clip) {
    if (!clip) return null;
    const action = this.mixer.clipAction(clip);
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.play();
    action.paused = true;
    action.setEffectiveWeight(0);
    return action;
  }

  attachWeapon() {
    const hand = this.bones.rightHand;
    if (!hand) return;
    this.model.updateMatrixWorld(true);
    // The skinned model is uniformly scaled to fighter height, so a weapon
    // parented to a hand bone inherits that scale. Compensate so the machete
    // keeps its real-world size.
    const worldScale = new THREE.Vector3();
    hand.getWorldScale(worldScale);
    const inverse = 1 / Math.max(1e-4, worldScale.x);
    const weapon = this.fighter.buildMachete(hand);
    weapon.scale.setScalar(inverse);
    weapon.position.set(0, 0.02, 0.01);
    weapon.rotation.set(0, 0, Math.PI);
    this.weapon = weapon;
  }

  makeAction(clip, name, start, end) {
    let source = clip;
    if (start !== null && end !== null) {
      const fps = 30;
      source = THREE.AnimationUtils.subclip(
        clip,
        `${name}-${clip.name}`,
        Math.max(0, Math.round(start * fps)),
        Math.max(1, Math.round(end * fps)),
        fps,
      );
    }
    const action = this.mixer.clipAction(source);
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    return action;
  }

  snapToFloor() {
    if (!this.model) return;
    this.model.updateMatrixWorld(true);
    _box.setFromObject(this.model);
    if (!Number.isFinite(_box.min.y)) return;
    this.model.position.y -= _box.min.y;
  }

  rotateBone(bone, axis, angle) {
    if (!bone || Math.abs(angle) < 1e-5) return;
    _q.setFromAxisAngle(axis, angle);
    bone.quaternion.premultiply(_q);
  }

  updateGenericClips(dt, speed, state, striking) {
    const target = striking || state === 'hit'
      ? 'idle'
      : speed > 0.7 ? 'run' : speed > 0.04 ? 'walk' : 'idle';
    const actions = { idle: this.idleAction, walk: this.walkAction, run: this.runAction };
    for (const [name, action] of Object.entries(actions)) {
      if (!action) continue;
      action.setEffectiveWeight(damp(action.getEffectiveWeight(), name === target ? 1 : 0, 7, dt));
    }
    if (this.walkAction) this.walkAction.timeScale = 0.75 + speed * 0.55;
    if (this.runAction) this.runAction.timeScale = 0.8 + Math.max(0, speed - 0.55) * 1.4;
    this.mixer.update(dt);
  }

  updateClipRig(dt, ctx, state, speed, striking) {
    const isBruiser = this.fighter.characterKey === 'bruiser';
    let active = null;
    if (striking) {
      const pose = ctx.attackPose || '';
      if (this.kickAction && /mawashi|kick|heavy|ger[iy]/i.test(pose)) active = this.kickAction;
      else if (isBruiser && this.punch2Action) active = this.punch2Action;
      else if (pose === 'gyaku') active = this.punch2Action || this.punchAction;
      else if (pose === 'shuto') active = this.hookAction || this.punch2Action || this.punchAction;
      else active = this.punchAction || this.punch2Action;
    } else if (state === 'hit' && this.hitAction) {
      active = this.hitAction;
    }

    const target = active
      ? null
      : speed > 0.6 ? 'run' : speed > 0.04 ? 'walk' : 'idle';
    const actions = { idle: this.idleAction, walk: this.walkAction, run: this.runAction };
    for (const [name, action] of Object.entries(actions)) {
      if (!action) continue;
      action.setEffectiveWeight(damp(action.getEffectiveWeight(), name === target ? 1 : 0, 7, dt));
    }
    if (this.walkAction) this.walkAction.timeScale = 0.85 + speed * 0.5;
    if (this.runAction) this.runAction.timeScale = 0.9 + Math.max(0, speed - 0.6) * 1.2;

    // Drive walk and run from the same cycle phase while they cross-fade. The
    // two clips have different lengths, so without this the stride pops as
    // their contact frames drift apart.
    if (this.walkAction && this.runAction) {
      const ww = this.walkAction.getEffectiveWeight();
      const rw = this.runAction.getEffectiveWeight();
      if (ww > 0.02 && rw > 0.02) {
        const walkDur = this.walkAction.getClip().duration || 1;
        const runDur = this.runAction.getClip().duration || 1;
        this.runAction.time = ((this.walkAction.time % walkDur) / walkDur) * runDur;
      }
    }

    for (const action of [this.punchAction, this.punch2Action, this.hookAction, this.kickAction, this.hitAction]) {
      if (!action || action === active) continue;
      action.setEffectiveWeight(0);
      action.paused = true;
    }
    if (active) {
      const duration = active.getClip().duration;
      const progress = state === 'hit'
        ? 1 - clamp(ctx.hit || 0, 0, 1)
        : clamp(ctx.attackT || 0, 0, 1);
      active.paused = true;
      active.time = clamp(progress, 0, 0.999) * duration;
      active.setEffectiveWeight(1);
    }
    this.mixer.update(dt);
  }

  update(dt, ctx = {}) {
    if (!this.model) return;
    this.time += dt;
    const state = ctx.state || 'idle';
    const speed = clamp(ctx.speed || 0, 0, 1);
    const striking = state === 'attack' || state === 'special';
    const attackDuration = this.attackAction?.getClip().duration || 1;

    const generalRig = this.config.rig === 'generic';
    const clipRig = this.config.rig === 'clip';
    if (generalRig) {
      this.updateGenericClips(dt, speed, state, striking);
    } else if (clipRig) {
      this.updateClipRig(dt, ctx, state, speed, striking);
    } else if (this.attackAction && this.baseAction) {
      if (striking) {
        if (state === 'special') {
          this.specialTime += dt * 2.1;
          this.attackAction.time = this.specialTime % attackDuration;
        } else {
          this.attackAction.time = clamp(ctx.attackT || 0, 0, 1) * (attackDuration - 0.001);
        }
        this.attackAction.setEffectiveWeight(1);
        this.baseAction.setEffectiveWeight(0);
      } else {
        this.attackAction.setEffectiveWeight(0);
        this.baseAction.setEffectiveWeight(1);
      }
      this.mixer.update(dt);
    }

    const moving = speed > 0.04 && !striking;
    if (moving) this.stepPhase += dt * (8.5 + speed * 6.5);

    if (!generalRig && !clipRig) {
      const swing = moving ? Math.sin(this.stepPhase) * 0.44 * speed : 0;
      const liftL = moving ? Math.max(0, -Math.sin(this.stepPhase)) * 0.62 * speed : 0;
      const liftR = moving ? Math.max(0, Math.sin(this.stepPhase)) * 0.62 * speed : 0;

      this.rotateBone(this.bones.leftUpLeg, X_AXIS, -swing);
      this.rotateBone(this.bones.rightUpLeg, X_AXIS, swing);
      this.rotateBone(this.bones.leftLeg, X_AXIS, liftL);
      this.rotateBone(this.bones.rightLeg, X_AXIS, liftR);
      this.rotateBone(this.bones.leftFoot, X_AXIS, -liftL * 0.35);
      this.rotateBone(this.bones.rightFoot, X_AXIS, -liftR * 0.35);

      // A small counter-swing in the arms keeps the guard from looking frozen
      // while the character is walking.
      this.rotateBone(this.bones.leftArm, X_AXIS, -swing * 0.18);
      this.rotateBone(this.bones.rightArm, X_AXIS, swing * 0.18);
    } else if (striking) {
      // The generic rig has locomotion clips but no combat clips, so layer a
      // readable cleaver swing over the idle pose.
      const t = clamp(ctx.attackT || 0, 0, 1);
      const wind = Math.sin(Math.PI * Math.min(1, t / 0.45));
      const slash = Math.sin(Math.PI * clamp((t - 0.3) / 0.7, 0, 1));
      this.rotateBone(this.bones.rightArm, X_AXIS, 1.35 * wind - 0.85 * slash);
      this.rotateBone(this.bones.rightForeArm, X_AXIS, 0.5 * wind - 0.35 * slash);
      this.rotateBone(this.bones.leftArm, X_AXIS, 0.5 * wind - 0.2 * slash);
      this.rotateBone(this.bones.spine2, Y_AXIS, 0.35 * wind - 0.45 * slash);
      this.rotateBone(this.bones.spine1, Y_AXIS, 0.18 * wind - 0.22 * slash);
    }

    if (!clipRig) {
      const breathe = Math.sin(this.time * 1.55) * (moving ? 0.004 : 0.009);
      this.rotateBone(this.bones.spine, X_AXIS, breathe);
      this.rotateBone(this.bones.spine2, Z_AXIS, Math.sin(this.time * 0.85) * 0.006);

      if (ctx.hit > 0) {
        const h = Math.sin(clamp(ctx.hit, 0, 1) * Math.PI);
        this.rotateBone(this.bones.spine, X_AXIS, -0.18 * h);
        this.rotateBone(this.bones.spine1, X_AXIS, -0.12 * h);
        this.rotateBone(this.bones.head, X_AXIS, -0.2 * h);
      }

      if (state === 'block') {
        this.rotateBone(this.bones.spine, X_AXIS, 0.06);
        this.rotateBone(this.bones.leftArm, X_AXIS, 0.12);
        this.rotateBone(this.bones.rightArm, X_AXIS, 0.12);
      } else if (state === 'victory') {
        const pump = Math.max(0, Math.sin(this.time * 3.1));
        this.rotateBone(this.bones.leftArm, Z_AXIS, 0.38 * pump);
        this.rotateBone(this.bones.rightArm, Z_AXIS, -0.38 * pump);
      }
    } else if (state === 'block') {
      this.rotateBone(this.bones.leftForeArm, X_AXIS, -0.85);
      this.rotateBone(this.bones.rightForeArm, X_AXIS, -0.85);
      this.rotateBone(this.bones.leftArm, X_AXIS, 0.35);
      this.rotateBone(this.bones.rightArm, X_AXIS, 0.35);
    } else if (state === 'victory') {
      // The shared clip bank has no celebration clip, so layer a raised-arm
      // salute over the idle pose for the win screen.
      const pump = 0.5 + 0.5 * Math.sin(this.time * 2.8);
      const raise = 1.55 + pump * 0.22;
      this.rotateBone(this.bones.leftArm, Z_AXIS, raise);
      this.rotateBone(this.bones.rightArm, Z_AXIS, -raise);
      this.rotateBone(this.bones.leftForeArm, X_AXIS, -0.5);
      this.rotateBone(this.bones.rightForeArm, X_AXIS, -0.5);
      this.rotateBone(this.bones.spine2, X_AXIS, -0.07);
      this.rotateBone(this.bones.head, X_AXIS, 0.05);
    }

    const leanTarget = state === 'dodge' ? -0.22 : 0;
    this.group.rotation.z = damp(this.group.rotation.z, leanTarget + (ctx.lean || 0) * 0.55, 10, dt);
    this.group.rotation.x = damp(this.group.rotation.x, (ctx.leanX || 0) * 0.4, 10, dt);
    const bob = moving ? Math.abs(Math.sin(this.stepPhase * 2)) * 0.018 * speed : 0;
    this.group.position.y = damp(this.group.position.y, bob, 14, dt);

    // Re-plant the support foot. Retargeted locomotion drops the source hip
    // translation, which leaves both feet hovering during the stride; shifting
    // the model vertically makes the lowest ankle or toe hold the floor and
    // gives the walk its natural rise and fall.
    if (moving && this.restFootY !== null) {
      const footY = this.measureFootY();
      if (footY !== null) {
        const targetY = this.model.position.y + (this.restFootY - footY);
        this.model.position.y = damp(this.model.position.y, targetY, 32, dt);
      }
    } else {
      this.model.position.y = damp(this.model.position.y, this.baseY, 12, dt);
    }

    this.flash = Math.max(0, this.flash - dt * 5.2);
    const flash = this.flash;
    for (const material of this.materials) {
      if (!material.emissive) continue;
      const base = material.userData.baseEmissive;
      if (!base) continue;
      material.emissive.setRGB(
        base.r + flash * 0.9,
        base.g + flash * 0.12,
        base.b + flash * 0.08,
      );
    }
  }

  setFlash(strength = 1) {
    this.flash = Math.max(this.flash, strength);
  }

  dispose() {
    this.fighter.root.remove(this.group);
    this.mixer?.stopAllAction();
    for (const material of this.materials) material.dispose?.();
    this.materials = [];
    this.model = null;
    this.group = null;
  }
}

export const CHARACTER_VISUAL_KEYS = Object.keys(VISUALS);
