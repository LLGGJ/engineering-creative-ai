/* Engineering Creative AI — cena do hero (scene.js)
   Desenho técnico em canvas 2D restrito à faixa exposta em L à
   direita e abaixo do painel opaco do roteador (56px mobile,
   72px desktop, via CSS). Nós, trilhas ortogonais, cotas e o
   pulso vivem só nessa faixa — nada fica escondido atrás do
   painel, e o pulso termina sempre num nó visível.
   Decorativo: aria-hidden, nunca atrás de texto corrido.
   DPR limitado a 2, ~30fps, pausa fora da viewport e com a aba
   oculta, resize com debounce. prefers-reduced-motion (ou sem
   rAF): um único frame estático. Sem JS: canvas vazio, só a pauta. */
(function () {
  'use strict';

  var canvas = document.querySelector('canvas.hero-canvas');
  if (!canvas || !canvas.getContext) return;

  var ctx = null;
  try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; }
  if (!ctx) return;

  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.pointerEvents = 'none';

  var panel = document.querySelector('.router-panel');

  /* Cores exatas do DESIGN.md §2/§5. */
  var INK = '#17202B';
  var ACCENT = '#1E40D8';
  var SIGNAL = '#A9340D';
  var TRACK = 'rgba(30,64,216,.45)';
  var TICK = 'rgba(23,32,43,.5)';

  var motionQuery = null;
  try {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  } catch (e) { motionQuery = null; }

  var width = 0;
  var height = 0;
  var paths = []; /* [{points:[[x,y]...], lengths:[...], total}] */
  var nodes = [];
  var stubs = []; /* traços curtos da borda do painel até os nós */
  var ticks = []; /* marcas de cota na faixa exposta */
  var pulsePath = 0;
  var pulseDist = 0;
  var running = false;
  var rafId = 0;
  var lastTime = 0;
  var lastDraw = 0;
  var inView = true;

  /* Geometria da faixa em L, derivada da caixa real do painel:
     coluna direita (x do painel até a borda do canvas) e linha
     inferior (y do painel até a borda do canvas). */
  function buildGeometry() {
    nodes = [];
    stubs = [];
    ticks = [];
    paths = [];
    if (!width || !height) return;

    var cRect = canvas.getBoundingClientRect();
    var pRight = width * 0.82;
    var pBottom = height * 0.82;
    var pLeft = 0;
    var pTop = 0;
    if (panel) {
      var pRect = panel.getBoundingClientRect();
      pLeft = pRect.left - cRect.left;
      pTop = pRect.top - cRect.top;
      pRight = pRect.right - cRect.left;
      pBottom = pRect.bottom - cRect.top;
    }
    var stripX = Math.min(width - 14, pRight + Math.max(18, (width - pRight) / 2));
    var stripY = Math.min(height - 14, pBottom + Math.max(18, (height - pBottom) / 2));

    /* Nós: três na coluna direita, canto do L, dois na linha inferior. */
    var r1 = [stripX, pTop + (pBottom - pTop) * 0.16];
    var r2 = [stripX, pTop + (pBottom - pTop) * 0.48];
    var r3 = [stripX, pTop + (pBottom - pTop) * 0.80];
    var corner = [stripX, stripY];
    var b2 = [pLeft + (pRight - pLeft) * 0.62, stripY];
    var b1 = [pLeft + (pRight - pLeft) * 0.24, stripY];
    nodes = [r1, r2, r3, corner, b2, b1];

    /* Cotovelos ligando o painel aos nós da coluna direita. */
    [r1, r2, r3].forEach(function (n) {
      stubs.push([[pRight + 6, n[1]], [n[0] - 7, n[1]]]);
    });
    /* Traços da borda inferior do painel até os nós de baixo. */
    [b1, b2].forEach(function (n) {
      stubs.push([[n[0], pBottom + 6], [n[0], n[1] - 7]]);
    });

    /* Caminho do pulso: desce a coluna, dobra no canto e termina
       no nó inferior esquerdo — sempre visível. */
    var route = [r1, r2, r3, corner, b2, b1];
    for (var i = 1; i < route.length; i++) {
      paths.push(makePath([route[i - 1], route[i]]));
    }

    /* Cotas: linha vertical na borda direita e horizontal embaixo,
       com traços de 6px nas extremidades dos nós. */
    var cotX = width - 8;
    var cotY = height - 8;
    ticks.push([[cotX, r1[1]], [cotX, corner[1]]]);
    ticks.push([[b1[0], cotY], [corner[0], cotY]]);
    [r1, r2, r3, corner].forEach(function (n) {
      ticks.push([[cotX - 3, n[1]], [cotX + 3, n[1]]]);
    });
    [b1, b2, corner].forEach(function (n) {
      ticks.push([[n[0], cotY - 3], [n[0], cotY + 3]]);
    });
  }

  function makePath(points) {
    var lengths = [];
    var total = 0;
    for (var i = 1; i < points.length; i++) {
      var dx = points[i][0] - points[i - 1][0];
      var dy = points[i][1] - points[i - 1][1];
      var len = Math.sqrt(dx * dx + dy * dy);
      lengths.push(len);
      total += len;
    }
    return { points: points, lengths: lengths, total: total };
  }

  function pointAt(path, dist) {
    var d = Math.max(0, Math.min(dist, path.total));
    for (var i = 0; i < path.lengths.length; i++) {
      if (d <= path.lengths[i] || i === path.lengths.length - 1) {
        var t = path.lengths[i] ? d / path.lengths[i] : 0;
        var a = path.points[i];
        var b = path.points[i + 1];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      }
      d -= path.lengths[i];
    }
    return path.points[path.points.length - 1];
  }

  function strokeSegments(segments, style, lineWidth) {
    ctx.strokeStyle = style;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    segments.forEach(function (seg) {
      ctx.moveTo(seg[0][0], seg[0][1]);
      ctx.lineTo(seg[1][0], seg[1][1]);
    });
    ctx.stroke();
  }

  function draw(withPulse) {
    if (!width || !height) return;
    buildGeometry();
    ctx.clearRect(0, 0, width, height);

    strokeSegments(ticks, TICK, 1);
    strokeSegments(stubs, TRACK, 1.5);
    strokeSegments(paths.map(function (p) { return p.points; }), TRACK, 1.5);

    /* Nós: círculo r=4, contorno tinta 1.5px, centro signal. */
    nodes.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p[0], p[1], 1.6, 0, Math.PI * 2);
      ctx.fillStyle = SIGNAL;
      ctx.fill();
    });

    /* Pulso: ponto r=3 cobalto, um trecho por vez, fim em nó visível. */
    if (withPulse && paths.length) {
      var pos = pointAt(paths[pulsePath % paths.length], pulseDist);
      ctx.beginPath();
      ctx.arc(pos[0], pos[1], 3, 0, Math.PI * 2);
      ctx.fillStyle = ACCENT;
      ctx.fill();
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var w = Math.round(rect.width);
    var h = Math.round(rect.height);
    if (!w || !h) return false;
    if (w === width && h === height) return true;
    width = w;
    height = h;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function reduced() {
    return !!(motionQuery && motionQuery.matches) ||
      !window.requestAnimationFrame;
  }

  function frame(now) {
    if (!running) return;
    rafId = window.requestAnimationFrame(frame);
    if (now - lastDraw < 33) return; /* ~30fps basta */
    var dt = lastTime ? Math.min(now - lastTime, 100) / 1000 : 0;
    lastTime = now;
    lastDraw = now;

    pulseDist += 90 * dt; /* ~90px/s (DESIGN.md §5) */
    var path = paths[pulsePath % paths.length];
    if (path && pulseDist >= path.total) {
      pulseDist = 0;
      pulsePath = (pulsePath + 1) % paths.length;
    }
    draw(true);
  }

  function start() {
    if (running || reduced() || !inView || document.hidden) return;
    if (!resize()) return;
    running = true;
    lastTime = 0;
    lastDraw = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function renderStatic() {
    stop();
    if (resize()) draw(false);
  }

  function sync() {
    if (reduced()) renderStatic();
    else if (inView && !document.hidden) start();
    else stop();
  }

  if ('IntersectionObserver' in window) {
    inView = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { inView = entry.isIntersecting; });
      sync();
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  document.addEventListener('visibilitychange', sync);

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      width = 0;
      height = 0;
      if (reduced()) renderStatic();
      else if (running) { resize(); draw(true); }
      else sync();
    }, 150);
  }, { passive: true });

  if (motionQuery) {
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', sync);
    } else if (motionQuery.addListener) {
      motionQuery.addListener(sync);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync, { once: true });
  } else {
    sync();
  }
  if (!reduced() && resize()) draw(true);
})();
