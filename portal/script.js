/*
 * Engineering Creative AI — portal de módulos (v3.2.0)
 * Conceito: "Prancheta de engenharia" (ver DESIGN.md / COPY.md, seção B).
 *
 * Vanilla, sem dependências, leve no celular.
 * Aprimoramento progressivo: sem JS, o catálogo inteiro continua visível,
 * agrupado por área; busca/filtros só aparecem com a classe .js no <html>
 * (o CSS esconde as ferramentas até lá — este arquivo nunca esconde
 * conteúdo por conta própria na carga inicial).
 *
 * Ganchos esperados no HTML (todos opcionais — cada recurso só liga se o
 * elemento existir):
 *   busca ......... [data-module-search] | #module-search | input[type=search]
 *   limpar (×) .... [data-clear-input] | .search-clear (limpa só a busca)
 *   limpar tudo ... [data-clear-search] | [data-clear-filters]
 *   chips ......... .filter-chip[data-filter-category] (aria-pressed)
 *   cards ......... .module-card[data-category][data-search]
 *   seções ........ [data-module-section] | .area-section (com cards dentro)
 *   contagem ...... [data-results-count] | #results-count (aria-live)
 *   estado vazio .. [data-empty-state] | #empty-state | .empty-state
 *   menu mobile ... [data-menu-toggle] | .menu-toggle (aria-expanded/controls)
 *   copiar ........ [data-copy] (+ [data-copy-feedback] opcional)
 *   ano ........... [data-year] | #year
 */
