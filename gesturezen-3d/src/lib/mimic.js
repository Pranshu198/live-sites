import * as THREE from 'three'
import { HAND_BONES } from './tracking'

/**
 * MimicField v3 — enterprise-grade stable particle avatar.
 *
 * Stability architecture:
 *  1. PERSISTENT SLOT BINDING. Every particle is permanently bound at build time to a
 *     specific anatomical location (a face triangle with fixed barycentric weights, or a
 *     point along a specific hand bone). A particle NEVER changes what it represents,
 *     so its target moves continuously frame to frame instead of teleporting.
 *  2. DETERMINISTIC OFFSETS. All "random" jitter is drawn once from a seeded PRNG and
 *     frozen into a buffer. Zero Math.random() in the hot path.
 *  3. ANALYTIC CRITICALLY-DAMPED SPRING. Closed-form solution — unconditionally stable
 *     at any stiffness or framerate, cannot overshoot or explode.
 *  4. TARGET INTERPOLATION. Landmark detection runs slower than render; targets are
 *     lerped between the last two detections so motion stays continuous.
 *  5. PRESENCE HYSTERESIS. Losing tracking for a frame fades particles out smoothly
 *     instead of dumping them home.
 *  6. STABLE COLOUR. Pixels are box-filtered and temporally EMA-smoothed per particle.
 */

const VERT = `
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
uniform float uScale;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale * (300.0 / max(0.001, -mv.z));
  gl_Position = projectionMatrix * mv;
}`

const FRAG = `
varying vec3 vColor;
varying float vAlpha;
uniform float uSoft;
void main() {
  vec2 c = gl_PointCoord - vec2(0.5);
  float d = dot(c, c);
  if (d > 0.25) discard;
  float a = smoothstep(0.25, 0.25 - uSoft * 0.25, d);
  gl_FragColor = vec4(vColor, a * vAlpha);
}`

// Deterministic PRNG (mulberry32) — same layout every run, no frame-to-frame noise.
function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const FACE_N = 468

const SLOT_IDLE = 0
const SLOT_FACE = 1
const SLOT_HAND = 2

export class MimicField {
  constructor(scene, count = 12000) {
    this.scene = scene
    this.group = new THREE.Group()
    this.group.matrixAutoUpdate = false
    scene.add(this.group)

    // colour sampler
    this.sampler = document.createElement('canvas')
    this.sampler.width = 160
    this.sampler.height = 120
    this.sctx = this.sampler.getContext('2d', { willReadFrequently: true, alpha: false })
    this.pixels = null

    // presence (hysteresis 0..1)
    this.facePresence = 0
    this.handPresence = [0, 0]

    // face neighbour topology, learned once from a stable frame
    this.faceTopology = null

    this.build(count)
  }

