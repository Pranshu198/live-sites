import { useEffect, useRef } from 'react'
import { createEngine } from '../lib/engine'
import { useStore, useRuntime } from '../lib/store'

export default function Stage({ engineRef }) {
  const canvasRef = useRef(null)
  const prev = useRef(null)

  useEffect(() => {
    const eng = createEngine(canvasRef.current)
    engineRef.current = eng
    eng.setFpsCallback((fps) => useRuntime.getState().set({ fps }))
    const unsub = useStore.subscribe((s) => { eng.apply(s, prev.current); prev.current = { ...s } })
    eng.apply(useStore.getState(), null)
    prev.current = { ...useStore.getState() }
    return () => { unsub(); eng.dispose() }
  }, [engineRef])

  // pointer orbit + wheel zoom + pinch
  useEffect(() => {
    const el = canvasRef.current
    let down = false, lx = 0, ly = 0, pinchStart = null
    const pts = new Map()
    const dn = (e) => {
      pts.set(e.pointerId, e)
      if (!useStore.getState().orbitDrag) return
      down = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId)
    }
    const mv = (e) => {
      if (pts.has(e.pointerId)) pts.set(e.pointerId, e)
      if (pts.size === 2) {
        const [a, b] = [...pts.values()]
        const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
        if (pinchStart == null) pinchStart = { d, zoom: useStore.getState().zoom }
        else useStore.getState().set({ zoom: Math.min(16, Math.max(2, pinchStart.zoom * (pinchStart.d / d))) })
        return
      }
      if (!down) return
      const dx = e.clientX - lx, dy = e.clientY - ly
      lx = e.clientX; ly = e.clientY
      engineRef.current?.nudgeRotation(dx * 0.006, dy * 0.005)
    }
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinchStart = null; down = false }
    const wheel = (e) => {
      e.preventDefault()
      const z = useStore.getState().zoom + e.deltaY * 0.004
      useStore.getState().set({ zoom: Math.min(16, Math.max(2, z)) })
    }
    el.addEventListener('pointerdown', dn)
    el.addEventListener('pointermove', mv)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      el.removeEventListener('pointerdown', dn); el.removeEventListener('pointermove', mv)
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
      el.removeEventListener('wheel', wheel)
    }
  }, [engineRef])

  return <canvas ref={canvasRef} className="three" />
}
