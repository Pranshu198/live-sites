import { useEffect, useRef } from 'react'
import {
  initHand, initFace, detectHands, detectFace, classify,
  LandmarkSmoother, HAND_BONES,
} from '../lib/tracking'
import { useStore, useRuntime } from '../lib/store'

export default function HandTracker({ engineRef, onAction }) {
  const videoRef = useRef(null)
  const overlayRef = useRef(null)
  const enabled = useStore((s) => s.gesturesEnabled)
  const size = useStore((s) => s.webcamSize)
  const show = useStore((s) => s.showWebcam)
  const mirror = useStore((s) => s.mirrorCamera)
  const state = useRuntime((s) => s.camState)
  const wantFace = useStore((s) => s.faceTracking || s.mimicMode === 'face' || s.mimicMode === 'both')

  useEffect(() => {
    if (!enabled) {
      const v = videoRef.current
      v?.srcObject?.getTracks?.().forEach((t) => t.stop())
      if (v) v.srcObject = null
      engineRef.current?.mimic?.clearTargets()
      useRuntime.getState().set({ camState: 'idle', hands: 0, faces: 0, gesture: '—' })
      return
    }

    let raf = 0, stopped = false, lastTs = -1, lastAction = 0
    let lastDetect = 0
    const handSm = [new LandmarkSmoother(21), new LandmarkSmoother(21)]
    const faceSm = new LandmarkSmoother(478)
    let cachedHands = [], cachedFace = null
    const rt = useRuntime.getState()
    rt.set({ camState: 'loading', camError: '' })

    ;(async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 60 } },
          audio: false,
        })
        if (stopped) { stream.getTracks().forEach((t) => t.stop()); return }
        const v = videoRef.current
        v.srcObject = stream
        await v.play()
        rt.set({ camState: 'loading', camError: 'loading AI models…' })
        await initHand(2)
        if (wantFace) await initFace()
        rt.set({ camState: 'live', camError: '' })
        rt.pushLog('Tracking started (hands' + (wantFace ? ' + face' : '') + ')')
        loop()
      } catch (e) {
        useRuntime.getState().set({
          camState: String(e?.name).includes('NotAllowed') ? 'denied' : 'error',
          camError: e?.message || String(e),
        })
        useRuntime.getState().pushLog('Camera error: ' + (e?.message || e))
      }
    })()

    function fire(name) {
      const s = useStore.getState()
      const now = performance.now()
      if (now - lastAction < s.gestureCooldown) return
      lastAction = now
      onAction?.(name)
    }

    function loop() {
      raf = requestAnimationFrame(loop)
      const v = videoRef.current
      const s = useStore.getState()
      if (!v || v.readyState < 2) return
      const ts = performance.now()
      if (ts === lastTs) return
      lastTs = ts

      const interval = 1000 / Math.max(15, s.detectFps)
      const doDetect = ts - lastDetect >= interval
      if (doDetect) {
        lastDetect = ts
        const tSec = ts / 1000
        handSm.forEach((f) => f.setParams(s.filterMinCutoff, s.filterBeta))
        faceSm.setParams(s.filterMinCutoff * 0.8, s.filterBeta * 0.8)

        const hres = detectHands(v, ts)
        cachedHands = (hres?.landmarks || []).map((lm, i) => handSm[i]?.smooth(lm, tSec) || lm)

        const needFace = s.faceTracking || s.mimicMode === 'face' || s.mimicMode === 'both'
        if (needFace) {
          initFace()
          const fres = detectFace(v, ts)
          const f = fres?.faceLandmarks?.[0]
          cachedFace = f ? faceSm.smooth(f, tSec) : null
        } else cachedFace = null
      }

      const hands = cachedHands.length
      const g0 = hands ? classify(cachedHands[0]) : null
      const g1 = hands > 1 ? classify(cachedHands[1]) : null
      useRuntime.getState().set({ hands, faces: cachedFace ? 1 : 0, gesture: g0?.name || '—' })

      // ---- feed particle mimic ----
      const mimic = engineRef.current?.mimic
      if (mimic) {
        if (s.mimicMode === 'off') mimic.clearTargets()
        else {
          if (doDetect) mimic.grabFrame(v)
          const useHands = s.mimicMode === 'hand' || s.mimicMode === 'both'
          const useFace = s.mimicMode === 'face' || s.mimicMode === 'both'
          mimic.setTargets({
            hands: useHands ? cachedHands : [],
            face: useFace ? cachedFace : null,
            mirror: s.mirrorCamera,
            worldScale: s.mimicWorldScale,
            depth: s.mimicDepth,
            faceColorMode: s.mimicColorMode,
            tint: s.accent,
            saturation: s.mimicSaturation,
            brightness: s.mimicBrightness,
            jitterAmount: s.mimicJitter,
            gestureSpread: g0?.name === 'open' ? 0.6 : g0?.name === 'fist' ? -0.4 : 0,
          })
        }
      }

      // ---- overlay ----
      const cv = overlayRef.current
      if (cv && s.showWebcam) {
        const w = v.videoWidth || 320, h = v.videoHeight || 240
        if (cv.width !== w) { cv.width = w; cv.height = h }
        const ctx = cv.getContext('2d')
        ctx.clearRect(0, 0, w, h)
        if (s.showLandmarks) {
          ctx.save()
          if (s.mirrorCamera) { ctx.translate(w, 0); ctx.scale(-1, 1) }
          if (cachedFace) {
            ctx.fillStyle = s.accent + '66'
            for (let i = 0; i < cachedFace.length; i += 2) {
              ctx.fillRect(cachedFace[i].x * w, cachedFace[i].y * h, 1.6, 1.6)
            }
          }
          ctx.strokeStyle = s.accent; ctx.lineWidth = 2.5; ctx.lineCap = 'round'
          for (const lm of cachedHands) {
            for (const [a, b] of HAND_BONES) {
              ctx.beginPath()
              ctx.moveTo(lm[a].x * w, lm[a].y * h)
              ctx.lineTo(lm[b].x * w, lm[b].y * h)
              ctx.stroke()
            }
            ctx.fillStyle = '#fff'
            for (const p of lm) { ctx.beginPath(); ctx.arc(p.x * w, p.y * h, 3, 0, 7); ctx.fill() }
          }
          ctx.restore()
        }
      }

      if (!g0) return
      const sens = s.gestureSensitivity
      if (s.twoHandMode && g1) {
        const d = Math.hypot(g0.palm.x - g1.palm.x, g0.palm.y - g1.palm.y)
        s.set({ scale: Math.min(3, Math.max(0.2, d * 3.2 * sens)) })
      }
      const px = (s.mirrorCamera ? 1 - g0.palm.x : g0.palm.x) - 0.5
      const py = g0.palm.y - 0.5

      switch (g0.name) {
        case 'open': if (s.moveWithHand) s.set({ posX: px * 5 * sens, posY: -py * 4 * sens }); break
        case 'pinch': if (s.pinchZoom) s.set({ zoom: Math.min(16, Math.max(2, 2 + g0.pinch * 22 / sens)) }); break
        case 'point': if (s.rotateWithHand) engineRef.current?.setRotation(px * 6 * sens, py * 3 * sens); break
        case 'peace': fire('shape'); break
        case 'three': fire('color'); break
        case 'four': fire('palette'); break
        case 'thumb': fire('autorotate'); break
        case 'rock': fire('mimic'); break
        case 'shaka': fire('reset'); break
        default: break
      }
    }

    return () => {
      stopped = true; cancelAnimationFrame(raf)
      const v = videoRef.current
      v?.srcObject?.getTracks?.().forEach((t) => t.stop())
      if (v) v.srcObject = null
      engineRef.current?.mimic?.clearTargets()
    }
  }, [enabled, engineRef, onAction, wantFace])

  const hide = !enabled || !show
  return (
    <div className={'cam ' + size} style={{ display: hide ? 'none' : 'block' }}>
      <video ref={videoRef} playsInline muted style={{ transform: mirror ? 'scaleX(-1)' : 'none' }} />
      <canvas ref={overlayRef} />
      <div className="tag">{state === 'live' ? '● tracking' : state}</div>
    </div>
  )
}
