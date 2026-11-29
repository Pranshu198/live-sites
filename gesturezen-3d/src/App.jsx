import { useCallback, useEffect, useRef, useState } from 'react'
import Stage from './components/Stage'
import HandTracker from './components/HandTracker'
import Settings from './components/Settings'
import { useStore, useRuntime, PALETTES } from './lib/store'

const MIMIC_PRESETS = {
  'Ghost face': { mimicMode: 'face', mimicColorMode: 'real', mimicParticles: 20000, mimicPointSize: 1.0, mimicSoft: 0.45, mimicSaturation: 1.5, mimicBrightness: 1.3, mimicResponse: 14, mimicJitter: 1 },
  'Neon skeleton': { mimicMode: 'both', mimicColorMode: 'tint', mimicParticles: 14000, mimicPointSize: 1.3, mimicSoft: 0.2, mimicResponse: 22, mimicJitter: 0.3 },
  'Stardust': { mimicMode: 'both', mimicColorMode: 'neonReal', mimicParticles: 30000, mimicPointSize: 0.7, mimicSoft: 0.5, mimicResponse: 6, mimicJitter: 2.2, mimicIdleSwirl: 0.8 },
  'Sharp clone': { mimicMode: 'both', mimicColorMode: 'real', mimicParticles: 36000, mimicPointSize: 0.85, mimicSoft: 0.12, mimicResponse: 26, mimicJitter: 0, mimicIdleSwirl: 0.15, filterMinCutoff: 1.4 },
}

const NAV = [
  ['home', '🏠', 'Dashboard'],
  ['mimic', '🫧', 'Particle Mimic'],
  ['object', '🧊', 'Object'],
  ['colors', '🎨', 'Colours'],
  ['fx', '✨', 'Scene & FX'],
  ['camera', '🎥', 'Camera'],
  ['gestures', '🖐', 'Gestures'],
  ['ui', '🖤', 'Interface'],
  ['data', '🧰', 'Tools'],
  ['help', '📖', 'Cheatsheet'],
]