(function () {
  'use strict';

  /* Marca presença de JS o quanto antes: é isso que revela busca/filtros
     e o botão de menu no CSS. Sem JS, nada disso aparece — e nada some. */
  document.documentElement.classList.add('js');

  /* ---------- utilidades ---------- */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call(
      (root || document).querySelectorAll(selector)
    );
  }

  /* Normaliza para comparação: minúsculas, sem acentos, e qualquer
     sequência não alfanumérica vira um espaço. Aplicado dos DOIS lados
     (termo digitado e data-search/texto do card), então "vídeo",
     "VIDEO" e "video" casam; "CORE/ROUTER" vira os tokens core+router. */
  function normalize(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function show(el) {
    if (!el) return;
    el.hidden = false;
    el.classList.remove('is-hidden');
    el.classList.remove('is-filtered-out');
    if (el.style && el.style.display === 'none') el.style.display = '';
  }

  function hide(el) {
    if (!el) return;
    el.hidden = true;
    el.classList.add('is-hidden');
    el.classList.add('is-filtered-out');
    /* Inline garante o sumiço mesmo se o CSS der display ao componente
       (display de classe vence o [hidden] do navegador). */
    if (el.style) el.style.display = 'none';
  }

  /* Rótulos de área do COPY.md B2 (para a contagem "{N} módulos em {área}").
     Fallback: texto do chip sem o número de contagem. */
  var AREA_LABELS = {
    core: 'Núcleo',
    specialists: 'Especialistas',
    workflows: 'Fluxos',
    prompts: 'Prompts',
    checklists: 'Conferências',
    web: 'Web',
    video: 'Vídeo',
    knowledge: 'Conhecimento',
    evaluations: 'Avaliações',
    tools: 'Ferramentas'
  };

  function chipLabel(chip, category) {
    if (AREA_LABELS[category]) return AREA_LABELS[category];
    if (!chip) return category;
    var clone = chip.cloneNode(true);
    $$('.chip-count, [data-count]', clone).forEach(function (n) {
      n.parentNode.removeChild(n);
    });
    return clone.textContent.replace(/\s*\d+\s*$/, '').trim() || category;
  }

  /* ---------- menu mobile ---------- */

  function initMenu() {
    var toggle = $('[data-menu-toggle], .menu-toggle, .nav-toggle');
    if (!toggle) return;

    var nav = null;
    var controls = toggle.getAttribute('aria-controls');
    if (controls) nav = document.getElementById(controls);
    if (!nav) nav = $('.site-nav');
    if (!nav) return;

    var open = false;

    function focusables() {
      return [toggle].concat(
        $$('a[href], button:not([disabled])', nav).filter(function (el) {
          return el.offsetParent !== null || el === document.activeElement;
        })
      );
    }

    function setOpen(next, returnFocus) {
      open = next;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      toggle.classList.toggle('is-open', open);
      nav.classList.toggle('is-open', open);
      nav.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      if (!open && returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      setOpen(!open, false);
    });

    /* Fecha ao navegar por um link do painel. */
    nav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) {
        setOpen(false, false);
      }
    });

    /* Fecha clicando fora do header/painel. */
    document.addEventListener('click', function (event) {
      if (!open) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false, false);
    });

    document.addEventListener('keydown', function (event) {
      if (!open) return;
      if (event.key === 'Escape') {
        setOpen(false, true);
        return;
      }
      /* Foco preso no painel enquanto aberto (DESIGN.md §6, header). */
      if (event.key === 'Tab') {
        var items = focusables();
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    /* Ao voltar para largura de desktop, o painel mobile não faz sentido. */
    if (window.matchMedia) {
      var desktop = window.matchMedia('(min-width: 1024px)');
      var onChange = function (e) {
        if (e.matches && open) setOpen(false, false);
      };
      if (desktop.addEventListener) desktop.addEventListener('change', onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    }
  }

  /* ---------- busca + filtros de área ---------- */

  function initCatalog() {
    var input = $(
      '[data-module-search], #module-search, .portal-tools input[type="search"], input[type="search"]'
    );
    var chips = $$('.filter-chip[data-filter-category], [data-filter-category]');
    var cards = $$('.module-card');
    if (!cards.length) return; /* sem catálogo, nada a filtrar */

    var countEl = $(
      '[data-results-count], #results-count, .results-count[aria-live], .portal-count[aria-live]'
    );
    var emptyEl = $('[data-empty-state], #empty-state, .empty-state');
    var clearAllBtns = $$('[data-clear-search], [data-clear-filters]');
    var clearInputBtns = $$('[data-clear-input], [data-search-clear], .search-clear');

    /* Um botão de limpar dentro do campo de busca (o × do DESIGN.md §6,
       aria-label "Limpar busca") limpa só a busca; os demais limpam tudo. */
    clearAllBtns = clearAllBtns.filter(function (btn) {
      var label = (btn.getAttribute('aria-label') || '').trim();
      var insideSearch =
        input &&
        btn.closest &&
        btn.closest('.search, .search-field, .portal-search') &&
        !btn.closest('[data-empty-state], #empty-state, .empty-state');
      if (label === 'Limpar busca' || insideSearch) {
        clearInputBtns.push(btn);
        return false;
      }
      return true;
    });

    /* Índice leve, montado uma vez: categoria, texto pesquisável já
       normalizado (data-search + texto visível do card) e seção dona. */
    var entries = cards.map(function (card) {
      var section = card.closest
        ? card.closest('[data-module-section], .area-section, section')
        : null;
      return {
        card: card,
        section: section,
        category:
          card.getAttribute('data-category') ||
          (section && (section.getAttribute('data-category') || section.id)) ||
          '',
        haystack: normalize(
          (card.getAttribute('data-search') || '') + ' ' + card.textContent
        )
      };
    });

    var sections = [];
    var areaSet = {};
    entries.forEach(function (entry) {
      if (entry.section && sections.indexOf(entry.section) === -1) {
        sections.push(entry.section);
      }
      if (entry.category) areaSet[entry.category] = true;
    });
    var totalAreas = Object.keys(areaSet).length || sections.length;

    /* Estado inicial: chip já marcado no HTML (ou "Todas"); busca pode vir
       preenchida de um retorno de página (bfcache/autofill). */
    var activeCategory = 'all';
    chips.forEach(function (chip) {
      if (chip.getAttribute('aria-pressed') === 'true') {
        activeCategory = chip.getAttribute('data-filter-category') || 'all';
      }
    });

    function currentTerm() {
      return input ? input.value.trim() : '';
    }

    function syncChips() {
      chips.forEach(function (chip) {
        var isActive =
          (chip.getAttribute('data-filter-category') || 'all') === activeCategory;
        chip.setAttribute('aria-pressed', String(isActive));
      });
    }

    function countText(visible, term) {
      var filtering = term !== '' || activeCategory !== 'all';
      if (!filtering) {
        /* COPY B2, estado inicial: "60 módulos · 10 áreas" */
        return (
          entries.length +
          (entries.length === 1 ? ' módulo' : ' módulos') +
          ' · ' +
          totalAreas +
          (totalAreas === 1 ? ' área' : ' áreas')
        );
      }
      if (term !== '') {
        /* COPY B2: "{N} resultado(s) para “{termo}”" (+ área, se houver) */
        var text =
          visible +
          (visible === 1 ? ' resultado' : ' resultados') +
          ' para \u201C' +
          term +
          '\u201D';
        if (activeCategory !== 'all') {
          text += ' em ' + chipLabel(activeChip(), activeCategory);
        }
        return text;
      }
      /* COPY B2, só filtro: "{N} módulos em {área}" */
      return (
        visible +
        (visible === 1 ? ' módulo' : ' módulos') +
        ' em ' +
        chipLabel(activeChip(), activeCategory)
      );
    }

    function activeChip() {
      for (var i = 0; i < chips.length; i++) {
        if (
          (chips[i].getAttribute('data-filter-category') || 'all') ===
          activeCategory
        ) {
          return chips[i];
        }
      }
      return null;
    }

    var firstApply = true;
    var reducedMotion = !!(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    function apply() {
      var term = currentTerm();
      var tokens = normalize(term).split(' ').filter(Boolean);
      var visible = 0;
      var sectionHasVisible = new Map();

      var shown = [];
      entries.forEach(function (entry) {
        var matchesArea =
          activeCategory === 'all' || entry.category === activeCategory;
        var matchesSearch = tokens.every(function (token) {
          return entry.haystack.indexOf(token) !== -1;
        });
        var visibleCard = matchesArea && matchesSearch;
        if (visibleCard) {
          visible++;
          shown.push(entry.card);
          show(entry.card);
          if (entry.section) sectionHasVisible.set(entry.section, true);
        } else {
          hide(entry.card);
        }
      });

      /* Seção de área sem nenhum card visível some inteira (cabeçalho junto). */
      sections.forEach(function (section) {
        if (sectionHasVisible.get(section)) show(section);
        else hide(section);
      });

      /* Fade curto (180ms, só opacidade) nos cards que ficam/aparecem,
         para a troca de filtro ser percebida sem deslocar o layout.
         Não roda na carga inicial nem com reduced-motion. */
      if (!firstApply && !reducedMotion) {
        shown.forEach(function (card) {
          card.classList.remove('is-filter-fading');
          void card.offsetWidth; /* reinicia a animação */
          card.classList.add('is-filter-fading');
        });
      }
      firstApply = false;

      if (countEl) countEl.textContent = countText(visible, term);
      if (emptyEl) {
        if (visible === 0) show(emptyEl);
        else hide(emptyEl);
      }

      /* Botões de limpar: o × aparece com texto; "limpar tudo" fora do
         estado vazio só aparece quando há filtro/busca ativos. */
      clearInputBtns.forEach(function (btn) {
        if (term !== '') show(btn);
        else hide(btn);
      });
      var filtering = term !== '' || activeCategory !== 'all';
      clearAllBtns.forEach(function (btn) {
        var inEmpty =
          emptyEl && emptyEl.contains(btn);
        if (inEmpty || filtering) show(btn);
        else hide(btn);
      });
    }

    function clearSearch(refocus) {
      if (!input) return;
      input.value = '';
      apply();
      if (refocus) input.focus();
    }

    function clearAll(refocus) {
      activeCategory = 'all';
      if (input) input.value = '';
      syncChips();
      apply();
      if (refocus && input) input.focus();
    }

    /* Chips: seleção única ("Todas" = sem filtro de área). */
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeCategory = chip.getAttribute('data-filter-category') || 'all';
        syncChips();
        apply();
      });
    });

    if (input) {
      /* Debounce leve: filtra enquanto digita, sem travar no celular. */
      var timer = null;
      input.addEventListener('input', function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(apply, 120);
      });
      /* O × nativo de type=search dispara "search": aplica na hora. */
      input.addEventListener('search', function () {
        window.clearTimeout(timer);
        apply();
      });
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && input.value !== '') {
          event.preventDefault();
          window.clearTimeout(timer);
          clearSearch(false);
        } else if (event.key === 'Enter') {
          event.preventDefault();
          window.clearTimeout(timer);
          apply();
        }
      });
      /* Se a busca estiver dentro de um <form>, nunca recarregar a página. */
      var form = input.closest ? input.closest('form') : null;
      if (form) {
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          apply();
        });
      }
    }

    clearInputBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearSearch(true);
      });
    });
    clearAllBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearAll(true);
      });
    });
    /* Botão do estado vazio sem gancho próprio: qualquer botão dentro dele. */
    if (emptyEl) {
      $$('button', emptyEl).forEach(function (btn) {
        if (
          clearAllBtns.indexOf(btn) === -1 &&
          clearInputBtns.indexOf(btn) === -1
        ) {
          btn.addEventListener('click', function () {
            clearAll(true);
          });
        }
      });
    }

    /* Atalho "/": foca a busca (o HTML mostra o <kbd>/</kbd> ao lado). */
    if (input) {
      document.addEventListener('keydown', function (event) {
        if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
          return;
        }
        var target = event.target;
        var typing =
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable);
        if (typing) return;
        event.preventDefault();
        input.focus();
      });
    }

    syncChips();
    apply();
  }

  /* ---------- reveal leve dos cabeçalhos de área ----------
     O CSS só esconde .area-head quando há .js; aqui, cada cabeçalho
     ganha .is-revealed ao entrar na tela (uma vez). Sem
     IntersectionObserver ou com reduced-motion, revela tudo de uma
     vez — conteúdo nunca fica escondido esperando animação. */

  function initReveal() {
    var heads = $$('.area-head');
    if (!heads.length) return;
    var reduced = !!(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    if (reduced || !('IntersectionObserver' in window)) {
      heads.forEach(function (head) {
        head.classList.add('is-revealed');
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    heads.forEach(function (head) {
      observer.observe(head);
    });
  }

  /* ---------- copiar comando (bloco de código, se existir) ---------- */

  function initCopy() {
    $$('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy') || '';
        /* data-copy pode ser um seletor para o elemento com o texto. */
        if (value.charAt(0) === '#' || value.charAt(0) === '.') {
          var source = $(value);
          if (source) value = source.textContent.trim();
        }
        if (!value) return;

        var feedback = $('[data-copy-feedback]');
        var original = btn.textContent;

        function done() {
          if (feedback) feedback.textContent = 'Copiado';
          if (/copiar/i.test(original)) btn.textContent = 'Copiado';
          window.setTimeout(function () {
            if (feedback) feedback.textContent = '';
            btn.textContent = original;
          }, 2000);
        }

        function fallback() {
          var area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          try {
            document.execCommand('copy');
            done();
          } catch (err) {
            /* Sem permissão de clipboard: o código continua selecionável. */
          }
          document.body.removeChild(area);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done, fallback);
        } else {
          fallback();
        }
      });
    });
  }

  /* ---------- ano do rodapé (se existir) ---------- */

  function initYear() {
    var year = String(new Date().getFullYear());
    $$('[data-year], #year').forEach(function (el) {
      el.textContent = year;
    });
  }

  /* ---------- arranque ---------- */

  function init() {
    initReveal();
    initMenu();
    initCatalog();
    initCopy();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