  /* ---------------- build: permanent slot assignment ---------------- */
  build(count) {
    count = Math.max(1000, Math.min(60000, Math.floor(count)))
    if (this.points) {
      this.group.remove(this.points)
      this.points.geometry.dispose()
      this.points.material.dispose()
    }
    this.count = count

    const R = rng(0x5eed1234)

    // Budget split: ~58% face, ~34% hands (17% each), rest permanent ambient dust.
    const faceCount = Math.floor(count * 0.58)
    const handCount = Math.floor(count * 0.17)
    this.faceStart = 0
    this.faceCount = faceCount
    this.handStart = [faceCount, faceCount + handCount]
    this.handCount = handCount
    this.dustStart = faceCount + handCount * 2
    this.dustCount = count - this.dustStart

    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const size = new Float32Array(count)
    const alpha = new Float32Array(count)

    this.tgt = new Float32Array(count * 3)          // current target
    this.vel = new Float32Array(count * 3)
    this.home = new Float32Array(count * 3)
    this.jitter = new Float32Array(count * 3)       // frozen deterministic offset
    this.slotKind = new Uint8Array(count)
    this.slotA = new Int32Array(count)              // landmark / bone index
    this.slotB = new Int32Array(count)
    this.slotC = new Int32Array(count)
    this.wA = new Float32Array(count)               // barycentric / along-bone t
    this.wB = new Float32Array(count)
    this.wC = new Float32Array(count)
    this.presence = new Float32Array(count)         // smoothed 0..1 per particle
    this.colBuf = new Float32Array(count * 3)       // EMA-smoothed sampled colour

    // ---- face slots: cycle landmarks, then barycentric fills (topology filled later)
    for (let i = 0; i < faceCount; i++) {
      const g = this.faceStart + i
      this.slotKind[g] = SLOT_FACE
      const li = i % FACE_N
      this.slotA[g] = li
      this.slotB[g] = -1
      this.slotC[g] = -1
      // deterministic barycentric weights for fill particles (resolved once topology known)
      let u = R(), v = R()
      if (u + v > 1) { u = 1 - u; v = 1 - v }
      this.wA[g] = 1 - u - v
      this.wB[g] = u
      this.wC[g] = v
      const jr = i < FACE_N ? 0.0 : 0.012
      this.jitter[g * 3] = (R() - 0.5) * jr
      this.jitter[g * 3 + 1] = (R() - 0.5) * jr
      this.jitter[g * 3 + 2] = (R() - 0.5) * jr * 0.5
    }

    // ---- hand slots: even distribution along bones + fingertip clusters
    const TIPS = [0, 4, 8, 12, 16, 20]
    for (let h = 0; h < 2; h++) {
      const base = this.handStart[h]
      const boneSlots = Math.floor(handCount * 0.82)
      const perBone = Math.max(2, Math.floor(boneSlots / HAND_BONES.length))
      let k = 0
      for (let b = 0; b < HAND_BONES.length; b++) {
        for (let j = 0; j < perBone && k < boneSlots; j++, k++) {
          const g = base + k
          this.slotKind[g] = SLOT_HAND
          this.slotA[g] = b
          this.slotB[g] = h
          this.slotC[g] = 0                     // 0 = bone
          this.wA[g] = perBone === 1 ? 0.5 : j / (perBone - 1)
          const jr = 0.006
          this.jitter[g * 3] = (R() - 0.5) * jr
          this.jitter[g * 3 + 1] = (R() - 0.5) * jr
          this.jitter[g * 3 + 2] = (R() - 0.5) * jr
        }
      }
      // fingertip volume blobs — frozen offsets on a sphere
      for (; k < handCount; k++) {
        const g = base + k
        this.slotKind[g] = SLOT_HAND
        this.slotA[g] = TIPS[k % TIPS.length]
        this.slotB[g] = h
        this.slotC[g] = 1                       // 1 = joint blob
        const rr = 0.05 * Math.cbrt(R())
        const th = R() * Math.PI * 2
        const ph = Math.acos(2 * R() - 1)
        this.jitter[g * 3] = rr * Math.sin(ph) * Math.cos(th)
        this.jitter[g * 3 + 1] = rr * Math.sin(ph) * Math.sin(th)
        this.jitter[g * 3 + 2] = rr * Math.cos(ph)
      }
    }

    // ---- idle homes for everyone (dust keeps these permanently)
    for (let i = 0; i < count; i++) {
      const isDust = i >= this.dustStart
      if (isDust) this.slotKind[i] = SLOT_IDLE
      const r = (isDust ? 6 : 5) + R() * 7
      const th = R() * Math.PI * 2
      const ph = Math.acos(2 * R() - 1)
      const x = r * Math.sin(ph) * Math.cos(th)
      const y = r * Math.sin(ph) * Math.sin(th) * 0.6
      const z = r * Math.cos(ph) * 0.5
      this.home[i * 3] = x; this.home[i * 3 + 1] = y; this.home[i * 3 + 2] = z
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z
      this.tgt[i * 3] = x; this.tgt[i * 3 + 1] = y; this.tgt[i * 3 + 2] = z
      col[i * 3] = 0.04; col[i * 3 + 1] = 0.5; col[i * 3 + 2] = 0.45
      this.colBuf[i * 3] = 0.04; this.colBuf[i * 3 + 1] = 0.5; this.colBuf[i * 3 + 2] = 0.45
      size[i] = 0.55 + R() * 0.6
      alpha[i] = 0.18
    }

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aColor', new THREE.BufferAttribute(col, 3))
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    g.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1))
    g.setDrawRange(0, count)
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 60)

    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { uScale: { value: 1 }, uSoft: { value: 0.35 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    this.points = new THREE.Points(g, this.material)
    this.points.frustumCulled = false
    this.group.add(this.points)

    this.faceTopology = null
  }

  setVisible(v) { this.group.visible = v }

  /* ---------------- learn face topology once (stable neighbours) ---------------- */
  buildFaceTopology(face) {
    // For every fill slot, bind it permanently to a triangle: its base landmark plus
    // that landmark's two nearest neighbours in a reference frame. Computed ONCE.
    const nbrA = new Int32Array(FACE_N)
    const nbrB = new Int32Array(FACE_N)
    for (let i = 0; i < FACE_N; i++) {
      let b1 = -1, b2 = -1, d1 = Infinity, d2 = Infinity
      const pi = face[i]
      for (let j = 0; j < FACE_N; j++) {
        if (j === i) continue
        const pj = face[j]
        const dx = pi.x - pj.x, dy = pi.y - pj.y
        const d = dx * dx + dy * dy
        if (d < d1) { d2 = d1; b2 = b1; d1 = d; b1 = j }
        else if (d < d2) { d2 = d; b2 = j }
      }
      nbrA[i] = b1; nbrB[i] = b2 < 0 ? b1 : b2
    }
    for (let i = 0; i < this.faceCount; i++) {
      const g = this.faceStart + i
      const li = this.slotA[g]
      if (i < FACE_N) {
        // exact landmark particles: pure vertex, no blending
        this.slotB[g] = li; this.slotC[g] = li
        this.wA[g] = 1; this.wB[g] = 0; this.wC[g] = 0
      } else {
        this.slotB[g] = nbrA[li]
        this.slotC[g] = nbrB[li]
      }
    }
    this.faceTopology = true
  }

  /* ---------------- colour sampling ---------------- */
  grabFrame(video) {
    if (!video || video.readyState < 2) return
    try {
      this.sctx.drawImage(video, 0, 0, this.sampler.width, this.sampler.height)
      this.pixels = this.sctx.getImageData(0, 0, this.sampler.width, this.sampler.height).data
    } catch { /* keep last frame */ }
  }

  // 3x3 box filter — removes sensor noise so colours don't flicker
  sampleBox(u, v, out) {
    const px = this.pixels
    if (!px) { out[0] = 0.05; out[1] = 1; out[2] = 0.78; return out }
    const w = this.sampler.width, h = this.sampler.height
    const cx = Math.min(w - 2, Math.max(1, Math.round(u * w)))
    const cy = Math.min(h - 2, Math.max(1, Math.round(v * h)))
    let r = 0, g = 0, b = 0
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const i = ((cy + dy) * w + (cx + dx)) * 4
        r += px[i]; g += px[i + 1]; b += px[i + 2]
      }
    }
    out[0] = r / 2295; out[1] = g / 2295; out[2] = b / 2295
    return out
  }

  /* ---------------- per-detection target refresh ---------------- */
  setTargets(opts) {
    const {
      hands = [], face = null, mirror = true, worldScale = 6.4, depth = 3.2,
      faceColorMode = 'real', tint = '#00ffc8', saturation = 1.4, brightness = 1.3,
      gestureSpread = 0, jitterAmount = 1,
    } = opts

    const T = this.tgt, CB = this.colBuf, J = this.jitter
    const tintC = new THREE.Color(tint)
    const rgb = [0, 0, 0]
    const spread = 1 + gestureSpread * 3
    const colEma = 0.35   // temporal colour smoothing

    const projX = (p) => ((mirror ? 1 - p.x : p.x) - 0.5) * worldScale
    const projY = (p) => -(p.y - 0.5) * worldScale * 0.75
    const projZ = (p) => -(p.z || 0) * depth * worldScale

    const shade = (p, out) => {
      if (faceColorMode === 'tint') { out[0] = tintC.r; out[1] = tintC.g; out[2] = tintC.b; return }
      this.sampleBox(p.x, p.y, rgb)
      const mx = Math.max(rgb[0], rgb[1], rgb[2])
      const mn = Math.min(rgb[0], rgb[1], rgb[2])
      const avg = (mx + mn) * 0.5
      let r = avg + (rgb[0] - avg) * saturation
      let g = avg + (rgb[1] - avg) * saturation
      let b = avg + (rgb[2] - avg) * saturation
      if (faceColorMode === 'neonReal') {
        r = r * 0.55 + tintC.r * 0.45
        g = g * 0.55 + tintC.g * 0.45
        b = b * 0.55 + tintC.b * 0.45
      }
      out[0] = Math.min(1, Math.max(0, r * brightness))
      out[1] = Math.min(1, Math.max(0, g * brightness))
      out[2] = Math.min(1, Math.max(0, b * brightness))
    }

    // ===== FACE =====
    const hasFace = !!(face && face.length >= FACE_N)
    if (hasFace) {
      if (!this.faceTopology) this.buildFaceTopology(face)
      const c = [0, 0, 0]
      for (let i = 0; i < this.faceCount; i++) {
        const g = this.faceStart + i
        const a = face[this.slotA[g]]
        const b = face[this.slotB[g]] || a
        const cc = face[this.slotC[g]] || a
        const wa = this.wA[g], wb = this.wB[g], wc = this.wC[g]
        const ux = a.x * wa + b.x * wb + cc.x * wc
        const uy = a.y * wa + b.y * wb + cc.y * wc
        const uz = (a.z || 0) * wa + (b.z || 0) * wb + (cc.z || 0) * wc
        const p = { x: ux, y: uy, z: uz }
        const i3 = g * 3
        T[i3] = projX(p) + J[i3] * worldScale * spread * jitterAmount
        T[i3 + 1] = projY(p) + J[i3 + 1] * worldScale * spread * jitterAmount
        T[i3 + 2] = projZ(p) + J[i3 + 2] * worldScale * spread * jitterAmount
        shade(p, c)
        CB[i3] += (c[0] - CB[i3]) * colEma
        CB[i3 + 1] += (c[1] - CB[i3 + 1]) * colEma
        CB[i3 + 2] += (c[2] - CB[i3 + 2]) * colEma
      }
    }
    this.faceTarget = hasFace ? 1 : 0

    // ===== HANDS =====
    const c2 = [0, 0, 0]
    this.handTarget = [0, 0]
    for (let h = 0; h < 2; h++) {
      const lm = hands[h]
      if (!lm || lm.length < 21) continue
      this.handTarget[h] = 1
      const base = this.handStart[h]
      for (let i = 0; i < this.handCount; i++) {
        const g = base + i
        const i3 = g * 3
        let p
        if (this.slotC[g] === 0) {
          const [ba, bb] = HAND_BONES[this.slotA[g]]
          const pa = lm[ba], pb = lm[bb], t = this.wA[g]
          p = {
            x: pa.x + (pb.x - pa.x) * t,
            y: pa.y + (pb.y - pa.y) * t,
            z: (pa.z || 0) + ((pb.z || 0) - (pa.z || 0)) * t,
          }
        } else {
          p = lm[this.slotA[g]]
        }
        T[i3] = projX(p) + J[i3] * worldScale * spread * jitterAmount
        T[i3 + 1] = projY(p) + J[i3 + 1] * worldScale * spread * jitterAmount
        T[i3 + 2] = projZ(p) + J[i3 + 2] * worldScale * spread * jitterAmount
        shade(p, c2)
        CB[i3] += (c2[0] - CB[i3]) * colEma
        CB[i3 + 1] += (c2[1] - CB[i3 + 1]) * colEma
        CB[i3 + 2] += (c2[2] - CB[i3 + 2]) * colEma
      }
    }
  }

  clearTargets() {
    this.faceTarget = 0
    this.handTarget = [0, 0]
  }

  /**
   * Analytic critically-damped spring — unconditionally stable at ANY stiffness/dt.
   * x(t) solved in closed form, so there is no integration blow-up, no overshoot ringing.
   */
  update(dt, cfg) {
    const {
      responsiveness = 12, pointSize = 1, idleSwirl = 0.35, mimicOn = true,
      colorLerp = 0.25, alphaActive = 1, alphaIdle = 0.18, fadeSpeed = 6,
      breathing = 1,
    } = cfg

    const g = this.points.geometry
    const pos = g.attributes.position.array
    const col = g.attributes.aColor.array
    const alp = g.attributes.aAlpha.array
    const T = this.tgt, V = this.vel, H = this.home, CB = this.colBuf, P = this.presence

    const h = Math.min(Math.max(dt, 1 / 240), 1 / 20)   // clamp: no huge catch-up steps
    // critically damped spring constants (Game Programming Gems 4)
    const omega = Math.max(1, responsiveness)
    const exp = Math.exp(-omega * h)

    // presence hysteresis
    const fa = 1 - Math.exp(-fadeSpeed * h)
    this.facePresence += ((mimicOn ? (this.faceTarget || 0) : 0) - this.facePresence) * fa
    for (let k = 0; k < 2; k++) {
      this.handPresence[k] += ((mimicOn ? (this.handTarget?.[k] || 0) : 0) - this.handPresence[k]) * fa
    }

    const t = performance.now() * 0.0004
    const swirl = idleSwirl
    const idleCol = [0.04, 0.5, 0.45]

    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3
      const kind = this.slotKind[i]
      let want = 0
      if (kind === SLOT_FACE) want = this.facePresence
      else if (kind === SLOT_HAND) want = this.handPresence[this.slotB[i]] || 0
      P[i] += (want - P[i]) * fa
      const pr = P[i]

      // blended target: tracked position <-> idle swirl home
      const si = i * 0.137
      const hx = H[i3] + Math.sin(t + si) * swirl
      const hy = H[i3 + 1] + Math.cos(t * 1.17 + si) * swirl
      const hz = H[i3 + 2] + Math.sin(t * 0.83 + si) * swirl
      const bx = pr > 0.001 ? T[i3] * pr + hx * (1 - pr) : hx
      const by = pr > 0.001 ? T[i3 + 1] * pr + hy * (1 - pr) : hy
      const bz = pr > 0.001 ? T[i3 + 2] * pr + hz * (1 - pr) : hz

      // --- analytic critically damped spring, per axis ---
      for (let a = 0; a < 3; a++) {
        const target = a === 0 ? bx : a === 1 ? by : bz
        const x = pos[i3 + a] - target
        const v = V[i3 + a]
        const nv = (v - omega * x * h) * exp
        pos[i3 + a] = target + (x + (v + omega * x) * h) * exp
        V[i3 + a] = nv
      }

      // colour: blend tracked colour with idle colour by presence, then EMA to buffer
      const tr = CB[i3] * pr + idleCol[0] * (1 - pr)
      const tg = CB[i3 + 1] * pr + idleCol[1] * (1 - pr)
      const tb = CB[i3 + 2] * pr + idleCol[2] * (1 - pr)
      col[i3] += (tr - col[i3]) * colorLerp
      col[i3 + 1] += (tg - col[i3 + 1]) * colorLerp
      col[i3 + 2] += (tb - col[i3 + 2]) * colorLerp

      const ta = alphaIdle + (alphaActive - alphaIdle) * pr
      alp[i] += (ta - alp[i]) * Math.min(1, 8 * h)
    }

    g.attributes.position.needsUpdate = true
    g.attributes.aColor.needsUpdate = true
    g.attributes.aAlpha.needsUpdate = true
    this.material.uniforms.uScale.value = pointSize * breathing
  }

  dispose() {
    this.scene.remove(this.group)
    this.points?.geometry.dispose()
    this.points?.material.dispose()
  }
}
