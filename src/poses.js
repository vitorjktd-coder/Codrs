/**
 * Pose vocabulary. All angles in radians. Partial poses are blended over
 * the character's stance, so clips only need to describe what changes.
 *
 * Joint axes (character faces +Z):
 *   shoulder/hip x < 0  -> limb swings forward
 *   elbow x < 0         -> forearm folds forward/up
 *   knee  x > 0         -> shin folds back
 *   chest/hips y        -> torso twist (negative brings LEFT shoulder forward)
 */

const f = (t, pose) => ({ t, pose })

export const STANCES = {
  wingchun: {
    hips: [0, 0.16, 0], spine: [0.03, 0.02, 0], chest: [0.05, -0.14, 0], head: [0, 0.1, 0],
    shoulderL: [-0.68, -0.1, -0.2], elbowL: [-1.68, 0, -0.12], handL: [-0.2, 0, 0.2],
    shoulderR: [-0.34, 0.12, 0.32], elbowR: [-2.02, 0, 0.1], handR: [-0.15, 0, -0.15],
    hipL: [-0.17, 0.02, 0.11], kneeL: [0.24, 0, 0], footL: [-0.09, 0, 0],
    hipR: [0.13, 0, -0.13], kneeR: [0.3, 0, 0], footR: [-0.17, 0, 0],
    hipY: -0.03,
  },
  karate: {
    hips: [0, 0.3, 0], spine: [0.05, 0, 0], chest: [0.06, -0.2, 0], head: [0, 0.16, 0],
    shoulderL: [-0.6, -0.08, -0.06], elbowL: [-1.25, 0, 0], handL: [0.12, 0, 0],
    shoulderR: [0.18, 0.18, 0.2], elbowR: [-2.1, 0, 0], handR: [0.05, 0, 0],
    hipL: [-0.34, 0.02, 0.18], kneeL: [0.36, 0, 0], footL: [-0.1, 0, 0],
    hipR: [0.3, 0, -0.2], kneeR: [0.42, 0, 0], footR: [-0.22, 0, 0],
    hipY: -0.07,
  },
  thug: {
    hips: [0, 0.08, 0], spine: [0.1, 0, 0], chest: [0.08, 0.04, 0], head: [0.06, 0, 0],
    shoulderL: [-0.32, 0, 0.14], elbowL: [-0.72, 0, 0], handL: [-0.1, 0, 0],
    shoulderR: [-0.28, 0, 0.16], elbowR: [-0.82, 0, 0], handR: [-0.05, 0, 0],
    hipL: [-0.06, 0.02, 0.09], kneeL: [0.18, 0, 0], footL: [-0.1, 0, 0],
    hipR: [0.06, 0, -0.09], kneeR: [0.2, 0, 0], footR: [-0.1, 0, 0],
    hipY: -0.02,
  },
  blade: {
    hips: [0, 0.14, 0], spine: [0.12, 0, 0], chest: [0.1, 0.02, 0], head: [0.04, 0, 0],
    shoulderL: [-0.36, 0, 0.16], elbowL: [-0.9, 0, 0], handL: [-0.1, 0, 0],
    shoulderR: [-0.12, 0, 0.28], elbowR: [-0.42, 0, 0], handR: [0, 0, 0],
    hipL: [-0.1, 0.02, 0.1], kneeL: [0.22, 0, 0], footL: [-0.1, 0, 0],
    hipR: [0.1, 0, -0.1], kneeR: [0.24, 0, 0], footR: [-0.12, 0, 0],
    hipY: -0.03,
  },
  brute: {
    hips: [0, 0.06, 0], spine: [0.13, 0, 0], chest: [0.1, 0, 0], head: [0.05, 0, 0],
    shoulderL: [-0.24, 0, 0.34], elbowL: [-0.55, 0, 0], handL: [-0.1, 0, 0],
    shoulderR: [-0.22, 0, 0.36], elbowR: [-0.6, 0, 0], handR: [-0.1, 0, 0],
    hipL: [-0.05, 0.02, 0.2], kneeL: [0.2, 0, 0], footL: [-0.08, 0, 0],
    hipR: [0.05, 0, -0.2], kneeR: [0.22, 0, 0], footR: [-0.08, 0, 0],
    hipY: -0.03,
  },
}

