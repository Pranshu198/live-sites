/* SwiftPOS Pro Showcase — motion engine
   Usool: sirf transform/opacity, saste phone par halka mode,
   prefers-reduced-motion par sab band, bina JS/CDN ke bhi site poori dikhe. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var cores = navigator.hardwareConcurrency || 4;
  var mem = navigator.deviceMemory || 4;
  var smallScreen = Math.min(window.innerWidth, window.innerHeight) < 500;
  var weakDevice = cores <= 4 || mem <= 3 || (smallScreen && cores <= 6);
  var hasGsap = typeof window.gsap !== 'undefined';
  var FULL = !reduceMotion && !weakDevice && hasGsap && typeof window.ScrollTrigger !== 'undefined';
  var LITE = reduceMotion || !hasGsap; // halka: koi pin/scrub nahi, sirf simple reveal

  if (reduceMotion) document.body.classList.add('no-motion');

  /* ---------- counters (har mode me, lite me seedha final) ---------- */
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    var t0 = null, dur = 1900;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); // expo-out
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counted = new WeakSet();
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !counted.has(e.target)) { counted.add(e.target); runCounter(e.target); }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });

  /* ---------- preloader: greetings rotation + 0→100 ---------- */
  var GREETINGS = ['Namaste', 'Sat Sri Akal', 'Vanakkam', 'Nomoskar', 'Namaskaram', 'Kem Cho', 'Hello', 'Hola', 'Bonjour', 'Ciao', 'Konnichiwa', 'Salaam'];
  var pre = document.getElementById('preloader');
  var greetEl = document.getElementById('plGreet');
  var countEl = document.getElementById('plCount');
  var barEl = document.querySelector('#plBar i');
  var heroStarted = false;

  function heroIntro() {
    if (heroStarted) return; heroStarted = true;
    if (reduceMotion || !window.gsap) return;
    if (!FULL && !hasGsap) return;
    var tl = window.gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.hero .ch', { yPercent: 118 }, { yPercent: 0, duration: 1.15, stagger: 0.02 }, 0)
      .fromTo('[data-hero-fade]', { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, stagger: 0.1 }, 0.3)
      .add(function () {
        window.gsap.to('.hero-shot', { y: -10, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
  }

  function finishPreloader() {
    if (!pre) { heroIntro(); return; }
    if (reduceMotion || !hasGsap) {
      pre.style.display = 'none';
      document.querySelectorAll('[data-hero-fade]').forEach(function (el) { el.style.opacity = 1; });
      heroStarted = true;
      return;
    }
    pre.classList.add('done');
    setTimeout(function () { pre.style.display = 'none'; }, 900);
    heroIntro();
  }

  if (pre && !reduceMotion) {
    document.documentElement.classList.add('anim');
    var gi = 0;
    var greetTimer = setInterval(function () {
      gi = (gi + 1) % GREETINGS.length;
      greetEl.textContent = GREETINGS[gi];
      if (hasGsap) window.gsap.fromTo(greetEl, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out' });
    }, 170);
    var start = performance.now(), DUR = 1500;
    (function step(now) {
      var p = Math.min((now - start) / DUR, 1);
      var eased = 1 - Math.pow(1 - p, 2.2);
      var val = Math.round(eased * 100);
      countEl.textContent = val + '%';
      barEl.style.width = val + '%';
      if (p < 1) requestAnimationFrame(step);
      else { clearInterval(greetTimer); greetEl.textContent = 'Namaste'; setTimeout(finishPreloader, 160); }
    })(start);
  } else {
    finishPreloader();
  }

  /* ---------- char split (hero) ---------- */
  document.querySelectorAll('.split').forEach(function (el) {
    var text = el.textContent;
    el.setAttribute('aria-hidden', 'true');
    el.textContent = '';
    text.split('').forEach(function (c) {
      var s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c === ' ' ? ' ' : c;
      el.appendChild(s);
    });
  });
  // bina animation ke chars dikhne chahiye — hidden state sirf FULL mode me JS lagata hai
  if (FULL) {
    window.gsap.set('.hero .ch', { yPercent: 115 });
    window.gsap.set('[data-hero-fade]', { opacity: 0 });
  }

  if (LITE) {
    // simple reveal: IO se class
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; rio.unobserve(e.target); } });
    }, { threshold: 0.15 });
    if (!reduceMotion && hasGsap) document.querySelectorAll('[data-reveal]').forEach(function (el) { rio.observe(el); });
    else document.querySelectorAll('[data-reveal]').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; });
    document.querySelectorAll('[data-fill]').forEach(function (el) { el.style.backgroundPosition = '0% 0'; });
    initStepsAndProgress(true);
    initTiltCursor(false);
    return;
  }

  /* ================= FULL MODE ================= */
  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  /* Lenis smooth scroll */
  var lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        var id = a.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) { ev.preventDefault(); lenis.scrollTo(id, { offset: -70 }); }
      });
    });
  }

  /* scroll progress */
  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });

  /* header state */
  window.ScrollTrigger.create({
    start: 40, onUpdate: function () {},
    onToggle: function (self) { document.getElementById('siteHeader').classList.toggle('scrolled', self.isActive); }
  });

  /* reveals — ek hi motion language puri site par */
  gsap.utils.toArray('[data-reveal]').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.15, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  /* image reveals — clip-path ke saath khulti tasveerein */
  gsap.utils.toArray('.shot-frame, .app-frame').forEach(function (el) {
    gsap.fromTo(el, { clipPath: 'inset(14% 7% 14% 7% round 18px)', opacity: 0.4 }, {
      clipPath: 'inset(0% 0% 0% 0% round 18px)', opacity: 1, duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
    var img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  /* scrubbed heading fill */
  gsap.utils.toArray('[data-fill]').forEach(function (el) {
    gsap.fromTo(el, { backgroundPosition: '100% 0' }, {
      backgroundPosition: '0% 0', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 38%', scrub: 0.6 }
    });
  });

  /* hero parallax glows + mouse parallax (halka) */
  gsap.utils.toArray('[data-parallax]').forEach(function (el) {
    gsap.to(el, {
      y: parseFloat(el.getAttribute('data-parallax')) * 3, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
    });
  });
  if (finePointer) {
    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5), y = (e.clientY / window.innerHeight - 0.5);
      gsap.to('.glow.g1', { x: x * 30, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.glow.g2', { x: x * -24, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
    });
  }

  /* hero canvas dots (sirf full mode) */
  initHeroCanvas();

  /* horizontal scroll section (desktop) */
  if (finePointer && window.innerWidth >= 900) {
    var track = document.getElementById('hTrack');
    var viewport = document.getElementById('hViewport');
    var getDist = function () { return Math.max(track.scrollWidth - viewport.clientWidth, 0); };
    gsap.to(track, {
      x: function () { return -getDist(); }, ease: 'none',
      scrollTrigger: {
        trigger: '#hWrap', start: 'top 12%', end: function () { return '+=' + getDist(); },
        pin: true, scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1
      }
    });
  }

  /* steps activation + progress */
  initStepsAndProgress(false);

  /* tilt + magnetic + cursor */
  initTiltCursor(true);

  /* ---------- helpers ---------- */
  function initStepsAndProgress(lite) {
    var steps = Array.prototype.slice.call(document.querySelectorAll('[data-step]'));
    var numEl = document.getElementById('flowNum');
    var titleEl = document.getElementById('flowTitle');
    var subEl = document.getElementById('flowSub');
    var barFill = document.getElementById('flowBarFill');
    if (!steps.length) return;
    function activate(i) {
      steps.forEach(function (s, j) { s.classList.toggle('active', j === i); });
      var s = steps[i];
      if (numEl) numEl.textContent = s.getAttribute('data-num');
      if (titleEl) titleEl.textContent = s.getAttribute('data-title');
      if (subEl) subEl.textContent = s.getAttribute('data-sub');
      if (barFill) barFill.style.transform = 'scaleX(' + ((i + 1) / steps.length) + ')';
      if (!lite && window.gsap && numEl) window.gsap.fromTo(numEl, { y: 18, opacity: 0.25 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
    }
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) activate(steps.indexOf(e.target)); });
    }, { rootMargin: '-42% 0px -42% 0px' });
    steps.forEach(function (s) { sio.observe(s); });
    activate(0);
  }

  function initTiltCursor(full) {
    if (!finePointer) return;
    /* magnetic buttons */
    if (full && window.gsap) {
      document.querySelectorAll('.magnetic').forEach(function (btn) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          window.gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.28, y: (e.clientY - r.top - r.height / 2) * 0.28, duration: 0.5, ease: 'expo.out' });
        });
        btn.addEventListener('pointerdown', function () { window.gsap.to(btn, { scale: 0.96, duration: 0.25, ease: 'power2.out' }); });
        btn.addEventListener('pointerup', function () { window.gsap.to(btn, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.45)' }); });
        btn.addEventListener('pointerleave', function () {
          window.gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
        });
      });
      /* 3D tilt cards */
      document.querySelectorAll('.tilt').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', (px * 100) + '%');
          card.style.setProperty('--my', (py * 100) + '%');
          window.gsap.to(card, { rotationY: (px - 0.5) * 13, rotationX: (0.5 - py) * 11, transformPerspective: 900, duration: 0.6, ease: 'expo.out' });
        });
        card.addEventListener('pointerleave', function () {
          window.gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.7, ease: 'power3.out' });
        });
      });
      /* custom cursor */
      document.documentElement.classList.add('has-cursor');
      var dot = document.getElementById('cursorDot'), ring = document.getElementById('cursorRing');
      var mx = -100, my = -100, rx = -100, ry = -100;
      window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
      (function loop() {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll('a, button, .tilt, .sys, .step').forEach(function (el) {
        el.addEventListener('pointerenter', function () { ring.classList.add('grow'); });
        el.addEventListener('pointerleave', function () { ring.classList.remove('grow'); });
      });
    }
  }

  function initHeroCanvas() {
    var cv = document.getElementById('heroCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var W, H, dots = [], running = true, visible = true;
    function size() {
      W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
      var n = Math.min(Math.floor(W * H / 26000), 60);
      dots = [];
      for (var i = 0; i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + 0.4, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, a: Math.random() * 0.5 + 0.15 });
    }
    size();
    window.addEventListener('resize', size);
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(cv);
    document.addEventListener('visibilitychange', function () { running = !document.hidden; });
    (function draw() {
      requestAnimationFrame(draw);
      if (!running || !visible) return;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#34d399';
      dots.forEach(function (d) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        ctx.globalAlpha = d.a;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
    })();
  }
})();
