# GestureZen 3D 🖐️🫧

**Particle avatar studio** — particles mimic your hands and rebuild your face in its own real colours.
React + Vite + Three.js + MediaPipe (Hand Landmarker + 468-point Face Landmarker).
Pure **AMOLED black** theme, mobile-first, collapsible sidebar + full settings drawer.

## ✨ Particle Mimic (v2)
- **Hands** → up to 40k GPU particles snap onto the 21-point skeleton, dense bone sampling + glowing finger-tip blobs.
- **Face** → the 468-landmark mesh is densified and surface-filled, so particles reconstruct your face as a solid cloud.
- **Real colours** → each particle samples the actual webcam pixel at its landmark, with saturation/brightness boost so skin, eyes, lips and hair all show through on black. Modes: `real`, `real + accent`, `accent only`.
- **Rock-solid stability** (v3 engine) — see below.
- **Gesture reactive** → open palm explodes the cloud outward, fist condenses it.
- **Presets** → Ghost face · Neon skeleton · Stardust · Sharp clone.

## 🛡️ Stability engineering (v3)
The v2 cloud was unstable because targets were rebuilt with fresh `Math.random()` every frame, so each particle chased a different point each tick. v3 fixes this at the architecture level:

1. **Persistent slot binding** — every particle is bound *at build time* to one anatomical location: a face triangle with fixed barycentric weights, or a fixed parameter `t` along a specific hand bone. A particle never changes what it represents, so its target moves *continuously* instead of teleporting.
2. **Deterministic offsets** — all scatter is drawn once from a seeded mulberry32 PRNG and frozen into a buffer. **Zero `Math.random()` in the hot path.**
3. **Analytic critically-damped spring** — closed-form solution instead of Euler integration. Unconditionally stable at any stiffness or framerate; mathematically cannot overshoot, ring or explode.
4. **Timestep clamping** — `dt` clamped to [1/240, 1/20] so a stalled tab never produces a catch-up blow-up.
5. **Presence hysteresis** — losing tracking for a frame fades particles smoothly instead of dumping them home.
6. **Stable colour** — 3×3 box-filtered pixel sampling plus per-particle temporal EMA, so sensor noise never flickers.
7. **Learned face topology** — nearest-neighbour triangles are computed once from a reference frame and reused forever.
8. **Schema-guarded persistence** — versioned store with a type-checked merge, so stale localStorage can never inject `undefined`/`NaN` into the simulation.

## ⚡ Tracking quality
- **One-Euro filter** on every landmark (x/y/z) — kills jitter while staying lag-free on fast motion. Tunable cutoff + beta.
- GPU delegate, 1280×720 @60fps capture, configurable inference rate (15–120).
- Custom soft-sprite `ShaderMaterial` with additive blending — thousands of points at high FPS.

## Run
```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```
> Camera needs HTTPS or localhost. Allow camera permission when prompted.

## Gestures
| Gesture | Action |
|---|---|
| ✋ Open palm | Move object with hand position |
| 🤏 Pinch | Zoom in / out |
| ☝️ Point | Rotate object |
| ✌️ Peace | Next shape |
| 🖖 Three fingers | Next colour |
| 🖐 Four fingers | Next palette |
| 👍 Thumb | Toggle auto-rotate |
| 🤘 Rock | Toggle particles |
| 🤙 Shaka | Reset scene |
| 🙌 Two hands | Spread apart = scale |

## Keyboard
`S` shape · `C` colour · `P` palette · `R` reset · `G` gestures · `Space` spin · `+/-` zoom · `F` fullscreen · `H` HUD · `B` sidebar · `,` settings · `Esc` close

## Feature list (100+)
**Scene/3D (30):** 12 geometries (cube, sphere, torus, torus-knot, cone, cylinder, icosa/octa/dodeca/tetrahedron, capsule, ring), 7 material modes (standard, physical, normal, wireframe, toon, glass/transmission, chrome), metalness, roughness, emissive glow, back-side glow shell, glow pulse, object cloning 1–12 in a ring, auto-rotate, rotate-speed, scale, X/Y offset, soft shadows, shadow catcher ground, grid floor, exponential fog, ambience boost, key/rim/rim2 lights, palette-driven light colours, 900-star starfield, additive particle field, particle count 200–6000, particle speed, physics-ish bounce walls, smooth lerp interpolation.

**Camera (10):** FOV slider, distance/zoom, drag-to-orbit, wheel zoom, two-finger pinch zoom, camera shake, look-at lock, DPR-aware resize, quality presets (low/med/high), FPS meter.

**Gestures/AI (22):** MediaPipe hand landmarker (2 hands), GPU delegate, video running mode, 10-gesture classifier, per-finger extension detection, pinch normalised by hand scale, palm tracking, mirror mode, landmark skeleton overlay (21 pts, 21 bones), webcam PiP with 3 sizes, live tracking badge, sensitivity, smoothing, action cooldown, toggles for move/pinch-zoom/point-rotate/two-hand scale, camera permission states (idle/loading/live/denied/error), graceful error hints, auto stream cleanup.

**UI/UX (28):** AMOLED/dark/midnight themes, 8 accent colours, 6 scene palettes, collapsible sidebar with sections, mobile drawer + scrim, settings drawer with 8 accordion groups, deep-link sections from sidebar, topbar status pill, bottom scrollable action dock, colour chips, quick-actions, toasts, HUD stats, hints, haptics toggle, sound-cue toggle, reduced-motion mode, UI scale, safe-area insets, no-tap-highlight, custom scrollbars, glassmorphic blur controls, animated pulse dot, active-state chips, keyboard shortcut layer, Esc handling, fullscreen mode.

**Data/tools (12):** localStorage persistence (zustand persist), export preset JSON, import preset, reset all, PNG snapshot download, copy share link, event log (40 entries), FPS callback, runtime store separate from settings, subscription-based engine diffing (rebuild only when needed), geometry/material disposal, ResizeObserver.

## Live demo
👉 https://jackbhai.github.io/gesturezen-3d/

Deployed automatically via GitHub Actions on every push to `main`.
