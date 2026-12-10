/* Engineering Creative AI — landing (app.js)
   Vanilla, sem dependências. Melhoria progressiva: sem este
   arquivo a página continua legível e navegável (nav vira lista,
   código selecionável, conteúdo visível, FAQ nativo, painéis de
   instalação Unix/Windows ambos visíveis).
   Hooks: .menu-toggle/#site-nav (+ scrollspy aria-current),
   .copy-btn (data-copy ou texto do <code>), [data-reveal] sob html.js-reveal,
   .site-header.is-scrolled, --header-h medido,
   [data-os-toggle]/[data-os-panel] (defensivo: sem a marcação,
   nada acontece). */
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

    var entries = [];
    qsa('a[href^="#"]', panel).forEach(function (link) {
      if (link.getAttribute('aria-current') === 'page') return;
      var section = targetFromHash(link.getAttribute('href'));
      if (section) entries.push({ link: link, section: section });
    });
    if (!entries.length) return;

    var current = null;
    var ticking = false;

    function setCurrent(entry) {
      if (current === entry) return;
      entries.forEach(function (e) {
        if (e !== entry) e.link.removeAttribute('aria-current');
      });
      if (entry) entry.link.setAttribute('aria-current', 'location');
      current = entry;
    }

    function update() {
      ticking = false;
      var line = headerH + 24;
      var found = null;
      entries.forEach(function (e) {
        if (e.section.getBoundingClientRect().top <= line) found = e;
      });
      if (window.innerHeight + window.scrollY >=
          doc.documentElement.scrollHeight - 2) {
        found = entries[entries.length - 1];
      }
      setCurrent(found);
    }

    function request() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    window.addEventListener('hashchange', request);
    update();
  }

  /* ---------------------------------------------------- botão copiar
     Contrato: data-copy quando existe; sem ele, o texto do
     <code> do mesmo .code-block (botões Windows/prosa não
     duplicam o comando num atributo). navigator.clipboard
     com fallback execCommand; feedback visual "Copiado" por 2s no botão e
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
          btn.classList.toggle('is-copied', ok);
          if (label) label.textContent = ok ? 'Copiado' : 'Falhou — copie à mão';
          announce(ok
            ? 'Copiado para a área de transferência.'
            : 'Não foi possível copiar automaticamente. ' +
              'Selecione o código e copie manualmente.');
          btn._copyTimer = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            if (label) label.textContent = original;
          }, 2000);
        }

        if (!text) { feedback(false); return; }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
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

    var STORAGE_KEY = 'engineering-creative-ai:os';

    function storedOs() {
      try {
        var value = window.localStorage.getItem(STORAGE_KEY);
        return value && panelKeys[value] ? value : null;
      } catch (e) { return null; } /* storage bloqueado: sem persistência */
    }

    function apply(key, persist) {
      if (persist) {
        try { window.localStorage.setItem(STORAGE_KEY, key); }
        catch (e) { /* idem: a troca vale só nesta visita */ }
      }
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

  /* ------------------------------------------------- reveal on scroll
     Só esconde (via html.js-reveal no CSS) se houver
     IntersectionObserver E movimento permitido. Sem JS, sem IO ou
     com prefers-reduced-motion: tudo visível desde o início.
     Uma vez só por elemento. Linhas de módulo entram no mesmo
     reveal (passos e princípios já vêm com data-reveal no HTML);
     o stagger é por lote que entra junto — 60ms entre vizinhos,
     teto de 180ms — então rolar devagar não atrasa item nenhum.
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
        el.classList.add('is-visible');
      });
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    root.classList.add('js-reveal');

    var observer = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (entry) {
        return entry.isIntersecting;
      });
      batch.forEach(function (entry, index) {
        var el = entry.target;
        observer.unobserve(el);
        if (el.classList.contains('is-visible')) return;
        var delay = Math.min(index, 3) * 60;
        if (delay > 0) {
          el.style.transitionDelay = String(delay) + 'ms';
          window.setTimeout(function () {
            el.style.transitionDelay = '';
          }, 900);
        }
        el.classList.add('is-visible');
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { observer.observe(el); });

    doc.addEventListener('focusin', function (event) {
      var node = event.target;
      while (node && node !== doc) {
        if (node.hasAttribute && node.hasAttribute('data-reveal') &&
            !node.classList.contains('is-visible')) {
          observer.unobserve(node);
          node.style.transitionDelay = '';
          node.style.transition = 'none';
          node.classList.add('is-visible');
          (function (el) {
            window.requestAnimationFrame(function () {
              el.style.transition = '';
            });
          })(node);
        }
        node = node.parentElement;
      }
    });

    /* Rede de segurança: o que já está na viewport aparece
       mesmo se o IO não disparar. */
    window.setTimeout(function () {
      items.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          observer.unobserve(el);
          el.style.transitionDelay = '';
          el.classList.add('is-visible');
        }
      });
    }, 1200);

    /* Reduziu o movimento no meio da sessão: revela tudo e
       desliga o mecanismo, sem esperar recarregar. */
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', function () {
        if (!motionQuery.matches) return;
        reducedMotion = true;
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
    var ticking = false;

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
      ticking = false;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });

    var resizeTicking = false;
    window.addEventListener('resize', function () {
      if (resizeTicking) return;
      resizeTicking = true;
      window.requestAnimationFrame(function () {
        resizeTicking = false;
        measure();
      });
    }, { passive: true });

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

  onReady(function () {
    initHeader();
    initMenu();
    initScrollspy();
    initCopy();
    initOsToggle();
    initReveal();
  });
})();