export const BLOCK_POSE = {
  shoulderL: [-1.0, -0.15, -0.45], elbowL: [-2.15, 0, -0.2], handL: [-0.2, 0, 0.2],
  shoulderR: [-0.95, 0.15, 0.45], elbowR: [-2.2, 0, 0.2], handR: [-0.2, 0, -0.2],
  chest: [0.12, 0, 0], spine: [0.06, 0, 0], head: [0.08, 0, 0], hipY: -0.09,
  hipL: [-0.28, 0, 0.16], kneeL: [0.42, 0, 0], hipR: [0.24, 0, -0.16], kneeR: [0.44, 0, 0],
}

export const DODGE_POSE = {
  spine: [0.16, 0, 0.2], chest: [0.1, 0.1, 0.18], head: [0, 0, -0.1],
  shoulderL: [-0.5, 0, -0.1], elbowL: [-1.9, 0, 0],
  shoulderR: [-0.4, 0, 0.2], elbowR: [-2.0, 0, 0],
  hipL: [-0.3, 0, 0.12], kneeL: [0.55, 0, 0], hipR: [0.25, 0, -0.1], kneeR: [0.5, 0, 0],
  hipY: -0.14,
}

export const DEATH_POSE = {
  shoulderL: [-0.5, 0, 0.9], elbowL: [-0.4, 0, 0],
  shoulderR: [-0.3, 0, -0.9], elbowR: [-0.5, 0, 0],
  hipL: [-0.2, 0, 0.25], kneeL: [0.4, 0, 0], hipR: [0.15, 0, -0.25], kneeR: [0.3, 0, 0],
  chest: [0, 0, 0.1], head: [0.2, 0, 0.2], hipY: -0.1,
}

