/* Engineering Creative AI — cena do hero (scene.js)
   Desenho técnico em canvas 2D restrito à faixa exposta em L à
   direita e abaixo do painel opaco do roteador (faixa de 32px
   no mobile, 56px a partir de 640px e 72px no desktop, via CSS). Nós, trilhas ortogonais, cotas e o
   pulso vivem só nessa faixa — nada fica escondido atrás do
   painel, e o pulso termina sempre num nó visível.

   Geometria é medida e cacheada fora do loop de frame: os
   getBoundingClientRect (canvas, painel, legenda) só acontecem
   em resize/ResizeObserver/fonte carregada, nunca por frame.
   O desenho encerra na base do painel + faixa e, no máximo,
   12px acima do topo da legenda — a linha de cota horizontal
   fica dentro dessa faixa e nunca atravessa a caption; um clip
   no limite inferior garante isso mesmo se o layout mudar.
   Decorativo: aria-hidden, nunca atrás de texto corrido.

   DPR com teto (2; 1,5 em canvas grande; 1,25 em aparelho com
   pouca memória), ~30fps, pausa fora da viewport e com a aba
   oculta — inclusive o primeiro frame, que só é desenhado com
   o canvas visível. prefers-reduced-motion (ou sem rAF): um
   único frame estático, também só quando visível. O tamanho
   CSS do canvas nunca é tocado (sem layout shift). Sem JS:
   canvas vazio, só a pauta. */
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
  var caption = document.querySelector('.diagram-caption');

  /* Cores exatas do DESIGN.md §2/§5. Trilha em ~0,6 de opacidade:
     visível sem virar neon (sem shadowBlur, sem glow saturado). */
  var INK = '#17202B';
  var ACCENT = '#1E40D8';
  var SIGNAL = '#A9340D';
  var TRACK = 'rgba(30,64,216,.6)';
  var STUB = 'rgba(30,64,216,.5)';
  var TICK = 'rgba(23,32,43,.5)';

  var motionQuery = null;
  try {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  } catch (e) { motionQuery = null; }

  /* Estado cacheado da geometria (preenchido só em measure()). */
  var width = 0;
  var height = 0;
  var currentDpr = 0;
  var geomSignature = '';
  var nodes = [];
  var stubs = [];        /* traços curtos da borda do painel até os nós */
  var ticks = [];        /* marcas de cota na faixa exposta */
  var trackSegments = []; /* segmentos da trilha, prontos p/ stroke */
  var route = [];        /* polilinha contínua do pulso (todos os nós) */
  var routeLengths = []; /* comprimento acumulado até cada ponto */
  var routeTotal = 0;
  var drawBottom = 0;    /* limite inferior do desenho (acima da legenda) */

  /* Pulso como progresso de ciclo 0–1 (não distância por segmento):
     resize preserva a fração e o movimento não reinicia seco. */
  var pulseProgress = 0;
  var PULSE_SPEED = 90;  /* ~90px/s médios (DESIGN.md §5) */
  var PULSE_DWELL = 0.7; /* trecho final do ciclo (s): cabeça parada no nó final, envelope em fade-out e anel de chegada */

  var running = false;
  var rafId = 0;
  var lastDraw = 0;
  var inView = false;    /* até o IntersectionObserver confirmar */
  var staticDirty = true;
  var hasIO = 'IntersectionObserver' in window;

  function clearGeometry() {
    nodes = [];
    stubs = [];
    ticks = [];
    trackSegments = [];
    route = [];
    routeLengths = [];
    routeTotal = 0;
    drawBottom = 0;
  }

  /* Geometria da faixa em L a partir das caixas já medidas em
     measure(): coluna direita (x do painel até a borda do canvas)
     e faixa inferior (base do painel até o limite acima da
     legenda). Sem faixa livre suficiente, não desenha nada —
     melhor vazio do que atrás do painel ou do texto. */
  function buildGeometry(m) {
    clearGeometry();

    var limitY = m.captionTop === null
      ? Math.min(height, m.pBottom + 72)
      : Math.min(height, m.captionTop - 12);
    drawBottom = Math.max(0, limitY);

    var rightGap = width - m.pRight;
    var bottomGap = limitY - m.pBottom;
    if (rightGap < 28 || bottomGap < 28) return;

    var stripX = Math.min(m.pRight + rightGap / 2, width - 18);
    var stripY = m.pBottom + bottomGap / 2;

    /* Nós: três na coluna direita, canto do L, dois na faixa inferior. */
    var r1 = [stripX, m.pTop + (m.pBottom - m.pTop) * 0.16];
    var r2 = [stripX, m.pTop + (m.pBottom - m.pTop) * 0.48];
    var r3 = [stripX, m.pTop + (m.pBottom - m.pTop) * 0.80];
    var corner = [stripX, stripY];
    var b2 = [m.pLeft + (m.pRight - m.pLeft) * 0.62, stripY];
    var b1 = [m.pLeft + (m.pRight - m.pLeft) * 0.24, stripY];
    nodes = [r1, r2, r3, corner, b2, b1];

    /* Cotovelos ligando o painel aos nós (só se couberem na faixa). */
    [r1, r2, r3].forEach(function (n) {
      if (n[0] - 7 > m.pRight + 6) {
        stubs.push([[m.pRight + 6, n[1]], [n[0] - 7, n[1]]]);
      }
    });
    [b1, b2].forEach(function (n) {
      if (n[1] - 7 > m.pBottom + 6) {
        stubs.push([[n[0], m.pBottom + 6], [n[0], n[1] - 7]]);
      }
    });

    /* Rota única e contínua do pulso: desce a coluna, dobra no
       canto e termina no nó inferior esquerdo — sempre visível,
       sem troca de segmento nem descarte de distância. */
    route = [r1, r2, r3, corner, b2, b1];
    routeLengths = [0];
    routeTotal = 0;
    for (var i = 1; i < route.length; i++) {
      var dx = route[i][0] - route[i - 1][0];
      var dy = route[i][1] - route[i - 1][1];
      routeTotal += Math.sqrt(dx * dx + dy * dy);
      routeLengths.push(routeTotal);
      trackSegments.push([route[i - 1], route[i]]);
    }

    /* Cotas dentro da faixa: vertical na borda direita até o canto
       do L e horizontal logo acima do limite da legenda — nunca
       na altura do texto da caption. */
    var cotX = width - 8;
    var cotY = limitY - 5;
    ticks.push([[cotX, r1[1]], [cotX, corner[1]]]);
    ticks.push([[b1[0], cotY], [corner[0], cotY]]);
    [r1, r2, r3, corner].forEach(function (n) {
      ticks.push([[cotX - 3, n[1]], [cotX + 3, n[1]]]);
    });
    [b1, b2, corner].forEach(function (n) {
      ticks.push([[n[0], cotY - 3], [n[0], cotY + 3]]);
    });
  }

  /* Único lugar que lê layout: mede canvas/painel/legenda, aplica
     o teto de DPR e reconstrói a geometria só se algo mudou.
     Chamado em resize/observer/fonte — jamais dentro de frame(). */
  function measure() {
    var cRect = canvas.getBoundingClientRect();
    var w = Math.round(cRect.width);
    var h = Math.round(cRect.height);
    if (!w || !h) {
      width = 0;
      height = 0;
      currentDpr = 0;
      geomSignature = '';
      clearGeometry();
      staticDirty = true;
      return false;
    }

    var pLeft = 0;
    var pTop = 0;
    var pRight = w * 0.82;
    var pBottom = h * 0.82;
    if (panel) {
      var pRect = panel.getBoundingClientRect();
      pLeft = pRect.left - cRect.left;
      pTop = pRect.top - cRect.top;
      pRight = pRect.right - cRect.left;
      pBottom = pRect.bottom - cRect.top;
    }
    var captionTop = null;
    if (caption) {
      captionTop = caption.getBoundingClientRect().top - cRect.top;
    }

    /* Teto de DPR por custo real de preenchimento: canvas grande
       ou aparelho fraco não precisa de backing store 2x a 30fps. */
    var maxDpr = 2;
    if (w * h > 280000) maxDpr = 1.5;
    if (navigator.deviceMemory && navigator.deviceMemory <= 2) {
      maxDpr = Math.min(maxDpr, 1.25);
    }
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    var signature = [w, h, dpr,
      Math.round(pLeft), Math.round(pTop),
      Math.round(pRight), Math.round(pBottom),
      captionTop === null ? 'x' : Math.round(captionTop)].join(',');
    if (signature === geomSignature) return true;
    geomSignature = signature;

    if (w !== width || h !== height || dpr !== currentDpr) {
      width = w;
      height = h;
      currentDpr = dpr;
      /* Só o backing store muda; o tamanho CSS fica intacto. */
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    buildGeometry({
      pLeft: pLeft, pTop: pTop, pRight: pRight,
      pBottom: pBottom, captionTop: captionTop
    });
    staticDirty = true;
    return true;
  }

  function pointAt(dist) {
    var d = Math.max(0, Math.min(dist, routeTotal));
    for (var i = 1; i < routeLengths.length; i++) {
      if (d <= routeLengths[i] || i === routeLengths.length - 1) {
        var segLen = routeLengths[i] - routeLengths[i - 1];
        var t = segLen ? (d - routeLengths[i - 1]) / segLen : 0;
        var a = route[i - 1];
        var b = route[i];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      }
    }
    return route[route.length - 1];
  }

  function strokeSegments(segments, style, lineWidth) {
    if (!segments.length) return;
    ctx.strokeStyle = style;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i < segments.length; i++) {
      ctx.moveTo(segments[i][0][0], segments[i][0][1]);
      ctx.lineTo(segments[i][1][0], segments[i][1][1]);
    }
    ctx.stroke();
  }

  function smoothstep(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  }

  /* Pulso com easing senoide (acelera e desacelera nas pontas da
     rota inteira, não por segmento), rastro que acompanha a
     velocidade e segue a polilinha nas dobras, e fade-out com
     anel de chegada no nó final antes de recomeçar invisível. */
  function drawPulse() {
    if (!routeTotal) return;
    var travelTime = Math.max(1.2, routeTotal / PULSE_SPEED);
    var travelShare = travelTime / (travelTime + PULSE_DWELL);
    var u = 1;
    var dwell = 0;
    if (pulseProgress < travelShare) {
      u = pulseProgress / travelShare;
    } else {
      dwell = (pulseProgress - travelShare) / (1 - travelShare);
    }
    var eased = 0.5 - 0.5 * Math.cos(Math.PI * u);
    var headDist = eased * routeTotal;
    var envelope = smoothstep(u / 0.06) * (1 - smoothstep(dwell));
    if (envelope <= 0.01) return;

    /* Rastro: trechos curtos atrás da cabeça, alpha e espessura
       decaindo; comprimento proporcional à velocidade instantânea. */
    var speedFactor = Math.sin(Math.PI * u);
    var trailLen = (14 + 42 * speedFactor) * (1 - dwell);
    var steps = 12;
    ctx.lineCap = 'round';
    for (var i = steps - 1; i >= 0; i--) {
      var from = headDist - trailLen * (i + 1) / steps;
      var to = headDist - trailLen * i / steps;
      if (to <= 0) continue;
      var fade = 1 - i / steps;
      var a = pointAt(Math.max(0, from));
      var b = pointAt(to);
      ctx.strokeStyle =
        'rgba(30,64,216,' + (0.55 * envelope * fade * fade).toFixed(3) + ')';
      ctx.lineWidth = 0.8 + 1.8 * fade;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }

    var pos = pointAt(headDist);
    ctx.globalAlpha = envelope;
    ctx.beginPath();
    ctx.arc(pos[0], pos[1], 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(30,64,216,.16)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pos[0], pos[1], 3, 0, Math.PI * 2);
    ctx.fillStyle = ACCENT;
    ctx.fill();
    ctx.globalAlpha = 1;

    /* Anel de chegada expandindo e sumindo durante a pausa. */
    if (dwell > 0) {
      ctx.beginPath();
      ctx.arc(pos[0], pos[1], 4 + 7 * dwell, 0, Math.PI * 2);
      ctx.strokeStyle =
        'rgba(30,64,216,' + (0.45 * (1 - dwell)).toFixed(3) + ')';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  /* Desenha só a partir do cache — nenhum rect, nenhuma geometria. */
  function draw(withPulse) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    if (!routeTotal) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, drawBottom);
    ctx.clip();

    strokeSegments(ticks, TICK, 1);
    strokeSegments(stubs, STUB, 1.25);
    strokeSegments(trackSegments, TRACK, 1.5);

    /* Nós: círculo r=4, contorno tinta 1.5px, centro signal. */
    for (var i = 0; i < nodes.length; i++) {
      ctx.beginPath();
      ctx.arc(nodes[i][0], nodes[i][1], 4, 0, Math.PI * 2);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(nodes[i][0], nodes[i][1], 1.6, 0, Math.PI * 2);
      ctx.fillStyle = SIGNAL;
      ctx.fill();
    }

    if (withPulse) drawPulse();
    ctx.restore();
  }

  function reduced() {
    return !!(motionQuery && motionQuery.matches) ||
      !window.requestAnimationFrame;
  }

  function frame(now) {
    if (!running) return;
    rafId = window.requestAnimationFrame(frame);
    if (now - lastDraw < 33) return; /* ~30fps basta */
    var dt = lastDraw ? Math.min(now - lastDraw, 100) / 1000 : 0;
    lastDraw = now;

    if (routeTotal) {
      var cycle = Math.max(1.2, routeTotal / PULSE_SPEED) + PULSE_DWELL;
      pulseProgress = (pulseProgress + dt / cycle) % 1;
    }
    draw(true);
  }

  function start() {
    if (running || reduced() || !inView || document.hidden) return;
    if (!measure() || !routeTotal) return;
    running = true;
    lastDraw = 0; /* primeiro frame sem salto de tempo */
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function renderStatic() {
    stop();
    if (!inView || document.hidden) {
      staticDirty = true; /* desenha quando voltar a ficar visível */
      return;
    }
    if (measure() && staticDirty) {
      draw(false);
      staticDirty = false;
    }
  }

  function sync() {
    if (reduced()) renderStatic();
    else if (inView && !document.hidden) start();
    else stop();
  }

  /* Resize (janela, observer ou fonte): rajadas de eventos são
     coalescidas e a remedida acontece 120ms após o último deles
     (refreshTimer); fora da viewport/aba oculta só marca sujo. */
  var refreshTimer = null;
  function scheduleRefresh() {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(function () {
      refreshTimer = null;
      var wasRunning = running;
      measure();
      if (reduced()) {
        renderStatic();
      } else if (wasRunning && inView && !document.hidden) {
        if (routeTotal) draw(true);
        else { draw(true); stop(); }
      } else {
        sync();
      }
    }, 120);
  }

  if (hasIO) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        inView = entries[i].isIntersecting;
      }
      sync();
    }, { threshold: 0.05 });
    io.observe(canvas);
  } else {
    /* Sem IntersectionObserver: checagem pontual (init/scroll com
       throttle), nunca por frame — e nada desenha fora da tela. */
    var checkInView = function () {
      var r = canvas.getBoundingClientRect();
      inView = r.bottom > 0 && r.right > 0 &&
        r.top < window.innerHeight && r.left < window.innerWidth;
      sync();
    };
    var scrollTimer = null;
    window.addEventListener('scroll', function () {
      if (scrollTimer) return;
      scrollTimer = window.setTimeout(function () {
        scrollTimer = null;
        checkInView();
      }, 100);
    }, { passive: true });
    checkInView();
  }

  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', scheduleRefresh, { passive: true });

  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(scheduleRefresh);
    ro.observe(canvas);
    if (panel) ro.observe(panel);
    if (caption) ro.observe(caption);
  }
  if (document.fonts && document.fonts.ready &&
      document.fonts.ready.then) {
    document.fonts.ready.then(scheduleRefresh);
  }

  if (motionQuery) {
    var onMotionChange = function () {
      staticDirty = true;
      sync();
    };
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    } else if (motionQuery.addListener) {
      motionQuery.addListener(onMotionChange);
    }
  }

  /* Sem frame inicial incondicional: sync() só desenha/inicia com
     o canvas na viewport e a aba visível; caso contrário, o
     observer/visibilitychange dispara quando ele aparecer. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync, { once: true });
  } else {
    sync();
  }
})();
