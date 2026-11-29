import { useStore, SHAPES, MATERIALS, PALETTES } from '../lib/store'
import { useRuntime } from '../lib/store'
import { Row, Toggle, Slider, Select, Group } from './ui'
import { GESTURE_INFO } from '../lib/tracking'

const ACCENTS = ['#00ffc8', '#ff2d95', '#7c5cff', '#00b3ff', '#ffd400', '#ff5a1f', '#39ff14', '#ffffff']

export default function Settings({ open, onClose, section, onSnapshot }) {
  const s = useStore()
  const rt = useRuntime()
  const set = s.set
  const p1 = (n) => n.toFixed(2)

  return (
    <>
      {open && <div className="scrim" onClick={onClose} />}
      <aside className={'drawer' + (open ? ' open' : '')}>
        <div className="dr-head">
          <h3>⚙️ Settings</h3>
          <div className="spacer" style={{ flex: 1 }} />
          <button className="iconbtn" onClick={onClose}>✕</button>
        </div>
        <div className="dr-body">

          <Group title="Particle Mimic" icon="🫧" open={section === 'mimic' || section === 'home'}>
            <Row label="Mimic mode" hint="What the particles rebuild">
              <Select value={s.mimicMode} onChange={(v) => set({ mimicMode: v })}
                options={[{value:'off',label:'Off'},{value:'hand',label:'Hands only'},{value:'face',label:'Face only'},{value:'both',label:'Face + Hands'}]} />
            </Row>
            <Row label="Colour source" hint="Real = sampled from your webcam pixels">
              <Select value={s.mimicColorMode} onChange={(v) => set({ mimicColorMode: v })}
                options={[{value:'real',label:'Real colours'},{value:'neonReal',label:'Real + accent'},{value:'tint',label:'Accent only'}]} />
            </Row>
            <Row label="Particle count"><Slider value={s.mimicParticles} min={2000} max={40000} step={1000} onChange={(v) => set({ mimicParticles: v })} /></Row>
            <Row label="Point size"><Slider value={s.mimicPointSize} min={0.3} max={3} onChange={(v) => set({ mimicPointSize: v })} fmt={p1} /></Row>
            <Row label="Softness"><Slider value={s.mimicSoft} min={0.02} max={0.5} onChange={(v) => set({ mimicSoft: v })} fmt={p1} /></Row>
            <Row label="Responsiveness" hint="Critically damped — never overshoots"><Slider value={s.mimicResponse} min={3} max={40} step={0.5} onChange={(v) => set({ mimicResponse: v })} fmt={p1} /></Row>
            <Row label="Fade speed" hint="Appear / disappear on tracking loss"><Slider value={s.mimicFade} min={1} max={20} step={0.5} onChange={(v) => set({ mimicFade: v })} fmt={p1} /></Row>
            <Row label="Opacity"><Slider value={s.mimicOpacity} min={0.2} max={1} onChange={(v) => set({ mimicOpacity: v })} fmt={p1} /></Row>
            <Row label="Surface scatter" hint="0 = razor sharp clone"><Slider value={s.mimicJitter} max={3} onChange={(v) => set({ mimicJitter: v })} fmt={p1} /></Row>
            <Row label="Saturation"><Slider value={s.mimicSaturation} min={0.5} max={3} onChange={(v) => set({ mimicSaturation: v })} fmt={p1} /></Row>
            <Row label="Brightness"><Slider value={s.mimicBrightness} min={0.5} max={3} onChange={(v) => set({ mimicBrightness: v })} fmt={p1} /></Row>
            <Row label="World scale"><Slider value={s.mimicWorldScale} min={2} max={14} step={0.1} onChange={(v) => set({ mimicWorldScale: v })} fmt={p1} /></Row>
            <Row label="Depth exaggeration"><Slider value={s.mimicDepth} min={0} max={10} step={0.1} onChange={(v) => set({ mimicDepth: v })} fmt={p1} /></Row>
            <Row label="Idle swirl"><Slider value={s.mimicIdleSwirl} max={2} onChange={(v) => set({ mimicIdleSwirl: v })} fmt={p1} /></Row>
            <Row label="Colour blend speed"><Slider value={s.mimicColorLerp} min={0.02} max={1} onChange={(v) => set({ mimicColorLerp: v })} fmt={p1} /></Row>
            <Row label="Hide 3D object"><Toggle value={s.hideObjectOnMimic} onChange={(v) => set({ hideObjectOnMimic: v })} /></Row>
            <Row label="Show 3D object"><Toggle value={s.showObject} onChange={(v) => set({ showObject: v })} /></Row>
          </Group>

          <Group title="Object" icon="🧊" open={section === 'object' || section === 'home'}>
            <Row label="Shape"><Select value={s.shape} onChange={(v) => set({ shape: v })} options={SHAPES} /></Row>
            <Row label="Material"><Select value={s.material} onChange={(v) => set({ material: v })} options={MATERIALS} /></Row>
            <Row label="Count" hint="Clone objects in a ring">
              <Slider value={s.objectCount} min={1} max={12} step={1} onChange={(v) => set({ objectCount: v })} />
            </Row>
            <Row label="Scale"><Slider value={s.scale} min={0.2} max={3} onChange={(v) => set({ scale: v })} fmt={p1} /></Row>
            <Row label="Metalness"><Slider value={s.metalness} onChange={(v) => set({ metalness: v })} fmt={p1} /></Row>
            <Row label="Roughness"><Slider value={s.roughness} onChange={(v) => set({ roughness: v })} fmt={p1} /></Row>
            <Row label="Emissive glow"><Slider value={s.emissive} max={2} onChange={(v) => set({ emissive: v })} fmt={p1} /></Row>
            <Row label="Auto rotate"><Toggle value={s.autoRotate} onChange={(v) => set({ autoRotate: v })} /></Row>
            <Row label="Rotate speed"><Slider value={s.rotSpeed} max={3} onChange={(v) => set({ rotSpeed: v })} fmt={p1} /></Row>
          </Group>

          <Group title="Colours" icon="🎨" open={section === 'colors'}>
            <Row label="Palette"><Select value={s.palette} onChange={(v) => set({ palette: v })} options={Object.keys(PALETTES)} /></Row>
            <div className="row"><label>Active colour</label>
              <div className="swatches">
                {(PALETTES[s.palette] || []).map((c, i) => (
                  <div key={c} className={'sw' + (i === s.colorIndex ? ' on' : '')} style={{ background: c }} onClick={() => set({ colorIndex: i })} />
                ))}
              </div>
            </div>
            <div className="row"><label>UI accent</label>
              <div className="swatches">
                {ACCENTS.map((c) => (
                  <div key={c} className={'sw' + (c === s.accent ? ' on' : '')} style={{ background: c }} onClick={() => set({ accent: c })} />
                ))}
              </div>
            </div>
          </Group>

          <Group title="Scene & FX" icon="✨" open={section === 'fx'}>
            <Row label="Particles"><Toggle value={s.particles} onChange={(v) => set({ particles: v })} /></Row>
            <Row label="Particle count"><Slider value={s.particleCount} min={200} max={6000} step={100} onChange={(v) => set({ particleCount: v })} /></Row>
            <Row label="Particle speed"><Slider value={s.particleSpeed} max={3} onChange={(v) => set({ particleSpeed: v })} fmt={p1} /></Row>
            <Row label="Starfield"><Toggle value={s.stars} onChange={(v) => set({ stars: v })} /></Row>
            <Row label="Grid floor"><Toggle value={s.grid} onChange={(v) => set({ grid: v })} /></Row>
            <Row label="Fog"><Toggle value={s.fog} onChange={(v) => set({ fog: v })} /></Row>
            <Row label="Shadows"><Toggle value={s.shadows} onChange={(v) => set({ shadows: v })} /></Row>
            <Row label="Extra ambience"><Toggle value={s.bloomish} onChange={(v) => set({ bloomish: v })} /></Row>
            <Row label="Glow pulse"><Toggle value={s.glowPulse} onChange={(v) => set({ glowPulse: v })} /></Row>
          </Group>

          <Group title="Camera" icon="🎥" open={section === 'camera'}>
            <Row label="Field of view"><Slider value={s.fov} min={25} max={110} step={1} onChange={(v) => set({ fov: v })} /></Row>
            <Row label="Distance"><Slider value={s.zoom} min={2} max={16} step={0.1} onChange={(v) => set({ zoom: v })} fmt={p1} /></Row>
            <Row label="Camera shake"><Toggle value={s.cameraShake} onChange={(v) => set({ cameraShake: v })} /></Row>
            <Row label="Drag to orbit"><Toggle value={s.orbitDrag} onChange={(v) => set({ orbitDrag: v })} /></Row>
            <Row label="Offset X"><Slider value={s.posX} min={-3} max={3} onChange={(v) => set({ posX: v })} fmt={p1} /></Row>
            <Row label="Offset Y"><Slider value={s.posY} min={-3} max={3} onChange={(v) => set({ posY: v })} fmt={p1} /></Row>
          </Group>

          <Group title="Gestures" icon="🖐" open={section === 'gestures'}>
            <Row label="Gesture control" hint="Camera-based hand tracking"><Toggle value={s.gesturesEnabled} onChange={(v) => set({ gesturesEnabled: v })} /></Row>
            <Row label="Show webcam"><Toggle value={s.showWebcam} onChange={(v) => set({ showWebcam: v })} /></Row>
            <Row label="Webcam size"><Select value={s.webcamSize} onChange={(v) => set({ webcamSize: v })} options={['small', 'medium', 'large']} /></Row>
            <Row label="Mirror camera"><Toggle value={s.mirrorCamera} onChange={(v) => set({ mirrorCamera: v })} /></Row>
            <Row label="Draw landmarks"><Toggle value={s.showLandmarks} onChange={(v) => set({ showLandmarks: v })} /></Row>
            <Row label="Move with hand"><Toggle value={s.moveWithHand} onChange={(v) => set({ moveWithHand: v })} /></Row>
            <Row label="Pinch = zoom"><Toggle value={s.pinchZoom} onChange={(v) => set({ pinchZoom: v })} /></Row>
            <Row label="Point = rotate"><Toggle value={s.rotateWithHand} onChange={(v) => set({ rotateWithHand: v })} /></Row>
            <Row label="Two-hand scale"><Toggle value={s.twoHandMode} onChange={(v) => set({ twoHandMode: v })} /></Row>
            <Row label="Sensitivity"><Slider value={s.gestureSensitivity} min={0.2} max={3} onChange={(v) => set({ gestureSensitivity: v })} fmt={p1} /></Row>
            <Row label="Face tracking" hint="468-point mesh"><Toggle value={s.faceTracking} onChange={(v) => set({ faceTracking: v })} /></Row>
            <Row label="Detect rate" hint="Inference FPS cap"><Slider value={s.detectFps} min={15} max={120} step={5} onChange={(v) => set({ detectFps: v })} /></Row>
            <Row label="Filter cutoff" hint="Lower = smoother, higher = faster"><Slider value={s.filterMinCutoff} min={0.3} max={6} step={0.1} onChange={(v) => set({ filterMinCutoff: v })} fmt={p1} /></Row>
            <Row label="Filter beta" hint="Reduces lag on fast motion"><Slider value={s.filterBeta} min={0} max={0.3} step={0.005} onChange={(v) => set({ filterBeta: v })} fmt={(v)=>v.toFixed(3)} /></Row>
            <Row label="Smoothing"><Slider value={s.smoothing} min={0.05} max={0.9} onChange={(v) => set({ smoothing: v })} fmt={p1} /></Row>
            <Row label="Action cooldown" hint="ms between discrete gestures">
              <Slider value={s.gestureCooldown} min={200} max={2000} step={50} onChange={(v) => set({ gestureCooldown: v })} />
            </Row>
          </Group>

          <Group title="Gesture cheatsheet" icon="📖" open={section === 'help'}>
            <table className="gtable"><tbody>
              {GESTURE_INFO.map(([k, a, b]) => <tr key={k}><td>{a}</td><td>{b}</td></tr>)}
            </tbody></table>
          </Group>

          <Group title="Interface" icon="🖤" open={section === 'ui'}>
            <Row label="Theme"><Select value={s.theme} onChange={(v) => set({ theme: v })} options={['amoled', 'dark', 'midnight']} /></Row>
            <Row label="HUD stats"><Toggle value={s.hudStats} onChange={(v) => set({ hudStats: v })} /></Row>
            <Row label="Hints"><Toggle value={s.showHints} onChange={(v) => set({ showHints: v })} /></Row>
            <Row label="Haptics"><Toggle value={s.haptics} onChange={(v) => set({ haptics: v })} /></Row>
            <Row label="Sound cues"><Toggle value={s.sound} onChange={(v) => set({ sound: v })} /></Row>
            <Row label="Reduced motion"><Toggle value={s.reducedMotion} onChange={(v) => set({ reducedMotion: v })} /></Row>
            <Row label="UI scale"><Slider value={s.uiScale} min={0.8} max={1.4} step={0.05} onChange={(v) => set({ uiScale: v })} fmt={p1} /></Row>
            <Row label="Quality"><Select value={s.quality} onChange={(v) => set({ quality: v })} options={['low', 'medium', 'high']} /></Row>
          </Group>

          <Group title="Data & tools" icon="🧰" open={section === 'data'}>
            <div className="btnrow">
              <button className="btn primary" onClick={onSnapshot}>📸 Snapshot PNG</button>
              <button className="btn" onClick={() => {
                const blob = new Blob([JSON.stringify(useStore.getState(), (k, v) => typeof v === 'function' ? undefined : v, 2)], { type: 'application/json' })
                const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'gesture3d-preset.json'; a.click()
              }}>⬇️ Export preset</button>
              <label className="btn" style={{ cursor: 'pointer' }}>
                ⬆️ Import
                <input type="file" accept="application/json" hidden onChange={async (e) => {
                  const f = e.target.files?.[0]; if (!f) return
                  try { set(JSON.parse(await f.text())) } catch { /* ignore */ }
                }} />
              </label>
              <button className="btn" onClick={() => navigator.clipboard?.writeText(location.href)}>🔗 Copy link</button>
              <button className="btn danger" onClick={() => s.reset()}>♻️ Reset all</button>
            </div>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>Event log</div>
              {rt.log.length === 0 && <div className="logline">no events yet…</div>}
              {rt.log.slice(0, 12).map((l, i) => (
                <div className="logline" key={i}>{new Date(l.t).toLocaleTimeString()} · {l.msg}</div>
              ))}
            </div>
          </Group>

        </div>
      </aside>
    </>
  )
}
