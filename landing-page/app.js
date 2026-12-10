/* Planta Azul — landing (app.js)
   Vanilla, sem dependências. Melhoria progressiva: sem este
   arquivo a página continua legível e navegável (nav vira lista,
   código selecionável, conteúdo visível, FAQ nativo, painéis de
   instalação Unix/Windows ambos visíveis).
   Hooks: .menu-toggle/#site-nav (+ scrollspy aria-current/.is-active),
   .copy-btn (data-copy ou texto do <code>), [data-reveal] sob html.js-reveal,
   .site-header.is-scrolled, --header-h medido,
   [data-os-toggle]/[data-os-panel] (defensivo: sem a marcação,
   nada acontece).
   Movimento avançado (contrato completo no bloco
   "scroll/reveal avançado" abaixo): títulos .split-ready com
   .word/.line + --i, .is-inview em seções/itens, --draw 0..1 no
   workflow, contadores .is-counting/.is-counted e sublinhado
   .is-drawn. Sem JS ou com reduced-motion: estado final.
   Sem IO (mas com movimento): contadores contam já na carga e
   o resto nasce no estado final — nada espera um observer que
   não existe. Loops contínuos (marquee, hero) pausam fora da
   viewport via WAAPI e retomam na fase do relógio de parede
   (sincronia com o scene.js); voltar-ao-topo nasce do JS após
   2,5 telas; acordeão/FAQ animam pelo CSS (::details-content)
   e, onde ele não existe, por WAAPI aqui. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  if (!root) return;

  /* Só o JS adiciona .js — libera no CSS o botão copiar e o
     painel do menu mobile. Sem JS, nada disso aparece. */
  root.classList.add('js');

  var motionQuery = null;
  var reducedMotion = false;
  try {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = motionQuery.matches;
  } catch (e) { /* matchMedia ausente: assume movimento permitido */ }

  /* Altura real do header (initHeader mede e publica em
     --header-h); o scrollspy usa o mesmo valor como linha de
     ativação, então os dois nunca dessincronizam. */
  var headerH = 64;

  function onReady(fn) {
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  /* Posição de layout no documento (ignora transform de reveal,
     ao contrário de getBoundingClientRect): é o que o scrollspy
     e o workflow cacheiam p/ não ler layout durante o scroll. */
  function layoutTop(el) {
    var top = 0;
    var node = el;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  }

  /* ------------------------------------------------ frame compartilhado
     Um único listener de scroll/resize (passivo) e um único rAF
     p/ header, scrollspy e workflow — antes eram 3 de cada por
     frame de scroll. Fases: layout (reler caches, só quando o
     conteúdo muda de altura: ResizeObserver no body, <details>,
     load/fontes), resize (remedir) e scroll (só escrita guardada
     a partir dos caches, zero leitura de layout). Tarefa sai do
     registro quando não é mais necessária (workflow longe). */
  var frameTasks = [];
  var frameRaf = 0;
  var pendingScroll = false;
  var pendingResize = false;
  var pendingLayout = false;
  var frameHooksReady = false;
  var lastBodyHeight = -1;

  function runFrameTasks() {
    frameRaf = 0;
    var doScroll = pendingScroll;
    var doResize = pendingResize;
    var doLayout = pendingLayout;
    pendingScroll = pendingResize = pendingLayout = false;
    var tasks = frameTasks.slice();
    /* Erro numa tarefa não mata as outras do mesmo frame. */
    function run(kind) {
      tasks.forEach(function (task) {
        if (!task[kind]) return;
        try { task[kind](); } catch (e) { /* tarefa isolada */ }
      });
    }
    if (doLayout) run('layout');
    if (doResize) run('resize');
    if (doScroll) run('scroll');
  }

  function scheduleFrame() {
    if (frameRaf) return;
    if (!window.requestAnimationFrame) { runFrameTasks(); return; }
    frameRaf = window.requestAnimationFrame(runFrameTasks);
  }

  function scheduleLayoutFrame() {
    pendingLayout = true;
    pendingScroll = true; /* caches novos pedem um update */
    scheduleFrame();
  }

  function onWindowScroll() {
    pendingScroll = true;
    scheduleFrame();
  }

  function onWindowResize() {
    pendingResize = true;
    pendingScroll = true;
    scheduleFrame();
  }

  function setupFrameHooks() {
    if (frameHooksReady) return;
    frameHooksReady = true;
    if ('ResizeObserver' in window && doc.body) {
      new ResizeObserver(function (entries) {
        var height = entries[0] && entries[0].contentRect
          ? entries[0].contentRect.height : 0;
        /* Só altura nova invalida os caches; sem mudança, nada
           de reler layout (e sem risco de loop do observer). */
        if (Math.abs(height - lastBodyHeight) < 0.5) return;
        lastBodyHeight = height;
        scheduleLayoutFrame();
      }).observe(doc.body);
    }
    /* FAQ <details> abrindo/fechando desloca as seções abaixo. */
    doc.addEventListener('toggle', scheduleLayoutFrame, true);
    if (doc.readyState !== 'complete') {
      window.addEventListener('load', scheduleLayoutFrame, { once: true });
    }
    if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
      doc.fonts.ready.then(scheduleLayoutFrame);
    }
  }

  function addFrameTask(task) {
    frameTasks.push(task);
    if (frameTasks.length === 1) {
      window.addEventListener('scroll', onWindowScroll, { passive: true });
      window.addEventListener('resize', onWindowResize, { passive: true });
    }
    setupFrameHooks();
    return function removeFrameTask() {
      var index = frameTasks.indexOf(task);
      if (index !== -1) frameTasks.splice(index, 1);
      if (!frameTasks.length) {
        window.removeEventListener('scroll', onWindowScroll);
        window.removeEventListener('resize', onWindowResize);
      }
    };
  }

  /* Foco programático sem pular a página: quem decide o scroll
     é a navegação (âncora), não a devolução de foco. */
  function focusEl(el) {
    if (!el || !el.focus) return;
    try { el.focus({ preventScroll: true }); }
    catch (e) { el.focus(); }
  }

  function targetFromHash(hash) {
    if (!hash || hash.charAt(0) !== '#' || hash.length < 2) return null;
    var id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) { /* id literal */ }
    return doc.getElementById(id);
  }

  /* ---------------------------------------------------- menu mobile
     aria-expanded + aria-label ("Abrir menu"/"Fechar menu"), fecha
     com Esc, ao clicar num link, ao clicar fora e ao cruzar para
     largura de desktop. O painel não é modal: o foco NÃO fica
     preso (Tab segue p/ marca/CTA/conteúdo e o menu fecha quando o
     foco sai do header), mas nunca é largado no <body> ao fechar:
     Esc/fora devolvem ao toggle, link devolve ao destino da
     âncora, resize p/ desktop (toggle some) devolve ao 1º link. */
  function initMenu() {
    var toggle = doc.querySelector('.menu-toggle');
    var panel = doc.getElementById('site-nav');
    if (!toggle || !panel) return;

    var open = false;

    function focusables() {
      return qsa('a[href]', panel).filter(function (el) {
        return el.offsetParent !== null || el === doc.activeElement;
      });
    }

    function setOpen(next, focusTarget) {
      if (open !== next) {
        open = next;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        panel.classList.toggle('is-open', open);
      }
      if (!open && focusTarget) focusEl(focusTarget);
    }

    toggle.addEventListener('click', function () {
      setOpen(!open, open ? toggle : null);
      /* Safari não foca botão em clique de mouse: sem isto o
         foco ficaria no body com o menu aberto/fechado. */
      if (doc.activeElement === doc.body) focusEl(toggle);
    });

    panel.addEventListener('click', function (event) {
      if (!open) return;
      /* Ctrl/Cmd/Shift/clique do meio: abre em outra guia,
         o menu desta página fica como está. */
      if (event.metaKey || event.ctrlKey || event.shiftKey ||
          event.altKey || event.button > 0) return;
      var link = event.target.closest
        ? event.target.closest('a[href]') : null;
      if (!link) return;

      var href = link.getAttribute('href');
      var target = targetFromHash(href);
      if (target) {
        /* Destino focável p/ o Tab continuar da seção, não do
           topo. Foco síncrono com preventScroll: a rolagem
           (suave) da âncora acontece no comportamento padrão. */
        if (!target.hasAttribute('tabindex') &&
            !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) {
          target.setAttribute('tabindex', '-1');
        }
        setOpen(false, target);
      } else if (href && href.charAt(0) === '#') {
        /* Âncora sem destino nesta página: volta ao toggle. */
        setOpen(false, toggle);
      } else {
        /* Outra página/externo: a navegação assume o foco. */
        setOpen(false, null);
      }
    });

    doc.addEventListener('click', function (event) {
      if (!open) return;
      if (panel.contains(event.target) || toggle.contains(event.target)) return;
      /* Clicou num focável: o foco já é dele, não rouba.
         Clicou no vazio (foco caiu no body): devolve ao toggle. */
      setOpen(false, doc.activeElement === doc.body ? toggle : null);
    });

    doc.addEventListener('keydown', function (event) {
      if (!open) return;
      if (event.key === 'Escape' || event.key === 'Esc') {
        setOpen(false, toggle);
        return;
      }
    });

    /* Disclosure não-modal: se o Tab leva o foco p/ fora do header
       (marca, toggle, painel e CTA ficam dentro), o menu fecha sem
       roubar o foco de onde ele pousou. */
    var header = doc.querySelector('.site-header');
    doc.addEventListener('focusin', function (event) {
      if (!open || !header) return;
      if (!header.contains(event.target)) setOpen(false, null);
    });

    /* Cruzar o breakpoint com foco num elemento que vai sumir
       (toggle no desktop, links no mobile fechado) largaria o
       foco no body — move para o equivalente visível. Foco
       dentro do painel ao ir p/ desktop fica: lá ele é visível. */
    function onBreakpoint(isDesktop) {
      if (isDesktop) {
        var firstLink = focusables()[0] || null;
        if (open) {
          setOpen(false, doc.activeElement === toggle ? firstLink : null);
        } else if (doc.activeElement === toggle && firstLink) {
          focusEl(firstLink);
        }
      } else if (!open && panel.contains(doc.activeElement)) {
        focusEl(toggle);
      }
    }

    var desktopQuery = null;
    try { desktopQuery = window.matchMedia('(min-width: 1024px)'); }
    catch (e) { /* sem matchMedia: cai no resize abaixo */ }

    if (desktopQuery) {
      var onChange = function () { onBreakpoint(desktopQuery.matches); };
      if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', onChange);
      } else if (desktopQuery.addListener) {
        desktopQuery.addListener(onChange);
      }
    } else {
      var wasDesktop = window.innerWidth >= 1024;
      var resizeTimer = null;
      window.addEventListener('resize', function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          var isDesktop = window.innerWidth >= 1024;
          if (isDesktop !== wasDesktop) {
            wasDesktop = isDesktop;
            onBreakpoint(isDesktop);
          }
        }, 150);
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------- scrollspy
     aria-current="location" no link da seção que cruzou a linha
     logo abaixo do header (altura medida, não offset fixo).
     Antes da 1ª seção: nenhum. No fim da página: a última,
     mesmo que curta demais p/ cruzar a linha. Só gerencia os
     links de âncora do nav principal — aria-current="page"
     (página atual, ex.: Privacidade) nunca é tocado. */
  function initScrollspy() {
    var panel = doc.getElementById('site-nav');
    if (!panel) return;

    /* UM item ativo, sempre: se dois links apontam p/ a mesma
       âncora, só o primeiro é gerenciado (o duplicado nunca
       acende junto) e qualquer .is-active/aria-current=
       "location" prévio fora do conjunto é limpo na largada. */
    var entries = [];
    qsa('a[href^="#"]', panel).forEach(function (link) {
      if (link.getAttribute('aria-current') === 'page') return;
      var section = targetFromHash(link.getAttribute('href'));
      var duplicate = entries.some(function (e) {
        return e.section === section;
      });
      if (!section || duplicate) {
        link.classList.remove('is-active');
        if (link.getAttribute('aria-current') === 'location') {
          link.removeAttribute('aria-current');
        }
        return;
      }
      entries.push({ links: [link], section: section, top: 0 });
    });
    if (!entries.length) return;

    var current = null;
    /* Caches de layout: relidos só em resize/mudança de altura
       do conteúdo (frame compartilhado), nunca no scroll —
       antes eram um getBoundingClientRect por seção + o
       scrollHeight a cada frame de rolagem. */
    var docHeight = 0;
    var viewportH = 0;

    function refreshOffsets() {
      entries.forEach(function (e) { e.top = layoutTop(e.section); });
      docHeight = doc.documentElement.scrollHeight;
      viewportH = window.innerHeight || 0;
    }

    /* Além do aria-current, espelha em classes p/ o CSS desenhar
       o sublinhado do link (.is-active) e realçar a seção
       (.is-current) sem depender de seletor de atributo. Só a
       entrada que sai e a que entra são tocadas. */
    function applyCurrent(entry, active) {
      if (!entry) return;
      entry.section.classList.toggle('is-current', active);
      entry.links.forEach(function (link) {
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function setCurrent(entry) {
      if (current === entry) return;
      applyCurrent(current, false);
      applyCurrent(entry, true);
      current = entry;
    }

    function update() {
      var scrollY = window.scrollY || 0;
      var line = scrollY + headerH + 24;
      /* Pela posição no documento, não pela ordem do nav:
         vale a seção mais funda que já cruzou a linha; no fim
         da página, a mais funda de todas (mesmo curta). */
      var found = null;
      var deepest = null;
      entries.forEach(function (e) {
        if (!deepest || e.top > deepest.top) deepest = e;
        if (e.top <= line && (!found || e.top > found.top)) found = e;
      });
      if (viewportH + scrollY >= docHeight - 2) found = deepest;
      setCurrent(found);
    }

    refreshOffsets();
    addFrameTask({
      scroll: update,
      resize: refreshOffsets,
      layout: refreshOffsets
    });
    window.addEventListener('hashchange', function () {
      pendingScroll = true;
      scheduleFrame();
    });
    update();
  }

  /* ---------------------------------------------------- botão copiar
     Contrato: data-copy quando existe; sem ele, o texto do
     <code> do mesmo .code-block (botões Windows/prosa não
     duplicam o comando num atributo). navigator.clipboard
     com fallback execCommand; feedback visual "Copiado" por ~1,5s no botão e
     anúncio numa região de status sr-only separada (aria-live
     no próprio botão anunciaria a troca de rótulo de forma
     inconsistente entre leitores de tela). */
  function fallbackCopy(text, btn) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.setAttribute('aria-hidden', 'true');
    area.tabIndex = -1;
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
    doc.body.removeChild(area);
    /* select() roubou o foco p/ o textarea removido: devolve
       ao botão, nunca ao body. */
    focusEl(btn);
    return ok;
  }

  function initCopy() {
    var buttons = qsa('.copy-btn');
    if (!buttons.length) return;

    var status = doc.createElement('p');
    status.className = 'visually-hidden copy-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    doc.body.appendChild(status);

    var statusTimer = null;
    function announce(message) {
      /* Limpa e repõe: copiar duas vezes seguidas reanuncia
         mesmo com o texto idêntico. */
      window.clearTimeout(statusTimer);
      status.textContent = '';
      statusTimer = window.setTimeout(function () {
        status.textContent = message;
      }, 40);
    }

    buttons.forEach(function (btn) {
      var label = btn.querySelector('.copy-label');
      var original = label ? label.textContent.trim() : 'Copiar';
      btn.removeAttribute('aria-live');

      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        if (!text) {
          var block = btn.closest ? btn.closest('.code-block') : null;
          var code = block ? block.querySelector('code') : null;
          text = code ? code.textContent.trim() : '';
        }

        function feedback(ok) {
          window.clearTimeout(btn._copyTimer);
          btn.classList.remove('is-copying');
          btn.classList.toggle('is-copied', ok);
          btn.classList.toggle('is-failed', !ok);
          if (label) label.textContent = ok ? 'Copiado' : 'Falhou — copie à mão';
          announce(ok
            ? 'Copiado para a área de transferência.'
            : 'Não foi possível copiar automaticamente. ' +
              'Selecione o código e copie manualmente.');
          /* ~1,5s de confirmação visível (texto + cor + check),
             depois volta ao rótulo original. */
          btn._copyTimer = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            btn.classList.remove('is-failed');
            if (label) label.textContent = original;
          }, 1500);
        }

        /* Resposta imediata ao toque, antes de a promessa do
           clipboard resolver (permissão lenta não deixa o botão
           mudo): .is-copying acende o fundo já no clique. */
        window.clearTimeout(btn._copyTimer);
        btn.classList.remove('is-copied');
        btn.classList.remove('is-failed');
        btn.classList.add('is-copying');

        if (!text) { feedback(false); return; }

        var clipboardPromise = null;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            clipboardPromise = navigator.clipboard.writeText(text);
          }
        } catch (e) { clipboardPromise = null; }
        if (clipboardPromise && clipboardPromise.then) {
          clipboardPromise.then(
            function () { feedback(true); },
            function () { feedback(fallbackCopy(text, btn)); }
          );
        } else {
          feedback(fallbackCopy(text, btn));
        }
      });
    });
  }

  /* --------------------------------------- toggle Unix/Windows
     Defensivo: a marcação pode vir como botões
     [data-os-toggle="unix|windows"], como um contêiner
     [data-os-toggle] com botões [data-os] dentro, ou como
     abas role="tab"; painéis [data-os-panel="unix|windows"]
     (vários por sistema, um por passo). Sem marcação completa
     e coerente, não mexe em nada — sem JS (ou sem toggle)
     ambos os painéis ficam visíveis. */
  function osKey(value) {
    if (!value) return '';
    value = String(value).toLowerCase();
    if (value.indexOf('win') !== -1 ||
        value.indexOf('powershell') !== -1) return 'windows';
    if (value.indexOf('unix') !== -1 || value.indexOf('linux') !== -1 ||
        value.indexOf('mac') !== -1 || value.indexOf('bash') !== -1 ||
        value.indexOf('zsh') !== -1) return 'unix';
    return value.replace(/[^a-z0-9_-]/g, '');
  }

  function initOsToggle() {
    var toggleEls = qsa('[data-os-toggle]');
    var panelEls = qsa('[data-os-panel]');
    if (!toggleEls.length || !panelEls.length) return;

    var controls = [];
    toggleEls.forEach(function (el) {
      var value = el.getAttribute('data-os-toggle');
      if (value && value !== 'true') {
        controls.push({ el: el, key: osKey(value) });
        return;
      }
      var inner = qsa('[data-os], button, [role="tab"], input[type="radio"]', el);
      if (inner.length) {
        if (!el.getAttribute('role') && !el.getAttribute('aria-label')) {
          el.setAttribute('role', 'group');
          el.setAttribute('aria-label', 'Sistema operacional');
        }
        inner.forEach(function (control) {
          controls.push({
            el: control,
            key: osKey(control.getAttribute('data-os') ||
                       control.getAttribute('data-os-toggle') ||
                       control.getAttribute('data-value') ||
                       control.value)
          });
        });
      } else {
        controls.push({
          el: el,
          key: osKey(el.getAttribute('data-os') || el.value)
        });
      }
    });

    var panels = panelEls.map(function (el) {
      var value = el.getAttribute('data-os-panel');
      return {
        el: el,
        key: osKey(value && value !== 'true'
          ? value : el.getAttribute('data-os'))
      };
    }).filter(function (p) { return p.key; });

    var panelKeys = {};
    panels.forEach(function (p) { panelKeys[p.key] = true; });
    controls = controls.filter(function (c, i) {
      return c.key && panelKeys[c.key] &&
        controls.findIndex(function (other) {
          return other.el === c.el;
        }) === i;
    });

    /* Precisa dar p/ ir e voltar: 2+ sistemas dos dois lados,
       senão deixa tudo visível como está. */
    var controlKeys = {};
    controls.forEach(function (c) { controlKeys[c.key] = true; });
    if (Object.keys(panelKeys).length < 2 ||
        Object.keys(controlKeys).length < 2) return;

    var isTabs = controls.some(function (c) {
      return c.el.getAttribute('role') === 'tab';
    });
    if (isTabs) {
      panels.forEach(function (p, i) {
        if (!p.el.id) p.el.id = 'os-panel-' + p.key + '-' + (i + 1);
        if (!p.el.getAttribute('role')) {
          p.el.setAttribute('role', 'tabpanel');
        }
      });
      controls.forEach(function (c) {
        var ids = panels.filter(function (p) {
          return p.key === c.key;
        }).map(function (p) { return p.el.id; });
        if (ids.length) c.el.setAttribute('aria-controls', ids.join(' '));
      });
    }

    var STORAGE_KEY = 'planta-azul:os';

    function storedOs() {
      try {
        var value = window.localStorage.getItem(STORAGE_KEY);
        return value && panelKeys[value] ? value : null;
      } catch (e) { return null; } /* storage bloqueado: sem persistência */
    }

    var currentOsKey = null;

    function apply(key, persist) {
      if (persist) {
        try { window.localStorage.setItem(STORAGE_KEY, key); }
        catch (e) { /* idem: a troca vale só nesta visita */ }
      }
      /* Troca feita pela pessoa (clique/tecla, persist=true) com
         sistema diferente: os painéis que entram ganham
         .is-os-entering e sobem com fade (CSS 22.27) — a troca
         deixa de ser corte seco. Na carga inicial e em
         reduced-motion, nada anima. */
      var animatePanels = !!persist && !reducedMotion &&
        currentOsKey !== null && currentOsKey !== key;
      currentOsKey = key;
      var active = doc.activeElement;
      var focusWasHidden = panels.some(function (p) {
        return p.key !== key && active && p.el.contains(active);
      });

      panels.forEach(function (p) {
        var show = p.key === key;
        p.el.hidden = !show;
        /* Inline além do hidden: classe do painel com display
           próprio no CSS não pode ressuscitar o painel oculto. */
        p.el.style.display = show ? '' : 'none';
        if (show) p.el.removeAttribute('aria-hidden');
        else p.el.setAttribute('aria-hidden', 'true');
        if (!show) {
          p.el.classList.remove('is-os-entering');
        } else if (animatePanels) {
          /* Reinicia a animação mesmo em troca rápida de volta. */
          p.el.classList.remove('is-os-entering');
          void p.el.offsetWidth;
          p.el.classList.add('is-os-entering');
          window.clearTimeout(p.el._osEnterTimer);
          p.el._osEnterTimer = window.setTimeout(function () {
            p.el.classList.remove('is-os-entering');
          }, 450);
        }
      });

      var selected = null;
      controls.forEach(function (c) {
        var isSelected = c.key === key;
        if (isSelected && !selected) selected = c;
        c.el.classList.toggle('is-active', isSelected);
        if (c.el.getAttribute('role') === 'tab') {
          c.el.setAttribute('aria-selected', isSelected ? 'true' : 'false');
          c.el.tabIndex = isSelected ? 0 : -1;
        } else if (c.el.type === 'radio') {
          c.el.checked = isSelected;
        } else {
          c.el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        }
      });

      root.setAttribute('data-os', key);
      if (focusWasHidden && selected) focusEl(selected.el);
    }

    /* Inicial: escolha salva do visitante vence; senão seleção já
       marcada na marcação (o HTML não pré-marca); senão o sistema
       do visitante; senão o primeiro painel. A detecção inicial
       não é salva — só a escolha explícita no toggle persiste. */
    var initial = storedOs();
    controls.forEach(function (c) {
      if (initial) return;
      if (c.el.getAttribute('aria-selected') === 'true' ||
          c.el.getAttribute('aria-pressed') === 'true' ||
          c.el.checked || c.el.classList.contains('is-active')) {
        initial = c.key;
      }
    });
    if (!initial) {
      var platform = ((navigator.userAgentData &&
                       navigator.userAgentData.platform) ||
                      navigator.platform || navigator.userAgent || '')
        .toLowerCase();
      initial = platform.indexOf('win') !== -1 ? 'windows' : 'unix';
      if (!panelKeys[initial]) initial = panels[0].key;
    }
    apply(initial);

    controls.forEach(function (c, index) {
      c.el.addEventListener('click', function () { apply(c.key, true); });
      if (c.el.getAttribute('role') !== 'tab') return;
      c.el.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          next = controls[(index + 1) % controls.length];
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          next = controls[(index - 1 + controls.length) % controls.length];
        } else if (event.key === 'Home') {
          next = controls[0];
        } else if (event.key === 'End') {
          next = controls[controls.length - 1];
        }
        if (!next) return;
        event.preventDefault();
        apply(next.key, true);
        focusEl(next.el);
      });
    });
  }

  /* ================= scroll/reveal avançado =================
     Identidade "prancheta de engenharia": título sobe palavra a
     palavra com desfoque, a linha tracejada do workflow se
     desenha no scroll, números contam uma vez e o sublinhado
     SVG é traçado. Só transform/opacity (filter:blur apenas nas
     palavras do título), IntersectionObserver, sem scroll-jacking.

     CONTRATO P/ O CSS (agente de CSS consome daqui):
     - Gate único: html.js-reveal só existe com JS + IO +
       movimento permitido. Fora dele (sem JS, sem IO,
       prefers-reduced-motion) nada fica escondido esperando:
       palavras visíveis, --draw valendo 1, sublinhado traçado.
       Contador é a exceção deliberada: sem IO ele CONTA na
       carga (não fica parado); com reduced-motion vai direto
       ao valor final. O CSS deve esconder SÓ sob html.js-reveal
       e usar var(--draw, 1) como padrão.
     - Título: .hero-title/.section-title/.cta-title/
       [data-split-title] ganham .split-ready (+ data-split=
       "words"|"lines") e .is-inview uma vez. Unidades .word
       (criadas aqui se não existirem; .word/.line prontas no
       HTML são respeitadas) carregam --i sequencial (0,1,2…).
       CSS: html.js-reveal .split-ready:not(.is-inview) .word
       {transform:translateY(.55em);filter:blur(6px)} — conteúdo
       nasce visível, só transform/blur animam: opacity:0
       esperando scroll quebra quando a rolagem (ex.: smooth
       programático) nunca visita o item (medido: 6037/11809px).
       e .split-ready.is-inview .word no estado final, com
       transition-delay:calc(min(var(--i,0),10)*45ms).
       .word precisa display:inline-block p/ transformar; NÃO
       usar overflow:hidden (corta acento/cedilha). Sem
       will-change em massa (celular fraco).
     - Seções (main section/.section/.hero/.facts/.cta-section/
       [data-section]) e itens [data-reveal] ganham .is-inview
       uma vez; item também ganha .is-visible (compat). No item,
       --i é o índice do LOTE que entrou junto (teto 4), não a
       posição na lista: CSS usa
       transition-delay:calc(min(var(--i,0),4)*55ms) e o JS não
       põe mais transitionDelay inline. [data-stagger] > * vira
       [data-reveal] automaticamente.
     - Workflow: --draw (número 0..1, 3 casas) é publicado em
       #como-funciona .steps (ou [data-draw-progress]) E na
       seção ancestral. CSS desenha a tracejada consumindo
       var(--draw,1) (ex.: máscara/escala/clip do ::before).
       Classes: .is-drawing (0<draw<1), .is-draw-complete
       (draw=1) no trilho; cada .step ganha .is-passed quando a
       linha passa do meio dele e --step-i ordinal (0..n-1).
       Reversível ao rolar p/ cima; reduced-motion/sem IO: 1.
     - Contador: todo .fact-number anima as partes numéricas
       do texto (3.2.0, 12, 129/129, 57 — separadores e formato
       final exatos, restaurados do HTML ao terminar);
       [data-count]/[data-counter] é o opt-in p/ qualquer
       outro número real do texto. Conta uma vez, ~1,2–1,6s,
       quando entra na tela ou já na carga se estiver visível;
       sem IO conta na carga mesmo abaixo da dobra. NUNCA é
       pré-armado em 0 abaixo da dobra: até disparar mostra o
       valor real do HTML, então trigger que falha deixa o
       número certo parado, nunca um 0 errado. Classes
       .is-counting/.is-counted e --count-progress 0..1 p/ o
       CSS (ex.: sublinhado cobalto em scaleX). Recomenda-se
       font-variant-numeric:tabular-nums p/ não tremer largura.
     - Sublinhado: [data-underline]/.underline-draw/
       .draw-underline/.title-accent svg ganham .is-drawn (no
       elemento e no <svg> interno) quando o título/seção entra;
       paths ganham pathLength="1" se não tiverem. CSS:
       stroke-dasharray:1; stroke-dashoffset:1 sob js-reveal e
       0 em .is-drawn, com transition-delay:
       var(--underline-delay,0ms) (publicado no título conforme
       o nº de palavras). Sem js-reveal: dashoffset 0.
     - Uma vez revelado, NUNCA esconde de novo: nenhum caminho
       remove .is-inview/.is-visible/.is-drawn ao sair da tela.
       Salto rápido de scroll (IO só amostra posições) não pula
       conteúdo: varredura por posição cacheada revela também o
       que já passou da viewport, em títulos/seções/itens.
     - Scrollspy: link a.is-active + seção .is-current.
     - .is-instant (foco caiu dentro): CSS deve zerar
       transition/animation dele e dos descendentes. */

  function markInview(el) {
    if (el) el.classList.add('is-inview');
  }

  function markVisible(el) {
    if (!el) return;
    el.classList.add('is-visible');
    el.classList.add('is-inview');
  }

  function canAnimateMotion() {
    return !reducedMotion && ('IntersectionObserver' in window);
  }

  function dedupeEls(list) {
    return list.filter(function (el, i) {
      return el && list.indexOf(el) === i;
    });
  }

  /* --- título: quebra em .word preservando <em> e afins.
     Acessibilidade: o título ganha aria-label com o texto
     original e os filhos de topo viram aria-hidden, então o
     leitor de tela ouve a frase inteira, não palavra solta.
     Título com link/botão/focável ou SVG com texto: não quebra
     (cai no reveal comum, sem quebrar nada). */
  function splitTitleWords(title) {
    var existing = qsa('.word, .line', title);
    if (existing.length) {
      existing.forEach(function (unit, i) {
        if (!unit.style.getPropertyValue('--i')) {
          unit.style.setProperty('--i', String(i));
        }
      });
      title.classList.add('split-ready');
      title.setAttribute('data-split',
        title.querySelector('.line') ? 'lines' : 'words');
      return existing.length;
    }
    if (title.querySelector(
          'a, button, input, select, textarea, [tabindex]')) return 0;
    var label = title.textContent.replace(/\s+/g, ' ').trim();
    if (!label) return 0;

    var index = 0;
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          if (!/\S/.test(child.nodeValue)) return;
          var frag = doc.createDocumentFragment();
          child.nodeValue.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(doc.createTextNode(part));
              return;
            }
            var span = doc.createElement('span');
            span.className = 'word';
            span.style.setProperty('--i', String(index));
            index += 1;
            span.textContent = part;
            frag.appendChild(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 &&
                   !/^(svg|script|style)$/i.test(child.tagName)) {
          walk(child);
        }
      });
    }
    walk(title);
    if (!index) return 0;

    if (!title.getAttribute('aria-label')) {
      title.setAttribute('aria-label', label);
    }
    Array.prototype.slice.call(title.children).forEach(function (child) {
      if (!child.hasAttribute('aria-hidden')) {
        child.setAttribute('aria-hidden', 'true');
      }
    });
    title.classList.add('split-ready');
    title.setAttribute('data-split', 'words');
    return index;
  }

  /* --- sublinhado desenhado (.is-drawn) */
  var UNDERLINE_SELECTOR =
    '[data-underline], .underline-draw, .draw-underline, ' +
    '.title-accent svg, svg[data-draw]';

  function drawUnderline(el) {
    if (!el) return;
    var svgs = /^svg$/i.test(el.tagName) ? [el] : qsa('svg', el);
    svgs.forEach(function (svg) {
      qsa('path, line, polyline', svg).forEach(function (shape) {
        if (!shape.hasAttribute('pathLength')) {
          shape.setAttribute('pathLength', '1');
        }
      });
      svg.classList.add('is-drawn');
    });
    el.classList.add('is-drawn');
  }

  function drawUnderlinesIn(scope) {
    if (!scope || !scope.querySelectorAll) return;
    qsa(UNDERLINE_SELECTOR, scope).forEach(drawUnderline);
  }

  /* --- contadores: só o número que já está no HTML */
  function parseCounter(el) {
    if (el.querySelector('a, button, input, select, textarea')) return null;
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    if (!text || text.length > 40) return null;
    /* .fact-number e opt-in explícito animam qualquer formato
       numérico do texto (3.2.0, 129/129, 57); os demais só
       número puro/fração ou os fatos legados com sufixo —
       prosa com número solto não vira contador por acidente. */
    var explicit = el.hasAttribute('data-count') ||
      el.hasAttribute('data-counter') ||
      (el.classList && el.classList.contains('fact-number'));
    if (!explicit &&
        !/^(\d+(\/\d+)?|12(\s+módulos)?|60(\s+arquivos)?|0(\s+órfãos)?)$/i
          .test(text)) {
      return null;
    }
    var tokens = [];
    var re = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;
    var match;
    while ((match = re.exec(text)) !== null) {
      var raw = match[0];
      var decimals = raw.indexOf(',') === -1
        ? 0 : raw.split(',')[1].length;
      tokens.push({
        raw: raw,
        index: match.index,
        value: parseFloat(raw.replace(/\./g, '').replace(',', '.')),
        decimals: decimals,
        grouped: raw.indexOf('.') !== -1
      });
      /* 3+ números só em fato/opt-in (versão 3.2.0 conta as
         partes); fora disso é data/versão em prosa, não conta. */
      if (tokens.length > (explicit ? 4 : 2)) return null;
    }
    if (!tokens.length) return null;
    return {
      el: el, original: text, tokens: tokens,
      started: false, done: false,
      duration: 0, elapsed: 0, lastText: null
    };
  }

  function formatCounterToken(token, value) {
    var fixed = value.toFixed(token.decimals);
    var parts = fixed.split('.');
    var intPart = parts[0];
    if (token.grouped) {
      intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    if (!token.grouped && token.raw.length > 1 &&
        token.raw.charAt(0) === '0') {
      while (intPart.length < token.raw.length) intPart = '0' + intPart;
    }
    return token.decimals ? intPart + ',' + parts[1] : intPart;
  }

  function renderCounter(state, progress) {
    var out = '';
    var last = 0;
    state.tokens.forEach(function (token) {
      out += state.original.slice(last, token.index) +
        formatCounterToken(token, token.value * progress);
      last = token.index + token.raw.length;
    });
    out += state.original.slice(last);
    /* Valor pequeno repete o mesmo inteiro por vários frames:
       não reescreve o texto (só --count-progress avança). */
    if (out !== state.lastText) {
      state.lastText = out;
      state.el.textContent = out;
    }
    state.el.style.setProperty('--count-progress',
      progress.toFixed(3));
  }

  /* Um único ticker p/ todos os contadores. rAF quando existe;
     sem rAF, setTimeout de ~16ms — contador nunca depende de
     uma API só. O tempo avança por delta com teto de 100ms:
     aba oculta pausa e, na volta, continua de onde parou.
     Watchdog por contador: se o ticker travar com a aba
     visível, crava o valor final exato em vez de deixar um
     número intermediário (ou 0) parado na tela. */
  var counterQueue = [];
  var counterRaf = 0;
  var counterTimer = 0;
  var counterLast = 0;

  function nowMs() {
    return (window.performance && performance.now)
      ? performance.now() : Date.now();
  }

  function scheduleCounterFrame() {
    if (counterRaf || counterTimer) return;
    if (window.requestAnimationFrame) {
      counterRaf = window.requestAnimationFrame(counterFrame);
    } else {
      counterTimer = window.setTimeout(function () {
        counterTimer = 0;
        counterFrame(nowMs());
      }, 16);
    }
  }

  function removeCounter(state) {
    var index = counterQueue.indexOf(state);
    if (index !== -1) counterQueue.splice(index, 1);
    if (!counterQueue.length) {
      if (counterRaf && window.cancelAnimationFrame) {
        window.cancelAnimationFrame(counterRaf);
      }
      if (counterTimer) window.clearTimeout(counterTimer);
      counterRaf = 0;
      counterTimer = 0;
      counterLast = 0;
    }
  }

  function counterFrame(now) {
    counterRaf = 0;
    var dt = counterLast ? Math.min(now - counterLast, 100) : 0;
    counterLast = now;
    counterQueue.slice().forEach(function (state) {
      if (state.done) return;
      try {
        state.elapsed += dt;
        var p = Math.min(state.elapsed / state.duration, 1);
        /* easeOutQuad: sai rápido do 0, intermediários bem
           perceptíveis no meio, pousa suave no valor exato. */
        renderCounter(state, 1 - Math.pow(1 - p, 2));
        if (p >= 1) finalizeCounter(state);
      } catch (e) { finalizeCounter(state); }
    });
    if (counterQueue.length) scheduleCounterFrame();
    else counterLast = 0;
  }

  function finalizeCounter(state) {
    if (state.done) return;
    state.done = true;
    state.started = true;
    if (state.watchdog) {
      window.clearTimeout(state.watchdog);
      state.watchdog = null;
    }
    if (state.delayTimer) {
      window.clearTimeout(state.delayTimer);
      state.delayTimer = null;
    }
    removeCounter(state);
    state.lastText = state.original;
    state.el.textContent = state.original;
    state.el.style.setProperty('--count-progress', '1');
    state.el.classList.remove('is-counting');
    state.el.classList.add('is-counted');
  }

  function armCounterWatchdog(state) {
    window.clearTimeout(state.watchdog);
    state.watchdog = window.setTimeout(function () {
      state.watchdog = null;
      if (state.done) return;
      /* Oculta: o ticker está pausado de propósito; espera a
         volta em vez de finalizar sem ninguém ver. */
      if (doc.hidden) { armCounterWatchdog(state); return; }
      finalizeCounter(state);
    }, state.duration + 900);
  }

  /* delayMs só p/ fato já visível na carga: sincroniza com a
     entrada rise-in da faixa (CSS atrasa 720–960ms) p/ a
     contagem acontecer com o número já na tela, não durante
     o fade. Nesse caso o 0 é armado já (a faixa nasce
     transparente no rise-in, sem flash do valor final). */
  function startCounter(state, delayMs) {
    if (state.started || state.done) return;
    if (reducedMotion) { finalizeCounter(state); return; }
    state.started = true;
    var maxValue = 0;
    state.tokens.forEach(function (token) {
      if (token.value > maxValue) maxValue = token.value;
    });
    /* 0 órfãos: já está no destino, nada a contar. */
    if (maxValue <= 0) { finalizeCounter(state); return; }
    state.duration = maxValue >= 100 ? 1600 :
      maxValue >= 20 ? 1400 : 1200;
    state.elapsed = 0;
    state.el.classList.add('is-counting');
    renderCounter(state, 0);
    function begin() {
      state.delayTimer = null;
      if (state.done) return;
      counterQueue.push(state);
      counterLast = 0;
      armCounterWatchdog(state);
      scheduleCounterFrame();
    }
    if (delayMs > 0) {
      state.delayTimer = window.setTimeout(begin, delayMs);
      /* Watchdog cobre também o atraso: timer que nunca
         dispara não deixa o 0 armado parado. */
      state.watchdog = window.setTimeout(function () {
        state.watchdog = null;
        if (!state.done && !doc.hidden) finalizeCounter(state);
        else if (!state.done) armCounterWatchdog(state);
      }, delayMs + state.duration + 900);
    } else {
      begin();
    }
  }

  /* --- workflow: --draw conforme o scroll (sem sequestrar) */
  function initWorkflowDraw(canAnimate) {
    var track = doc.querySelector('[data-draw-progress]') ||
      doc.querySelector('#como-funciona .steps') ||
      doc.querySelector('.steps') ||
      doc.getElementById('como-funciona');
    if (!track) return function () {};
    var section = track.closest ? track.closest('section') : null;
    var targets = dedupeEls([track, section]);
    var steps = qsa('.step', section || track);
    steps.forEach(function (step, i) {
      step.style.setProperty('--step-i', String(i));
    });

    var current = -1;
    var drawPhase = '';
    var passedCount = -1;
    function setDraw(value, force) {
      value = Math.max(0, Math.min(1, value));
      if (!force && Math.abs(value - current) < 0.001) return;
      current = value;
      var text = value.toFixed(3);
      targets.forEach(function (el) {
        el.style.setProperty('--draw', text);
      });
      /* Classes só na troca de fase/contagem, não por frame. */
      var phase = value >= 1 ? 'complete' : value > 0 ? 'drawing' : '';
      if (phase !== drawPhase) {
        drawPhase = phase;
        track.classList.toggle('is-drawing', phase === 'drawing');
        track.classList.toggle('is-draw-complete', phase === 'complete');
      }
      var passed = steps.length
        ? Math.min(steps.length, Math.floor(value * steps.length + 0.5))
        : 0;
      if (passed !== passedCount) {
        passedCount = passed;
        steps.forEach(function (step, i) {
          step.classList.toggle('is-passed', i < passed);
        });
      }
    }

    if (!canAnimate) {
      setDraw(1, true);
      return function () {};
    }

    /* Geometria cacheada (topo/altura de layout + viewport):
       o scroll só faz aritmética com scrollY, sem
       getBoundingClientRect por frame. Cache relido em
       resize/mudança de altura e ao cruzar o gate abaixo. */
    var trackTop = 0;
    var trackHeight = 0;
    var viewportH = 1;
    function refreshCache() {
      trackTop = layoutTop(track);
      trackHeight = track.offsetHeight || 0;
      viewportH = window.innerHeight || 1;
    }

    function compute() {
      var rectTop = trackTop - (window.scrollY || 0);
      /* Começa com o topo do trilho a 90% da viewport e fecha
         com a base a 55%: no desktop a tracejada horizontal se
         desenha da esquerda p/ direita; no celular, acompanha
         a descida pelos passos. */
      var span = trackHeight + viewportH * 0.35;
      setDraw(span > 0 ? (viewportH * 0.9 - rectTop) / span : 1);
    }

    var listening = false;
    var removeTask = null;
    var frameTask = {
      scroll: compute,
      resize: refreshCache,
      layout: refreshCache
    };
    function setListening(next) {
      if (listening === next) return;
      listening = next;
      if (next) {
        removeTask = addFrameTask(frameTask);
      } else if (removeTask) {
        removeTask();
        removeTask = null;
      }
    }

    /* Só participa do frame de scroll perto do workflow
       (margem generosa p/ já estar desenhando ao entrar);
       longe, um cálculo final crava 0 ou 1 e a tarefa sai. */
    var gate = null;
    try {
      gate = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          setListening(entry.isIntersecting);
          refreshCache();
          compute();
        });
      }, { rootMargin: '70% 0px 70% 0px', threshold: 0 });
      refreshCache();
      gate.observe(track);
      compute();
    } catch (e) {
      /* IO quebrado: linha completa, nunca meio-desenhada. */
      setListening(false);
      setDraw(1, true);
      return function () {};
    }

    return function finalizeWorkflow() {
      if (gate) gate.disconnect();
      setListening(false);
      setDraw(1, true);
    };
  }

  /* --- orquestra títulos, seções, sublinhados e contadores */
  function initAdvancedMotion() {
    var canAnimate = canAnimateMotion();
    if (canAnimate) root.classList.add('js-reveal');

    qsa('[data-stagger]').forEach(function (group) {
      Array.prototype.slice.call(group.children).forEach(function (child) {
        if (!child.hasAttribute('data-reveal')) {
          child.setAttribute('data-reveal', '');
        }
      });
    });

    var titles = dedupeEls(qsa(
      '.hero-title, .section-title, .cta-title, [data-split-title]'));
    var sections = dedupeEls(qsa(
      'main section, .section, .hero, .facts, .cta-section, ' +
      '[data-section]'));
    var underlines = dedupeEls(qsa(UNDERLINE_SELECTOR)).filter(
      function (el) {
        /* Dentro de título: desenha junto com ele. */
        return !titles.some(function (title) {
          return title.contains(el);
        });
      });
    var counters = dedupeEls(qsa(
      '.fact-number, [data-count], [data-counter], ' +
      '.counter-number, .stat-number'))
      .map(parseCounter)
      .filter(function (state) { return !!state; });

    var observers = [];
    var finalized = false;
    var removeSweepTask = null;
    function stopSweep() {
      if (removeSweepTask) { removeSweepTask(); removeSweepTask = null; }
    }
    var finalizeWorkflow = function () {};

    function markTitle(title) {
      markVisible(title);
      drawUnderlinesIn(title);
    }

    function finalizeAll(finalizeCounters) {
      if (finalized) return;
      finalized = true;
      stopSweep();
      /* Gate fora: CSS volta ao estado natural final mesmo se
         alguma classe .is-* tiver ficado para trás. */
      root.classList.remove('js-reveal');
      observers.forEach(function (observer) {
        try { observer.disconnect(); } catch (e) { /* já fora */ }
      });
      sections.forEach(markInview);
      titles.forEach(markTitle);
      underlines.forEach(drawUnderline);
      if (finalizeCounters !== false) counters.forEach(finalizeCounter);
      try { finalizeWorkflow(); } catch (e) { /* estado final já cravado */ }
    }

    function prepareCounter(state) {
      state.el._counterState = state;
      if (!state.el.getAttribute('aria-label')) {
        state.el.setAttribute('aria-label', state.original);
      }
    }

    /* Fato visível na carga espera a entrada rise-in da faixa
       (delays de 720–960ms no CSS) p/ contar já na tela. */
    function factLoadDelay(state, index) {
      var inFacts = state.el.closest
        ? state.el.closest('.facts') : null;
      return inFacts ? Math.min(550 + index * 90, 900) : 0;
    }

    /* Sem IO utilizável: tudo no estado final, mas contador
       CONTA na carga (visível ou não) em vez de ficar parado. */
    function startCountersWithoutObserver() {
      var rects = counters.map(function (state) {
        try { return state.el.getBoundingClientRect(); }
        catch (e) { return null; }
      });
      counters.forEach(function (state, index) {
        prepareCounter(state);
        var rect = rects[index];
        if (rect && rect.bottom < 0) {
          finalizeCounter(state); /* já passou: sem replay */
        } else if (rect && rect.top < (window.innerHeight || 0) * 0.94) {
          startCounter(state, factLoadDelay(state, index));
        } else {
          startCounter(state);
        }
      });
      if (motionQuery && motionQuery.addEventListener) {
        motionQuery.addEventListener('change', function () {
          if (!motionQuery.matches) return;
          reducedMotion = true;
          counters.forEach(finalizeCounter);
        });
      }
    }

    if (!canAnimate) {
      try { finalizeWorkflow = initWorkflowDraw(false); }
      catch (e) { finalizeWorkflow = function () {}; }
      if (reducedMotion) {
        /* Direto ao valor final, sem loop nem contagem. */
        finalizeAll();
      } else {
        finalizeAll(false);
        startCountersWithoutObserver();
      }
      return;
    }

    titles.forEach(function (title) {
      var units = 0;
      try { units = splitTitleWords(title); }
      catch (e) { units = 0; /* título inteiro visível, sem split */ }
      if (units) {
        /* Título quebrado não usa mais o reveal de bloco:
           quem anima é a palavra, via .is-inview do título. */
        title.removeAttribute('data-reveal');
        title.style.setProperty('--underline-delay',
          String(Math.min(units, 10) * 45 + 180) + 'ms');
      }
    });

    var sectionObserver;
    var titleObserver;
    var counterObserver;
    try {
    sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionObserver.unobserve(entry.target);
        markInview(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

    titleObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        titleObserver.unobserve(entry.target);
        if (entry.target._motionKind === 'underline') {
          drawUnderline(entry.target);
        } else {
          markTitle(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });

    counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        if (entry.target._counterState) {
          startCounter(entry.target._counterState);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 20% 0px' });

    observers = [sectionObserver, titleObserver, counterObserver];
    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
    titles.forEach(function (title) {
      title._motionKind = 'title';
      titleObserver.observe(title);
    });
    underlines.forEach(function (el) {
      el._motionKind = 'underline';
      titleObserver.observe(el);
    });
    } catch (e) {
      /* IO existe mas quebra ao construir/observar: mesmo
         caminho de "sem IO" — nada escondido, contador conta. */
      try { finalizeWorkflow = initWorkflowDraw(false); }
      catch (err) { finalizeWorkflow = function () {}; }
      finalizeAll(false);
      startCountersWithoutObserver();
      return;
    }

    /* Leituras todas antes das escritas: intercalar rect com
       classe/texto forçaria um reflow por contador. */
    var counterRects = counters.map(function (state) {
      return state.el.getBoundingClientRect();
    });
    counters.forEach(function (state, index) {
      var rect = counterRects[index];
      prepareCounter(state);
      if (rect.bottom < 0) {
        /* Já passou (scroll restaurado/âncora): valor final,
           sem replay. */
        finalizeCounter(state);
      } else if (rect.top < (window.innerHeight || 0) * 0.94) {
        /* Visível (ou quase) na carga: conta já, sincronizado
           com a entrada da faixa de fatos. */
        startCounter(state, factLoadDelay(state, index));
      } else {
        /* Abaixo da dobra: NÃO pré-arma em 0. O texto continua
           o valor real do HTML até o IO/varredura disparar;
           se nenhum disparar, fica o número certo, nunca 0. */
        counterObserver.observe(state.el);
      }
    });

    try { finalizeWorkflow = initWorkflowDraw(true); }
    catch (e) { finalizeWorkflow = function () {}; }

    /* Varredura do que já passou: o IO só enxerga o elemento
       nas posições amostradas — salto direto ao fim (ou rolagem
       rápida) pulava seções/títulos/sublinhados/contadores, que
       ficavam escondidos ao voltar ao topo. Posições de layout
       cacheadas (relidas só em resize/mudança de altura); no
       scroll, só aritmética: topo acima da linha de 94% da
       viewport = entrou ou já passou = estado final, uma vez,
       sem nunca remover a classe depois. A tarefa sai do frame
       quando não resta pendente. */
    var sweepCache = [];
    function refreshSweepCache() {
      sweepCache = [];
      sections.forEach(function (el) {
        if (!el.classList.contains('is-inview')) {
          sweepCache.push({ el: el, kind: 'section', top: layoutTop(el) });
        }
      });
      titles.forEach(function (el) {
        if (!el.classList.contains('is-inview')) {
          sweepCache.push({ el: el, kind: 'title', top: layoutTop(el) });
        }
      });
      underlines.forEach(function (el) {
        if (!el.classList.contains('is-drawn')) {
          sweepCache.push({ el: el, kind: 'underline', top: layoutTop(el) });
        }
      });
      counters.forEach(function (state) {
        if (!state.started && !state.done) {
          sweepCache.push({
            el: state.el, kind: 'counter', state: state,
            top: layoutTop(state.el), height: state.el.offsetHeight || 0
          });
        }
      });
    }
    function sweepPassed() {
      if (finalized) return;
      var scrollY = window.scrollY || 0;
      var line = scrollY + (window.innerHeight || 0) * 0.94;
      var due = sweepCache.filter(function (entry) {
        return entry.top < line;
      });
      due.forEach(function (entry) {
        if (entry.kind === 'section') {
          sectionObserver.unobserve(entry.el);
          markInview(entry.el);
        } else if (entry.kind === 'title') {
          titleObserver.unobserve(entry.el);
          markTitle(entry.el);
        } else if (entry.kind === 'underline') {
          titleObserver.unobserve(entry.el);
          drawUnderline(entry.el);
        } else {
          counterObserver.unobserve(entry.el);
          /* Já passou inteiro: valor final, sem replay da contagem */
          if (entry.top + entry.height <= scrollY) {
            finalizeCounter(entry.state);
          } else {
            startCounter(entry.state);
          }
        }
      });
      if (due.length) refreshSweepCache();
      if (!sweepCache.length) stopSweep();
    }
    removeSweepTask = addFrameTask({
      scroll: sweepPassed,
      resize: refreshSweepCache,
      layout: refreshSweepCache
    });
    refreshSweepCache();
    sweepPassed();

    /* Foco dentro de título/seção ainda ocultos: estado final
       imediato, Tab nunca cai em conteúdo invisível. */
    doc.addEventListener('focusin', function (event) {
      var target = event.target;
      if (!target.closest) return;
      var section = target.closest('section');
      if (section) markInview(section);
      var title = target.closest('.split-ready');
      if (title && !title.classList.contains('is-inview')) {
        title.classList.add('is-instant');
        markTitle(title);
        window.clearTimeout(title._instantTimer);
        title._instantTimer = window.setTimeout(function () {
          title._instantTimer = null;
          title.classList.remove('is-instant');
        }, 80);
      }
      var underline = target.closest(
        '[data-underline], .underline-draw, .draw-underline');
      if (underline) drawUnderline(underline);
    });

    /* Rede de segurança se algum IO não disparar: a varredura
       cobre em vista E já passado (sem exigir bottom > 0). */
    window.setTimeout(function () {
      if (finalized) return;
      refreshSweepCache();
      sweepPassed();
    }, 1600);

    /* Reduziu o movimento no meio da sessão: crava tudo no
       estado final (o initReveal também revela os itens). */
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', function () {
        if (motionQuery.matches) {
          reducedMotion = true;
          finalizeAll();
        }
      });
    }
  }

  /* ------------------------------------------------- reveal on scroll
     Só esconde (via html.js-reveal no CSS) se houver
     IntersectionObserver E movimento permitido. Sem JS, sem IO ou
     com prefers-reduced-motion: tudo visível desde o início.
     Uma vez só por elemento. Linhas de módulo entram no mesmo
     reveal (passos e princípios já vêm com data-reveal no HTML);
     o stagger vai em --i (índice do lote que entra junto, teto
     4) p/ o CSS aplicar o atraso — rolar devagar não atrasa
     item nenhum. Item ganha .is-visible + .is-inview juntos.
     Foco dentro de um item ainda oculto revela na hora, sem
     transição: Tab nunca cai em conteúdo invisível. */
  function initReveal() {
    qsa('.module-row').forEach(function (row) {
      var already = row.closest && row.closest('[data-reveal]');
      if (!already) row.setAttribute('data-reveal', '');
    });

    var items = qsa('[data-reveal]');
    if (!items.length) return;

    function showAll() {
      items.forEach(function (el) {
        el.style.transitionDelay = '';
        el.style.setProperty('--i', '0');
        markVisible(el);
      });
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    root.classList.add('js-reveal');

    var observer;
    try {
      observer = new IntersectionObserver(function (entries) {
        var batch = entries.filter(function (entry) {
          return entry.isIntersecting;
        });
        batch.forEach(function (entry, index) {
          var el = entry.target;
          observer.unobserve(el);
          if (el.classList.contains('is-visible')) return;
          /* --i antes da classe: o CSS lê o atraso já no
             primeiro frame da transição. */
          el.style.setProperty('--i', String(Math.min(index, 4)));
          markVisible(el);
        });
      }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
      items.forEach(function (el) { observer.observe(el); });
    } catch (e) {
      /* IO quebrado: gate fora e tudo visível, sem esperar. */
      root.classList.remove('js-reveal');
      showAll();
      return;
    }

    /* Varredura do que já passou (mesmo motivo do bloco
       avançado): salto ao fim não pode deixar item deslocado
       ao voltar (visível ele já nasce; ver CSS seção 20). Topo cacheado acima da linha de
       92% da viewport revela uma vez e nunca mais esconde —
       nenhum caminho remove .is-visible/.is-inview. Item que
       já passou inteiro entra sem atraso de stagger. */
    var revealCache = [];
    var removeRevealSweep = null;
    function stopRevealSweep() {
      if (removeRevealSweep) {
        removeRevealSweep();
        removeRevealSweep = null;
      }
    }
    function refreshRevealCache() {
      revealCache = items.filter(function (el) {
        return !el.classList.contains('is-visible');
      }).map(function (el) {
        return { el: el, top: layoutTop(el), height: el.offsetHeight || 0 };
      });
    }
    function sweepReveal() {
      var scrollY = window.scrollY || 0;
      var line = scrollY + (window.innerHeight || 0) * 0.92;
      var due = revealCache.filter(function (entry) {
        return entry.top < line;
      });
      due.forEach(function (entry, index) {
        observer.unobserve(entry.el);
        if (entry.el.classList.contains('is-visible')) return;
        entry.el.style.setProperty('--i', String(
          entry.top + entry.height <= scrollY
            ? 0 : Math.min(index, 4)));
        markVisible(entry.el);
      });
      if (due.length) refreshRevealCache();
      if (!revealCache.length) stopRevealSweep();
    }
    removeRevealSweep = addFrameTask({
      scroll: sweepReveal,
      resize: refreshRevealCache,
      layout: refreshRevealCache
    });
    refreshRevealCache();
    sweepReveal();

    doc.addEventListener('focusin', function (event) {
      var node = event.target;
      while (node && node !== doc) {
        if (node.hasAttribute && node.hasAttribute('data-reveal') &&
            !node.classList.contains('is-visible')) {
          observer.unobserve(node);
          node.style.transitionDelay = '';
          node.style.setProperty('--i', '0');
          node.style.transition = 'none';
          markVisible(node);
          (function (el) {
            if (window.requestAnimationFrame) {
              window.requestAnimationFrame(function () {
                el.style.transition = '';
              });
            } else {
              window.setTimeout(function () {
                el.style.transition = '';
              }, 16);
            }
          })(node);
        }
        node = node.parentElement;
      }
    });

    /* Rede de segurança: em vista ou já passado aparece mesmo
       se o IO não disparar. */
    window.setTimeout(function () {
      refreshRevealCache();
      sweepReveal();
    }, 1200);

    /* Reduziu o movimento no meio da sessão: revela tudo e
       desliga o mecanismo, sem esperar recarregar. */
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', function () {
        if (!motionQuery.matches) return;
        reducedMotion = true;
        stopRevealSweep();
        observer.disconnect();
        root.classList.remove('js-reveal');
        showAll();
      });
    }
  }

  /* --------------------------------- header: sombra + altura real
     Publica a altura medida em --header-h (o CSS usa p/
     scroll-padding/offsets): quando o header quebra de linha
     no desktop estreito, os offsets acompanham em vez de
     esconder o título da seção sob o header. */
  function initHeader() {
    var header = doc.querySelector('.site-header');
    if (!header) return;
    var inner = header.querySelector('.header-inner') || header;
    var scrolled = null;

    function measure() {
      /* Remove antes de medir: .header-inner tem
         min-height:var(--header-h), e medir com o valor antigo
         publicado viraria catraca (nunca encolhe de volta).
         Remover/medir/republicar é síncrono, sem paint no meio. */
      root.style.removeProperty('--header-h');
      var height = Math.round(inner.getBoundingClientRect().height);
      if (height > 0) {
        headerH = height;
        root.style.setProperty('--header-h', String(height) + 'px');
      }
    }

    function update() {
      var next = (window.scrollY || 0) > 8;
      if (next === scrolled) return;
      scrolled = next;
      header.classList.toggle('is-scrolled', next);
    }

    /* Scroll/resize pelo frame compartilhado (um rAF p/ tudo);
       measure só no resize, nunca no scroll. */
    addFrameTask({ scroll: update, resize: measure });

    /* Fontes tardias podem quebrar a linha do header depois
       do primeiro paint: remede quando assentarem. */
    if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
      doc.fonts.ready.then(measure);
    }
    if (doc.readyState !== 'complete') {
      window.addEventListener('load', measure, { once: true });
    }

    measure();
    update();
  }

  /* --------------------------------- pausa de loops fora da tela
     Economia sem dessincronizar: marquee e loops do hero
     (checks/setas/carimbo/pauta/sublinhado) pausam quando o
     contêiner sai da viewport e retomam ao voltar. A pausa é
     por WAAPI (animation.pause()/play()), que alcança também
     os pseudo-elementos (::after dos checks, ::before da
     pauta) que style inline não alcança. Na retomada do hero,
     o currentTime volta p/ o relógio de parede — mesma fase
     do canvas do scene.js, que nunca pausa o relógio, só o
     desenho. Sem getAnimations, nada pausa (loop de CSS é
     transform/opacity no compositor: barato) — nunca quebra.
     Marquee também pausa com hover/toque segurado: o atributo
     inert do HTML matava o :hover do CSS (elemento inert não
     é hit-testável) e dentro não há nada focável, então o JS
     tira o inert e mantém o aria-hidden decorativo. */
  function infiniteAnimationsIn(container) {
    if (!doc.getAnimations) return [];
    return doc.getAnimations().filter(function (anim) {
      var effect = anim.effect;
      if (!effect || !effect.target) return false;
      var timing = effect.getTiming ? effect.getTiming() : null;
      if (!timing || timing.iterations !== Infinity) return false;
      return container.contains(effect.target);
    });
  }

  function initLoopPause() {
    if (!doc.getAnimations || !('IntersectionObserver' in window)) return;

    var zones = [];
    var marquee = doc.querySelector('.marquee');
    if (marquee) zones.push({ el: marquee, resync: false, reasons: {} });
    var hero = doc.querySelector('.hero');
    if (hero) zones.push({ el: hero, resync: true, reasons: {} });
    if (!zones.length) return;

    function apply(zone) {
      var paused = Object.keys(zone.reasons).length > 0;
      zone.el.classList.toggle('is-loop-paused', paused);
      infiniteAnimationsIn(zone.el).forEach(function (anim) {
        try {
          if (paused) {
            anim.pause();
          } else {
            /* Hero: volta p/ a fase do relógio de parede antes
               de soltar, senão check de CSS e nó do canvas
               contam ciclos diferentes p/ sempre. */
            if (zone.resync) anim.currentTime = nowMs();
            anim.play();
          }
        } catch (e) { /* animação solta: loop segue pelo CSS */ }
      });
    }
    function setReason(zone, reason, on) {
      var had = !!zone.reasons[reason];
      if (on === had) return;
      if (on) zone.reasons[reason] = true;
      else delete zone.reasons[reason];
      apply(zone);
    }

    zones.forEach(function (zone) {
      try {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            setReason(zone, 'offscreen', !entry.isIntersecting);
          });
        }, { threshold: 0, rootMargin: '80px 0px 80px 0px' })
          .observe(zone.el);
      } catch (e) { /* sem IO utilizável: loop roda, sem pausa */ }
    });

    if (marquee) {
      var zone = zones[0].el === marquee ? zones[0] : null;
      if (zone) {
        marquee.removeAttribute('inert');
        marquee.style.userSelect = 'none';
        marquee.style.webkitUserSelect = 'none';
        marquee.addEventListener('pointerenter', function () {
          setReason(zone, 'hover', true);
        });
        marquee.addEventListener('pointerleave', function () {
          setReason(zone, 'hover', false);
          setReason(zone, 'hold', false);
        });
        /* Toque segurado p/ ler a faixa; soltar retoma. */
        marquee.addEventListener('pointerdown', function () {
          setReason(zone, 'hold', true);
        }, { passive: true });
        marquee.addEventListener('pointerup', function () {
          setReason(zone, 'hold', false);
        }, { passive: true });
        marquee.addEventListener('pointercancel', function () {
          setReason(zone, 'hold', false);
        }, { passive: true });
      }
    }
  }

  /* --------------------------------------- voltar ao topo
     Aparece depois de 2,5 telas de rolagem, some perto do
     topo. Se o HTML já traz .back-to-top (âncora #topo, visual
     do CSS), o JS só assume o mostrar/esconder — determinístico
     em qualquer navegador, sem depender de animation-timeline
     (que o CSS usa como realce sem JS) — e o clique/foco. Sem
     marcação, cria o botão (sem JS, sem botão morto). Escondido
     = visibility hidden: fora do Tab e do clique. Focado, não
     some embaixo do dedo/tecla; ao clicar, rola suave (seco em
     reduced-motion) e o foco vai p/ o <main>, nunca p/ o body. */
  function initBackToTop() {
    if (!doc.body) return;
    var btn = doc.querySelector('.back-to-top');
    if (!btn) {
      btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'back-to-top';
      btn.setAttribute('aria-label', 'Voltar ao topo');
      btn.title = 'Voltar ao topo';
      btn.innerHTML =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2.2" stroke-linecap="round" ' +
        'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
        '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
      btn.style.cssText =
        'position:fixed;right:max(16px,env(safe-area-inset-right));' +
        'bottom:max(16px,env(safe-area-inset-bottom));z-index:90;' +
        'width:48px;height:48px;padding:0;display:grid;place-items:center;' +
        'border:2px solid #17202B;border-radius:10px;background:#1E40D8;' +
        'color:#FFFEFA;cursor:pointer;' +
        'box-shadow:0 10px 24px -8px rgba(23,32,43,.45)';
      doc.body.appendChild(btn);
    }
    /* A animação scroll-driven do CSS cede p/ o limiar do JS:
       animation inline 'none' + opacity/visibility inline
       vencem a folha sem tocar no visual (fundo/borda/forma). */
    btn.style.animation = 'none';
    btn.style.opacity = '0';
    btn.style.visibility = 'hidden';
    btn.style.transform = 'translateY(12px)';
    btn.style.pointerEvents = 'none';

    var visible = false;
    function apply(next) {
      if (next === visible) return;
      visible = next;
      btn.classList.toggle('is-visible', visible);
      btn.style.opacity = visible ? '1' : '0';
      btn.style.transform = visible ? 'none' : 'translateY(12px)';
      btn.style.visibility = visible ? 'visible' : 'hidden';
      btn.style.pointerEvents = visible ? 'auto' : 'none';
      btn.style.transition = reducedMotion ? 'none' :
        'opacity 240ms ease-out,transform 240ms ease-out' +
        (visible ? '' : ',visibility 0s linear 240ms');
    }
    function update() {
      var threshold = (window.innerHeight || 0) * 2.5;
      apply((window.scrollY || 0) > threshold ||
        doc.activeElement === btn);
    }
    addFrameTask({ scroll: update, resize: update });
    btn.addEventListener('blur', update);
    btn.addEventListener('click', function (event) {
      event.preventDefault(); /* âncora #topo: quem rola é o JS */
      try {
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? 'auto' : 'smooth'
        });
      } catch (e) { window.scrollTo(0, 0); }
      var main = doc.getElementById('conteudo') ||
        doc.querySelector('main');
      if (main) {
        if (!main.hasAttribute('tabindex')) {
          main.setAttribute('tabindex', '-1');
        }
        focusEl(main);
      }
    });
    update();
  }

  /* --------------------------- acordeão/FAQ: altura animada
     Onde ::details-content existe (Chromium), o CSS já anima
     abrir E fechar em 280ms — o JS não encosta. Onde não
     existe, o nativo é corte seco: aqui o clique no summary
     anima a altura do painel por WAAPI (280ms, mesmo gesto),
     com o estado [open] nativo mandando no fim. Reduced-
     motion, sem WAAPI ou qualquer erro: comportamento nativo
     imediato. Clique rápido no meio da animação cancela e
     crava o destino — nunca fica meio-aberto. */
  function initDetailsAnimation() {
    var supportsDetailsContent = false;
    try {
      supportsDetailsContent = !!(window.CSS && CSS.supports &&
        CSS.supports('selector(::details-content)'));
    } catch (e) { supportsDetailsContent = false; }
    if (supportsDetailsContent) return;

    qsa('details.accordion, details.faq-item').forEach(function (details) {
      var summary = details.querySelector('summary');
      var panel = details.querySelector(
        '.accordion-panel, .faq-answer');
      if (!summary || !panel || !panel.animate) return;
      var animating = false;

      summary.addEventListener('click', function (event) {
        if (reducedMotion) return; /* nativo seco, estado claro */
        event.preventDefault();
        if (animating) {
          /* Segundo clique: crava o destino da animação em
             curso em vez de enfileirar outra. */
          if (panel.getAnimations) {
            panel.getAnimations().forEach(function (a) {
              try { a.finish(); } catch (e) { a.cancel(); }
            });
          }
          return;
        }
        var opening = !details.open;
        animating = true;
        panel.style.overflow = 'hidden';
        function done() {
          animating = false;
          panel.style.overflow = '';
          panel.style.height = '';
          if (!opening) details.open = false;
          scheduleLayoutFrame();
        }
        try {
          if (opening) details.open = true;
          var full = panel.scrollHeight;
          var anim = panel.animate([
            { height: opening ? '0px' : full + 'px',
              opacity: opening ? '0' : '1' },
            { height: opening ? full + 'px' : '0px',
              opacity: opening ? '1' : '0' }
          ], { duration: 280, easing: 'cubic-bezier(.22,.61,.36,1)' });
          anim.onfinish = done;
          anim.oncancel = done;
        } catch (e) {
          animating = false;
          panel.style.overflow = '';
          details.open = opening; /* fallback nativo */
        }
      });
    });
  }

  onReady(function () {
    /* Cada módulo isolado: erro num não mata menu, copiar,
       toggle Unix/Windows nem os contadores. Acordeão/FAQ são
       <details> nativos: o JS só anima a altura onde o CSS
       não alcança; sem ele, resposta imediata ao toque. */
    function safe(fn) {
      try { fn(); } catch (e) { /* módulo isolado */ }
    }
    safe(initHeader);
    safe(initMenu);
    safe(initScrollspy);
    safe(initCopy);
    safe(initOsToggle);
    safe(initLoopPause);
    safe(initBackToTop);
    safe(initDetailsAnimation);
    /* Avançado antes do reveal: quebra os títulos (tirando o
       data-reveal deles) e dispara/observa os contadores. */
    safe(initAdvancedMotion);
    safe(initReveal);
  });
})();
