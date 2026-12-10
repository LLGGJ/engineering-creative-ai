/* Engineering Creative AI — hero vivo (scene.js)
   Identidade: prancheta de engenharia (papel pautado, grafite,
   cobalto, laranja-sinal). O hero é o produto sendo montado ao
   vivo: a folha do roteador (painel CORE/ROUTER.md já presente
   no HTML) é "preenchida" em loop suave — uma linha de tinta
   cobalto percorre a trilha do canvas na faixa exposta em L à
   direita/abaixo do painel, cada caixa do diagrama acende e
   ganha check em cobalto na ordem tarefa → roteador → 3 módulos
   → entrega, no fim entra o carimbo laranja "PRONTO", pausa,
   apaga de leve e recomeça.

   NUNCA hero em branco: o HTML já nasce completo e legível; este
   script só adiciona realce (classes de estado + canvas). Sem
   JS, sem canvas ou com geometria insuficiente, o painel segue
   íntegro. prefers-reduced-motion (ou sem rAF): quadro final
   estático — tudo marcado, carimbo presente, sem loop e sem
   reação ao ponteiro.

   ── CONTRATO CSS (para o agente de CSS) ──────────────────────
   O JS alterna SOMENTE as classes/variáveis abaixo; todo o
   visual é do CSS. Regra de ouro: nenhum estado pode esconder,
   deslocar (layout) ou baixar o contraste do conteúdo — só
   realçar (borda cobalto, fundo tênue, check, sombra curta).
   Transições sugeridas: 240–360ms ease-out; transform/opacity
   apenas, nada que cause reflow.

   No painel (.router-panel):
     .is-assembling  durante a montagem (passos 1–6).
     .is-stamped     do carimbo até o fim da pausa (~2,4s).
     .is-resetting   ~0,55s apagando p/ recomeçar (fade dos
                     realces; o conteúdo nunca some).
     .is-pointer     ponteiro/toque dentro do .hero-visual.
     --scene-px / --scene-py
                     posição do ponteiro sobre o painel, 0–1
                     (só com .is-pointer; uso opcional e discreto,
                     ex. brilho radial tênue ou translate ≤2px).

   Nas caixas (.router-box, na ordem do DOM) e setas
   (.router-arrow, acendem junto do passo seguinte):
     .node-active    passo atual sendo montado (realce cobalto,
                     ex. borda cobalto + anel/fundo rgba cobalto
                     .06–.10; check ainda não).
     .node-done      passo concluído e mantido até o reset
                     (check cobalto via ::after é bem-vindo;
                     nunca riscar nem esmaecer o texto).
     .node-hover     caixa mais perto do ponteiro (realce bem
                     mais leve que .node-active; pode coexistir).
   Sem nenhuma classe = estado neutro legível (inicial/sem JS).

   Carimbo: o JS cria <span class="hero-stamp" aria-hidden="true">
   PRONTO</span> dentro do painel e alterna:
     .stamp-in       carimbo visível (entra com "batida": de
                     scale ~1.5/opacity 0 p/ scale 1, rotate
                     ~-8deg, borda e texto em laranja-sinal,
                     fonte mono, letter-spacing largo; posição
                     absoluta num canto livre do painel, sem
                     cobrir texto — ex. right/bottom sobre a
                     borda inferior). SEM .stamp-in ele DEVE
                     estar invisível (opacity 0) e sem capturar
                     clique (pointer-events none sempre).
   Se o CSS ainda não posicionar .hero-stamp (position static),
   o JS aplica um fallback inline equivalente — o contrato
   acima continua valendo e dispensa o fallback sozinho.

   ── Desempenho ───────────────────────────────────────────────
   Geometria medida e cacheada fora do loop (getBoundingClient-
   Rect só em resize/ResizeObserver/fonte; ponteiro convertido
   com rect+scroll cacheados, zero leitura de layout por frame
   ou por movimento). Classes do DOM mudam só na troca de passo
   (não por frame). DPR com teto (2; 1,5 em canvas grande; 1,25
   em aparelho com pouca memória), rAF a 60fps (30fps em aparelho
   fraco), pausa fora da viewport e com a aba oculta — inclusive
   o primeiro frame. O tamanho CSS do canvas nunca é tocado
   (sem layout shift). Decorativo: aria-hidden, pointer-events
   none no canvas; ouvintes de ponteiro passivos no contêiner. */
