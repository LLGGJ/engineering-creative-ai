/* Planta Azul — hero vivo (scene.js)
   Identidade: prancheta de engenharia (papel pautado, grafite,
   cobalto, laranja-sinal). O hero é o produto sendo montado ao
   vivo, em loop ÓBVIO e contínuo: uma cabeça de tinta cobalto
   com halo e rastro grosso percorre a trilha do canvas na faixa
   exposta à direita/abaixo do painel, cada caixa do diagrama
   acende na ordem tarefa → roteador → 3 módulos → entrega, no
   fim entra o carimbo laranja "PRONTO" com anéis de batida,
   apaga de leve e recomeça. Não há trecho parado no ciclo.

   ── Ciclo: 4,4s, travado nos loops de CSS ───────────────────
   STEP 0,55s × 6 passos = 3,3s de montagem (mesma cadência dos
   delays de router-check-loop/router-arrow-loop no CSS: a
   cabeça chega ao nó no fim do passo e o check de CSS estoura
   ~0,15s depois), carimbo 3,3–4,05s, reset 0,35s. A fase vem
   do relógio de parede (performance.now), não de dt acumulado:
   aparelho fraco a 30fps, aba que volta do fundo ou pausa fora
   da tela retomam NA FASE dos loops de CSS, sem dessincronizar
   nem congelar num passo velho.

   ── Nunca depende de gate p/ começar ────────────────────────
   A animação nasce rodando: inView começa true e o primeiro
   frame é agendado já na carga. IntersectionObserver só PAUSA
   quando confirma (rect fora da viewport) que o hero saiu da
   tela — se o IO nunca disparar, falhar ou mentir, a cena roda
   mesmo assim; ao voltar, o IO (rootMargin 120px) retoma antes
   de o hero reaparecer. visibilitychange/pageshow fazem o
   mesmo p/ aba oculta. Erro numa parte não mata o resto:
   ponteiro, classes do DOM e desenho têm try/catch próprios;
   canvas que quebra 3× seguidas é desligado e o loop do DOM
   (nós/carimbo) continua; se a inicialização falhar depois de
   criar o carimbo, ele é removido p/ o fallback de CSS
   (.router-panel::after) voltar a valer.

   ── Geometria que não desiste ───────────────────────────────
   A faixa real é fina: ~32px à direita e só ~12px entre o
   painel e a legenda. A versão anterior exigia bottomGap ≥ 28
   e por isso NUNCA desenhava (rota vazia, canvas em branco).
   Agora: faixa em L se houver espaço, senão coluna vertical
   na faixa direita (o caso do celular), senão linha na faixa
   inferior, senão a própria borda do canvas — sempre há rota.
   Sem medida válida (layout tardio), o frame tenta remediar
   no máximo 2×/s até conseguir; o DOM anima independente.

   NUNCA hero em branco: o HTML já nasce completo e legível;
   este script só adiciona realce. Sem JS, os loops de CSS
   (checks, setas, carimbo ::after, sublinhado, pauta) seguem
   animando sozinhos. prefers-reduced-motion (ou sem rAF):
   quadro final estático aplicado de imediato — tudo marcado,
   carimbo presente, um único desenho, sem loop nem ponteiro.

   ── CONTRATO CSS ────────────────────────────────────────────
   O JS alterna SOMENTE as classes/variáveis abaixo; todo o
   visual é do CSS. Nenhum estado esconde, desloca (layout) ou
   baixa o contraste do conteúdo — só realça.
     .router-panel: .is-assembling (montagem), .is-stamped
       (carimbo até o fim da pausa), .is-resetting (~0,35s),
       .is-pointer (ponteiro/toque dentro do .hero-visual),
       --scene-px/--scene-py (posição 0–1 sobre o painel).
     .router-box/.router-arrow: .node-active (passo atual),
       .node-done (concluído até o reset), .node-hover (caixa
       mais perto do ponteiro; realce leve, pode coexistir).
       O check em si é do loop de CSS; as classes cuidam de
       borda/fundo/anel. Sem classe = neutro legível.
     Carimbo: <span class="hero-stamp">PRONTO</span> filho
       DIRETO do painel (o CSS usa :has(>.hero-stamp) p/ esconder
       o fallback ::after — manter essa classe e essa posição) e
       .stamp-in quando visível. Sem .stamp-in: invisível e sem
       capturar clique (pointer-events none sempre). Se o CSS
       não posicionar .hero-stamp, um fallback inline equivalente
       assume sozinho.

   ── Desempenho ──────────────────────────────────────────────
   Geometria cacheada fora do loop (rect só em measure/IO, nunca
   por frame nem por movimento de ponteiro). Classes mudam só na
   troca de passo. DPR com teto (1,75; 1,5 em canvas grande;
   1,25 em aparelho com pouca memória), rAF 60fps (30fps em
   aparelho fraco — a fase de parede mantém o sincronismo),
   pausa fora da viewport e com a aba oculta. Decorativo:
   aria-hidden, pointer-events none no canvas, ouvintes
   passivos. */
