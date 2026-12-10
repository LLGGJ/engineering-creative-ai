/*
 * Planta Azul — portal de módulos (v3.2.0)
 * Conceito: "Prancheta de engenharia" (ver DESIGN.md / COPY.md, seção B).
 *
 * Vanilla, sem dependências, leve no celular.
 * Aprimoramento progressivo: sem JS, o catálogo inteiro continua visível,
 * agrupado por área; busca/filtros só aparecem com a classe .js no <html>
 * (o CSS esconde as ferramentas até lá — este arquivo nunca esconde
 * conteúdo por conta própria na carga inicial).
 *
 * Busca: casa por PREFIXO de token ("core" não casa "score") só sobre
 * título + descrição + caminho + sinônimos do data-search — nunca sobre
 * o texto inteiro do card (número, "Abrir arquivo", "GitHub" do link),
 * senão buscar "github" retornaria o catálogo todo. Ranking simples
 * título > caminho > descrição/sinônimo, reordenando dentro de cada
 * área (o agrupamento por seção é preservado), com <mark> no trecho
 * casado. Estado espelhado na URL (?q=&area=) via history.replaceState
 * e lido na carga, então o link filtrado é compartilhável.
 *
 * Ganchos esperados no HTML (todos opcionais — cada recurso só liga se o
 * elemento existir):
 *   busca ......... [data-module-search] | #module-search | input[type=search]
 *   limpar (×) .... .search-clear (limpa só a busca; mesmo carregando
 *                   data-clear-search, é reclassificado pelo rótulo/local)
 *   limpar tudo ... [data-clear-search] | [data-clear-filters] (estado vazio)
 *   chips ......... .filter-chip[data-filter-category] (aria-pressed;
 *                   clicar no chip ativo limpa o filtro de área)
 *   cards ......... .module-card[data-category][data-search]
 *   seções ........ [data-module-section] | .area-section (com cards dentro)
 *   contagem ...... [data-results-count] | #results-count (aria-live)
 *   estado vazio .. [data-empty-state] | #empty-state | .empty-state
 *   menu mobile ... [data-menu-toggle] | .menu-toggle (aria-expanded/controls)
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
     (termo digitado e campos do card), então "vídeo", "VIDEO" e
     "video" casam; "CORE/ROUTER" vira os tokens core+router. */
  function normalize(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function tokensOf(text) {
    var normalized = normalize(text);
    return normalized ? normalized.split(' ') : [];
  }

  var motionQuery =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)');

  function prefersReducedMotion() {
    return !!(motionQuery && motionQuery.matches);
  }

  function show(el) {
    if (!el) return;
    el.hidden = false;
    el.classList.remove('is-hidden');
    if (el.style && el.style.display === 'none') el.style.display = '';
  }

  function hide(el) {
    if (!el) return;
    el.hidden = true;
    el.classList.add('is-hidden');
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

  /* ---------- alturas reais: --header-h / --tools-h ----------
     O CSS traz valores de reserva (64px/126px; 56px/122px em ≤359px), mas fonte, zoom e
     quebra de linha mudam a altura real; a barra de ferramentas sticky
     (top: var(--header-h)) e âncoras de rolagem precisam do valor
     medido. Medir removendo as variáveis inline antes evita o efeito
     catraca: .header-inner tem min-height: var(--header-h), então sem
     remover, a altura nunca encolheria depois de crescer uma vez.
     Remoção + leitura + reposição acontecem no mesmo tick, sem pintura
     intermediária. */

  function initMeasure() {
    var header = $('.site-header');
    var tools = $('.portal-tools');
    if (!header && !tools) return;
    var root = document.documentElement;
    var lastHeader = 0;
    var lastTools = 0;

    function measure() {
      root.style.removeProperty('--header-h');
      root.style.removeProperty('--tools-h');
      var headerH = header ? Math.round(header.getBoundingClientRect().height) : 0;
      var toolsH = tools ? Math.round(tools.getBoundingClientRect().height) : 0;
      if (headerH > 0) root.style.setProperty('--header-h', headerH + 'px');
      if (toolsH > 0) root.style.setProperty('--tools-h', toolsH + 'px');
      lastHeader = headerH;
      lastTools = toolsH;
    }

    measure();

    if ('ResizeObserver' in window) {
      /* Cobre troca de fonte, zoom e quebra de linha dos chips. A
         reposição síncrona das variáveis não muda o tamanho final,
         então não realimenta o observer. */
      var observer = new ResizeObserver(function () {
        var headerH = header ? Math.round(header.getBoundingClientRect().height) : 0;
        var toolsH = tools ? Math.round(tools.getBoundingClientRect().height) : 0;
        if (headerH !== lastHeader || toolsH !== lastTools) measure();
      });
      if (header) observer.observe(header);
      if (tools) observer.observe(tools);
    } else {
      var timer = null;
      window.addEventListener('resize', function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(measure, 150);
      });
    }

    /* Fonte web pode mudar a altura depois da primeira medição. */
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(measure);
    }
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

    /* returnFocus: devolve o foco ao botão ao fechar. Vale para Escape
       e para clique fora com o foco dentro do painel (senão o foco cai
       no <body> quando o painel some). Clique num link NÃO devolve:
       a navegação/âncora é quem manda no foco. */
    function setOpen(next, returnFocus) {
      var wasOpen = open;
      open = next;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      toggle.classList.toggle('is-open', open);
      nav.classList.toggle('is-open', open);
      if (wasOpen && !open && returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      /* Fechando pelo próprio botão, o foco já está nele.
         Safari não foca botão em clique de mouse: sem isto o
         foco ficaria no body com o menu aberto/fechado. */
      setOpen(!open, false);
      if (document.activeElement === document.body) toggle.focus();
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
      setOpen(false, nav.contains(document.activeElement));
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

    /* Cruzar o breakpoint com foco num elemento que vai sumir
       (toggle no desktop, links no mobile fechado) largaria o
       foco no body — move para o equivalente visível, como na
       landing. Foco dentro do painel ao ir p/ desktop fica:
       lá ele continua visível. */
    if (window.matchMedia) {
      var desktop = window.matchMedia('(min-width: 1024px)');
      var onChange = function (e) {
        if (e.matches) {
          var firstLink = $$('a[href]', nav)[0] || null;
          if (open) {
            setOpen(false, false);
            if (document.activeElement === toggle && firstLink) {
              firstLink.focus();
            }
          } else if (document.activeElement === toggle && firstLink) {
            firstLink.focus();
          }
        } else if (!open && nav.contains(document.activeElement)) {
          toggle.focus();
        }
      };
      if (desktop.addEventListener) desktop.addEventListener('change', onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    }
  }

  /* ---------- destaque <mark> sem quebrar HTML/acentos ----------
     Reconstrói o conteúdo do elemento só com nós de texto e <mark>
     criados via DOM (nunca innerHTML com texto do usuário/página).
     O casamento é por prefixo de palavra sobre a forma normalizada,
     mas o destaque cobre os caracteres ORIGINAIS (com acento): um
     mapa índice-normalizado → índice-original faz a tradução. */

  function normalizedWithMap(text) {
    var normalized = '';
    var map = []; /* map[i] = índice no texto original do caractere i */
    for (var i = 0; i < text.length; i++) {
      var folded = text[i]
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
      for (var j = 0; j < folded.length; j++) {
        var ch = folded[j];
        normalized += /[a-z0-9]/.test(ch) ? ch : ' ';
        map.push(i);
      }
    }
    return { text: normalized, map: map };
  }

  /* Intervalos [início, fim) do texto original a destacar. */
  function highlightRanges(text, queryTokens) {
    var folded = normalizedWithMap(text);
    var ranges = [];
    var wordRe = /[a-z0-9]+/g;
    var match;
    while ((match = wordRe.exec(folded.text)) !== null) {
      var word = match[0];
      for (var t = 0; t < queryTokens.length; t++) {
        var token = queryTokens[t];
        if (word.indexOf(token) === 0) {
          var start = folded.map[match.index];
          var end = folded.map[match.index + token.length - 1] + 1;
          ranges.push([start, end]);
          break;
        }
      }
    }
    return ranges;
  }

  function renderHighlight(field, queryTokens) {
    var key = queryTokens.join(' ');
    if (field.highlightKey === key) return; /* já está assim */
    field.highlightKey = key;
    var el = field.el;
    var text = field.text;
    if (!queryTokens.length) {
      el.textContent = text; /* restaura o texto original, sem <mark> */
      return;
    }
    var ranges = highlightRanges(text, queryTokens);
    if (!ranges.length) {
      el.textContent = text;
      return;
    }
    var fragment = document.createDocumentFragment();
    var cursor = 0;
    ranges.forEach(function (range) {
      if (range[0] > cursor) {
        fragment.appendChild(
          document.createTextNode(text.slice(cursor, range[0]))
        );
      }
      var mark = document.createElement('mark');
      mark.textContent = text.slice(range[0], range[1]);
      fragment.appendChild(mark);
      cursor = range[1];
    });
    if (cursor < text.length) {
      fragment.appendChild(document.createTextNode(text.slice(cursor)));
    }
    el.textContent = '';
    el.appendChild(fragment);
  }

  /* ---------- busca + filtros de área ---------- */

  /* Pesos do ranking: título > caminho > descrição = sinônimo.
     Casamento exato de token soma 0,5 — nunca o bastante para um campo
     inferior passar um prefixo do campo superior. */
  var FIELD_WEIGHTS = { title: 3, path: 2, desc: 1, synonyms: 1 };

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
    var toolsEl = $('.portal-tools');
    var chipsContainer =
      chips.length && chips[0].closest
        ? chips[0].closest('.filter-chips')
        : null;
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

    /* Índice leve, montado uma vez. O haystack é SÓ título + descrição
       + caminho + sinônimos: os sinônimos são os tokens do data-search
       que não aparecem nos três campos visíveis (inclui o rótulo da
       área). Número do card, "Abrir arquivo" e o "GitHub" do link
       ficam de fora de propósito. */
    var entries = cards.map(function (card, index) {
      var section = card.closest
        ? card.closest('[data-module-section], .area-section, section')
        : null;

      function field(name, selector) {
        var el = $(selector, card);
        if (!el) return null;
        return {
          name: name,
          el: el,
          text: el.textContent.trim(),
          tokens: tokensOf(el.textContent),
          weight: FIELD_WEIGHTS[name],
          highlightKey: ''
        };
      }

      var fields = [
        field('title', '.module-card__title, h3'),
        field('path', '.module-card__path, code'),
        field('desc', '.module-card__desc, p')
      ].filter(Boolean);

      var known = {};
      fields.forEach(function (f) {
        f.tokens.forEach(function (token) {
          known[token] = true;
        });
      });
      var synonyms = tokensOf(card.getAttribute('data-search') || '').filter(
        function (token) {
          return !known[token];
        }
      );
      if (synonyms.length) {
        fields.push({
          name: 'synonyms',
          el: null, /* sinônimo não tem onde destacar */
          text: '',
          tokens: synonyms,
          weight: FIELD_WEIGHTS.synonyms,
          highlightKey: ''
        });
      }

      return {
        card: card,
        section: section,
        grid: card.parentNode,
        index: index,
        category:
          card.getAttribute('data-category') ||
          (section && (section.getAttribute('data-category') || section.id)) ||
          '',
        fields: fields,
        score: 0,
        visible: true,
        wasVisible: true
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

    /* Estado inicial: chip já marcado no HTML (ou "Todas"); a URL
       (?q=&area=) tem prioridade sobre o HTML e sobre autofill. */
    var activeCategory = 'all';
    chips.forEach(function (chip) {
      if (chip.getAttribute('aria-pressed') === 'true') {
        activeCategory = chip.getAttribute('data-filter-category') || 'all';
      }
    });

    (function readUrlState() {
      var params;
      try {
        params = new URLSearchParams(window.location.search);
      } catch (err) {
        return;
      }
      var area = params.get('area');
      if (area && (area === 'all' || areaSet[area])) {
        activeCategory = area;
      }
      var q = params.get('q');
      if (q && input) input.value = q.slice(0, 120);
    })();

    function currentTerm() {
      return input ? input.value.trim() : '';
    }

    /* Espelha o estado na URL sem criar entrada no histórico (digitar
       não pode encher o botão Voltar). Parâmetros alheios e o #hash
       são preservados; q/area vazios somem da URL. */
    function syncUrl(term) {
      try {
        var url = new URL(window.location.href);
        if (term) url.searchParams.set('q', term);
        else url.searchParams.delete('q');
        if (activeCategory !== 'all') {
          url.searchParams.set('area', activeCategory);
        } else {
          url.searchParams.delete('area');
        }
        if (url.href !== window.location.href) {
          window.history.replaceState(null, '', url.href);
        }
      } catch (err) {
        /* file:// ou navegador restritivo: filtrar continua funcionando
           sem a URL — nunca quebrar a busca por causa dela. */
      }
    }

    function syncChips(options) {
      chips.forEach(function (chip) {
        var isActive =
          (chip.getAttribute('data-filter-category') || 'all') === activeCategory;
        chip.setAttribute('aria-pressed', String(isActive));
      });
      /* O indicador desliza só em troca feita pela pessoa; na carga,
         em resize e na troca de fonte ele salta direto p/ o lugar. */
      positionChipIndicator(!(options && options.animate));
      if (options && options.animate) ensureActiveChipVisible(true);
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

    /* ---------- indicador do chip ativo ----------
       Uma pílula de cobalto sólido atrás do chip ativo (criada aqui,
       aria-hidden) que desliza via transform/width entre filtros.
       offsetLeft/Top são relativos à fileira (position:relative no
       CSS), então funciona rolando no mobile e quebrando em 2 linhas
       no desktop. */
    var chipIndicator = null;

    function positionChipIndicator(instant) {
      var chip = activeChip();
      if (!chipIndicator || !chip || !chipsContainer) return;
      if (instant) chipsContainer.classList.add('is-indicator-instant');
      chipIndicator.style.width = chip.offsetWidth + 'px';
      chipIndicator.style.height = chip.offsetHeight + 'px';
      chipIndicator.style.transform =
        'translate(' + chip.offsetLeft + 'px,' + chip.offsetTop + 'px)';
      if (instant) {
        void chipsContainer.offsetWidth; /* fixa sem animar */
        chipsContainer.classList.remove('is-indicator-instant');
      }
    }

    /* Affordance de rolagem da fileira: marca p/ que lado ainda há
       chip fora da vista e o CSS desenha o fade só nessa borda.
       .is-scroll-measured avisa que a medição já rodou — sem ela o
       CSS mantém o fade à direita (estado inicial). */
    function updateChipScrollAffordance() {
      if (!chipsContainer) return;
      var maxScroll = chipsContainer.scrollWidth - chipsContainer.clientWidth;
      var left = chipsContainer.scrollLeft;
      chipsContainer.classList.add('is-scroll-measured');
      chipsContainer.classList.toggle('can-scroll-left', left > 4);
      chipsContainer.classList.toggle('can-scroll-right', left < maxScroll - 4);
    }

    /* Na fileira rolável, traz o chip ativo p/ dentro da vista
       mexendo só no scrollLeft da fileira (nunca rola a página).
       À esquerda ele para alinhado ao respiro do container
       (scroll-padding-inline do CSS: 20px, 32px no tablet); à
       direita, fora da zona do fade de 36px. */
    function ensureActiveChipVisible(animate) {
      var chip = activeChip();
      if (!chipsContainer || !chip) return;
      if (chipsContainer.scrollWidth <= chipsContainer.clientWidth) return;
      var gutter = 20;
      if (window.getComputedStyle) {
        var parsed = parseFloat(
          window.getComputedStyle(chipsContainer).scrollPaddingLeft
        );
        if (parsed > 0) gutter = parsed;
      }
      var viewLeft = chipsContainer.scrollLeft;
      var viewRight = viewLeft + chipsContainer.clientWidth;
      var chipLeft = chip.offsetLeft;
      var chipRight = chipLeft + chip.offsetWidth;
      var target = null;
      if (chipLeft < viewLeft + gutter) {
        target = Math.max(0, chipLeft - gutter);
      } else if (chipRight > viewRight - 36) {
        target = chipRight - chipsContainer.clientWidth + 36;
      }
      if (target === null) return;
      if (animate && !prefersReducedMotion() && chipsContainer.scrollTo) {
        try {
          chipsContainer.scrollTo({ left: target, behavior: 'smooth' });
          return;
        } catch (err) { /* cai p/ o salto seco abaixo */ }
      }
      chipsContainer.scrollLeft = target;
    }

    function initChipIndicator() {
      if (!chipsContainer || !chips.length) return;
      chipIndicator = document.createElement('span');
      chipIndicator.className = 'chip-indicator';
      chipIndicator.setAttribute('aria-hidden', 'true');
      chipsContainer.insertBefore(chipIndicator, chipsContainer.firstChild);
      chipsContainer.classList.add('has-chip-indicator');
      /* Fade das bordas acompanha a rolagem da fileira. */
      chipsContainer.addEventListener('scroll', updateChipScrollAffordance, {
        passive: true
      });
      ensureActiveChipVisible(false);
      positionChipIndicator(true);
      updateChipScrollAffordance();
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(function () {
          positionChipIndicator(true);
          updateChipScrollAffordance();
        });
      }
      /* Quebra de linha, zoom e fonte web mudam o lugar/tamanho do
         chip ativo e o quanto a fileira rola: reposiciona seco, sem
         deslizar, e remede o fade das bordas. */
      if ('ResizeObserver' in window) {
        var chipObserver = new ResizeObserver(function () {
          positionChipIndicator(true);
          updateChipScrollAffordance();
        });
        chipObserver.observe(chipsContainer);
        chips.forEach(function (chip) { chipObserver.observe(chip); });
      } else {
        window.addEventListener('resize', function () {
          positionChipIndicator(true);
          updateChipScrollAffordance();
        });
      }
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(function () {
          positionChipIndicator(true);
          updateChipScrollAffordance();
        });
      }
    }

    /* A contagem é role=status: anuncia só o número de resultados,
       sem ecoar o termo digitado (o leitor de tela já sabe o que a
       pessoa escreveu; repetir a cada tecla é ruído). */
    function countText(visible, term) {
      if (term !== '') {
        return visible + (visible === 1 ? ' resultado' : ' resultados');
      }
      if (activeCategory !== 'all') {
        /* COPY B2, só filtro: "{N} módulos em {área}" */
        return (
          visible +
          (visible === 1 ? ' módulo' : ' módulos') +
          ' em ' +
          chipLabel(activeChip(), activeCategory)
        );
      }
      /* COPY B2, estado inicial: "60 módulos · 10 áreas" */
      return (
        entries.length +
        (entries.length === 1 ? ' módulo' : ' módulos') +
        ' · ' +
        totalAreas +
        (totalAreas === 1 ? ' área' : ' áreas')
      );
    }

    /* Pontuação de um card para os tokens buscados; -1 = não casa.
       Cada token precisa ser PREFIXO de algum token de algum campo
       ("core" casa "core"/"coretool", nunca "score"). Vale o melhor
       campo de cada token. */
    function scoreEntry(entry, queryTokens) {
      var total = 0;
      for (var t = 0; t < queryTokens.length; t++) {
        var token = queryTokens[t];
        var best = -1;
        for (var f = 0; f < entry.fields.length; f++) {
          var field = entry.fields[f];
          for (var i = 0; i < field.tokens.length; i++) {
            var candidate = field.tokens[i];
            if (candidate.indexOf(token) === 0) {
              var value = field.weight + (candidate === token ? 0.5 : 0);
              if (value > best) best = value;
            }
          }
        }
        if (best < 0) return -1;
        total += best;
      }
      return total;
    }

    /* Reordena os cards dentro da grade de cada área: com busca, por
       pontuação (desempate pela ordem original); sem busca, volta à
       ordem original. Só mexe no DOM se a ordem realmente muda, e
       nunca move a grade que contém o foco (mover nó focado pode
       derrubar o foco no celular). */
    function reorderGrids(hasQuery) {
      var changed = false;
      var byGrid = new Map();
      entries.forEach(function (entry) {
        if (!byGrid.has(entry.grid)) byGrid.set(entry.grid, []);
        byGrid.get(entry.grid).push(entry);
      });
      byGrid.forEach(function (group, grid) {
        if (!grid) return;
        var desired = group.slice().sort(function (a, b) {
          if (hasQuery && b.score !== a.score) return b.score - a.score;
          return a.index - b.index;
        });
        var current = Array.prototype.slice.call(grid.children);
        var unchanged = desired.every(function (entry, i) {
          return current[i] === entry.card;
        });
        if (unchanged) return;
        if (
          document.activeElement &&
          document.activeElement !== document.body &&
          grid.contains(document.activeElement)
        ) {
          return;
        }
        changed = true;
        desired.forEach(function (entry) {
          grid.appendChild(entry.card);
        });
      });
      return changed;
    }

    /* Âncora de rolagem: antes de filtrar, guarda os primeiros cards
       visíveis na tela; depois, desloca a rolagem para o primeiro que
       sobreviveu voltar à mesma posição — filtrar no meio da página
       não joga a pessoa para outro lugar. */
    var entryByCard = new Map();
    entries.forEach(function (entry) {
      entryByCard.set(entry.card, entry);
    });

    function captureAnchor() {
      if (window.scrollY <= 0) return null;
      var threshold = 0;
      if (toolsEl) {
        threshold = Math.max(0, toolsEl.getBoundingClientRect().bottom);
      }
      /* Ordem visual = ordem no DOM (o ranking pode ter reordenado as
         grades), não a ordem original do índice. */
      var candidates = [];
      var gridsSeen = [];
      for (var g = 0; g < entries.length && candidates.length < 5; g++) {
        var grid = entries[g].grid;
        if (!grid || gridsSeen.indexOf(grid) !== -1) continue;
        gridsSeen.push(grid);
        var children = grid.children;
        for (var i = 0; i < children.length && candidates.length < 5; i++) {
          var entry = entryByCard.get(children[i]);
          if (!entry || !entry.wasVisible) continue;
          var rect = entry.card.getBoundingClientRect();
          if (rect.top >= window.innerHeight) break; /* resto está abaixo */
          if (rect.bottom > threshold) {
            candidates.push({ entry: entry, top: rect.top });
          }
        }
      }
      return candidates.length ? candidates : null;
    }

    function restoreAnchor(candidates) {
      if (!candidates) return;
      for (var i = 0; i < candidates.length; i++) {
        var candidate = candidates[i];
        if (!candidate.entry.visible) continue;
        var delta =
          candidate.entry.card.getBoundingClientRect().top - candidate.top;
        if (Math.abs(delta) > 1) {
          /* Instantâneo: o CSS tem scroll-behavior:smooth, e uma
             rolagem animada aqui brigaria com a digitação. */
          var root = document.documentElement;
          var previous = root.style.scrollBehavior;
          root.style.scrollBehavior = 'auto';
          window.scrollBy(0, delta);
          root.style.scrollBehavior = previous;
        }
        return;
      }
    }

    var firstApply = true;
    var enterTimer = null;

    function apply(staggerAll) {
      var term = currentTerm();
      var queryTokens = tokensOf(term);
      var anchor = firstApply ? null : captureAnchor();
      var visible = 0;
      var sectionHasVisible = new Map();
      var entered = [];
      var visibleCards = [];

      entries.forEach(function (entry) {
        var matchesArea =
          activeCategory === 'all' || entry.category === activeCategory;
        entry.score = queryTokens.length
          ? scoreEntry(entry, queryTokens)
          : 0;
        entry.visible = matchesArea && entry.score >= 0;
        if (entry.visible) {
          visible++;
          if (entry.section) sectionHasVisible.set(entry.section, true);
          visibleCards.push(entry.card);
          if (!entry.wasVisible) entered.push(entry.card);
        }
      });

      var reordered = reorderGrids(queryTokens.length > 0);

      entries.forEach(function (entry) {
        if (entry.visible) {
          show(entry.card);
        } else {
          entry.card.classList.remove('is-entering');
          hide(entry.card);
        }
        entry.wasVisible = entry.visible;
      });

      /* Seção de área sem nenhum card visível some inteira (cabeçalho junto). */
      sections.forEach(function (section) {
        if (sectionHasVisible.get(section)) show(section);
        else hide(section);
      });

      /* Destaque só nos cards visíveis; sem busca, restaura quem tinha
         <mark> (inclusive os escondidos pelo filtro de área). */
      entries.forEach(function (entry) {
        if (!entry.visible && queryTokens.length) return;
        entry.fields.forEach(function (field) {
          if (field.el) renderHighlight(field, queryTokens);
        });
      });

      /* Cascata de entrada ao filtrar (480ms, atraso de 45ms por
         --enter-i com teto): na busca, só quem entrou agora; na troca
         de área/limpar tudo, os visíveis em ordem (máx. 18 animados,
         resto aparece direto). Sem reflow por card — no máximo uma
         leitura p/ reiniciar a animação de quem já estava animando.
         Na carga inicial quem anima é o CSS puro (cascata nth-child);
         aqui só marcamos .is-load-anim-done p/ ela nunca reiniciar
         quando .is-entering sair. Reduced-motion: nada anima. */
      var toAnimate = staggerAll
        ? visibleCards
        : entered.length
          ? entered
          : queryTokens.length && reordered
            ? visibleCards
            : entered;
      if (prefersReducedMotion()) {
        $$('.module-card.is-entering').forEach(function (card) {
          card.classList.remove('is-entering');
          card.style.removeProperty('--enter-i');
        });
      } else if (!firstApply && toAnimate.length) {
        document.documentElement.classList.add('is-load-anim-done');
        window.clearTimeout(enterTimer);
        var previous = $$('.module-card.is-entering');
        previous.forEach(function (card) {
          card.classList.remove('is-entering');
          card.style.removeProperty('--enter-i');
        });
        if (previous.length) void document.documentElement.offsetWidth;
        var batch = toAnimate.slice(0, 18);
        batch.forEach(function (card, i) {
          card.style.setProperty('--enter-i', String(Math.min(i, 14)));
          card.classList.add('is-entering');
        });
        /* 480ms + atraso máximo (14 × 45ms) + folga */
        enterTimer = window.setTimeout(function () {
          batch.forEach(function (card) {
            card.classList.remove('is-entering');
            card.style.removeProperty('--enter-i');
          });
        }, 1250);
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
        var inEmpty = emptyEl && emptyEl.contains(btn);
        if (inEmpty || filtering) show(btn);
        else hide(btn);
      });

      syncUrl(term);
      restoreAnchor(anchor);
    }

    /* Confirmação visível de "limpei": pulso curto no anel da
       caixa de busca (CSS .search-box.is-cleared), além do
       catálogo voltando e do contador mudando. Reduced-motion:
       sem pulso — o estado final já conta a história. */
    var searchBox = input && input.closest
      ? input.closest('.search-box') : null;
    var clearedTimer = null;
    function pulseSearchBox() {
      if (!searchBox || prefersReducedMotion()) return;
      searchBox.classList.remove('is-cleared');
      void searchBox.offsetWidth; /* reinicia em limpezas seguidas */
      searchBox.classList.add('is-cleared');
      window.clearTimeout(clearedTimer);
      clearedTimer = window.setTimeout(function () {
        searchBox.classList.remove('is-cleared');
      }, 700);
    }

    function clearSearch(refocus) {
      if (!input) return;
      input.value = '';
      apply();
      pulseSearchBox();
      if (refocus) input.focus();
    }

    function clearAll(refocus) {
      activeCategory = 'all';
      if (input) input.value = '';
      syncChips({ animate: true });
      apply(true);
      pulseSearchBox();
      if (refocus && input) input.focus();
    }

    /* Chips: seleção única com aria-pressed. Clicar no chip de área já
       ativo limpa o filtro (volta para "Todas"); clicar em "Todas" já
       ativa não faz nada. */
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var category = chip.getAttribute('data-filter-category') || 'all';
        if (category === activeCategory) {
          if (category === 'all') return;
          activeCategory = 'all';
        } else {
          activeCategory = category;
        }
        syncChips({ animate: true });
        apply(true);
      });
    });

    if (input) {
      /* Debounce leve: filtra enquanto digita, sem travar no celular. */
      var timer = null;
      input.addEventListener('input', function () {
        /* O × de limpar responde já na tecla, sem esperar o
           debounce da filtragem: digitou, aparece; apagou tudo,
           some. O apply() confirma o mesmo estado em seguida. */
        var hasTerm = input.value.trim() !== '';
        clearInputBtns.forEach(function (btn) {
          if (hasTerm) show(btn);
          else hide(btn);
        });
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
        if (
          event.key !== '/' ||
          event.metaKey || event.ctrlKey || event.altKey ||
          event.repeat || event.defaultPrevented
        ) {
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
        if (input.select) input.select();
      });
    }

    initChipIndicator();
    syncChips();
    apply();
  }

  /* Entrada de hero/ferramentas/cabeçalhos/cards é CSS puro na
     carga (rise-in/card-load em styles.css) — nenhum
     IntersectionObserver segurando animação aqui. O JS só aposenta
     a cascata de carga dos cards depois que ela termina, p/ ela
     não reiniciar ao filtrar (ver apply). Sem JS, ela roda uma vez
     e o estado final é o natural: tudo visível. */


  /* ---------- portal vivo: reveal, área acompanhando, progresso ----------
     Reveal por área via IntersectionObserver (estados escondidos só
     existem com .reveal-ready, armado aqui — se algo falhar antes,
     nada some). Mini-barra sticky por seção (contida no container),
     barra de ferramentas mobile que encolhe ao rolar fundo,
     progresso de leitura (CSS scroll-timeline quando há suporte;
     aqui só o fallback) e voltar-ao-topo. Um único handler de
     rolagem estrangulado por rAF cuida de tudo. */

  function initScrollExperience() {
    var sections = $$('.area-section');
    var tools = $('.portal-tools');
    var header = $('.site-header');
    var mainEl = $('main');
    var toTop = $('[data-to-top]');
    var progressBar = $('.reading-progress span');
    var supportsTimeline =
      window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()');

    /* --- reveal por área, direção alternando --- */
    var revealDirs = [
      { x: '-20px', r: '-.7deg' },
      { x: '0px', r: '0deg' },
      { x: '20px', r: '.7deg' }
    ];
    sections.forEach(function (section, i) {
      var dir = revealDirs[i % revealDirs.length];
      section.style.setProperty('--reveal-x', dir.x);
      section.style.setProperty('--reveal-r', dir.r);
      $$('.module-card', section).forEach(function (card, j) {
        card.style.setProperty('--card-i', String(j));
      });
    });

    function settle(section) {
      section.classList.add('is-revealed', 'is-settled');
    }
    function reveal(section) {
      if (section.classList.contains('is-revealed')) return;
      section.classList.add('is-revealed');
      /* 650ms + atraso máximo (8 x 70ms) + folga: aposenta a
         animação p/ filtrar nunca reiniciá-la. */
      window.setTimeout(function () {
        section.classList.add('is-settled');
      }, 1350);
    }

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      sections.forEach(settle);
    } else {
      document.documentElement.classList.add('reveal-ready');
      var revealObserver = new IntersectionObserver(
        function (observed) {
          observed.forEach(function (entry) {
            if (entry.isIntersecting) {
              reveal(entry.target);
              revealObserver.unobserve(entry.target);
            } else if (entry.boundingClientRect.top < 0) {
              /* Já passou (âncora/URL filtrada): mostra sem animar */
              settle(entry.target);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
      );
      sections.forEach(function (section) {
        revealObserver.observe(section);
      });
    }

    /* --- mini-barra de área acompanhando (sticky contido) --- */
    var bars = sections.map(function (section) {
      var container = $('.container', section) || section;
      var head = $('.area-head', section);
      var eyebrow = $('.eyebrow', section);
      var title = $('.area-title', section);
      if (!head || !title) return null;
      var parts = eyebrow ? eyebrow.textContent.split('·') : [];
      var bar = document.createElement('div');
      bar.className = 'area-sticky';
      bar.setAttribute('aria-hidden', 'true');
      var num = document.createElement('span');
      num.className = 'area-sticky__num';
      num.textContent = (parts[0] || '').trim();
      var name = document.createElement('span');
      name.className = 'area-sticky__title';
      name.textContent = title.textContent.trim();
      var count = document.createElement('span');
      count.className = 'area-sticky__count';
      count.textContent = (parts[1] || '').trim();
      var prog = document.createElement('span');
      prog.className = 'area-sticky__progress';
      bar.appendChild(num);
      bar.appendChild(name);
      bar.appendChild(count);
      bar.appendChild(prog);
      container.insertBefore(bar, head);
      return { section: section, head: head, title: title, bar: bar };
    }).filter(Boolean);

    /* --- voltar ao topo --- */
    if (toTop) {
      toTop.hidden = false;
      toTop.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
        /* O botão some ao chegar no topo: o foco vai p/ o título,
           não cai no body. */
        var heading = $('#titulo-portal');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      });
    }

    var compact = false;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || 0;
      var vh = window.innerHeight || 1;

      /* Barra mobile encolhe ao rolar fundo, volta perto do topo
         (histerese: 520 p/ encolher, 200 p/ expandir). */
      if (tools) {
        if (!compact && y > 520) compact = true;
        else if (compact && y < 200) compact = false;
        tools.classList.toggle('is-compact', compact);

        /* Fim do catálogo: a barra sticky é contida pelo <main> e,
           sem isto, o rodapé a empurra para cima fatiando a
           fileira de chips sob o header. Quando o fim do <main>
           alcança a pilha sticky, a barra estaciona (some com
           fade, CSS .is-parked) em vez de fatiar; rolar p/ cima
           traz de volta. Com o foco dentro dela (teclado na
           busca/chips) ela fica — esconder roubaria o foco. */
        var parked = false;
        if (mainEl && window.innerWidth < 1024) {
          var stackBottom =
            (header ? header.getBoundingClientRect().height : 64) +
            tools.getBoundingClientRect().height;
          parked =
            mainEl.getBoundingClientRect().bottom <= stackBottom + 24 &&
            !tools.contains(document.activeElement);
        }
        tools.classList.toggle('is-parked', parked);
      }

      if (toTop) {
        toTop.classList.toggle('is-on', y > Math.max(900, vh * 1.2));
      }

      if (progressBar && !supportsTimeline) {
        var max = document.documentElement.scrollHeight - vh;
        var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressBar.style.transform = 'scaleX(' + ratio + ')';
      }

      /* Área atual: cabeçalho já passou sob o sticky e a seção
         ainda não acabou. Só a barra dela acende. */
      /* Faixa de área colada na pilha (sem vão): o topo dela é
         header+ferramentas, e ela acende quando o título passa
         para baixo desse ponto. */
      var stickyTop = header ? header.getBoundingClientRect().height : 64;
      if (tools && window.innerWidth < 1024) {
        stickyTop += tools.getBoundingClientRect().height;
      }
      bars.forEach(function (item) {
        if (item.section.hidden) {
          item.bar.classList.remove('is-on');
          return;
        }
        var rect = item.section.getBoundingClientRect();
        /* Acende quando o título da área passa sob o sticky
           (a descrição ainda pode estar saindo por baixo dela) */
        var titleRect = item.title.getBoundingClientRect();
        /* Desliga quando a seção já está saindo (último terço da
           tela): no fim da página a faixa não fica acesa sobre a
           nota do catálogo/rodapé, e a passagem p/ a próxima área
           acontece sem duas faixas disputando a pilha. */
        var on =
          titleRect.bottom <= stickyTop + 4 &&
          rect.bottom > Math.max(stickyTop + 56, vh * 0.35);
        item.bar.classList.toggle('is-on', on);
        if (on) {
          var span = Math.max(1, rect.height - vh * 0.4);
          var done = Math.min(1, Math.max(0, (stickyTop - rect.top) / span));
          item.bar.style.setProperty('--area-progress', String(done));
        }
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(update);
      else update();
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  }

  /* ---------- arranque ---------- */

  function init() {
    initMeasure();
    initMenu();
    initScrollExperience();
    initCatalog();
    /* Cascata de carga dos cards: 650ms + atraso máximo de 640ms.
       Aos 1,5s ela já acabou; marcar o fim impede reinício quando
       a cascata de filtragem (.is-entering) entrar e sair. */
    window.setTimeout(function () {
      document.documentElement.classList.add('is-load-anim-done');
    }, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
