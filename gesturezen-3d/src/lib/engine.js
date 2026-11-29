import * as THREE from 'three'
import { PALETTES } from './store'
import { MimicField } from './mimic'

function makeGeometry(shape) {
  switch (shape) {
    case 'cube': return new THREE.BoxGeometry(1.4, 1.4, 1.4, 4, 4, 4)
    case 'sphere': return new THREE.SphereGeometry(1, 48, 32)
    case 'torus': return new THREE.TorusGeometry(0.9, 0.35, 24, 80)
    case 'torusKnot': return new THREE.TorusKnotGeometry(0.75, 0.26, 160, 32)
    case 'cone': return new THREE.ConeGeometry(1, 1.8, 48)
    case 'cylinder': return new THREE.CylinderGeometry(0.8, 0.8, 1.8, 48)
    case 'icosahedron': return new THREE.IcosahedronGeometry(1.15, 0)
    case 'octahedron': return new THREE.OctahedronGeometry(1.2, 0)
    case 'dodecahedron': return new THREE.DodecahedronGeometry(1.15, 0)
    case 'tetrahedron': return new THREE.TetrahedronGeometry(1.3, 0)
    case 'capsule': return new THREE.CapsuleGeometry(0.6, 1, 16, 32)
    case 'ring': return new THREE.RingGeometry(0.5, 1.2, 64)
    default: return new THREE.SphereGeometry(1, 32, 24)
  }
}

function makeMaterial(kind, color, s) {
  const c = new THREE.Color(color)
  const common = { color: c, side: THREE.DoubleSide }
  switch (kind) {
    case 'normal': return new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, flatShading: true })
    case 'wireframe': return new THREE.MeshBasicMaterial({ color: c, wireframe: true })
    case 'toon': return new THREE.MeshToonMaterial(common)
    case 'glass':
      return new THREE.MeshPhysicalMaterial({
        ...common, transmission: 0.95, thickness: 1.2, roughness: 0.08,
        metalness: 0, ior: 1.5, transparent: true,
      })
    case 'physical':
      return new THREE.MeshPhysicalMaterial({
        ...common, metalness: s.metalness, roughness: s.roughness,
        clearcoat: 1, clearcoatRoughness: 0.15,
        emissive: c, emissiveIntensity: s.emissive,
      })
    case 'matcapish':
      return new THREE.MeshStandardMaterial({
        ...common, metalness: 1, roughness: 0.05, emissive: c, emissiveIntensity: 0.2,
      })
    default:
      return new THREE.MeshStandardMaterial({
        ...common, metalness: s.metalness, roughness: s.roughness,
        emissive: c, emissiveIntensity: s.emissive,
      })
  }
}

