// Unified MediaPipe tracking: hands + face, with One-Euro smoothing for fast, jitter-free motion.
const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14'
const HAND_MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'
const FACE_MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'

let vision = null
let handLm = null
let faceLm = null
let loadingHand = null
let loadingFace = null

async function getVision() {
  if (!vision) {
    const mod = await import(/* @vite-ignore */ `${CDN}/vision_bundle.mjs`)
    vision = { mod, fileset: await mod.FilesetResolver.forVisionTasks(`${CDN}/wasm`) }
  }
  return vision
}

export async function initHand(numHands = 2) {
  if (handLm) return handLm
  if (loadingHand) return loadingHand
  loadingHand = (async () => {
    const { mod, fileset } = await getVision()
    handLm = await mod.HandLandmarker.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: HAND_MODEL, delegate: 'GPU' },
      runningMode: 'VIDEO',
      numHands,
      minHandDetectionConfidence: 0.5,
      minHandPresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    })
    return handLm
  })()
  return loadingHand
}

export async function initFace() {
  if (faceLm) return faceLm
  if (loadingFace) return loadingFace
  loadingFace = (async () => {
    const { mod, fileset } = await getVision()
    faceLm = await mod.FaceLandmarker.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: FACE_MODEL, delegate: 'GPU' },
      runningMode: 'VIDEO',
      numFaces: 1,
      outputFaceBlendshapes: true,
      minFaceDetectionConfidence: 0.5,
      minFacePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    })
    return faceLm
  })()
  return loadingFace
}

export const detectHands = (v, ts) => { try { return handLm?.detectForVideo(v, ts) ?? null } catch { return null } }
export const detectFace = (v, ts) => { try { return faceLm?.detectForVideo(v, ts) ?? null } catch { return null } }

/* ---------------- One Euro filter ---------------- */
class LowPass {
  constructor() { this.y = null }
  filter(x, a) { this.y = this.y == null ? x : a * x + (1 - a) * this.y; return this.y }
}
class OneEuro {
  constructor(minCutoff = 1.2, beta = 0.03, dCutoff = 1) {
    this.minCutoff = minCutoff; this.beta = beta; this.dCutoff = dCutoff
    this.x = new LowPass(); this.dx = new LowPass(); this.prev = null; this.t = null
  }
  alpha(cutoff, dt) { const tau = 1 / (2 * Math.PI * cutoff); return 1 / (1 + tau / dt) }
  filter(v, t) {
    const dt = this.t == null ? 1 / 60 : Math.max(1e-3, t - this.t)
    this.t = t
    const dv = this.prev == null ? 0 : (v - this.prev) / dt
    this.prev = v
    const edv = this.dx.filter(dv, this.alpha(this.dCutoff, dt))
    const cutoff = this.minCutoff + this.beta * Math.abs(edv)
    return this.x.filter(v, this.alpha(cutoff, dt))
  }
}

export class LandmarkSmoother {
  constructor(n, minCutoff = 1.4, beta = 0.02) {
    this.f = Array.from({ length: n * 3 }, () => new OneEuro(minCutoff, beta))
    this.n = n
  }
  setParams(minCutoff, beta) {
    for (const f of this.f) { f.minCutoff = minCutoff; f.beta = beta }
  }
  smooth(lms, tSec) {
    if (!lms) return null
    const out = new Array(lms.length)
    for (let i = 0; i < lms.length && i < this.n; i++) {
      const p = lms[i]
      out[i] = {
        x: this.f[i * 3].filter(p.x, tSec),
        y: this.f[i * 3 + 1].filter(p.y, tSec),
        z: this.f[i * 3 + 2].filter(p.z || 0, tSec),
      }
    }
    return out
  }
  reset() { this.f.forEach((f) => { f.x.y = null; f.dx.y = null; f.prev = null; f.t = null }) }
}

/* ---------------- Gesture classifier ---------------- */
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0))

export function classify(lm) {
  if (!lm || lm.length < 21) return null
  const wrist = lm[0]
  const tips = [4, 8, 12, 16, 20]
  const pips = [3, 6, 10, 14, 18]
  const scale = dist(wrist, lm[9]) || 1
  const fingers = tips.map((t, i) => {
    if (i === 0) return dist(lm[4], lm[17]) / scale > 0.9
    return dist(lm[t], wrist) > dist(lm[pips[i]], wrist)
  })
  const up = fingers.filter(Boolean).length
  const pinch = dist(lm[4], lm[8]) / scale
  const spread = dist(lm[4], lm[20]) / scale
  const palm = { x: lm[9].x, y: lm[9].y, z: lm[9].z || 0 }

  let name = 'unknown'
  if (pinch < 0.35) name = 'pinch'
  else if (up === 0) name = 'fist'
  else if (up === 5) name = 'open'
  else if (fingers[1] && fingers[2] && !fingers[3] && !fingers[4]) name = 'peace'
  else if (fingers[1] && !fingers[2] && !fingers[3] && !fingers[4]) name = 'point'
  else if (fingers[0] && !fingers[1] && !fingers[2] && !fingers[3] && !fingers[4]) name = 'thumb'
  else if (fingers[0] && fingers[4] && !fingers[1] && !fingers[2] && !fingers[3]) name = 'shaka'
  else if (fingers[1] && fingers[4] && !fingers[2] && !fingers[3]) name = 'rock'
  else if (up === 3) name = 'three'
  else if (up === 4) name = 'four'
  return { name, pinch, spread, palm, fingers, up, scale }
}

export const HAND_BONES = [
  [0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],
  [9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17],
]

export const GESTURE_INFO = [
  ['open', '✋ Open palm', 'Move object / spread particles'],
  ['pinch', '🤏 Pinch', 'Zoom in / out'],
  ['fist', '✊ Fist', 'Condense particles tightly'],
  ['point', '☝️ Point', 'Rotate object'],
  ['peace', '✌️ Peace', 'Next shape'],
  ['three', '🖖 Three', 'Next colour'],
  ['four', '🖐 Four', 'Next palette'],
  ['thumb', '👍 Thumb', 'Toggle auto-rotate'],
  ['rock', '🤘 Rock', 'Toggle particle mimic'],
  ['shaka', '🤙 Shaka', 'Reset scene'],
  ['two-hands', '🙌 Two hands', 'Spread apart = scale'],
]