export const MOVES = {
  lin: {
    light1: {
      duration: 0.3, hands: 'fist', lunge: 0.35, next: 'light2',
      frames: [
        f(0, {}),
        f(0.055, { shoulderL: [-0.36, -0.18, -0.26], elbowL: [-1.98, 0, -0.1], chest: [0.04, 0.05, 0], hips: [0, -0.05, 0] }),
        f(0.105, { shoulderL: [-1.54, 0.02, -0.32], elbowL: [-0.14, 0, 0], handL: [0, 0, 0], chest: [0.07, -0.34, 0.05], hips: [0, -0.24, 0], hipY: -0.05, shoulderR: [-0.46, 0.1, 0.32], elbowR: [-2.06, 0, 0], hipL: [-0.28, 0.02, 0.11], kneeL: [0.3, 0, 0] }),
        f(0.18, { shoulderL: [-1.4, 0.02, -0.3], elbowL: [-0.4, 0, 0], chest: [0.06, -0.26, 0.04], hips: [0, -0.18, 0], hipY: -0.045, shoulderR: [-0.46, 0.1, 0.32], elbowR: [-2.06, 0, 0], hipL: [-0.24, 0.02, 0.11], kneeL: [0.28, 0, 0] }),
        f(0.3, {}),
      ],
    },
    light2: {
      duration: 0.29, hands: 'fist', lunge: 0.4, next: 'light3',
      frames: [
        f(0, {}),
        f(0.05, { shoulderR: [-0.28, 0.16, 0.38], elbowR: [-2.2, 0, 0.1], chest: [0.04, 0.12, 0], hips: [0, 0.08, 0] }),
        f(0.1, { shoulderR: [-1.55, -0.02, 0.3], elbowR: [-0.12, 0, 0], handR: [0, 0, 0], chest: [0.08, 0.35, -0.05], hips: [0, 0.24, 0], hipY: -0.055, shoulderL: [-0.7, -0.1, -0.24], elbowL: [-1.9, 0, -0.1], hipR: [0.02, 0, -0.13], kneeR: [0.3, 0, 0] }),
        f(0.17, { shoulderR: [-1.42, -0.02, 0.28], elbowR: [-0.36, 0, 0], chest: [0.07, 0.27, -0.04], hips: [0, 0.18, 0], hipY: -0.05, shoulderL: [-0.7, -0.1, -0.24], elbowL: [-1.9, 0, -0.1], hipR: [0.02, 0, -0.13], kneeR: [0.3, 0, 0] }),
        f(0.29, {}),
      ],
    },
    light3: {
      duration: 0.34, hands: 'palm', lunge: 0.55, next: null,
      frames: [
        f(0, {}),
        f(0.06, { shoulderL: [-0.3, -0.1, -0.2], elbowL: [-2.1, 0, 0], shoulderR: [-0.3, 0.1, 0.2], elbowR: [-2.1, 0, 0], chest: [0.02, 0.1, 0] }),
        f(0.13, { shoulderL: [-1.42, -0.08, -0.12], elbowL: [-0.25, 0, 0], handL: [-0.4, 0, 0], shoulderR: [-1.42, 0.08, 0.12], elbowR: [-0.25, 0, 0], handR: [-0.4, 0, 0], chest: [0.16, 0, 0], spine: [0.08, 0, 0], hips: [0, 0, 0], hipY: -0.08, hipL: [-0.34, 0, 0.14], kneeL: [0.34, 0, 0], hipR: [0.3, 0, -0.16], kneeR: [0.36, 0, 0] }),
        f(0.22, { shoulderL: [-1.34, -0.08, -0.12], elbowL: [-0.42, 0, 0], handL: [-0.4, 0, 0], shoulderR: [-1.34, 0.08, 0.12], elbowR: [-0.42, 0, 0], handR: [-0.4, 0, 0], chest: [0.14, 0, 0], spine: [0.07, 0, 0], hipY: -0.07, hipL: [-0.3, 0, 0.14], kneeL: [0.32, 0, 0], hipR: [0.26, 0, -0.16], kneeR: [0.34, 0, 0] }),
        f(0.34, {}),
      ],
    },
    heavy: {
      duration: 0.62, hands: 'palm', lunge: 1.1,
      frames: [
        f(0, {}),
        f(0.12, { chest: [0.02, 0.32, 0], hips: [0, 0.24, 0], shoulderR: [0.15, 0.2, 0.3], elbowR: [-2.2, 0, 0], hipY: -0.04 }),
        f(0.24, { shoulderR: [-1.6, -0.05, 0.26], elbowR: [-0.08, 0, 0], handR: [-0.35, 0, 0], chest: [0.2, -0.38, -0.06], spine: [0.1, 0, 0], hips: [0, -0.3, 0], hipY: -0.1, shoulderL: [-0.5, -0.1, -0.26], elbowL: [-2.0, 0, 0], hipL: [-0.5, 0, 0.14], kneeL: [0.42, 0, 0], hipR: [0.36, 0, -0.16], kneeR: [0.4, 0, 0] }),
        f(0.36, { shoulderR: [-1.48, -0.05, 0.24], elbowR: [-0.3, 0, 0], handR: [-0.35, 0, 0], chest: [0.17, -0.3, -0.05], hips: [0, -0.24, 0], hipY: -0.09, shoulderL: [-0.5, -0.1, -0.26], elbowL: [-2.0, 0, 0], hipL: [-0.44, 0, 0.14], kneeL: [0.4, 0, 0], hipR: [0.3, 0, -0.16], kneeR: [0.38, 0, 0] }),
        f(0.62, {}),
      ],
    },
    sweep: {
      duration: 0.58, hands: 'fist', lunge: 0.5,
      frames: [
        f(0, {}),
        f(0.1, { hips: [0, -0.3, 0], chest: [0.1, 0.3, 0], hipR: [0.2, 0, -0.2], kneeR: [0.6, 0, 0], hipY: -0.1 }),
        f(0.22, { hips: [0, -0.55, 0], chest: [0.16, 0.5, 0.1], hipR: [-1.15, 0.2, -0.45], kneeR: [0.18, 0, 0], footR: [0.2, 0, 0], hipY: -0.18, hipL: [-0.3, 0, 0.18], kneeL: [0.7, 0, 0], shoulderL: [-0.8, 0, -0.5], elbowL: [-1.6, 0, 0], shoulderR: [-0.7, 0, 0.5], elbowR: [-1.5, 0, 0] }),
        f(0.34, { hips: [0, -0.65, 0], chest: [0.15, 0.6, 0.12], hipR: [-1.2, 0.35, -0.55], kneeR: [0.12, 0, 0], hipY: -0.2, hipL: [-0.34, 0, 0.18], kneeL: [0.75, 0, 0], shoulderL: [-0.8, 0, -0.5], elbowL: [-1.6, 0, 0], shoulderR: [-0.7, 0, 0.5], elbowR: [-1.5, 0, 0] }),
        f(0.58, {}),
      ],
    },
    special: {
      duration: 1.15, hands: 'palm', lunge: 0.6, special: true,
      frames: [
        f(0, {}),
        f(0.18, { shoulderL: [-0.35, 0, -0.8], elbowL: [-1.2, 0, 0], shoulderR: [-0.35, 0, 0.8], elbowR: [-1.2, 0, 0], chest: [0.08, 0, 0], hipY: -0.14, hipL: [-0.4, 0, 0.24], kneeL: [0.55, 0, 0], hipR: [0.36, 0, -0.24], kneeR: [0.55, 0, 0] }),
        f(0.38, { shoulderL: [-1.5, -0.2, -0.18], elbowL: [-0.2, 0, 0], handL: [-0.5, 0, 0], shoulderR: [-1.5, 0.2, 0.18], elbowR: [-0.2, 0, 0], handR: [-0.5, 0, 0], chest: [0.22, 0, 0], spine: [0.12, 0, 0], hips: [0, 0, 0], hipY: -0.12, hipL: [-0.55, 0, 0.2], kneeL: [0.5, 0, 0], hipR: [0.5, 0, -0.2], kneeR: [0.5, 0, 0] }),
        f(0.62, { shoulderL: [-1.55, -0.2, -0.15], elbowL: [-0.1, 0, 0], handL: [-0.5, 0, 0], shoulderR: [-1.55, 0.2, 0.15], elbowR: [-0.1, 0, 0], handR: [-0.5, 0, 0], chest: [0.24, 0, 0], spine: [0.12, 0, 0], hipY: -0.1, hipL: [-0.5, 0, 0.2], kneeL: [0.46, 0, 0], hipR: [0.46, 0, -0.2], kneeR: [0.46, 0, 0] }),
        f(1.15, {}),
      ],
    },
    finisher: {
      duration: 1.05, hands: 'palm', lunge: 0.5, special: true,
      frames: [
        f(0, {}),
        f(0.14, { shoulderR: [-1.2, 0, 0.25], elbowR: [-0.3, 0, 0], handR: [0, 0, 0], chest: [0.12, 0.2, 0] }),
        f(0.36, { shoulderL: [-0.5, 0, -0.3], elbowL: [-2.2, 0, 0], chest: [0.2, 0.4, 0], hips: [0, 0.2, 0], hipY: -0.08 }),
        f(0.5, { shoulderL: [-1.55, -0.05, -0.2], elbowL: [-0.05, 0, 0], handL: [-0.6, 0, 0], chest: [0.22, -0.35, 0], hips: [0, -0.3, 0], hipY: -0.1, shoulderR: [-0.8, 0, 0.3], elbowR: [-1.4, 0, 0] }),
        f(0.78, { shoulderL: [-1.45, -0.05, -0.2], elbowL: [-0.2, 0, 0], handL: [-0.6, 0, 0], chest: [0.2, -0.3, 0], hips: [0, -0.25, 0], hipY: -0.09 }),
        f(1.05, {}),
      ],
    },
  },

  kenji: {
    light1: {
      duration: 0.3, hands: 'fist', lunge: 0.4, next: 'light2',
      frames: [
        f(0, {}),
        f(0.055, { shoulderL: [-0.4, -0.1, -0.1], elbowL: [-1.6, 0, 0], chest: [0.04, 0.05, 0], hips: [0, 0.1, 0] }),
        f(0.11, { shoulderL: [-1.52, 0.02, -0.15], elbowL: [-0.12, 0, 0], handL: [0, 0, 0], chest: [0.08, -0.36, 0], hips: [0, -0.25, 0], hipY: -0.08, shoulderR: [-0.2, 0.2, 0.22], elbowR: [-2.2, 0, 0], hipL: [-0.42, 0, 0.18], kneeL: [0.42, 0, 0], hipR: [0.36, 0, -0.2], kneeR: [0.45, 0, 0] }),
        f(0.19, { shoulderL: [-1.4, 0.02, -0.14], elbowL: [-0.38, 0, 0], chest: [0.07, -0.28, 0], hips: [0, -0.2, 0], hipY: -0.075, shoulderR: [-0.2, 0.2, 0.22], elbowR: [-2.2, 0, 0], hipL: [-0.38, 0, 0.18], kneeL: [0.4, 0, 0], hipR: [0.32, 0, -0.2], kneeR: [0.43, 0, 0] }),
        f(0.3, {}),
      ],
    },
    light2: {
      duration: 0.42, hands: 'fist', lunge: 0.75, next: 'light3',
      frames: [
        f(0, {}),
        f(0.08, { shoulderR: [0.2, 0.2, 0.24], elbowR: [-2.2, 0, 0], chest: [0.02, 0.4, 0], hips: [0, 0.32, 0], hipY: -0.1 }),
        f(0.19, { shoulderR: [-1.55, -0.02, 0.16], elbowR: [-0.08, 0, 0], handR: [0, 0, 0], chest: [0.12, -0.45, 0.04], spine: [0.07, 0, 0], hips: [0, -0.35, 0], hipY: -0.14, shoulderL: [-0.4, -0.1, -0.1], elbowL: [-2.1, 0, 0], hipL: [-0.5, 0, 0.18], kneeL: [0.5, 0, 0], hipR: [0.44, 0, -0.24], kneeR: [0.5, 0, 0], footR: [-0.35, 0, 0] }),
        f(0.3, { shoulderR: [-1.4, -0.02, 0.15], elbowR: [-0.35, 0, 0], chest: [0.1, -0.36, 0.03], hips: [0, -0.28, 0], hipY: -0.12, shoulderL: [-0.4, -0.1, -0.1], elbowL: [-2.1, 0, 0], hipL: [-0.46, 0, 0.18], kneeL: [0.47, 0, 0], hipR: [0.4, 0, -0.24], kneeR: [0.47, 0, 0], footR: [-0.3, 0, 0] }),
        f(0.42, {}),
      ],
    },
    light3: {
      duration: 0.5, hands: 'fist', lunge: 0.5, next: 'light4',
      frames: [
        f(0, {}),
        f(0.08, { hipR: [-0.5, 0, -0.1], kneeR: [1.1, 0, 0], chest: [0.02, 0.1, 0], hipY: -0.06 }),
        f(0.18, { hipR: [-1.42, 0.1, -0.08], kneeR: [0.12, 0, 0], footR: [-0.3, 0, 0], chest: [-0.08, 0.18, 0], spine: [0.02, 0, 0], hipY: -0.04, shoulderL: [-0.75, 0, -0.2], elbowL: [-1.5, 0, 0], shoulderR: [-0.4, 0, 0.3], elbowR: [-1.8, 0, 0], hipL: [-0.24, 0, 0.16], kneeL: [0.4, 0, 0] }),
        f(0.3, { hipR: [-1.36, 0.1, -0.08], kneeR: [0.22, 0, 0], footR: [-0.3, 0, 0], chest: [-0.06, 0.15, 0], hipY: -0.04, shoulderL: [-0.75, 0, -0.2], elbowL: [-1.5, 0, 0], shoulderR: [-0.4, 0, 0.3], elbowR: [-1.8, 0, 0], hipL: [-0.24, 0, 0.16], kneeL: [0.4, 0, 0] }),
        f(0.5, {}),
      ],
    },
    light4: {
      duration: 0.42, hands: 'fist', lunge: 0.45, next: null,
      frames: [
        f(0, {}),
        f(0.07, { shoulderR: [-0.5, 0, 0.7], elbowR: [-1.5, 0, 0], chest: [0.02, 0.35, 0], hips: [0, 0.25, 0] }),
        f(0.16, { shoulderR: [-1.45, -0.3, 0.1], elbowR: [-0.35, 0, 0], handR: [0, 0, 0], chest: [0.08, -0.45, 0], hips: [0, -0.3, 0], hipY: -0.1, shoulderL: [-0.4, 0, -0.2], elbowL: [-2.0, 0, 0] }),
        f(0.26, { shoulderR: [-1.3, -0.2, 0.15], elbowR: [-0.55, 0, 0], chest: [0.07, -0.36, 0], hips: [0, -0.24, 0], hipY: -0.08, shoulderL: [-0.4, 0, -0.2], elbowL: [-2.0, 0, 0] }),
        f(0.42, {}),
      ],
    },
    heavy: {
      duration: 0.78, hands: 'fist', lunge: 0.7,
      frames: [
        f(0, {}),
        f(0.12, { hips: [0, 0.45, 0], chest: [0.04, -0.4, 0.12], hipR: [-0.7, 0.2, -0.2], kneeR: [1.3, 0, 0], hipY: -0.12, shoulderL: [-0.6, 0, -0.4], elbowL: [-1.5, 0, 0], shoulderR: [-0.5, 0, 0.6], elbowR: [-1.4, 0, 0], hipL: [-0.3, 0, 0.2], kneeL: [0.55, 0, 0] }),
        f(0.26, { hips: [0, -0.55, 0], chest: [0.02, 0.55, -0.15], hipR: [-1.5, 0.6, -0.55], kneeR: [0.1, 0, 0], footR: [0.15, 0, 0], hipY: -0.1, shoulderL: [-0.8, 0, -0.5], elbowL: [-1.2, 0, 0], shoulderR: [-0.7, 0, 0.55], elbowR: [-1.3, 0, 0], hipL: [-0.3, 0, 0.22], kneeL: [0.45, 0, 0] }),
        f(0.4, { hips: [0, -0.7, 0], chest: [0, 0.65, -0.2], hipR: [-1.5, 0.8, -0.6], kneeR: [0.05, 0, 0], hipY: -0.08, shoulderL: [-0.8, 0, -0.5], elbowL: [-1.2, 0, 0], shoulderR: [-0.7, 0, 0.55], elbowR: [-1.3, 0, 0], hipL: [-0.3, 0, 0.22], kneeL: [0.45, 0, 0] }),
        f(0.78, {}),
      ],
    },
    axe: {
      duration: 0.8, hands: 'fist', lunge: 0.4,
      frames: [
        f(0, {}),
        f(0.16, { hipR: [-1.75, 0.15, -0.1], kneeR: [0.3, 0, 0], footR: [-0.6, 0, 0], chest: [-0.15, 0.1, 0], hipY: 0.02, shoulderL: [-0.8, 0, -0.3], elbowL: [-1.4, 0, 0], shoulderR: [-0.5, 0, 0.3], elbowR: [-1.6, 0, 0], hipL: [-0.1, 0, 0.14], kneeL: [0.2, 0, 0] }),
        f(0.3, { hipR: [-1.9, 0.15, -0.05], kneeR: [0.05, 0, 0], footR: [-0.9, 0, 0], chest: [-0.22, 0.08, 0], hipY: 0.04 }),
        f(0.44, { hipR: [-0.5, 0.1, -0.1], kneeR: [0.5, 0, 0], footR: [-0.3, 0, 0], chest: [0.3, 0.1, 0], spine: [0.15, 0, 0], hipY: -0.16, shoulderL: [-0.6, 0, -0.2], elbowL: [-1.8, 0, 0], shoulderR: [-0.5, 0, 0.2], elbowR: [-1.8, 0, 0], hipL: [-0.45, 0, 0.16], kneeL: [0.6, 0, 0] }),
        f(0.8, {}),
      ],
    },
    special: {
      duration: 1.3, hands: 'fist', lunge: 0.9, special: true,
      frames: [
        f(0, {}),
        f(0.16, { hips: [0, 0.7, 0], chest: [0.05, -0.7, 0.1], hipR: [-0.6, 0.3, -0.25], kneeR: [1.2, 0, 0], hipY: -0.15, shoulderL: [-0.7, 0, -0.5], elbowL: [-1.3, 0, 0], shoulderR: [-0.4, 0, 0.7], elbowR: [-1.2, 0, 0] }),
        f(0.34, { hips: [0, 1.1, 0], chest: [0.02, -0.9, 0.1], hipR: [-1.55, 1.0, -0.6], kneeR: [0.12, 0, 0], footR: [0.2, 0, 0], hipY: -0.05, shoulderL: [-0.9, 0, -0.7], elbowL: [-1.2, 0, 0], shoulderR: [-0.7, 0, 0.9], elbowR: [-1.1, 0, 0], hipL: [-0.2, 0, 0.24], kneeL: [0.4, 0, 0] }),
        f(0.52, { hips: [0, 2.0, 0], chest: [0.02, -0.6, -0.1], hipR: [-1.55, 2.2, -0.7], kneeR: [0.1, 0, 0], hipY: -0.04, shoulderL: [-0.9, 0, -0.7], elbowL: [-1.2, 0, 0], shoulderR: [-0.7, 0, 0.9], elbowR: [-1.1, 0, 0], hipL: [-0.2, 0, 0.24], kneeL: [0.4, 0, 0] }),
        f(0.72, { hips: [0, 3.1, 0], chest: [0.06, 0.2, 0.1], hipR: [-1.1, 3.0, -0.4], kneeR: [0.3, 0, 0], hipY: -0.14, hipL: [-0.35, 0, 0.24], kneeL: [0.5, 0, 0] }),
        f(1.3, {}),
      ],
    },
    finisher: {
      duration: 1.05, hands: 'fist', lunge: 0.6, special: true,
      frames: [
        f(0, {}),
        f(0.16, { shoulderR: [-1.2, 0, 0.3], elbowR: [-0.3, 0, 0], chest: [0.08, 0.3, 0], hips: [0, 0.25, 0] }),
        f(0.38, { shoulderL: [-1.1, 0, -0.5], elbowL: [-2.1, 0, 0], chest: [0.16, -0.5, 0.1], hips: [0, -0.3, 0], hipY: -0.1 }),
        f(0.52, { shoulderR: [-1.65, -0.1, 0.25], elbowR: [-0.1, 0, 0], chest: [0.22, 0.4, -0.05], hips: [0, 0.35, 0], hipY: -0.12, shoulderL: [-0.5, 0, -0.3], elbowL: [-2.2, 0, 0] }),
        f(0.8, { shoulderR: [-1.5, -0.1, 0.25], elbowR: [-0.3, 0, 0], chest: [0.2, 0.32, -0.04], hips: [0, 0.28, 0], hipY: -0.1 }),
        f(1.05, {}),
      ],
    },
  },

  enemy: {
    swing: {
      duration: 0.78, hands: 'fist',
      frames: [
        f(0, {}),
        f(0.18, { shoulderR: [0.5, 0, 0.5], elbowR: [-1.2, 0, 0], chest: [0.02, 0.35, 0.12], hips: [0, 0.25, 0], hipY: -0.02, shoulderL: [-0.4, 0, 0.2], elbowL: [-0.9, 0, 0] }),
        f(0.3, { shoulderR: [0.85, 0, 0.6], elbowR: [-1.0, 0, 0], chest: [0.02, 0.45, 0.18], hips: [0, 0.3, 0], hipY: 0 }),
        f(0.45, { shoulderR: [-1.4, -0.1, 0.2], elbowR: [-0.25, 0, 0], chest: [0.3, -0.35, -0.08], spine: [0.16, 0, 0], hips: [0, -0.3, 0], hipY: -0.12, shoulderL: [-0.3, 0, 0.2], elbowL: [-1.1, 0, 0], hipL: [-0.4, 0, 0.16], kneeL: [0.45, 0, 0] }),
        f(0.58, { shoulderR: [-1.3, -0.1, 0.2], elbowR: [-0.4, 0, 0], chest: [0.26, -0.28, -0.06], spine: [0.14, 0, 0], hips: [0, -0.24, 0], hipY: -0.1, shoulderL: [-0.3, 0, 0.2], elbowL: [-1.1, 0, 0], hipL: [-0.36, 0, 0.16], kneeL: [0.42, 0, 0] }),
        f(0.78, {}),
      ],
    },
    punch: {
      duration: 0.6, hands: 'fist',
      frames: [
        f(0, {}),
        f(0.14, { shoulderR: [0.1, 0.2, 0.5], elbowR: [-1.8, 0, 0], chest: [0.02, 0.35, 0], hips: [0, 0.25, 0] }),
        f(0.28, { shoulderR: [-1.5, -0.05, 0.3], elbowR: [-0.15, 0, 0], chest: [0.16, -0.4, 0.05], spine: [0.08, 0, 0], hips: [0, -0.35, 0], hipY: -0.1, shoulderL: [-0.4, 0, 0.2], elbowL: [-1.1, 0, 0], hipL: [-0.4, 0, 0.16], kneeL: [0.4, 0, 0] }),
        f(0.4, { shoulderR: [-1.35, -0.05, 0.28], elbowR: [-0.4, 0, 0], chest: [0.13, -0.3, 0.04], hips: [0, -0.28, 0], hipY: -0.08, shoulderL: [-0.4, 0, 0.2], elbowL: [-1.1, 0, 0], hipL: [-0.36, 0, 0.16], kneeL: [0.38, 0, 0] }),
        f(0.6, {}),
      ],
    },
    smash: {
      duration: 0.95, hands: 'fist',
      frames: [
        f(0, {}),
        f(0.25, { shoulderL: [0.9, 0, 0.5], elbowL: [-0.8, 0, 0], shoulderR: [0.9, 0, -0.5], elbowR: [-0.8, 0, 0], chest: [-0.15, 0, 0], spine: [-0.1, 0, 0], hipY: 0.02 }),
        f(0.4, { shoulderL: [1.1, 0, 0.55], elbowL: [-0.6, 0, 0], shoulderR: [1.1, 0, -0.55], elbowR: [-0.6, 0, 0], chest: [-0.2, 0, 0], spine: [-0.12, 0, 0], hipY: 0.04 }),
        f(0.58, { shoulderL: [-1.35, 0, 0.1], elbowL: [-0.15, 0, 0], shoulderR: [-1.35, 0, -0.1], elbowR: [-0.15, 0, 0], chest: [0.42, 0, 0], spine: [0.2, 0, 0], hipY: -0.2, hipL: [-0.5, 0, 0.2], kneeL: [0.55, 0, 0], hipR: [0.4, 0, -0.2], kneeR: [0.55, 0, 0] }),
        f(0.7, { shoulderL: [-1.3, 0, 0.1], elbowL: [-0.3, 0, 0], shoulderR: [-1.3, 0, -0.1], elbowR: [-0.3, 0, 0], chest: [0.38, 0, 0], spine: [0.18, 0, 0], hipY: -0.18, hipL: [-0.46, 0, 0.2], kneeL: [0.52, 0, 0], hipR: [0.36, 0, -0.2], kneeR: [0.52, 0, 0] }),
        f(0.95, {}),
      ],
    },
  },
}

