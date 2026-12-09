/* SwiftPOS Showcase V3 — asli 3D (Three.js, self-hosted)
   Usool: sirf takatwar device par, off-screen/hidden par pause,
   FPS gire to quality khud kam, phir bhi atke to poster fallback. */
import * as THREE from './vendor/three.module.min.js';

function makeRenderer(canvas, dprCap) {
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

function sizeTo(renderer, camera, canvas) {
  var w = canvas.clientWidth || canvas.parentElement.clientWidth;
  var h = canvas.clientHeight || canvas.parentElement.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

/* FPS watchdog: dheema chale to DPR seedhi-neeche, phir bhi na ho to band */
function watchdog(renderer, dprSteps, onKill) {
  var frames = 0, acc = 0, step = 0, killed = false;
  return {
    tick: function (dt) {
      if (killed) return true;
      frames++; acc += dt;
      if (frames >= 70) {
        var avg = acc / frames;
        frames = 0; acc = 0;
        if (avg > 0.036 && step < dprSteps.length - 1) {
          step++;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprSteps[step]));
        } else if (avg > 0.085 && step >= dprSteps.length - 1) {
          killed = true;
          if (onKill) onKill();
          return true;
        }
      }
      return killed;
    }
  };
}

function visibilityGate(el, state) {
  new IntersectionObserver(function (en) { state.visible = en[0].isIntersecting; }, { threshold: 0.02 }).observe(el);
  document.addEventListener('visibilitychange', function () { state.hidden = document.hidden; });
}