export default function App() {
  const s = useStore()
  const rt = useRuntime()
  const engineRef = useRef(null)
  const [sbOpen, setSbOpen] = useState(false)
  const [setOpen, setSetOpen] = useState(false)
  const [section, setSection] = useState('home')
  const [toast, setToast] = useState(null)
  const [fs, setFs] = useState(false)

  const say = useCallback((msg) => {
    setToast(msg)
    useRuntime.getState().pushLog(msg)
    if (useStore.getState().haptics) navigator.vibrate?.(12)
    clearTimeout(say._t); say._t = setTimeout(() => setToast(null), 1400)
  }, [])

  const action = useCallback((name) => {
    const st = useStore.getState()
    switch (name) {
      case 'shape': st.cycleShape(1); say('Shape → ' + useStore.getState().shape); break
      case 'color': st.cycleColor(); say('Colour changed'); break
      case 'palette': st.cyclePalette(); say('Palette → ' + useStore.getState().palette); break
      case 'autorotate': st.set({ autoRotate: !st.autoRotate }); say('Auto-rotate ' + (!st.autoRotate ? 'on' : 'off')); break
      case 'particles': st.set({ particles: !st.particles }); say('Particles ' + (!st.particles ? 'on' : 'off')); break
      case 'mimic': {
        const order = ['off', 'hand', 'face', 'both']
        const nxt = order[(order.indexOf(st.mimicMode) + 1) % order.length]
        st.set({ mimicMode: nxt }); say('Mimic → ' + nxt); break
      }
      case 'reset': st.set({ posX: 0, posY: 0, scale: 1, zoom: 6 }); engineRef.current?.setRotation(0, 0); say('Scene reset'); break
      case 'zoomin': st.set({ zoom: Math.max(2, st.zoom - 0.6) }); break
      case 'zoomout': st.set({ zoom: Math.min(16, st.zoom + 0.6) }); break
      default: break
    }
  }, [say])

  // theme vars
  useEffect(() => {
    const r = document.documentElement.style
    r.setProperty('--accent', s.accent)
    const bg = s.theme === 'amoled' ? '#000000' : s.theme === 'dark' ? '#0b0b0d' : '#05060f'
    r.setProperty('--bg', bg)
    r.setProperty('--panel', s.theme === 'amoled' ? '#040404' : s.theme === 'dark' ? '#111114' : '#080a16')
    document.body.style.fontSize = 16 * s.uiScale + 'px'
  }, [s.accent, s.theme, s.uiScale])

  // keyboard shortcuts
  useEffect(() => {
    const h = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return
      const st = useStore.getState()
      const map = {
        s: () => action('shape'), c: () => action('color'), p: () => action('palette'),
        r: () => action('reset'), g: () => st.set({ gesturesEnabled: !st.gesturesEnabled }),
        m: () => action('mimic'),
        f: () => toggleFs(), h: () => st.set({ hudStats: !st.hudStats }),
        b: () => setSbOpen((v) => !v), ',': () => setSetOpen((v) => !v),
        ' ': () => st.set({ autoRotate: !st.autoRotate }),
        '+': () => action('zoomin'), '-': () => action('zoomout'),
      }
      const fn = map[e.key.toLowerCase()] || map[e.key]
      if (fn) { e.preventDefault(); fn() }
      if (e.key === 'Escape') { setSetOpen(false); setSbOpen(false) }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [action])

  const toggleFs = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().then(() => setFs(true)).catch(() => {})
    else document.exitFullscreen?.().then(() => setFs(false)).catch(() => {})
  }

  const snapshot = () => {
    const url = engineRef.current?.snapshot()
    if (!url) return
    const a = document.createElement('a'); a.href = url; a.download = `gesture3d-${Date.now()}.png`; a.click()
    say('Snapshot saved')
  }

  const openSection = (id) => {
    setSection(id); setSbOpen(false)
    if (id !== 'home') setSetOpen(true)
  }

  const colors = PALETTES[s.palette] || []

  return (
    <div className="app">
      <aside className={'sidebar' + (sbOpen ? ' open' : '')}>
        <div className="sb-head">
          <div className="logo">◈</div>
          <div className="brand">GestureZen 3D<small>hand-controlled scene</small></div>
        </div>
        <div className="sb-body">
          <div className="nav-sec">Workspace</div>
          {NAV.map(([id, ic, label]) => (
            <div key={id} className={'nav-item' + (section === id ? ' active' : '')} onClick={() => openSection(id)}>
              <span className="ico">{ic}</span>{label}
            </div>
          ))}
          <div className="nav-sec">Quick actions</div>
          <div className="nav-item" onClick={() => action('mimic')}><span className="ico">🫧</span>Cycle mimic mode</div>
          <div className="nav-item" onClick={() => action('shape')}><span className="ico">🔀</span>Next shape</div>
          <div className="nav-item" onClick={() => action('palette')}><span className="ico">🌈</span>Next palette</div>
          <div className="nav-item" onClick={snapshot}><span className="ico">📸</span>Snapshot</div>
          <div className="nav-item" onClick={() => action('reset')}><span className="ico">♻️</span>Reset scene</div>
          <div className="nav-item" onClick={toggleFs}><span className="ico">⛶</span>Fullscreen</div>
          <div className="nav-sec">Status</div>
          <div style={{ padding: '4px 12px', fontSize: 11.5, color: 'var(--muted)', lineHeight: 1.9 }}>
            Camera: <b style={{ color: 'var(--txt)' }}>{rt.camState}</b><br />
            Hands: <b style={{ color: 'var(--txt)' }}>{rt.hands}</b> · Face: <b style={{ color: 'var(--txt)' }}>{rt.faces}</b><br />
            Gesture: <b style={{ color: 'var(--accent)' }}>{rt.gesture}</b><br />
            FPS: <b style={{ color: 'var(--txt)' }}>{rt.fps}</b>
          </div>
        </div>
        <div className="sb-foot">Shortcuts: S shape · C colour · P palette · R reset · G gestures · , settings</div>
      </aside>

      {sbOpen && <div className="scrim" onClick={() => setSbOpen(false)} style={{ zIndex: 35 }} />}

      <main className="main">
        <div className="stage"><Stage engineRef={engineRef} /></div>

        <div className="topbar">
          <button className="iconbtn" onClick={() => setSbOpen((v) => !v)}>☰</button>
          <div className="pill">
            <span className={'dot ' + (rt.camState === 'live' ? 'live' : rt.camState === 'error' || rt.camState === 'denied' ? 'err' : '')} />
            {rt.camState === 'live' ? `${rt.hands}✋ ${rt.faces}🙂 · ${rt.gesture}` :
             rt.camState === 'loading' ? 'starting camera…' :
             rt.camState === 'denied' ? 'camera blocked' :
             rt.camState === 'error' ? 'camera error' : 'gestures off'}
          </div>
          <div className="spacer" />
          <button className={'iconbtn' + (s.gesturesEnabled ? ' on' : '')} title="Toggle gestures"
            onClick={() => s.set({ gesturesEnabled: !s.gesturesEnabled })}>🖐</button>
          <button className={'iconbtn' + (s.mimicMode !== 'off' ? ' on' : '')} onClick={() => action('mimic')} title="Particle mimic">🫧</button>
          <button className="iconbtn" onClick={snapshot} title="Snapshot">📸</button>
          <button className="iconbtn" onClick={toggleFs} title="Fullscreen">{fs ? '⤢' : '⛶'}</button>
          <button className="iconbtn" onClick={() => setSetOpen(true)} title="Settings">⚙️</button>
        </div>

        <HandTracker engineRef={engineRef} onAction={action} />

        {s.hudStats && (
          <div className="hud">
            <div className="hud-row">FPS <b>{rt.fps}</b> · Quality <b>{s.quality}</b></div>
            <div className="hud-row">mimic <b>{s.mimicMode}</b> · <b>{(s.mimicParticles/1000).toFixed(0)}k</b> pts · {s.mimicColorMode}</div>
            <div className="hud-row">{s.shape} · {s.material} · x<b>{s.objectCount}</b></div>
            <div className="hud-row">zoom <b>{s.zoom.toFixed(1)}</b> · scale <b>{s.scale.toFixed(2)}</b></div>
          </div>
        )}

        {s.showHints && rt.camState !== 'live' && s.gesturesEnabled && (
          <div className="hud" style={{ left: 'auto', right: 12, bottom: 150, maxWidth: 210 }}>
            <div className="hud-row">Allow camera access to control the scene with your hands. {rt.camError}</div>
          </div>
        )}

        <div className="dock presets">
          {Object.entries(MIMIC_PRESETS).map(([name, cfg]) => (
            <button key={name} className="chip ghost" onClick={() => { s.set(cfg); say(name) }}>{name}</button>
          ))}
        </div>

        <div className="dock">
          <button className={'chip' + (s.mimicMode !== 'off' ? ' on' : '')} onClick={() => action('mimic')}>🫧 {s.mimicMode}</button>
          <button className="chip" onClick={() => {
            const o = ['real','neonReal','tint']; s.set({ mimicColorMode: o[(o.indexOf(s.mimicColorMode)+1)%3] })
          }}>🎨 {s.mimicColorMode}</button>
          <button className="chip" onClick={() => action('shape')}>🔀 {s.shape}</button>
          {colors.map((c, i) => (
            <button key={c} className={'chip' + (i === s.colorIndex ? ' on' : '')}
              style={i === s.colorIndex ? { background: c, borderColor: c } : { color: c }}
              onClick={() => s.set({ colorIndex: i })}>●</button>
          ))}
          <button className={'chip' + (s.autoRotate ? ' on' : '')} onClick={() => s.set({ autoRotate: !s.autoRotate })}>🔄 spin</button>
          <button className={'chip' + (s.particles ? ' on' : '')} onClick={() => s.set({ particles: !s.particles })}>✨ particles</button>
          <button className={'chip' + (s.grid ? ' on' : '')} onClick={() => s.set({ grid: !s.grid })}>▦ grid</button>
          <button className={'chip' + (s.stars ? ' on' : '')} onClick={() => s.set({ stars: !s.stars })}>★ stars</button>
          <button className="chip" onClick={() => action('zoomin')}>➕</button>
          <button className="chip" onClick={() => action('zoomout')}>➖</button>
          <button className="chip" onClick={() => action('palette')}>🌈 {s.palette}</button>
          <button className="chip" onClick={() => action('reset')}>♻️ reset</button>
        </div>

        {toast && <div className="toast">{toast}</div>}
      </main>

      <Settings open={setOpen} onClose={() => setSetOpen(false)} section={section} onSnapshot={snapshot} />
    </div>
  )
}