(function () {
  'use strict';

  var canvas = document.querySelector('canvas.hero-canvas');
  var panel = document.querySelector('.router-panel');
  if (!canvas && !panel) return;

  var ctx = null;
  if (canvas && canvas.getContext) {
    try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; }
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.pointerEvents = 'none';
  }
  var caption = document.querySelector('.diagram-caption');
  var visual = panel ? panel.closest('.hero-visual') : null;

  /* Nós do diagrama na ordem da montagem; setas acendem com o
     passo que elas alimentam (seta i → passo i+1, módulos são
     um bloco só entre a 2ª e a 3ª seta). */
  var boxes = panel
    ? Array.prototype.slice.call(panel.querySelectorAll('.router-box'))
    : [];
  var arrows = panel
    ? Array.prototype.slice.call(panel.querySelectorAll('.router-arrow'))
    : [];
  var arrowStep = [1, 2, 5]; /* índice do passo de cada seta */

  /* Cores exatas do DESIGN.md §2/§5 (papel/grafite/cobalto/sinal). */
  var INK = '#17202B';
  var ACCENT = '#1E40D8';
  var SIGNAL = '#A9340D';
  var SURFACE = '#FFFEFA';
  var TRACK = 'rgba(30,64,216,.45)';
  var STUB = 'rgba(30,64,216,.4)';
  var TICK = 'rgba(23,32,43,.5)';

  var motionQuery = null;
  try {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  } catch (e) { motionQuery = null; }

  /* Linha do tempo do loop (segundos): 6 passos marcando em
     cobalto, batida do carimbo, pausa de leitura, reset leve. */
  var STEP = 0.9;
  var STEPS = Math.max(boxes.length, 1);
  var ASSEMBLY = STEP * STEPS;          /* 5,4s com 6 caixas */
  var STAMP_AT = ASSEMBLY;              /* carimbo entra aqui */
  var HOLD_END = STAMP_AT + 2.4;        /* pausa com carimbo */
  var CYCLE = HOLD_END + 0.55;          /* + reset e recomeça */

  /* Estado cacheado da geometria (preenchido só em measure()). */
  var width = 0;
  var height = 0;
  var currentDpr = 0;
  var geomSignature = '';
  var nodes = [];
  var stubs = [];
  var ticks = [];
  var trackSegments = [];
  var route = [];
  var routeLengths = [];
  var routeTotal = 0;
  var drawBottom = 0;
  var canvasRect = null;  /* rect + scroll no momento da medida */
  var panelRect = null;
  var scrollAtMeasure = [0, 0];

  /* Relógio do ciclo: avança só com o loop rodando (pausa fora
     da viewport/aba oculta congela a cena, sem salto na volta). */
  var cycleT = 0;
  var phase = '';         /* 'assembly' | 'stamped' | 'resetting' | 'static' */
  var activeStep = -1;
  var doneCount = -1;

  var running = false;
  var rafId = 0;
  var lastDraw = 0;
  var inView = false;
  var staticDirty = true;
  var hasIO = 'IntersectionObserver' in window;
  /* 60fps no geral; aparelho fraco fica em ~30fps sem perder a cena. */
  var weakDevice =
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  var minFrameMs = weakDevice ? 33 : 15;

  /* Ponteiro: alvo bruto (client) + valores suavizados no frame.
     O marcador é projetado sobre a trilha — segue o ponteiro sem
     sair da faixa desenhada e sem exagero. */
  var pointerClient = null;
  var pointerAlpha = 0;       /* 0–1, sobe/desce suave */
  var pointerDist = 0;        /* distância suavizada na rota */
  var pointerDistInit = false;
  var hoverBox = -1;
  var lastVarX = -1;
  var lastVarY = -1;
  var pointerInside = false;
  var pointerListening = false;
  var pointerIdleTimer = null;
  /* Quadro parado já desenhado (pausa do carimbo sem ponteiro):
     o loop continua p/ o relógio, mas sem redesenhar o canvas. */
  var stillDrawn = false;
  var drawnPointerVisible = false;

  /* Carimbo "PRONTO" criado pelo JS (decorativo). */
  var stamp = null;
  var stampFallback = false;
  if (panel) {
    stamp = document.createElement('span');
    stamp.className = 'hero-stamp';
    stamp.setAttribute('aria-hidden', 'true');
    stamp.textContent = 'PRONTO';
    panel.appendChild(stamp);
    /* Sem CSS do contrato ainda (position static), aplica o
       visual inline p/ a cena funcionar sozinha; com o CSS no
       lugar, quem manda é a folha de estilos. A checagem é no
       mesmo tick da inserção — sem flash. */
    var stampPos = '';
    try { stampPos = window.getComputedStyle(stamp).position; } catch (e) {}
    if (stampPos !== 'absolute' && stampPos !== 'fixed') {
      stampFallback = true;
      var panelPos = '';
      try { panelPos = window.getComputedStyle(panel).position; } catch (e) {}
      if (panelPos === 'static') panel.style.position = 'relative';
      stamp.style.cssText =
        'position:absolute;right:14px;bottom:10px;z-index:2;' +
        'pointer-events:none;padding:4px 10px;border:2.5px solid ' + SIGNAL + ';' +
        'border-radius:4px;color:' + SIGNAL + ';background:rgba(255,254,250,.85);' +
        'font:700 13px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;' +
        'letter-spacing:.18em;opacity:0;' +
        'transform:rotate(-8deg) scale(1.6);' +
        'transition:opacity .18s ease-out,transform .22s cubic-bezier(.2,1.6,.4,1);';
    }
  }

  function setStamp(on) {
    if (!stamp) return;
    stamp.classList.toggle('stamp-in', on);
    if (stampFallback) {
      stamp.style.opacity = on ? '1' : '0';
      stamp.style.transform = on
        ? 'rotate(-8deg) scale(1)'
        : 'rotate(-8deg) scale(1.6)';
    }
  }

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

  /* Geometria da faixa em L (coluna direita + faixa inferior do
     painel). Sem faixa livre suficiente, o canvas não desenha —
     a sequência do DOM continua do mesmo jeito. */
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

    /* Seis nós = seis passos: três na coluna, canto do L, dois na
       faixa inferior, na mesma ordem das caixas do diagrama. */
    var r1 = [stripX, m.pTop + (m.pBottom - m.pTop) * 0.16];
    var r2 = [stripX, m.pTop + (m.pBottom - m.pTop) * 0.48];
    var r3 = [stripX, m.pTop + (m.pBottom - m.pTop) * 0.80];
    var corner = [stripX, stripY];
    var b2 = [m.pLeft + (m.pRight - m.pLeft) * 0.62, stripY];
    var b1 = [m.pLeft + (m.pRight - m.pLeft) * 0.24, stripY];
    nodes = [r1, r2, r3, corner, b2, b1];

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

    route = nodes.slice();
    routeLengths = [0];
    routeTotal = 0;
    for (var i = 1; i < route.length; i++) {
      var dx = route[i][0] - route[i - 1][0];
      var dy = route[i][1] - route[i - 1][1];
      routeTotal += Math.sqrt(dx * dx + dy * dy);
      routeLengths.push(routeTotal);
      trackSegments.push([route[i - 1], route[i]]);
    }

    /* Cotas de prancheta dentro da faixa, nunca sobre a legenda. */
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

  /* Único lugar que lê layout. Chamado em resize/observer/fonte,
     jamais dentro de frame() ou do ponteiro. */
  function measure() {
    if (!canvas || !ctx) return false;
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
    panelRect = null;
    if (panel) {
      panelRect = panel.getBoundingClientRect();
      pLeft = panelRect.left - cRect.left;
      pTop = panelRect.top - cRect.top;
      pRight = panelRect.right - cRect.left;
      pBottom = panelRect.bottom - cRect.top;
    }
    var captionTop = null;
    if (caption) {
      captionTop = caption.getBoundingClientRect().top - cRect.top;
    }

    canvasRect = cRect;
    scrollAtMeasure = [window.scrollX || 0, window.scrollY || 0];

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

  /* Distância ao longo da rota do ponto mais perto do ponteiro:
     é isso que faz a trilha "seguir" o dedo/mouse sem sair dela. */
  function nearestRouteDist(x, y) {
    var best = 0;
    var bestSq = Infinity;
    for (var i = 1; i < route.length; i++) {
      var ax = route[i - 1][0];
      var ay = route[i - 1][1];
      var dx = route[i][0] - ax;
      var dy = route[i][1] - ay;
      var lenSq = dx * dx + dy * dy;
      var t = lenSq
        ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / lenSq))
        : 0;
      var px = ax + dx * t - x;
      var py = ay + dy * t - y;
      var sq = px * px + py * py;
      if (sq < bestSq) {
        bestSq = sq;
        best = routeLengths[i - 1] + Math.sqrt(lenSq) * t;
      }
    }
    return best;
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

  /* Estado da cena num instante do ciclo (ou quadro final). */
  function sceneState() {
    if (phase === 'static') {
      return { trace: 1, active: -1, done: STEPS, stampT: 1, fade: 1 };
    }
    if (cycleT < ASSEMBLY) {
      var step = Math.min(STEPS - 1, Math.floor(cycleT / STEP));
      /* Tinta avança com leve easing dentro de cada passo e chega
         ao nó do passo no fim dele — check e linha casam. */
      var local = (cycleT - step * STEP) / STEP;
      var easedLocal = 0.5 - 0.5 * Math.cos(Math.PI * local);
      var from = step === 0 ? 0 : (step - 0.15) / STEPS;
      var to = (step + 0.85) / STEPS;
      return {
        trace: from + (to - from) * easedLocal,
        active: step,
        done: step,
        stampT: 0,
        fade: 1
      };
    }
    if (cycleT < HOLD_END) {
      return {
        trace: 1,
        active: -1,
        done: STEPS,
        stampT: Math.min(1, (cycleT - STAMP_AT) / 0.35),
        fade: 1
      };
    }
    var resetT = (cycleT - HOLD_END) / (CYCLE - HOLD_END);
    return {
      trace: 1,
      active: -1,
      done: STEPS,
      stampT: 1 - resetT,
      fade: 1 - smoothstep(resetT)
    };
  }

  /* Classes do DOM: só mudam quando passo/fase mudam. */
  function applyDomState(state) {
    var nextPhase = phase === 'static' ? 'static'
      : cycleT < ASSEMBLY ? 'assembly'
      : cycleT < HOLD_END ? 'stamped' : 'resetting';
    if (nextPhase === phase && state.active === activeStep &&
        state.done === doneCount) return;
    phase = nextPhase;
    activeStep = state.active;
    doneCount = state.done;

    if (panel) {
      panel.classList.toggle('is-assembling', phase === 'assembly');
      panel.classList.toggle('is-stamped',
        phase === 'stamped' || phase === 'static');
      panel.classList.toggle('is-resetting', phase === 'resetting');
    }
    boxes.forEach(function (box, i) {
      box.classList.toggle('node-active', i === state.active);
      box.classList.toggle('node-done',
        i < state.done && phase !== 'resetting');
    });
    arrows.forEach(function (arrow, i) {
      var step = arrowStep[i];
      arrow.classList.toggle('node-active', step === state.active);
      arrow.classList.toggle('node-done',
        step !== undefined && step < state.done && phase !== 'resetting');
    });
    setStamp(phase === 'stamped' || phase === 'static');
  }

  function drawCheck(x, y, scale, alpha) {
    if (scale <= 0 || alpha <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-3.4, 0.2);
    ctx.lineTo(-1.1, 2.6);
    ctx.lineTo(3.6, -2.8);
    ctx.stroke();
    ctx.restore();
  }

  /* Desenha só a partir do cache — nenhum rect, nenhuma geometria. */
  function draw(state, now) {
    if (!ctx || !width || !height) return;
    ctx.clearRect(0, 0, width, height);
    if (!routeTotal) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, drawBottom);
    ctx.clip();

    /* Folha: cotas, cotovelos e trilha-guia sempre presentes —
       o desenho nasce legível, a tinta é o realce. */
    strokeSegments(ticks, TICK, 1);
    strokeSegments(stubs, STUB, 1.25);
    strokeSegments(trackSegments, TRACK, 1.5);

    /* Tinta cobalto percorrendo a trilha até o passo atual. */
    var headDist = state.trace * routeTotal;
    if (headDist > 0.5 && state.fade > 0) {
      ctx.globalAlpha = state.fade;
      ctx.strokeStyle = ACCENT;
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(route[0][0], route[0][1]);
      for (var i = 1; i < route.length; i++) {
        if (routeLengths[i] <= headDist) {
          ctx.lineTo(route[i][0], route[i][1]);
        } else {
          var p = pointAt(headDist);
          ctx.lineTo(p[0], p[1]);
          break;
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    /* Nós: pendente = círculo grafite; ativo = anel cobalto
       respirando; feito = fundo papel + check cobalto. */
    for (var n = 0; n < nodes.length; n++) {
      var nx = nodes[n][0];
      var ny = nodes[n][1];
      var isDone = n < state.done;
      var isActive = n === state.active;
      if (isDone) {
        ctx.beginPath();
        ctx.arc(nx, ny, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = SURFACE;
        ctx.globalAlpha = state.fade;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(nx, ny, 4, 0, Math.PI * 2);
      ctx.strokeStyle = isActive || isDone ? ACCENT : INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (isDone) {
        /* Check entra com pop curto logo após o passo fechar. */
        var pop = 1;
        if (phase === 'assembly' && n === state.done - 1) {
          var since = cycleT - n * STEP - STEP;
          pop = 0.6 + 0.4 * smoothstep(since / 0.25);
        }
        drawCheck(nx, ny, pop, state.fade);
      } else if (!isActive) {
        ctx.beginPath();
        ctx.arc(nx, ny, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = SIGNAL;
        ctx.fill();
      }
      if (isActive) {
        var breathe = 0.5 + 0.5 * Math.sin(now / 280);
        ctx.beginPath();
        ctx.arc(nx, ny, 7.5 + 1.8 * breathe, 0, Math.PI * 2);
        ctx.strokeStyle =
          'rgba(30,64,216,' + (0.28 + 0.22 * breathe).toFixed(3) + ')';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(nx, ny, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = ACCENT;
        ctx.fill();
      }
    }

    /* Batida do carimbo: anel laranja expandindo no nó final. */
    if (phase === 'stamped' && state.stampT > 0 && state.stampT < 1) {
      var last = nodes[nodes.length - 1];
      ctx.beginPath();
      ctx.arc(last[0], last[1], 6 + 14 * state.stampT, 0, Math.PI * 2);
      ctx.strokeStyle =
        'rgba(169,52,13,' + (0.55 * (1 - state.stampT)).toFixed(3) + ')';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    /* Marcador do ponteiro projetado na trilha: losango sinal
       discreto + halo cobalto tênue, some ao sair/parar. */
    if (pointerAlpha > 0.02 && pointerDistInit) {
      var mp = pointAt(pointerDist);
      ctx.globalAlpha = pointerAlpha;
      ctx.beginPath();
      ctx.arc(mp[0], mp[1], 9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(30,64,216,.14)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(mp[0], mp[1] - 5);
      ctx.lineTo(mp[0] + 5, mp[1]);
      ctx.lineTo(mp[0], mp[1] + 5);
      ctx.lineTo(mp[0] - 5, mp[1]);
      ctx.closePath();
      ctx.fillStyle = SIGNAL;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  function reduced() {
    return !!(motionQuery && motionQuery.matches) ||
      !window.requestAnimationFrame;
  }

  /* Suaviza o ponteiro e publica --scene-px/py + .node-hover.
     Sem leitura de layout: rect/scroll vêm do cache de measure(). */
  function updatePointer(dt) {
    var target = pointerClient ? 1 : 0;
    pointerAlpha += (target - pointerAlpha) * Math.min(1, dt * 7);
    if (pointerAlpha < 0.01) pointerAlpha = target ? pointerAlpha : 0;
    if (!pointerClient || !canvasRect || !panelRect) return;

    var dxScroll = (window.scrollX || 0) - scrollAtMeasure[0];
    var dyScroll = (window.scrollY || 0) - scrollAtMeasure[1];
    var x = pointerClient[0] - canvasRect.left + dxScroll;
    var y = pointerClient[1] - canvasRect.top + dyScroll;

    if (routeTotal) {
      var goal = nearestRouteDist(x, y);
      if (!pointerDistInit) {
        pointerDist = goal;
        pointerDistInit = true;
      } else {
        pointerDist += (goal - pointerDist) * Math.min(1, dt * 10);
      }
    }

    if (panel && panelRect.width && panelRect.height) {
      var px = (pointerClient[0] - panelRect.left + dxScroll) / panelRect.width;
      var py = (pointerClient[1] - panelRect.top + dyScroll) / panelRect.height;
      px = Math.max(0, Math.min(1, px));
      py = Math.max(0, Math.min(1, py));
      if (Math.abs(px - lastVarX) > 0.002 || Math.abs(py - lastVarY) > 0.002) {
        lastVarX = px;
        lastVarY = py;
        panel.style.setProperty('--scene-px', px.toFixed(3));
        panel.style.setProperty('--scene-py', py.toFixed(3));
      }
      /* Caixa mais perto na vertical do diagrama (ordem do DOM). */
      var near = Math.min(boxes.length - 1, Math.floor(py * boxes.length));
      if (near !== hoverBox) {
        if (boxes[hoverBox]) boxes[hoverBox].classList.remove('node-hover');
        hoverBox = near;
        if (boxes[hoverBox]) boxes[hoverBox].classList.add('node-hover');
      }
    }
  }

  function clearPointer() {
    pointerClient = null;
    window.clearTimeout(pointerIdleTimer);
    pointerIdleTimer = null;
    if (pointerInside && panel) panel.classList.remove('is-pointer');
    pointerInside = false;
    if (boxes[hoverBox]) boxes[hoverBox].classList.remove('node-hover');
    hoverBox = -1;
    lastVarX = -1;
    lastVarY = -1;
  }

  function onPointerMove(event) {
    if (reduced()) return;
    /* Reusa o par de coordenadas: nada de alocar por movimento. */
    if (!pointerClient) pointerClient = [0, 0];
    pointerClient[0] = event.clientX;
    pointerClient[1] = event.clientY;
    if (!pointerInside) {
      pointerInside = true;
      if (panel) panel.classList.add('is-pointer');
    }
    /* Toque parado não fica aceso p/ sempre: apaga após 1,6s. */
    window.clearTimeout(pointerIdleTimer);
    pointerIdleTimer = null;
    if (event.pointerType && event.pointerType !== 'mouse') {
      pointerIdleTimer = window.setTimeout(clearPointer, 1600);
    }
  }

  /* Reduced-motion sem custo: os ouvintes nem existem nesse
     modo (sync liga/desliga conforme a preferência muda). */
  function setPointerListening(next) {
    if (!visual || !window.PointerEvent || pointerListening === next) return;
    pointerListening = next;
    if (next) {
      visual.addEventListener('pointermove', onPointerMove, { passive: true });
      visual.addEventListener('pointerdown', onPointerMove, { passive: true });
      visual.addEventListener('pointerleave', clearPointer, { passive: true });
      visual.addEventListener('pointercancel', clearPointer, { passive: true });
    } else {
      visual.removeEventListener('pointermove', onPointerMove);
      visual.removeEventListener('pointerdown', onPointerMove);
      visual.removeEventListener('pointerleave', clearPointer);
      visual.removeEventListener('pointercancel', clearPointer);
      clearPointer();
    }
  }

  function frame(now) {
    if (!running) return;
    rafId = window.requestAnimationFrame(frame);
    if (now - lastDraw < minFrameMs) return;
    var dt = lastDraw ? Math.min(now - lastDraw, 100) / 1000 : 0;
    lastDraw = now;

    cycleT = (cycleT + dt) % CYCLE;
    updatePointer(dt);
    var state = sceneState();
    applyDomState(state);
    /* Pausa do carimbo (anel já fechou) sem marcador do
       ponteiro: o quadro é idêntico ao anterior — não
       redesenha o canvas inteiro a 60fps por ~2s de cada
       ciclo. Um desenho final garante o anel/marcador fora
       antes de parar de desenhar. */
    var pointerVisible = pointerAlpha > 0.02 && pointerDistInit;
    var holdStill = cycleT >= STAMP_AT + 0.35 && cycleT < HOLD_END &&
      !pointerVisible && !drawnPointerVisible && !staticDirty;
    if (holdStill && stillDrawn) return;
    draw(state, now);
    drawnPointerVisible = pointerVisible;
    stillDrawn = holdStill;
    staticDirty = false;
  }

  function start() {
    if (running || reduced() || !inView || document.hidden) return;
    measure(); /* sem geometria o DOM anima mesmo assim */
    running = true;
    lastDraw = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
    /* Refresh pendente não mede layout com a cena pausada:
       start()/renderStatic() remedem ao voltar. */
    window.clearTimeout(refreshTimer);
    refreshTimer = null;
    clearPointer();
    pointerAlpha = 0;
    /* Na volta, um desenho limpa o marcador congelado. */
    stillDrawn = false;
    drawnPointerVisible = false;
  }

  /* Quadro final estático (reduced-motion): tudo marcado e
     carimbado de uma vez; canvas só desenha quando visível. */
  function renderStatic() {
    stop();
    phase = 'static';
    activeStep = -2; /* força applyDomState a reaplicar */
    doneCount = -2;
    applyDomState(sceneState());
    if (!inView || document.hidden) {
      staticDirty = true;
      return;
    }
    if (measure() && staticDirty) {
      draw(sceneState(), 0);
      staticDirty = false;
    }
  }

  function sync() {
    setPointerListening(!reduced());
    if (reduced()) renderStatic();
    else if (inView && !document.hidden) start();
    else stop();
  }

  /* Resize/fonte: rajadas coalescidas, remedida 120ms após a
     última; redesenha o instante atual sem reiniciar o ciclo. */
  var refreshTimer = null;
  function scheduleRefresh() {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(function () {
      refreshTimer = null;
      /* Aba oculta: nada de medir/desenhar; o sync da volta
         (visibilitychange) remede antes de mostrar. */
      if (document.hidden) {
        staticDirty = true;
        return;
      }
      measure();
      if (reduced()) {
        renderStatic();
      } else if (running) {
        draw(sceneState(), performance.now());
        stillDrawn = false;
        staticDirty = false;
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
    io.observe(canvas || panel);
  } else {
    var checkInView = function () {
      var r = (canvas || panel).getBoundingClientRect();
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
    if (canvas) ro.observe(canvas);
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
      if (!reduced() && phase === 'static') {
        phase = '';
        cycleT = 0;
      }
      sync();
    };
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    } else if (motionQuery.addListener) {
      motionQuery.addListener(onMotionChange);
    }
  }

  /* Sem frame inicial incondicional: só desenha/inicia com o
     hero na viewport e a aba visível; até lá, painel legível. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync, { once: true });
  } else {
    sync();
  }
})();