(function () {
  'use strict';

  var canvas = null;
  var panel = null;
  try {
    canvas = document.querySelector('canvas.hero-canvas');
    panel = document.querySelector('.router-panel');
  } catch (e) { /* sem DOM do hero: nada a animar */ }
  if (!canvas && !panel) return;

  var ctx = null;
  if (canvas && canvas.getContext) {
    try { ctx = canvas.getContext('2d'); } catch (e) { ctx = null; }
    try {
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.pointerEvents = 'none';
    } catch (e) { /* decorativo: segue sem */ }
  }
  var caption = null;
  var visual = null;
  try {
    caption = document.querySelector('.diagram-caption');
    visual = panel && panel.closest ? panel.closest('.hero-visual') : null;
  } catch (e) { caption = null; visual = null; }

  /* Nós do diagrama na ordem da montagem; setas acendem com o
     passo que elas alimentam (seta i → passo i+1). */
  var boxes = [];
  var arrows = [];
  try {
    if (panel) {
      boxes = Array.prototype.slice.call(
        panel.querySelectorAll('.router-box'));
      arrows = Array.prototype.slice.call(
        panel.querySelectorAll('.router-arrow'));
    }
  } catch (e) { boxes = []; arrows = []; }
  var arrowStep = [1, 2, 5];

  /* Cores exatas do DESIGN.md §2/§5 (papel/grafite/cobalto/sinal). */
  var INK = '#17202B';
  var ACCENT = '#1E40D8';
  var SIGNAL = '#A9340D';
  var SURFACE = '#FFFEFA';

  var motionQuery = null;
  try {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  } catch (e) { motionQuery = null; }

  /* Linha do tempo (segundos), período = loops de CSS (4,4s). */
  var STEP = 0.55;
  var STEPS = Math.max(boxes.length, 1);
  var ASSEMBLY = STEP * STEPS;          /* 3,3s com 6 caixas */
  var STAMP_AT = ASSEMBLY;
  var HOLD_END = STAMP_AT + 0.75;       /* carimbo batido */
  var CYCLE = HOLD_END + 0.35;          /* 4,4s com 6 caixas */

  /* Geometria cacheada (preenchida só em measure()). */
  var width = 0;
  var height = 0;
  var currentDpr = 0;
  var geomSignature = '';
  var nodes = [];
  var stubs = [];
  var route = [];
  var routeLengths = [];
  var routeTotal = 0;
  var drawBottom = 0;
  var canvasRect = null;
  var panelRect = null;
  var scrollAtMeasure = [0, 0];
  var lastMeasureTry = 0;

  var cycleT = 0;
  var phase = '';         /* 'assembly'|'stamped'|'resetting'|'static' */
  var activeStep = -1;
  var doneCount = -1;

  var running = false;
  var rafId = 0;
  var lastDraw = 0;
  /* Otimista de propósito: a cena nasce rodando; o IO só pausa
     com confirmação geométrica de que saiu da tela. */
  var inView = true;
  var drawErrors = 0;
  var weakDevice =
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  var minFrameMs = weakDevice ? 33 : 15;

  /* Ponteiro: alvo bruto (client) + valores suavizados no frame.
     O marcador é projetado sobre a trilha — segue o dedo/mouse
     sem exigir precisão nem sair da faixa desenhada. */
  var pointerClient = null;
  var pointerAlpha = 0;
  var pointerDist = 0;
  var pointerDistInit = false;
  var hoverBox = -1;
  var lastVarX = -1;
  var lastVarY = -1;
  var pointerInside = false;
  var pointerListening = false;
  var pointerIdleTimer = null;

  /* Carimbo "PRONTO" criado pelo JS (decorativo, filho direto). */
  var stamp = null;
  var stampFallback = false;
  function createStamp() {
    if (!panel) return;
    stamp = document.createElement('span');
    stamp.className = 'hero-stamp';
    stamp.setAttribute('aria-hidden', 'true');
    stamp.textContent = 'PRONTO';
    panel.appendChild(stamp);
    var stampPos = '';
    try { stampPos = window.getComputedStyle(stamp).position; } catch (e) {}
    if (stampPos !== 'absolute' && stampPos !== 'fixed') {
      stampFallback = true;
      var panelPos = '';
      try { panelPos = window.getComputedStyle(panel).position; } catch (e) {}
      if (panelPos === 'static') panel.style.position = 'relative';
      stamp.style.cssText =
        'position:absolute;right:14px;bottom:-12px;z-index:5;' +
        'pointer-events:none;padding:6px 12px;border:2px solid ' + SIGNAL + ';' +
        'border-radius:4px;color:' + SIGNAL + ';background:rgba(247,245,239,.92);' +
        'font:700 13px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;' +
        'letter-spacing:.18em;opacity:0;' +
        'transform:rotate(-8deg) scale(1.5);' +
        'transition:opacity .3s ease-out,transform .3s ease-out;';
    }
  }
  try { createStamp(); } catch (e) { stamp = null; }

  function setStamp(on) {
    if (!stamp) return;
    stamp.classList.toggle('stamp-in', on);
    if (stampFallback) {
      stamp.style.opacity = on ? '1' : '0';
      stamp.style.transform = on
        ? 'rotate(-8deg) scale(1)'
        : 'rotate(-8deg) scale(1.5)';
    }
  }

  function clearGeometry() {
    nodes = [];
    stubs = [];
    route = [];
    routeLengths = [];
    routeTotal = 0;
    drawBottom = 0;
  }

  function finishRoute() {
    route = nodes.slice();
    routeLengths = [0];
    routeTotal = 0;
    for (var i = 1; i < route.length; i++) {
      var dx = route[i][0] - route[i - 1][0];
      var dy = route[i][1] - route[i - 1][1];
      routeTotal += Math.sqrt(dx * dx + dy * dy);
      routeLengths.push(routeTotal);
    }
  }

  /* Rota em qualquer faixa disponível — nunca desiste por falta
     de espaço (era o bug: bottomGap real ~12px < mínimo de 28). */
  function buildGeometry(m) {
    clearGeometry();
    var limitY = m.captionTop === null
      ? height
      : Math.min(height, m.captionTop - 6);
    drawBottom = Math.max(Math.min(height, m.pBottom + 10), limitY);

    var rightGap = width - m.pRight;
    var bottomGap = limitY - m.pBottom;
    var panelH = Math.max(m.pBottom - m.pTop, 1);
    var panelW = Math.max(m.pRight - m.pLeft, 1);
    var i, n;

    if (rightGap >= 20 && bottomGap >= 24) {
      /* Faixa em L folgada: coluna direita + faixa inferior. */
      var stripX = Math.min(m.pRight + rightGap / 2, width - 16);
      var stripY = m.pBottom + bottomGap / 2;
      nodes = [
        [stripX, m.pTop + panelH * 0.16],
        [stripX, m.pTop + panelH * 0.48],
        [stripX, m.pTop + panelH * 0.80],
        [stripX, stripY],
        [m.pLeft + panelW * 0.62, stripY],
        [m.pLeft + panelW * 0.24, stripY]
      ];
      for (i = 0; i < 3; i++) {
        n = nodes[i];
        if (n[0] - 9 > m.pRight + 4) {
          stubs.push([[m.pRight + 4, n[1]], [n[0] - 9, n[1]]]);
        }
      }
      for (i = 4; i < 6; i++) {
        n = nodes[i];
        if (n[1] - 9 > m.pBottom + 4) {
          stubs.push([[n[0], m.pBottom + 4], [n[0], n[1] - 9]]);
        }
      }
    } else if (rightGap >= 14) {
      /* Caso real (celular): coluna vertical na faixa direita,
         seis nós ao longo da altura do painel. */
      var colX = Math.max(12, Math.min(m.pRight + rightGap / 2, width - 14));
      var frac = [0.07, 0.24, 0.41, 0.58, 0.75, 0.92];
      for (i = 0; i < frac.length; i++) {
        nodes.push([colX, m.pTop + panelH * frac[i]]);
        if (colX - 9 > m.pRight + 3) {
          stubs.push([[m.pRight + 3, nodes[i][1]], [colX - 9, nodes[i][1]]]);
        }
      }
    } else if (bottomGap >= 14) {
      /* Só faixa inferior: linha horizontal sob o painel. */
      var rowY = Math.min(m.pBottom + bottomGap / 2, height - 14);
      var fracX = [0.08, 0.25, 0.42, 0.59, 0.76, 0.93];
      for (i = 0; i < fracX.length; i++) {
        nodes.push([m.pLeft + panelW * fracX[i], rowY]);
        if (rowY - 9 > m.pBottom + 3) {
          stubs.push([[nodes[i][0], m.pBottom + 3], [nodes[i][0], rowY - 9]]);
        }
      }
    } else {
      /* Sem faixa nenhuma: pulso na própria borda direita do
         canvas — movimento visível mesmo no pior layout. */
      var edgeX = Math.max(10, width - 12);
      var fracE = [0.07, 0.24, 0.41, 0.58, 0.75, 0.92];
      for (i = 0; i < fracE.length; i++) {
        nodes.push([edgeX, m.pTop + panelH * fracE[i]]);
      }
    }
    finishRoute();
  }

  /* Único lugar que lê layout (fora do frame). Falha aqui não
     derruba o loop do DOM — só o desenho espera a próxima medida. */
  function measure() {
    if (!canvas || !ctx) return false;
    try {
      var cRect = canvas.getBoundingClientRect();
      var w = Math.round(cRect.width);
      var h = Math.round(cRect.height);
      if (!w || !h) {
        width = 0; height = 0; currentDpr = 0; geomSignature = '';
        clearGeometry();
        return false;
      }
      var pLeft = 0, pTop = 0, pRight = w * 0.82, pBottom = h * 0.82;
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

      var maxDpr = 1.75;
      if (w * h > 280000) maxDpr = 1.5;
      if (navigator.deviceMemory && navigator.deviceMemory <= 2) {
        maxDpr = Math.min(maxDpr, 1.25);
      }
      var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      var signature = [w, h, dpr,
        Math.round(pLeft), Math.round(pTop),
        Math.round(pRight), Math.round(pBottom),
        captionTop === null ? 'x' : Math.round(captionTop)].join(',');
      if (signature === geomSignature && routeTotal) return true;
      geomSignature = signature;

      if (w !== width || h !== height || dpr !== currentDpr) {
        width = w; height = h; currentDpr = dpr;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      buildGeometry({
        pLeft: pLeft, pTop: pTop, pRight: pRight,
        pBottom: pBottom, captionTop: captionTop
      });
      return routeTotal > 0;
    } catch (e) {
      return false;
    }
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

  /* Distância ao longo da rota do ponto mais perto do ponteiro. */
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

  function smoothstep(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  }

  /* Estado da cena num instante do ciclo (ou quadro final). */
  function sceneState() {
    if (phase === 'static') {
      return { trace: 1, active: -1, done: STEPS, fade: 1 };
    }
    if (cycleT < ASSEMBLY) {
      var step = Math.min(STEPS - 1, Math.floor(cycleT / STEP));
      var local = (cycleT - step * STEP) / STEP;
      var eased = 0.5 - 0.5 * Math.cos(Math.PI * local);
      /* Cabeça parte do nó anterior e chega ao nó do passo no
         fim dele — check de CSS e tinta casam. */
      var from = step / STEPS;
      var to = (step + 1) / STEPS;
      return {
        trace: from + (to - from) * eased,
        active: step,
        done: step,
        fade: 1
      };
    }
    if (cycleT < HOLD_END) {
      return { trace: 1, active: -1, done: STEPS, fade: 1 };
    }
    var resetT = (cycleT - HOLD_END) / (CYCLE - HOLD_END);
    return {
      trace: 1,
      active: -1,
      done: STEPS,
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
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-4.6, 0.3);
    ctx.lineTo(-1.5, 3.6);
    ctx.lineTo(4.9, -3.8);
    ctx.stroke();
    ctx.restore();
  }

  function strokeRoute(uptoDist, style, lineWidth, alpha) {
    if (uptoDist <= 0.5 || alpha <= 0) return;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = style;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(route[0][0], route[0][1]);
    for (var i = 1; i < route.length; i++) {
      if (routeLengths[i] <= uptoDist) {
        ctx.lineTo(route[i][0], route[i][1]);
      } else {
        var p = pointAt(uptoDist);
        ctx.lineTo(p[0], p[1]);
        break;
      }
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  /* Desenho ÓBVIO: trilha-guia grossa com tracejado andando,
     rastro de tinta com brilho por baixo, cabeça com halo
     grande, nós maiores, anéis de batida repetindo no carimbo.
     Só lê o cache — nenhum rect, nenhuma geometria nova. */
  function draw(state, now) {
    if (!ctx || !width || !height || !routeTotal) return;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, Math.max(drawBottom, 1));
    ctx.clip();

    /* Cotovelos ligando painel → nós. */
    if (stubs.length) {
      ctx.strokeStyle = 'rgba(30,64,216,.55)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (var s = 0; s < stubs.length; s++) {
        ctx.moveTo(stubs[s][0][0], stubs[s][0][1]);
        ctx.lineTo(stubs[s][1][0], stubs[s][1][1]);
      }
      ctx.stroke();
    }

    /* Trilha-guia: base sólida tênue + tracejado em movimento
       (anda mesmo durante a pausa do carimbo — nunca parado). */
    strokeRoute(routeTotal, 'rgba(30,64,216,.30)', 3, 1);
    if (phase !== 'static' && ctx.setLineDash) {
      ctx.setLineDash([3, 8]);
      ctx.lineDashOffset = -(now / 28) % 11;
      strokeRoute(routeTotal, 'rgba(30,64,216,.65)', 3, 1);
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    }

    /* Rastro de tinta: brilho largo por baixo + núcleo grosso. */
    var headDist = state.trace * routeTotal;
    strokeRoute(headDist, ACCENT, 13, 0.16 * state.fade);
    strokeRoute(headDist, ACCENT, 6, 0.95 * state.fade);

    /* Nós: pendente = círculo grafite com ponto sinal; ativo =
       anel cobalto grande respirando; feito = fundo papel,
       borda cobalto grossa e check grande. */
    for (var n = 0; n < nodes.length; n++) {
      var nx = nodes[n][0];
      var ny = nodes[n][1];
      var isDone = n < state.done;
      var isActive = n === state.active;
      ctx.beginPath();
      ctx.arc(nx, ny, 7, 0, Math.PI * 2);
      ctx.fillStyle = SURFACE;
      ctx.globalAlpha = isDone || isActive ? 1 : 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(nx, ny, 7, 0, Math.PI * 2);
      ctx.strokeStyle = isActive || isDone ? ACCENT : INK;
      ctx.lineWidth = isActive || isDone ? 3 : 2;
      ctx.stroke();
      if (isDone) {
        var pop = 1;
        if (phase === 'assembly' && n === state.done - 1) {
          var since = cycleT - (n + 1) * STEP;
          pop = 0.55 + 0.45 * smoothstep(since / 0.22);
        }
        drawCheck(nx, ny, pop, state.fade);
      } else if (!isActive) {
        ctx.beginPath();
        ctx.arc(nx, ny, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = SIGNAL;
        ctx.fill();
      }
      if (isActive && phase !== 'static') {
        var breathe = 0.5 + 0.5 * Math.sin(now / 170);
        ctx.beginPath();
        ctx.arc(nx, ny, 11 + 3.5 * breathe, 0, Math.PI * 2);
        ctx.strokeStyle =
          'rgba(30,64,216,' + (0.45 + 0.35 * breathe).toFixed(3) + ')';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }

    /* Cabeça do pulso: halo grande + núcleo sólido + centro
       claro. Durante o carimbo ela fica no nó final pulsando;
       no reset apaga junto do rastro. */
    if (phase !== 'static' && state.fade > 0) {
      var head = pointAt(headDist);
      var pulse = 0.5 + 0.5 * Math.sin(now / 150);
      ctx.globalAlpha = state.fade;
      ctx.beginPath();
      ctx.arc(head[0], head[1], 15 + 4 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(30,64,216,.22)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(head[0], head[1], 9 + 2 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(30,64,216,.38)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(head[0], head[1], 5.5, 0, Math.PI * 2);
      ctx.fillStyle = ACCENT;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(head[0], head[1], 2.2, 0, Math.PI * 2);
      ctx.fillStyle = SURFACE;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    /* Batida do carimbo: anéis laranja expandindo do nó final,
       repetindo enquanto o carimbo está na tela. */
    if (phase === 'stamped') {
      var last = nodes[nodes.length - 1];
      for (var r = 0; r < 2; r++) {
        var ringT = (((cycleT - STAMP_AT) / 0.75) + r * 0.5) % 1;
        ctx.beginPath();
        ctx.arc(last[0], last[1], 9 + 24 * ringT, 0, Math.PI * 2);
        ctx.strokeStyle =
          'rgba(169,52,13,' + (0.7 * (1 - ringT)).toFixed(3) + ')';
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }
    }

    /* Marcador do ponteiro projetado na trilha: halo grande,
       anel e losango sinal — visível sem mirar. */
    if (pointerAlpha > 0.02 && pointerDistInit) {
      var mp = pointAt(pointerDist);
      ctx.globalAlpha = pointerAlpha;
      ctx.beginPath();
      ctx.arc(mp[0], mp[1], 20, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(30,64,216,.20)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(mp[0], mp[1], 13, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(30,64,216,.85)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mp[0], mp[1] - 8);
      ctx.lineTo(mp[0] + 8, mp[1]);
      ctx.lineTo(mp[0], mp[1] + 8);
      ctx.lineTo(mp[0] - 8, mp[1]);
      ctx.closePath();
      ctx.fillStyle = SIGNAL;
      ctx.fill();
      ctx.strokeStyle = SURFACE;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  function reduced() {
    return !!(motionQuery && motionQuery.matches) ||
      !window.requestAnimationFrame;
  }

  /* Fase do ciclo pelo relógio de parede: sincroniza com os
     loops de CSS (que também contam do carregamento) e retoma
     na fase certa após qualquer pausa. */
  function wallPhase(now) {
    return (now / 1000) % CYCLE;
  }

  function updatePointer(dt) {
    var target = pointerClient ? 1 : 0;
    pointerAlpha += (target - pointerAlpha) * Math.min(1, dt * 9);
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
        pointerDist += (goal - pointerDist) * Math.min(1, dt * 14);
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
      var near = Math.min(boxes.length - 1, Math.floor(py * boxes.length));
      if (near !== hoverBox && near >= 0) {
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

  function onPointerAt(clientX, clientY, isTouch) {
    if (reduced()) return;
    if (!pointerClient) pointerClient = [0, 0];
    pointerClient[0] = clientX;
    pointerClient[1] = clientY;
    if (!pointerInside) {
      pointerInside = true;
      if (panel) panel.classList.add('is-pointer');
    }
    /* Toque parado não fica aceso p/ sempre: apaga após 2,5s. */
    window.clearTimeout(pointerIdleTimer);
    pointerIdleTimer = null;
    if (isTouch) {
      pointerIdleTimer = window.setTimeout(clearPointer, 2500);
    }
  }

  function onPointerMove(event) {
    onPointerAt(event.clientX, event.clientY,
      !!(event.pointerType && event.pointerType !== 'mouse'));
  }
  /* Toque dispara pointerleave logo após o pointerup: limpar
     aqui matava o pulso do toque na hora e o timer de 2,5s
     nunca valia. Leave só limpa p/ mouse; toque apaga pelo
     timer de ociosidade (ou pointercancel). */
  function onPointerLeave(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    clearPointer();
  }
  function onTouchMove(event) {
    var t = event.touches && event.touches[0];
    if (t) onPointerAt(t.clientX, t.clientY, true);
  }

  /* Reduced-motion sem custo: ouvintes nem existem nesse modo.
     Sem PointerEvent (navegador velho), toque entra pelo
     caminho touchstart/touchmove. */
  function setPointerListening(next) {
    if (!visual || pointerListening === next) return;
    pointerListening = next;
    var usePointer = !!window.PointerEvent;
    if (next) {
      if (usePointer) {
        visual.addEventListener('pointermove', onPointerMove, { passive: true });
        visual.addEventListener('pointerdown', onPointerMove, { passive: true });
        visual.addEventListener('pointerleave', onPointerLeave, { passive: true });
        visual.addEventListener('pointercancel', clearPointer, { passive: true });
        /* Arrastar p/ rolar cancela o pointer, mas o touchmove
           continua: o pulso segue o dedo durante a rolagem
           (passivo, nunca segura o scroll). */
        visual.addEventListener('touchstart', onTouchMove, { passive: true });
        visual.addEventListener('touchmove', onTouchMove, { passive: true });
      } else {
        visual.addEventListener('touchstart', onTouchMove, { passive: true });
        visual.addEventListener('touchmove', onTouchMove, { passive: true });
        visual.addEventListener('touchend', clearPointer, { passive: true });
        visual.addEventListener('touchcancel', clearPointer, { passive: true });
      }
    } else {
      if (usePointer) {
        visual.removeEventListener('pointermove', onPointerMove);
        visual.removeEventListener('pointerdown', onPointerMove);
        visual.removeEventListener('pointerleave', onPointerLeave);
        visual.removeEventListener('pointercancel', clearPointer);
        visual.removeEventListener('touchstart', onTouchMove);
        visual.removeEventListener('touchmove', onTouchMove);
      } else {
        visual.removeEventListener('touchstart', onTouchMove);
        visual.removeEventListener('touchmove', onTouchMove);
        visual.removeEventListener('touchend', clearPointer);
        visual.removeEventListener('touchcancel', clearPointer);
      }
      clearPointer();
    }
  }

  function frame(now) {
    if (!running) return;
    rafId = window.requestAnimationFrame(frame);
    if (now - lastDraw < minFrameMs) return;
    var dt = lastDraw ? Math.min(now - lastDraw, 100) / 1000 : 0.016;
    lastDraw = now;

    cycleT = wallPhase(now);

    /* Geometria ainda inválida (layout tardio): tenta remediar
       no máximo 2×/s, sem travar o resto da cena. */
    if (ctx && !routeTotal && now - lastMeasureTry > 500) {
      lastMeasureTry = now;
      measure();
    }

    /* Cada módulo isolado: erro num não mata os outros. */
    try { updatePointer(dt); } catch (e) { /* ponteiro é enfeite */ }
    var state = sceneState();
    try { applyDomState(state); } catch (e) { /* classes são realce */ }
    try {
      draw(state, now);
      drawErrors = 0;
    } catch (e) {
      drawErrors++;
      if (drawErrors >= 3) ctx = null; /* DOM segue animando */
    }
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
    window.clearTimeout(refreshTimer);
    refreshTimer = null;
    clearPointer();
    pointerAlpha = 0;
  }

  /* Quadro final estático (reduced-motion): aplicado de imediato,
     sem depender de IO/visibilidade; um desenho só, sem loop. */
  function renderStatic() {
    stop();
    phase = 'static';
    activeStep = -2; /* força applyDomState a reaplicar */
    doneCount = -2;
    try { applyDomState(sceneState()); } catch (e) {}
    try {
      if (measure()) draw(sceneState(), 0);
    } catch (e) { /* painel estático já está completo */ }
  }

  function sync() {
    try { setPointerListening(!reduced()); } catch (e) {}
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
      if (document.hidden) return; /* sync da volta remede */
      measure();
      if (reduced()) {
        renderStatic();
      } else if (running) {
        try { draw(sceneState(), performance.now()); } catch (e) {}
      } else {
        sync();
      }
    }, 120);
  }

  /* ── Inicialização ─────────────────────────────────────────
     Ordem importa: primeiro a cena COMEÇA (sem gate), depois os
     observadores que só pausam/retomam. Se algo aqui falhar com
     o carimbo já criado, remove o carimbo p/ o fallback de CSS
     (::after) voltar — nunca carimbo invisível bloqueando o
     fallback. */
  try {
    sync(); /* reduced → quadro final; senão loop já rodando */

    if ('IntersectionObserver' in window) {
      try {
        var io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              inView = true;
            } else {
              /* Só pausa com confirmação geométrica: IO que
                 reporta "fora" com o hero na tela é ignorado. */
              var r = entries[i].boundingClientRect;
              var reallyOut = !r ||
                r.bottom <= 0 || r.right <= 0 ||
                r.top >= window.innerHeight ||
                r.left >= window.innerWidth;
              if (reallyOut) inView = false;
            }
          }
          sync();
        }, { threshold: 0, rootMargin: '120px' });
        io.observe(visual || panel || canvas);
      } catch (e) { /* sem IO: roda sempre que a aba está visível */ }
    }

    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', sync);
    window.addEventListener('resize', scheduleRefresh, { passive: true });

    if ('ResizeObserver' in window) {
      try {
        var ro = new ResizeObserver(scheduleRefresh);
        if (canvas) ro.observe(canvas);
        if (panel) ro.observe(panel);
        if (caption) ro.observe(caption);
      } catch (e) { /* resize da janela já cobre o essencial */ }
    }
    if (document.fonts && document.fonts.ready &&
        document.fonts.ready.then) {
      document.fonts.ready.then(scheduleRefresh);
    }

    if (motionQuery) {
      var onMotionChange = function () {
        if (!reduced() && phase === 'static') phase = '';
        sync();
      };
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', onMotionChange);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(onMotionChange);
      }
    }
  } catch (e) {
    /* Degrada p/ CSS puro: sem classes presas, sem carimbo
       invisível bloqueando o fallback ::after. */
    try { stop(); } catch (e2) {}
    try {
      if (stamp && stamp.parentNode) stamp.parentNode.removeChild(stamp);
    } catch (e2) {}
    try {
      if (panel) {
        panel.classList.remove('is-assembling', 'is-stamped',
          'is-resetting', 'is-pointer');
      }
      boxes.forEach(function (b) {
        b.classList.remove('node-active', 'node-done', 'node-hover');
      });
      arrows.forEach(function (a) {
        a.classList.remove('node-active', 'node-done');
      });
    } catch (e2) {}
  }
})();