export const MOVE_META = {
  lin: {
    light1: { damage: 7, range: 1.55, arc: 1.1, knock: 0.55, hitAt: 0.11, hitWindow: 0.1, stun: 0.22, fx: 'jab' },
    light2: { damage: 8, range: 1.55, arc: 1.1, knock: 0.6, hitAt: 0.1, hitWindow: 0.1, stun: 0.22, fx: 'jab' },
    light3: { damage: 13, range: 1.75, arc: 1.3, knock: 2.0, hitAt: 0.13, hitWindow: 0.12, stun: 0.42, fx: 'palm' },
    heavy: { damage: 24, range: 2.15, arc: 1.15, knock: 3.6, hitAt: 0.24, hitWindow: 0.16, stun: 0.6, fx: 'heavy', slowmo: 0.09 },
    sweep: { damage: 15, range: 1.9, arc: 2.2, knock: 1.2, hitAt: 0.24, hitWindow: 0.16, stun: 0.7, fx: 'sweep', knockdown: true },
    special: { damage: 42, range: 3.6, arc: 3.2, knock: 6.5, hitAt: 0.42, hitWindow: 0.28, stun: 1.2, fx: 'special', special: true },
    finisher: { damage: 999, range: 2.0, arc: 2.6, hitAt: 0.5, hitWindow: 0.1, stun: 2, fx: 'execute', finisher: true },
  },
  kenji: {
    light1: { damage: 8, range: 1.65, arc: 1.1, knock: 0.6, hitAt: 0.11, hitWindow: 0.1, stun: 0.22, fx: 'jab' },
    light2: { damage: 15, range: 1.75, arc: 1.2, knock: 1.6, hitAt: 0.19, hitWindow: 0.12, stun: 0.4, fx: 'punch' },
    light3: { damage: 13, range: 2.0, arc: 1.0, knock: 1.5, hitAt: 0.18, hitWindow: 0.13, stun: 0.4, fx: 'kick' },
    light4: { damage: 16, range: 1.8, arc: 1.6, knock: 1.8, hitAt: 0.16, hitWindow: 0.12, stun: 0.45, fx: 'punch' },
    heavy: { damage: 27, range: 2.35, arc: 1.9, knock: 4.2, hitAt: 0.26, hitWindow: 0.18, stun: 0.7, fx: 'heavy', slowmo: 0.12 },
    axe: { damage: 22, range: 1.9, arc: 1.0, knock: 2.6, hitAt: 0.44, hitWindow: 0.12, stun: 0.65, fx: 'slam', knockdown: true },
    special: { damage: 52, range: 3.8, arc: 3.4, knock: 7, hitAt: 0.4, hitWindow: 0.3, stun: 1.4, fx: 'special', special: true },
    finisher: { damage: 999, range: 2.0, arc: 2.6, hitAt: 0.52, hitWindow: 0.1, stun: 2, fx: 'execute', finisher: true },
  },
  enemy: {
    swing: { damage: 15, range: 2.2, arc: 1.0, knock: 1.4, hitAt: 0.45, hitWindow: 0.12, stun: 0.5 },
    punch: { damage: 10, range: 1.7, arc: 1.0, knock: 0.9, hitAt: 0.28, hitWindow: 0.12, stun: 0.4 },
    smash: { damage: 20, range: 1.9, arc: 1.2, knock: 2.4, hitAt: 0.58, hitWindow: 0.14, stun: 0.7 },
  },
}