export function createEngine(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 1)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200)
  camera.position.set(0, 0, 6)

  const root = new THREE.Group()
  scene.add(root)

  // lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.35)
  const key = new THREE.DirectionalLight(0xffffff, 2.2)
  key.position.set(4, 6, 5); key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  const rim = new THREE.PointLight(0x00ffc8, 3, 30)
  rim.position.set(-4, -2, 3)
  const rim2 = new THREE.PointLight(0xff00e5, 2.4, 30)
  rim2.position.set(4, -3, -3)
  scene.add(ambient, key, rim, rim2)

  // ground (shadow catcher)
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.ShadowMaterial({ opacity: 0.45 })
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -2.4
  ground.receiveShadow = true
  scene.add(ground)

  // grid
  const grid = new THREE.GridHelper(40, 40, 0x1a1a1a, 0x0d0d0d)
  grid.position.y = -2.4
  scene.add(grid)

  // stars
  const starGeo = new THREE.BufferGeometry()
  const starN = 900
  const sp = new Float32Array(starN * 3)
  for (let i = 0; i < starN; i++) {
    const r = 30 + Math.random() * 40
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    sp[i * 3] = r * Math.sin(ph) * Math.cos(th)
    sp[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
    sp[i * 3 + 2] = r * Math.cos(ph)
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x556677, size: 0.25 }))
  scene.add(stars)

  // particles
  let particles = null
  let particleVel = null
  function buildParticles(count, color) {
    if (particles) { scene.remove(particles); particles.geometry.dispose(); particles.material.dispose() }
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    particleVel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12
      particleVel[i * 3] = (Math.random() - 0.5) * 0.01
      particleVel[i * 3 + 1] = (Math.random() - 0.5) * 0.01
      particleVel[i * 3 + 2] = (Math.random() - 0.5) * 0.01
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    particles = new THREE.Points(g, new THREE.PointsMaterial({
      color: new THREE.Color(color), size: 0.055, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }))
    scene.add(particles)
  }

  const mimic = new MimicField(scene, 12000)

  let meshes = []
  let glowMeshes = []
  function buildObjects(s) {
    meshes.forEach((m) => { root.remove(m); m.geometry.dispose(); m.material.dispose() })
    glowMeshes.forEach((m) => { root.remove(m); m.geometry.dispose(); m.material.dispose() })
    meshes = []; glowMeshes = []
    const colors = PALETTES[s.palette] || PALETTES.neon
    const n = Math.max(1, Math.min(12, s.objectCount))
    for (let i = 0; i < n; i++) {
      const color = colors[(s.colorIndex + i) % colors.length]
      const geo = makeGeometry(s.shape)
      const mesh = new THREE.Mesh(geo, makeMaterial(s.material, color, s))
      mesh.castShadow = true; mesh.receiveShadow = true
      if (n > 1) {
        const a = (i / n) * Math.PI * 2
        const r = 1.1 + n * 0.16
        mesh.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.5, Math.sin(a) * r * 0.4)
        mesh.scale.setScalar(0.55)
      }
      root.add(mesh); meshes.push(mesh)

      const glow = new THREE.Mesh(
        geo.clone(),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.09, side: THREE.BackSide })
      )
      glow.position.copy(mesh.position)
      glow.scale.copy(mesh.scale).multiplyScalar(1.25)
      root.add(glow); glowMeshes.push(glow)
    }
  }

  const target = { scale: 1, x: 0, y: 0, rotY: 0, rotX: 0, zoom: 6 }
  const cur = { ...target }
  let s = null
  let raf = 0, last = performance.now(), frames = 0, fpsT = performance.now()
  let onFps = () => {}
  let key3 = null

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1
    const dpr = Math.min(window.devicePixelRatio, s?.quality === 'low' ? 1 : s?.quality === 'medium' ? 1.5 : 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min((now - last) / 1000, 0.1); last = now
    frames++
    if (now - fpsT > 500) { onFps(Math.round((frames * 1000) / (now - fpsT))); frames = 0; fpsT = now }
    if (!s) return

    const k = s.reducedMotion ? 0.2 : 1
    const lerp = 1 - Math.pow(1 - (s.smoothing || 0.35), dt * 60)
    cur.scale += (target.scale - cur.scale) * lerp
    cur.x += (target.x - cur.x) * lerp
    cur.y += (target.y - cur.y) * lerp
    cur.rotY += (target.rotY - cur.rotY) * lerp
    cur.rotX += (target.rotX - cur.rotX) * lerp
    cur.zoom += (target.zoom - cur.zoom) * lerp

    root.position.set(cur.x, cur.y, 0)
    root.scale.setScalar(cur.scale)
    root.rotation.y = cur.rotY + (s.autoRotate ? now * 0.0002 * s.rotSpeed * 60 * k : 0)
    root.rotation.x = cur.rotX

    if (s.glowPulse) {
      const p = 1 + Math.sin(now * 0.003) * 0.06
      glowMeshes.forEach((g, i) => g.scale.setScalar((meshes[i]?.scale.x || 1) * 1.25 * p))
    }

    camera.position.z = cur.zoom
    if (s.cameraShake && !s.reducedMotion) {
      camera.position.x = Math.sin(now * 0.0013) * 0.12
      camera.position.y = Math.cos(now * 0.0017) * 0.12
    } else { camera.position.x = 0; camera.position.y = 0 }
    camera.lookAt(0, 0, 0)

    if (particles && s.particles) {
      const p = particles.geometry.attributes.position
      const arr = p.array
      const sp2 = s.particleSpeed * (s.reducedMotion ? 0.2 : 1)
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] += particleVel[i] * sp2 * 60 * dt
        arr[i + 1] += particleVel[i + 1] * sp2 * 60 * dt
        arr[i + 2] += particleVel[i + 2] * sp2 * 60 * dt
        if (Math.abs(arr[i]) > 9) particleVel[i] *= -1
        if (Math.abs(arr[i + 1]) > 6) particleVel[i + 1] *= -1
        if (Math.abs(arr[i + 2]) > 7) particleVel[i + 2] *= -1
      }
      p.needsUpdate = true
      particles.rotation.y += 0.0002 * 60 * dt
    }
    if (s.stars) stars.rotation.y += 0.00005 * 60 * dt

    mimic.update(dt, {
      responsiveness: s.mimicResponse,
      pointSize: s.mimicPointSize,
      idleSwirl: s.reducedMotion ? 0.1 : s.mimicIdleSwirl,
      mimicOn: s.mimicMode !== 'off',
      colorLerp: s.mimicColorLerp,
      fadeSpeed: s.mimicFade,
      alphaActive: s.mimicOpacity,
    })

    renderer.render(scene, camera)
  }

  raf = requestAnimationFrame(frame)
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)

  return {
    setFpsCallback: (fn) => { onFps = fn },
    apply(next, prev) {
      s = next
      const rebuild = !prev ||
        prev.shape !== next.shape || prev.material !== next.material ||
        prev.palette !== next.palette || prev.colorIndex !== next.colorIndex ||
        prev.objectCount !== next.objectCount || prev.metalness !== next.metalness ||
        prev.roughness !== next.roughness || prev.emissive !== next.emissive
      if (rebuild) buildObjects(next)
      if (!prev || prev.particleCount !== next.particleCount || prev.palette !== next.palette) {
        buildParticles(next.particleCount, (PALETTES[next.palette] || PALETTES.neon)[0])
      }
      if (!prev || prev.mimicParticles !== next.mimicParticles) mimic.build(next.mimicParticles)
      mimic.setVisible(next.mimicMode !== 'off')
      mimic.material.uniforms.uSoft.value = next.mimicSoft
      const hideObj = next.mimicMode !== 'off' && next.hideObjectOnMimic
      root.visible = next.showObject && !hideObj
      if (particles) particles.visible = next.particles
      stars.visible = next.stars
      grid.visible = next.grid
      ground.visible = next.shadows
      renderer.shadowMap.enabled = next.shadows
      scene.fog = next.fog ? new THREE.FogExp2(0x000000, 0.028) : null
      camera.fov = next.fov; camera.updateProjectionMatrix()
      ambient.intensity = next.bloomish ? 0.5 : 0.25
      rim.color = new THREE.Color((PALETTES[next.palette] || PALETTES.neon)[0])
      rim2.color = new THREE.Color((PALETTES[next.palette] || PALETTES.neon)[1])
      target.scale = next.scale
      target.x = next.posX
      target.y = next.posY
      target.zoom = next.zoom
      resize()
      key3 = key
      void key3
    },
    nudgeRotation(dy, dx) { target.rotY += dy; target.rotX = THREE.MathUtils.clamp(target.rotX + dx, -1.2, 1.2) },
    setRotation(y, x) { target.rotY = y; target.rotX = x },
    getState: () => ({ ...cur }),
    snapshot: () => { renderer.render(scene, camera); return renderer.domElement.toDataURL('image/png') },
    mimic,
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); mimic.dispose(); renderer.dispose() },
  }
}
