/* SwiftPOS Pro Showcase V2 — motion engine
   Usool: sirf transform/opacity, saste phone par halka mode,
   prefers-reduced-motion par sab band, bina JS ke bhi site poori dikhe. */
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
  var LITE = reduceMotion || !hasGsap || weakDevice;

  if (reduceMotion) document.body.classList.add('no-motion');
  if (!reduceMotion) document.documentElement.classList.add('anim');

  var APP_URL = 'https://jackbhai.github.io/swiftpos-pro/';

  /* ---------- marquee sets duplicate (seamless loop) ---------- */
  document.querySelectorAll('.marquee-track, .foot-mq-track, .wall-track').forEach(function (track) {
    var set = track.children[0];
    if (set) { var c = set.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); }
  });

  /* ---------- counters ---------- */
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    var t0 = null, dur = 1900;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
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

  /* ---------- language bars ---------- */
  var langDone = false;
  function runLang() {
    if (langDone) return; langDone = true;
    document.querySelectorAll('.lang-fill').forEach(function (f) { f.style.width = f.getAttribute('data-lang') + '%'; });
    document.querySelectorAll('[data-langpct]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-langpct'));
      if (reduceMotion) { el.textContent = target.toFixed(1); return; }
      var t0 = null, dur = 1500;
      function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(1);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  var langEl = document.getElementById('langList');
  if (langEl) new IntersectionObserver(function (en, o) {
    if (en[0].isIntersecting) { runLang(); o.disconnect(); }
  }, { threshold: 0.25 }).observe(langEl);

  /* ---------- footer IST clock ---------- */
  var clockEl = document.getElementById('istClock');
  if (clockEl) {
    var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    var tickClock = function () { clockEl.textContent = fmt.format(new Date()) + ' IST'; };
    tickClock(); setInterval(tickClock, 1000);
  }

  /* ---------- copy-link ring button ---------- */
  var copyBtn = document.getElementById('copyLinkBtn');
  var copyLbl = document.getElementById('copyLbl');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    function done() { if (copyLbl) { copyLbl.textContent = 'Copy ho gaya — kahi bhi paste karo'; setTimeout(function () { copyLbl.textContent = 'Link copy karo'; }, 2200); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(APP_URL).then(done, done);
    else done();
  });

  /* ---------- horizontal #1 headings (dono mode use karte hain) ---------- */
  var heads = document.querySelectorAll('#hHeads span');
  function setHead(i) {
    heads.forEach(function (h, j) { h.classList.toggle('on', j === i); });
  }

  /* ---------- manifesto word split ---------- */
  var mani = document.getElementById('maniText');
  if (mani) {
    var hot = { 'data': 1, 'internet': 1, 'fees': 1, 'bhasha': 1 };
    var words = mani.textContent.trim().split(/\s+/);
    mani.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'w' + (hot[w.toLowerCase().replace(/[^a-z]/g, '')] ? ' hot' : '');
      s.textContent = w;
      mani.appendChild(s);
      if (i < words.length - 1) mani.appendChild(document.createTextNode(' '));
    });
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

  /* ================= V3 : billing flow SVG ================= */
  var flowState = null;
  function setFlowText(g, sel, pos, anchor) {
    var t = g.querySelector(sel);
    if (t) { t.setAttribute('x', pos[0]); t.setAttribute('y', pos[1]); t.setAttribute('text-anchor', anchor); }
  }
  function layoutFlow() {
    var svg = document.getElementById('flowSvg');
    if (!svg) return null;
    var narrow = window.innerWidth < 700;
    var path = document.getElementById('flowPath');
    var base = document.getElementById('flowBase');
    var nodes = svg.querySelectorAll('.flow-node');
    var cfg = narrow ? {
      vb: '0 0 400 760',
      d: 'M110,80 C195,150 25,200 110,270 C195,340 25,390 110,460 C195,530 25,580 110,650',
      pts: [[110, 80], [110, 270], [110, 460], [110, 650]],
      n: [86, -26], t: [86, 2], s: [86, 28], anchor: 'start'
    } : {
      vb: '0 0 1200 320',
      d: 'M110,140 C220,60 330,220 437,140 C545,60 655,220 763,140 C870,60 980,220 1090,140',
      pts: [[110, 140], [437, 140], [763, 140], [1090, 140]],
      n: [0, -76], t: [0, 98], s: [0, 124], anchor: 'middle'
    };
    svg.setAttribute('viewBox', cfg.vb);
    path.setAttribute('d', cfg.d);
    if (base) base.setAttribute('d', cfg.d);
    nodes.forEach(function (g, i) {
      g.setAttribute('transform', 'translate(' + cfg.pts[i][0] + ',' + cfg.pts[i][1] + ')');
      setFlowText(g, '.fn-n', cfg.n, cfg.anchor);
      setFlowText(g, '.fn-t', cfg.t, cfg.anchor);
      setFlowText(g, '.fn-s', cfg.s, cfg.anchor);
    });
    flowState = { path: path, len: path.getTotalLength(), th: [0.01, 0.34, 0.67, 0.99], nodes: nodes, pulse: document.getElementById('flowPulse') };
    return flowState;
  }
  function flowProgress(p) {
    if (!flowState) return;
    var fs = flowState;
    fs.path.style.strokeDashoffset = String(fs.len * (1 - p));
    fs.nodes.forEach(function (g, i) { g.classList.toggle('lit', p >= fs.th[i]); });
    if (fs.pulse) {
      if (p > 0.005 && p < 0.995) {
        var pt = fs.path.getPointAtLength(fs.len * p);
        fs.pulse.setAttribute('cx', pt.x); fs.pulse.setAttribute('cy', pt.y);
        fs.pulse.setAttribute('opacity', '1');
      } else fs.pulse.setAttribute('opacity', '0');
    }
  }
  var flowMode = null, flowRaf = null;
  function initFlowChart(mode) {
    var fs = layoutFlow();
    var line = document.getElementById('chartLine');
    var area = document.getElementById('chartArea');
    var dots = document.querySelectorAll('#chartDots .chart-dot');
    if (reduceMotion) {
      if (fs) fs.nodes.forEach(function (g) { g.classList.add('lit'); });
      return;
    }
    if (fs) { fs.path.style.strokeDasharray = String(fs.len); fs.path.style.strokeDashoffset = String(fs.len); }
    var chartLen = 0;
    if (line) { chartLen = line.getTotalLength(); line.style.strokeDasharray = String(chartLen); line.style.strokeDashoffset = String(chartLen); }
    if (area) area.style.opacity = '0';
    dots.forEach(function (d) { d.style.opacity = '0'; });
    flowMode = mode;
    if (mode === 'full' && hasGsap && typeof window.ScrollTrigger !== 'undefined') {
      var gsapF = window.gsap;
      var fo = { p: 0 };
      gsapF.to(fo, {
        p: 1, ease: 'none',
        scrollTrigger: { trigger: '#billflow', start: 'top 78%', end: 'center 42%', scrub: 0.5 },
        onUpdate: function () { flowProgress(fo.p); }
      });
      if (line) {
        var co = { p: 0 };
        gsapF.to(co, {
          p: 1, ease: 'power2.out',
          scrollTrigger: { trigger: '.chart-card', start: 'top 85%' },
          onUpdate: function () {
            line.style.strokeDashoffset = String(chartLen * (1 - co.p));
            if (area) area.style.opacity = String(co.p * 1);
            dots.forEach(function (d, i) { d.style.opacity = co.p >= (i + 1) / dots.length ? '1' : '0'; });
          }
        });
      }
    } else {
      // LITE: dikhte hi CSS-transition se chalao
      var fio = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        fio.disconnect();
        if (fs) {
          fs.path.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.4,0,.2,1)';
          var t0 = null;
          if (flowRaf) cancelAnimationFrame(flowRaf);
          (function step(ts) {
            if (!t0) t0 = ts;
            var p = Math.min((ts - t0) / 2400, 1);
            fs.path.style.strokeDashoffset = String(fs.len * (1 - p));
            fs.nodes.forEach(function (g, i) { g.classList.toggle('lit', p >= fs.th[i]); });
            if (fs.pulse) {
              if (p > 0.005 && p < 0.995) { var pt = fs.path.getPointAtLength(fs.len * p); fs.pulse.setAttribute('cx', pt.x); fs.pulse.setAttribute('cy', pt.y); fs.pulse.setAttribute('opacity', '1'); }
              else fs.pulse.setAttribute('opacity', '0');
            }
            if (p < 1) flowRaf = requestAnimationFrame(step);
          })(performance.now());
        }
      }, { threshold: 0.3 });
      var bf = document.getElementById('billflow');
      if (bf && fs) fio.observe(bf);
      var cio2 = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        cio2.disconnect();
        if (line) {
          line.style.transition = 'stroke-dashoffset 1.7s cubic-bezier(.4,0,.2,1)';
          line.style.strokeDashoffset = '0';
          if (area) { area.style.transition = 'opacity 1.2s ease .35s'; area.style.opacity = '1'; }
          dots.forEach(function (d, i) { d.style.transition = 'opacity .4s ease ' + (0.25 + i * 0.18) + 's'; d.style.opacity = '1'; });
        }
      }, { threshold: 0.35 });
      var cc = document.querySelector('.chart-card');
      if (cc && line) cio2.observe(cc);
    }
    // resize par layout badle to dobara set karo (mode change par hi)
    var lastNarrow = window.innerWidth < 700, rto = null;
    window.addEventListener('resize', function () {
      clearTimeout(rto);
      rto = setTimeout(function () {
        var n = window.innerWidth < 700;
        if (n === lastNarrow) return;
        lastNarrow = n;
        var keep = flowState ? 1 - (parseFloat(flowState.path.style.strokeDashoffset || flowState.len) / flowState.len) : 0;
        layoutFlow();
        if (flowState) {
          flowState.path.style.strokeDasharray = String(flowState.len);
          flowProgress(keep || 0);
        }
      }, 220);
    });
  }

  /* ================= V3 : code section network canvas ================= */
  function initNetCanvas() {
    var cv = document.getElementById('netCanvas');
    if (!cv || reduceMotion) return;
    if (cores <= 2 || mem <= 2) return; // bahut kamzor device par hi band
    var ctx = cv.getContext('2d');
    var W, H, pts = [], visible = false;
    function size() {
      var r = cv.parentElement.getBoundingClientRect();
      W = cv.width = Math.floor(r.width); H = cv.height = Math.floor(r.height);
      var n = Math.min(Math.floor(W * H / 30000), 46);
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
    }
    size();
    window.addEventListener('resize', size);
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(cv);
    (function draw() {
      requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, dx, dy, d;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        for (j = i + 1; j < pts.length; j++) {
          b = pts[j]; dx = a.x - b.x; dy = a.y - b.y; d = dx * dx + dy * dy;
          if (d < 16900) {
            ctx.strokeStyle = 'rgba(56,189,248,' + (0.14 * (1 - d / 16900)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = 'rgba(52,211,153,.55)';
      pts.forEach(function (p) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill(); });
    })();
  }

  /* ================= V3 : 3D loader (gate + dynamic import) ================= */
  function init3DLoader() {
    if (reduceMotion) return;
    var strong = finePointer || (cores >= 6 && mem >= 4);
    try { if (new URLSearchParams(location.search).has('3d')) strong = true; } catch (e) {}
    if (!strong) return;
    try {
      var c = document.createElement('canvas');
      if (!(c.getContext('webgl2') || c.getContext('webgl'))) return;
    } catch (e) { return; }
    import('./scene3d.js').then(function (m) { m.init3D(); }).catch(function () {});
  }

  /* ================= PRELOADER V2 — slow + smooth + bounce ================= */
  var GREETINGS = ['Namaste', 'Vanakkam', 'Sat Sri Akal', 'Namaskaram', 'Bonjour', 'Hola', 'Hello'];
  var PER = 980; // har greeting ~0.98s — padhne layak
  var pre = document.getElementById('preloader');
  var greetEl = document.getElementById('plGreet');
  var countEl = document.getElementById('plCount');
  var barEl = document.querySelector('#plTrack i');
  var heroStarted = false, preDone = false, preTl = null, preTimers = [];

  function heroIntro() {
    if (heroStarted) return; heroStarted = true;
    if (reduceMotion || !hasGsap) return;
    var tl = window.gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.hero .ch', { yPercent: 118 }, { yPercent: 0, duration: 1.15, stagger: 0.02 }, 0)
      .fromTo('[data-hero-fade]', { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, stagger: 0.1 }, 0.3)
      .add(function () {
        window.gsap.to('.hero-shot', { y: -10, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      });
  }

  function finishPreloader() {
    if (preDone) return; preDone = true;
    preTimers.forEach(clearTimeout); preTimers = [];
    if (preTl) { preTl.kill(); preTl = null; }
    document.body.classList.remove('locked');
    if (window.__lenis) window.__lenis.start();
    if (!pre || reduceMotion || !hasGsap) {
      if (pre) pre.style.display = 'none';
      document.querySelectorAll('[data-hero-fade]').forEach(function (el) { el.style.opacity = 1; });
      heroStarted = true;
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      return;
    }
    pre.classList.add('done');
    setTimeout(function () { pre.style.display = 'none'; if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }, 980);
    heroIntro();
  }

  if (pre && !reduceMotion) {
    document.body.classList.add('locked');
    pre.addEventListener('click', finishPreloader);
    if (hasGsap) {
      var gsap = window.gsap;
      var cnt = { v: 0 };
      var targets = [14, 29, 43, 57, 72, 87, 100]; // irregular jumps
      preTl = gsap.timeline();
      GREETINGS.forEach(function (g, i) {
        var at = i * (PER / 1000);
        preTl.call(function () { greetEl.textContent = g; }, null, at);
        preTl.fromTo(greetEl,
          { y: 58, opacity: 0, scale: 0.9, filter: 'blur(10px)' },
          { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.52, ease: 'back.out(1.9)' }, at);
        if (i < GREETINGS.length - 1) {
          preTl.to(greetEl, { y: -46, opacity: 0, scale: 0.96, filter: 'blur(8px)', duration: 0.32, ease: 'power2.in' }, at + (PER / 1000) - 0.32);
        }
        preTl.to(cnt, {
          v: targets[i], duration: PER / 1000, ease: 'power2.out',
          onUpdate: function () {
            var v = Math.round(cnt.v);
            countEl.textContent = v + '%';
            barEl.style.width = v + '%';
          }
        }, at);
      });
      preTl.call(function () { setTimeout(finishPreloader, 240); }, null, GREETINGS.length * (PER / 1000) + 0.1);
      // safety: kuch bhi atke to 9s par band
      preTimers.push(setTimeout(finishPreloader, 9000));
    } else {
      // bina GSAP: sada par slow rotation
      var gi = 0, total = GREETINGS.length * PER, t0 = performance.now();
      greetEl.style.transition = 'opacity .3s ease, transform .3s ease';
      var iv = setInterval(function () {
        gi++;
        if (gi >= GREETINGS.length) { clearInterval(iv); return; }
        greetEl.style.opacity = 0;
        setTimeout(function () { greetEl.textContent = GREETINGS[gi]; greetEl.style.opacity = 1; }, 300);
      }, PER);
      preTimers.push(iv);
      (function stepC(now) {
        var p = Math.min((now - t0) / total, 1);
        var v = Math.round((1 - Math.pow(1 - p, 2)) * 100);
        countEl.textContent = v + '%'; barEl.style.width = v + '%';
        if (p < 1 && !preDone) requestAnimationFrame(stepC);
        else if (!preDone) setTimeout(finishPreloader, 200);
      })(t0);
      preTimers.push(setTimeout(finishPreloader, 9000));
    }
  } else {
    finishPreloader();
  }

  if (FULL) window.gsap.set('.hero .ch', { yPercent: 115 });
  if (FULL) window.gsap.set('[data-hero-fade]', { opacity: 0 });

  if (LITE) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; rio.unobserve(e.target); } });
    }, { threshold: 0.15 });
    if (!reduceMotion && hasGsap) document.querySelectorAll('[data-reveal]').forEach(function (el) { rio.observe(el); });
    else document.querySelectorAll('[data-reveal]').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; });
    document.querySelectorAll('[data-fill]').forEach(function (el) { el.style.backgroundPosition = '0% 0'; });
    if (mani) mani.querySelectorAll('.w').forEach(function (w) { w.style.opacity = 0.92; });
    initHorizontalLite();
    initStepsLite();
    initTiltCursor(false);
    initFlowChart('lite');
    initNetCanvas();
    init3DLoader();
    return;
  }

  /* ================= FULL MODE ================= */
  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  var lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    window.__lenis = lenis;
    if (document.body.classList.contains('locked')) lenis.stop();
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

  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });

  window.ScrollTrigger.create({
    start: 40,
    onToggle: function (self) { document.getElementById('siteHeader').classList.toggle('scrolled', self.isActive); }
  });

  gsap.utils.toArray('[data-reveal]').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.15, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  gsap.utils.toArray('.shot-frame, .app-frame').forEach(function (el) {
    gsap.fromTo(el, { clipPath: 'inset(14% 7% 14% 7% round 18px)', opacity: 0.4 }, {
      clipPath: 'inset(0% 0% 0% 0% round 18px)', opacity: 1, duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
    var img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  gsap.utils.toArray('[data-fill]').forEach(function (el) {
    gsap.fromTo(el, { backgroundPosition: '100% 0' }, {
      backgroundPosition: '0% 0', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 38%', scrub: 0.6 }
    });
  });

  /* manifesto scrub fill */
  if (mani) {
    gsap.to('#maniText .w', {
      opacity: 1, ease: 'none', stagger: 0.06,
      scrollTrigger: { trigger: '#manifesto', start: 'top 72%', end: 'center 38%', scrub: 0.5 }
    });
  }

  /* hero parallax */
  gsap.utils.toArray('[data-parallax]').forEach(function (el) {
    gsap.to(el, {
      y: parseFloat(el.getAttribute('data-parallax')) * 3, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
    });
  });
  if (finePointer) {
    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5);
      gsap.to('.glow.g1', { x: x * 30, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.glow.g2', { x: x * -24, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
    });
  }
  initHeroCanvas();
  initFlowChart('full');
  initNetCanvas();
  init3DLoader();

  /* ---------- pinned horizontal #1 : headings + marker ---------- */
  var hCards = document.querySelectorAll('#hTrack .h-card');
  function markCards() {
    var marker = document.querySelector('.h-marker');
    if (!marker) return;
    var mx = marker.getBoundingClientRect().left;
    var best = -1, bestD = 1e9;
    hCards.forEach(function (c, i) {
      var r = c.getBoundingClientRect();
      var d = Math.abs(r.left + r.width / 2 - mx);
      if (d < bestD) { bestD = d; best = i; }
    });
    hCards.forEach(function (c, i) {
      c.classList.toggle('live', i === best);
      c.classList.toggle('dim', i !== best);
    });
  }
  if (finePointer && window.innerWidth >= 900) {
    var track = document.getElementById('hTrack');
    var viewport = document.getElementById('hViewport');
    var getDist = function () { return Math.max(track.scrollWidth - viewport.clientWidth, 0); };
    gsap.to(track, {
      x: function () { return -getDist(); }, ease: 'none',
      scrollTrigger: {
        trigger: '#hWrap', start: 'top 10%', end: function () { return '+=' + (getDist() + window.innerHeight * 0.7); },
        pin: true, scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: function (self) {
          setHead(Math.min(3, Math.floor(self.progress * 4)));
          markCards();
        }
      }
    });
  } else {
    initHorizontalLite();
  }

  /* ---------- stacked cards : pichhla card sikudta hai ---------- */
  var stackCards = gsap.utils.toArray('.stack-card');
  stackCards.forEach(function (card, i) {
    if (i === stackCards.length - 1) return;
    gsap.to(card, {
      scale: 0.93, filter: 'brightness(0.55)', ease: 'none',
      scrollTrigger: { trigger: stackCards[i + 1], start: 'top bottom', end: 'top top+=140', scrub: 0.5 }
    });
  });

  /* ---------- pinned horizontal #2 : 6 steps ---------- */
  initStepsFull();

  initTiltCursor(true);

  /* ---------- helpers ---------- */
  function setStepUI(idx, total, done) {
    var cards = document.querySelectorAll('#stepsTrack .step2');
    cards.forEach(function (c, j) { c.classList.toggle('active', j === idx); });
    document.querySelectorAll('.steps2-rail .node').forEach(function (n, j) { n.classList.toggle('on', j <= idx); });
    var cnt = document.getElementById('stepCount');
    if (cnt) cnt.textContent = 'STEP ' + (idx + 1) + '/' + total;
    var bar = document.getElementById('stepStatusBar');
    var txt = document.getElementById('stepStatusText');
    if (bar && txt) {
      bar.classList.toggle('done', !!done);
      txt.textContent = done ? 'Poora hua — dukaan taiyaar' : 'Chal raha hai';
    }
    document.querySelectorAll('.steps2-jump button').forEach(function (b, j) { b.classList.toggle('on', j === idx); });
  }

  function initStepsFull() {
    var track = document.getElementById('stepsTrack');
    var viewport = document.getElementById('stepsViewport');
    if (!track || !viewport) return;
    if (!(finePointer && window.innerWidth >= 900)) { initStepsLite(); return; }
    var getDist = function () { return Math.max(track.scrollWidth - viewport.clientWidth, 0); };
    var st;
    var tween = gsap.to(track, {
      x: function () { return -getDist(); }, ease: 'none',
      scrollTrigger: {
        trigger: '#stepsPin', start: 'top 76px', end: function () { return '+=' + (getDist() + window.innerHeight * 0.6); },
        pin: true, scrub: 0.9, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: function (self) {
          var p = self.progress;
          var idx = Math.min(5, Math.round(p * 5));
          setStepUI(idx, 6, p > 0.96);
          var fill = document.getElementById('railFill');
          if (fill) fill.style.transform = 'translateY(-50%) scaleX(' + p + ')';
        }
      }
    });
    st = tween.scrollTrigger;
    document.querySelectorAll('.steps2-jump button').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-jump'), 10);
        var y = st.start + (i / 5) * (st.end - st.start) + 4;
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 });
        else window.scrollTo({ top: y, behavior: 'smooth' });
      });
    });
    setStepUI(0, 6, false);
  }

  function initStepsLite() {
    var pinEl = document.getElementById('stepsPin');
    if (pinEl) pinEl.classList.add('lite');
    var cards = Array.prototype.slice.call(document.querySelectorAll('#stepsTrack .step2'));
    if (!cards.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var idx = cards.indexOf(e.target);
          setStepUI(idx, 6, idx === 5);
          var fill = document.getElementById('railFill');
          if (fill) fill.style.transform = 'translateY(-50%) scaleX(' + ((idx + 1) / 6) + ')';
        }
      });
    }, { rootMargin: '-40% 0px -40% 0px' });
    cards.forEach(function (c) { io.observe(c); });
    document.querySelectorAll('.steps2-jump button').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-jump'), 10);
        if (cards[i]) cards[i].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    });
    setStepUI(0, 6, false);
    var fill0 = document.getElementById('railFill');
    if (fill0) fill0.style.transform = 'translateY(-50%) scaleX(' + (1 / 6) + ')';
  }

  function initHorizontalLite() {
    var wrapEl = document.getElementById('hWrap');
    if (wrapEl) wrapEl.classList.add('lite');
    var vp = document.getElementById('hViewport');
    var cards = document.querySelectorAll('#hTrack .h-card');
    if (!vp || !cards.length) return;
    function onScroll() {
      var max = vp.scrollWidth - vp.clientWidth;
      var p = max > 0 ? vp.scrollLeft / max : 0;
      setHead(Math.min(3, Math.floor(p * 4)));
      var mid = vp.getBoundingClientRect().left + vp.clientWidth * 0.4;
      var best = -1, bestD = 1e9;
      cards.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      cards.forEach(function (c, i) {
        c.classList.toggle('live', i === best);
        c.classList.toggle('dim', i !== best);
      });
    }
    vp.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initTiltCursor(full) {
    if (!finePointer) return;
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
      document.documentElement.classList.add('has-cursor');
      var dot = document.getElementById('cursorDot'), ring = document.getElementById('cursorRing');
      var mx = -100, my = -100, rx = -100, ry = -100;
      window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
      (function loop() {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll('a, button, .tilt, .sys, .step2, .stack-card').forEach(function (el) {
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