/* ---------------- HERO : 3D phone ---------------- */
function initHero() {
  var wrap = document.getElementById('hero3d');
  var canvas = document.getElementById('phone3d');
  if (!wrap || !canvas) return;
  var renderer = makeRenderer(canvas, 1.75);
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 7.6);

  scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  var dir = new THREE.DirectionalLight(0xffffff, 2.1);
  dir.position.set(4, 6, 7); scene.add(dir);
  var pTeal = new THREE.PointLight(0x34d399, 260, 0, 2); pTeal.position.set(-6, -3, 5); scene.add(pTeal);
  var pBlue = new THREE.PointLight(0x38bdf8, 200, 0, 2); pBlue.position.set(6, 4, 4); scene.add(pBlue);

  var group = new THREE.Group(); scene.add(group);

  // phone body — rounded-corner extrude
  var W = 2.5, H = 5.15, R = 0.34;
  var shape = new THREE.Shape();
  shape.moveTo(-W / 2 + R, -H / 2);
  shape.lineTo(W / 2 - R, -H / 2); shape.absarc(W / 2 - R, -H / 2 + R, R, -Math.PI / 2, 0);
  shape.lineTo(W / 2, H / 2 - R); shape.absarc(W / 2 - R, H / 2 - R, R, 0, Math.PI / 2);
  shape.lineTo(-W / 2 + R, H / 2); shape.absarc(-W / 2 + R, H / 2 - R, R, Math.PI / 2, Math.PI);
  shape.lineTo(-W / 2, -H / 2 + R); shape.absarc(-W / 2 + R, -H / 2 + R, R, Math.PI, Math.PI * 1.5);
  var bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 20 });
  bodyGeo.translate(0, 0, -0.1);
  var body = new THREE.Mesh(bodyGeo, new THREE.MeshPhysicalMaterial({ color: 0x131a30, metalness: 0.55, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.25 }));
  group.add(body);

  // bezel + screen (asal app screenshot texture)
  var bezel = new THREE.Mesh(new THREE.PlaneGeometry(2.34, 4.98), new THREE.MeshBasicMaterial({ color: 0x02040a }));
  bezel.position.z = 0.152; group.add(bezel);
  var screenMat = new THREE.MeshBasicMaterial({ color: 0x0d1b2e });
  var screen = new THREE.Mesh(new THREE.PlaneGeometry(2.26, 4.9), screenMat);
  screen.position.z = 0.158; group.add(screen);
  new THREE.TextureLoader().load('./shots/billing.webp', function (tex) {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    screenMat.map = tex; screenMat.color.set(0xffffff); screenMat.needsUpdate = true;
  });

  // peeche glow rings
  var ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.028, 10, 90), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.5 }));
  ring1.position.z = -0.7; ring1.rotation.x = 0.5; group.add(ring1);
  var ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.02, 10, 90), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32 }));
  ring2.position.z = -1.0; ring2.rotation.x = -0.35; ring2.rotation.y = 0.4; group.add(ring2);

  // aas-paas tairti chhoti cheezein (cards + gole)
  var orbiters = [];
  var chipCols = [0x34d399, 0x38bdf8, 0xa78bfa];
  for (var i = 0; i < 3; i++) {
    var chip = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.38, 0.05),
      new THREE.MeshStandardMaterial({ color: chipCols[i], metalness: 0.3, roughness: 0.35, transparent: true, opacity: 0.92 }));
    chip.userData = { a: i * 2.1, r: 2.15 + (i % 2) * 0.35, s: 0.25 + i * 0.07, y: (i - 1) * 1.15 };
    group.add(chip); orbiters.push(chip);
  }
  for (var j = 0; j < 2; j++) {
    var ball = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 16),
      new THREE.MeshStandardMaterial({ color: j ? 0x38bdf8 : 0x34d399, metalness: 0.4, roughness: 0.25, emissive: j ? 0x0a2a3d : 0x0a2e21 }));
    ball.userData = { a: 1.2 + j * 2.8, r: 1.95, s: 0.34 + j * 0.09, y: j ? -1.7 : 1.8 };
    group.add(ball); orbiters.push(ball);
  }

  group.rotation.y = -0.32;
  sizeTo(renderer, camera, canvas);
  if (window.ResizeObserver) new ResizeObserver(function () { sizeTo(renderer, camera, canvas); }).observe(wrap);

  var state = { visible: true, hidden: false };
  visibilityGate(canvas, state);
  var targetRX = 0, targetRY = 0, px = 0, py = 0;
  var hero = document.querySelector('.hero');
  if (hero && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      targetRY = (e.clientX / window.innerWidth - 0.5) * 0.55;
      targetRX = (e.clientY / window.innerHeight - 0.5) * -0.3;
    });
    hero.addEventListener('pointerleave', function () { targetRX = 0; targetRY = 0; });
  }

  var wd = watchdog(renderer, [1.75, 1.35, 1.1, 0.85], function () {
    wrap.classList.remove('on3d');
    canvas.style.display = 'none';
  });
  var clock = new THREE.Clock();
  var firstFrame = true;
  renderer.setAnimationLoop(function () {
    if (!state.visible || state.hidden) return;
    var dt = Math.min(clock.getDelta(), 0.1);
    if (wd.tick(dt)) { renderer.setAnimationLoop(null); return; }
    var t = clock.elapsedTime;
    px += (targetRX - px) * 0.05; py += (targetRY - py) * 0.05;
    var rect = wrap.getBoundingClientRect();
    var sp = Math.min(Math.max(-rect.top / (rect.height || 1), 0), 1.4);
    group.rotation.y = -0.32 + Math.sin(t * 0.3) * 0.3 + py + sp * 0.7;
    group.rotation.x = 0.06 + Math.sin(t * 0.22) * 0.05 + px;
    group.position.y = Math.sin(t * 0.85) * 0.13;
    ring1.rotation.z = t * 0.12; ring2.rotation.z = -t * 0.09;
    orbiters.forEach(function (o) {
      var u = o.userData, a = u.a + t * u.s;
      o.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 0.9 + u.a) * 0.16, Math.sin(a) * 0.7 - 0.15);
      o.rotation.y = -a + Math.PI / 2; o.rotation.x = Math.sin(t * 0.7 + u.a) * 0.35;
    });
    renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; wrap.classList.add('on3d'); }
  });
}

