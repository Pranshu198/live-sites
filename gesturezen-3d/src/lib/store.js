import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const SHAPES = [
  'cube', 'sphere', 'torus', 'torusKnot', 'cone', 'cylinder',
  'icosahedron', 'octahedron', 'dodecahedron', 'tetrahedron',
  'capsule', 'ring',
]

export const MATERIALS = ['standard', 'physical', 'normal', 'wireframe', 'toon', 'glass', 'matcapish']

export const PALETTES = {
  neon: ['#00ffc8', '#ff00e5', '#00b3ff', '#ffe600'],
  sunset: ['#ff4d00', '#ff9100', '#ff0066', '#ffd000'],
  ice: ['#7fdbff', '#c1f0ff', '#3aa0ff', '#ffffff'],
  matrix: ['#00ff41', '#008f11', '#00ff9f', '#baffc9'],
  mono: ['#ffffff', '#bbbbbb', '#777777', '#eeeeee'],
  candy: ['#ff6ec7', '#a06bff', '#6ee7ff', '#ffe66e'],
}

const defaults = {
  // scene
  shape: 'torusKnot',
  material: 'standard',
  palette: 'neon',
  colorIndex: 0,
  objectCount: 1,
  scale: 1,
  posX: 0,
  posY: 0,
  rotSpeed: 0.4,
  autoRotate: true,
  metalness: 0.6,
  roughness: 0.2,
  emissive: 0.35,
  // effects
  particles: true,
  particleCount: 1200,
  particleSpeed: 0.4,
  trails: false,
  grid: true,
  stars: true,
  fog: true,
  bloomish: true,
  glowPulse: true,
  shadows: true,
  // camera
  fov: 60,
  zoom: 6,
  cameraShake: false,
  orbitDrag: true,
  // ---- mimic (particle avatar) ----
  mimicMode: 'both',        // off | hand | face | both
  mimicParticles: 16000,
  mimicResponse: 14,
  mimicFade: 6,
  mimicOpacity: 1,
  mimicJitter: 1,
  mimicPointSize: 1.1,
  mimicColorMode: 'real',   // real | neonReal | tint
  mimicSaturation: 1.4,
  mimicBrightness: 1.3,
  mimicWorldScale: 6.4,
  mimicDepth: 3.2,
  mimicIdleSwirl: 0.35,
  mimicColorLerp: 0.25,
  mimicSoft: 0.35,
  hideObjectOnMimic: true,
  showObject: true,
  faceTracking: true,
  detectFps: 60,

  // gestures
  gesturesEnabled: true,
  mirrorCamera: true,
  showLandmarks: true,
  showWebcam: true,
  webcamSize: 'small',
  pinchZoom: true,
  moveWithHand: true,
  rotateWithHand: true,
  gestureSensitivity: 1,
  smoothing: 0.35,
  filterMinCutoff: 1.0,
  filterBeta: 0.012,
  twoHandMode: true,
  gestureCooldown: 700,
  // ui
  theme: 'amoled',
  accent: '#00ffc8',
  hudStats: true,
  haptics: true,
  sound: false,
  showHints: true,
  reducedMotion: false,
  uiScale: 1,
  fpsLimit: 60,
  quality: 'high',
}

export const useStore = create(
  persist(
    (set, get) => ({
      ...defaults,
      set: (patch) => set(patch),
      reset: () => set(defaults),
      cycleShape: (dir = 1) => {
        const i = SHAPES.indexOf(get().shape)
        set({ shape: SHAPES[(i + dir + SHAPES.length) % SHAPES.length] })
      },
      cycleColor: () => set({ colorIndex: (get().colorIndex + 1) % 4 }),
      cyclePalette: () => {
        const keys = Object.keys(PALETTES)
        const i = keys.indexOf(get().palette)
        set({ palette: keys[(i + 1) % keys.length] })
      },
    }),
    {
      name: 'gesture3d-settings',
      version: 3,
      // Always start from defaults, then overlay only keys we still know about.
      // Guarantees no undefined/NaN leaks in from older schema versions.
      merge: (persisted, current) => {
        const out = { ...current }
        if (persisted && typeof persisted === 'object') {
          for (const k of Object.keys(defaults)) {
            const v = persisted[k]
            if (v === undefined || v === null) continue
            if (typeof defaults[k] === 'number' && !Number.isFinite(v)) continue
            if (typeof defaults[k] !== typeof v) continue
            out[k] = v
          }
        }
        return out
      },
      migrate: (persisted) => persisted,
    }
  )
)

export const useRuntime = create((set) => ({
  fps: 0,
  hands: 0,
  faces: 0,
  gesture: '—',
  log: [],
  camState: 'idle', // idle | loading | live | error | denied
  camError: '',
  pushLog: (msg) =>
    set((s) => ({ log: [{ t: Date.now(), msg }, ...s.log].slice(0, 40) })),
  set: (p) => set(p),
}))