/* ---------------- STATS BAND : tairte sikke + receipts ---------------- */
function receiptTexture() {
  var c = document.createElement('canvas'); c.width = 128; c.height = 192;
  var x = c.getContext('2d');
  x.fillStyle = '#eef0f8'; x.fillRect(0, 0, 128, 192);
  x.fillStyle = '#9aa3bb'; x.fillRect(34, 18, 60, 7);
  x.fillStyle = '#c3c9da';
  for (var i = 0; i < 6; i++) x.fillRect(16, 44 + i * 17, 96 - (i % 3) * 22, 6);
  x.fillStyle = '#34d399'; x.fillRect(16, 156, 96, 9);
  var tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function initCoins() {
  var band = document.getElementById('statsBand');
  var canvas = document.getElementById('coins3d');
  if (!band || !canvas) return;
  var renderer = makeRenderer(canvas, 1.25);
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8);
  scene.add(new THREE.AmbientLight(0xffffff, 1.05));
  var dir = new THREE.DirectionalLight(0xffffff, 2.3);
  dir.position.set(5, 7, 6); scene.add(dir);
  var pTeal = new THREE.PointLight(0x34d399, 160, 0, 2); pTeal.position.set(-6, 2, 5); scene.add(pTeal);

  var gold = new THREE.MeshStandardMaterial({ color: 0xffcf4d, metalness: 0.85, roughness: 0.24, emissive: 0x513c00, emissiveIntensity: 1.5 });
  var coinGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.09, 26);
  var recTex = receiptTexture();
  var recMat = new THREE.MeshStandardMaterial({ map: recTex, roughness: 0.85, metalness: 0, side: THREE.DoubleSide });
  var items = [];
  var i, m;
  for (i = 0; i < 11; i++) {
    m = new THREE.Mesh(coinGeo, gold);
    m.userData = { x: -8.5 + i * 1.7 + Math.random() * 0.7, y: -2.3 + Math.random() * 4.6, z: -1.6 + Math.random() * 1.8, rx: Math.random() * 0.9 + 0.3, ry: Math.random() * 0.9 + 0.3, bob: Math.random() * 6.28, bs: 0.5 + Math.random() * 0.5 };
    m.rotation.x = Math.PI / 2.4;
    scene.add(m); items.push(m);
  }
  for (i = 0; i < 5; i++) {
    m = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.28), recMat);
    m.userData = { x: -7.5 + i * 3.6 + Math.random(), y: -1.9 + Math.random() * 3.8, z: -1.2 + Math.random() * 1.4, rx: (Math.random() - 0.5) * 0.7, ry: (Math.random() - 0.5) * 0.9, bob: Math.random() * 6.28, bs: 0.4 + Math.random() * 0.4 };
    scene.add(m); items.push(m);
  }

  sizeTo(renderer, camera, canvas);
  if (window.ResizeObserver) new ResizeObserver(function () { sizeTo(renderer, camera, canvas); }).observe(band);
  var state = { visible: false, hidden: false };
  visibilityGate(canvas, state);
  var wd = watchdog(renderer, [1.25, 1.0, 0.8], function () {
    band.classList.remove('on3d');
    canvas.style.display = 'none';
  });
  var clock = new THREE.Clock();
  var firstFrame = true;
  renderer.setAnimationLoop(function () {
    if (!state.visible || state.hidden) return;
    var dt = Math.min(clock.getDelta(), 0.1);
    if (wd.tick(dt)) { renderer.setAnimationLoop(null); return; }
    var t = clock.elapsedTime;
    items.forEach(function (o) {
      var u = o.userData;
      o.position.set(u.x, u.y + Math.sin(t * u.bs + u.bob) * 0.22, u.z);
      o.rotation.x += u.rx * dt; o.rotation.y += u.ry * dt;
    });
    renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; band.classList.add('on3d'); }
  });
}

export function init3D() {
  try { initHero(); } catch (e) { /* poster fallback rehta hai */ }
  try { initCoins(); } catch (e) { /* band bina 3D ke bhi theek hai */ }
}
