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
 * casado. Estado espelhado na URL (?pagina=&busca=&area=&por=; o
 * antigo ?q= ainda é lido) e lido na carga, então o link filtrado é
 * compartilhável (escopo da busca em ?escopo=titulo|arquivo|
 * descricao; contagens dos chips acompanham a busca; link com
 * parâmetro inválido vira aviso visível, nunca erro silencioso).
 * Paginação real sobre os resultados filtrados
 * (12 por página; seletor 6/12/24/60), preservando o agrupamento
 * por área: a página fatia a lista casada e só as áreas com card na
 * página aparecem. Trocar de página faz pushState (Voltar restaura
 * página/busca/área via popstate); buscar/filtrar volta p/ a página
 * 1 com replaceState, p/ digitar não encher o histórico. Sem JS, a
 * navegação de páginas fica oculta e o catálogo inteiro aparece.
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
 *   paginação ..... [data-pagination] (nav) com [data-pagination-controls],
 *                   [data-pagination-status] e select [data-per-page]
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
      /* Publica só o que mudou: reescrever a mesma variável
         invalida estilo da página inteira à toa. */
      if (headerH > 0 && headerH !== lastHeader) {
        root.style.setProperty('--header-h', headerH + 'px');
      }
      if (toolsH > 0 && toolsH !== lastTools) {
        root.style.setProperty('--tools-h', toolsH + 'px');
      }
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
    var scopeSelect = $('[data-search-scope]');
    var noticeEl = $('[data-portal-notice]');
    var noticeText = noticeEl ? $('[data-notice-text]', noticeEl) : null;
    var noticeClose = noticeEl ? $('[data-notice-close]', noticeEl) : null;

    /* Escopo da busca: tudo (título+arquivo+descrição+sinônimos) ou
       um campo só. Sinônimo só entra em "tudo" — nos escopos
       estreitos o casamento é sempre visível no card. */
    var SCOPES = {
      all: null,
      title: ['title'],
      path: ['path'],
      desc: ['desc']
    };
    var SCOPE_URL = { title: 'titulo', path: 'arquivo', desc: 'descricao' };
    var SCOPE_LABEL = {
      title: 'só no título', path: 'só no arquivo', desc: 'só na descrição'
    };
    var searchScope = 'all';
    var urlIssues = [];

    /* Aviso inline (erro recuperável): parâmetro de link inválido,
       página além do fim, cópia que falhou. role=status no HTML;
       fechar devolve o foco p/ a busca se ele estava no aviso. */
    function showNotice(message) {
      if (!noticeEl || !noticeText) return;
      noticeText.textContent = message;
      show(noticeEl);
    }
    function hideNotice() {
      if (noticeEl) hide(noticeEl);
    }
    if (noticeClose) {
      noticeClose.addEventListener('click', function () {
        hideNotice();
        if (input) input.focus();
      });
    }
    function syncScopeSelect() {
      if (scopeSelect && scopeSelect.value !== searchScope) {
        scopeSelect.value = searchScope;
      }
      var box = input && input.closest ? input.closest('.search-box') : null;
      if (box) box.classList.toggle('is-scoped', searchScope !== 'all');
    }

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
       (?pagina=&busca=&area=&por=) tem prioridade sobre o HTML e
       sobre autofill. */
    var activeCategory = 'all';
    chips.forEach(function (chip) {
      if (chip.getAttribute('aria-pressed') === 'true') {
        activeCategory = chip.getAttribute('data-filter-category') || 'all';
      }
    });

    /* Paginação: 12 por página (grade desktop de 3-4 colunas fecha
       em 3-4 fileiras; no mobile é uma rolagem razoável até a
       navegação). O seletor oferece 6/12/24/60 ("60" = catálogo
       inteiro numa página, p/ quem prefere a lista completa). */
    var PER_PAGE_OPTIONS = [6, 12, 24, 60];
    var DEFAULT_PER_PAGE = 12;
    var currentPage = 1;
    var perPage = DEFAULT_PER_PAGE;
    /* Ordem dos casados no último apply (p/ âncora de área saber em
       que página a área começa) e intenção de foco pós-troca. */
    var lastMatched = [];
    var pendingFocus = null; /* 'catalog' | 'current-page' | null */

    function parsePageParam(raw) {
      var n = parseInt(raw, 10);
      return isFinite(n) && n > 0 ? Math.min(n, 9999) : 1;
    }
    function parsePerPageParam(raw) {
      var n = parseInt(raw, 10);
      return PER_PAGE_OPTIONS.indexOf(n) !== -1 ? n : DEFAULT_PER_PAGE;
    }

    /* Lê busca/área/página/tamanho da URL p/ o estado. Usado na
       carga e no popstate (Voltar/Avançar). Retorna true se a URL
       trazia ?pagina= explícito (a âncora de área só manda na
       página quando não há página explícita). */
    function readUrlState() {
      var params;
      try {
        params = new URLSearchParams(window.location.search);
      } catch (err) {
        return false;
      }
      urlIssues = [];
      var area = params.get('area');
      if (area && area !== 'all' && !areaSet[area]) {
        urlIssues.push(
          'O link trazia uma área que não existe — mostrei todas as áreas.'
        );
      }
      activeCategory =
        area && (area === 'all' || areaSet[area]) ? area : 'all';
      /* ?busca= é o nome atual; ?q= (links antigos) segue aceito. */
      var term = params.get('busca');
      if (term === null) term = params.get('q');
      if (term && term.length > 120) {
        urlIssues.push('A busca do link era longa demais — usei os 120 primeiros caracteres.');
      }
      if (input) input.value = (term || '').slice(0, 120);
      var escopo = params.get('escopo');
      var scopeByUrl = {
        titulo: 'title', title: 'title',
        arquivo: 'path', path: 'path',
        descricao: 'desc', desc: 'desc', tudo: 'all', all: 'all'
      };
      if (escopo && !scopeByUrl[escopo]) {
        urlIssues.push('O link trazia um escopo de busca desconhecido — busquei em tudo.');
      }
      searchScope = (escopo && scopeByUrl[escopo]) || 'all';
      syncScopeSelect();
      if (params.has('por') &&
          PER_PAGE_OPTIONS.indexOf(parseInt(params.get('por'), 10)) === -1) {
        urlIssues.push('O link pedia um tamanho de página inválido — usei 12 por página.');
      }
      perPage = parsePerPageParam(params.get('por'));
      if (params.has('pagina')) {
        var rawPage = parseInt(params.get('pagina'), 10);
        if (!isFinite(rawPage) || rawPage < 1) {
          urlIssues.push('O link trazia uma página inválida — abri a primeira.');
        }
      }
      currentPage = parsePageParam(params.get('pagina'));
      return params.has('pagina');
    }
    var urlHadPage = readUrlState();
    /* Hash capturado antes do primeiro apply: o syncUrl pode removê-lo
       (âncora de área fora da página 1) antes de a lógica de carga
       decidir virar a página p/ a área. */
    var initialHash = window.location.hash;

    function currentTerm() {
      return input ? input.value.trim() : '';
    }

    /* Em que página (no estado atual) começa a área da seção:
       posição do primeiro card casado dela na lista fatiada. */
    function pageOfSection(section) {
      for (var i = 0; i < lastMatched.length; i++) {
        if (lastMatched[i].section === section) {
          return Math.floor(i / perPage) + 1;
        }
      }
      return null;
    }

    /* Espelha o estado na URL. Buscar/filtrar usa replaceState
       (digitar não pode encher o botão Voltar); trocar de página ou
       de tamanho usa pushState, p/ Voltar restaurar a página.
       Valores padrão (página 1, 12/página, Todas, busca vazia) e o
       legado ?q= somem da URL; parâmetros alheios são preservados.
       Âncora de área (#workflows) só fica se a página atual contém
       o começo da área — senão recarregar cairia noutra página. */
    function syncUrl(term, push) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.delete('q');
        if (term) url.searchParams.set('busca', term);
        else url.searchParams.delete('busca');
        if (activeCategory !== 'all') {
          url.searchParams.set('area', activeCategory);
        } else {
          url.searchParams.delete('area');
        }
        if (currentPage > 1) {
          url.searchParams.set('pagina', String(currentPage));
        } else {
          url.searchParams.delete('pagina');
        }
        if (perPage !== DEFAULT_PER_PAGE) {
          url.searchParams.set('por', String(perPage));
        } else {
          url.searchParams.delete('por');
        }
        if (searchScope !== 'all') {
          url.searchParams.set('escopo', SCOPE_URL[searchScope]);
        } else {
          url.searchParams.delete('escopo');
        }
        if (url.hash && url.hash.length > 1) {
          var hashId = url.hash.slice(1);
          for (var i = 0; i < sections.length; i++) {
            if (sections[i].id === hashId) {
              if (pageOfSection(sections[i]) !== currentPage) {
                url.hash = '';
              }
              break;
            }
          }
        }
        if (url.href !== window.location.href) {
          if (push) window.history.pushState(null, '', url.href);
          else window.history.replaceState(null, '', url.href);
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
       aria-hidden) que desliza SÓ via transform: base fixa de
       100×44px e scaleX/scaleY p/ o tamanho do chip (animar
       width/height, como o CSS previa, forçava layout por frame;
       a transição inline abaixo vence a da folha). offsetLeft/Top
       são relativos à fileira (position:relative no CSS), então
       funciona rolando no mobile e quebrando em 2 linhas no desktop.
       Reduced-motion: sem transição (a inline não pode vencer a
       media query da folha, então o JS decide). */
    var chipIndicator = null;
    var CHIP_BASE_W = 100;
    var CHIP_BASE_H = 44;
    var chipTransition =
      'transform 440ms cubic-bezier(.22,1.15,.36,1)';
    var cachedGutter = null;

    function positionChipIndicator(instant) {
      var chip = activeChip();
      if (!chipIndicator || !chip || !chipsContainer) return;
      var still = instant || prefersReducedMotion();
      if (still) chipsContainer.classList.add('is-indicator-instant');
      chipIndicator.style.transition = still ? 'none' : chipTransition;
      /* Leituras juntas, antes da escrita (sem intercalar). */
      var left = chip.offsetLeft;
      var top = chip.offsetTop;
      var scaleX = chip.offsetWidth / CHIP_BASE_W;
      var scaleY = chip.offsetHeight / CHIP_BASE_H;
      chipIndicator.style.transform =
        'translate(' + left + 'px,' + top + 'px) scale(' +
        scaleX.toFixed(4) + ',' + scaleY.toFixed(4) + ')';
      if (still) {
        void chipsContainer.offsetWidth; /* fixa sem animar */
        chipsContainer.classList.remove('is-indicator-instant');
        chipIndicator.style.transition =
          prefersReducedMotion() ? 'none' : chipTransition;
      }
    }

    /* Reposicionamentos de resize/RO/fonte em rajada viram um só
       por frame (o RO observa a fileira + cada chip: sem isto,
       girar a tela disparava dezenas de leituras/escritas). */
    var chipFrameQueued = false;
    function scheduleChipPosition() {
      cachedGutter = null;
      if (chipFrameQueued) return;
      chipFrameQueued = true;
      var run = function () {
        chipFrameQueued = false;
        positionChipIndicator(true);
        updateChipScrollAffordance();
      };
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(run);
      } else {
        run();
      }
    }

    /* Affordance de rolagem da fileira: marca p/ que lado ainda há
       chip fora da vista e o CSS desenha o fade só nessa borda.
       .is-scroll-measured avisa que a medição já rodou — sem ela o
       CSS mantém o fade à direita (estado inicial). */
    var affordanceState = '';
    var affordanceQueued = false;
    function updateChipScrollAffordance() {
      if (!chipsContainer) return;
      var maxScroll = chipsContainer.scrollWidth - chipsContainer.clientWidth;
      var left = chipsContainer.scrollLeft;
      var state = (left > 4 ? 'L' : '') +
        (left < maxScroll - 4 ? 'R' : '');
      if (state === affordanceState) return; /* escrita só na troca */
      affordanceState = state;
      chipsContainer.classList.add('is-scroll-measured');
      chipsContainer.classList.toggle('can-scroll-left', state.indexOf('L') !== -1);
      chipsContainer.classList.toggle('can-scroll-right', state.indexOf('R') !== -1);
    }
    /* Scroll da fileira dispara em rajada: no máximo uma medição
       por frame, nunca uma por evento. */
    function scheduleAffordance() {
      if (affordanceQueued) return;
      affordanceQueued = true;
      var run = function () {
        affordanceQueued = false;
        updateChipScrollAffordance();
      };
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(run);
      } else {
        run();
      }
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
      /* scroll-padding só muda com breakpoint: cacheado e
         invalidado no scheduleChipPosition (resize/RO/fonte),
         sem getComputedStyle a cada troca de chip. */
      if (cachedGutter === null) {
        cachedGutter = 20;
        if (window.getComputedStyle) {
          var parsed = parseFloat(
            window.getComputedStyle(chipsContainer).scrollPaddingLeft
          );
          if (parsed > 0) cachedGutter = parsed;
        }
      }
      var gutter = cachedGutter;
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
      /* Base fixa do scale (ver positionChipIndicator). */
      chipIndicator.style.width = CHIP_BASE_W + 'px';
      chipIndicator.style.height = CHIP_BASE_H + 'px';
      chipIndicator.style.transformOrigin = '0 0';
      chipsContainer.insertBefore(chipIndicator, chipsContainer.firstChild);
      chipsContainer.classList.add('has-chip-indicator');
      /* Fade das bordas acompanha a rolagem da fileira. */
      chipsContainer.addEventListener('scroll', scheduleAffordance, {
        passive: true
      });
      ensureActiveChipVisible(false);
      positionChipIndicator(true);
      updateChipScrollAffordance();
      scheduleChipPosition();
      /* Quebra de linha, zoom e fonte web mudam o lugar/tamanho do
         chip ativo e o quanto a fileira rola: reposiciona seco, sem
         deslizar, e remede o fade das bordas — coalescido por frame. */
      if ('ResizeObserver' in window) {
        var chipObserver = new ResizeObserver(scheduleChipPosition);
        chipObserver.observe(chipsContainer);
        chips.forEach(function (chip) { chipObserver.observe(chip); });
      } else {
        window.addEventListener('resize', scheduleChipPosition);
      }
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(scheduleChipPosition);
      }
      if (motionQuery && motionQuery.addEventListener) {
        motionQuery.addEventListener('change', scheduleChipPosition);
      }
    }

    /* A contagem é role=status: anuncia a fatia da página
       ("Mostrando 13–24 de 60 · página 2 de 5"), sem ecoar o termo
       digitado (o leitor de tela já sabe o que a pessoa escreveu;
       repetir a cada tecla é ruído). Formato curto de propósito:
       cabe numa linha mono de 320px sem empurrar a barra sticky. */
    function countText(total, term, start, end, totalPages) {
      if (total === 0) {
        if (term !== '') {
          return '0 resultados' +
            (searchScope !== 'all' ? ' · ' + SCOPE_LABEL[searchScope] : '');
        }
        if (activeCategory !== 'all') {
          return '0 módulos em ' + chipLabel(activeChip(), activeCategory);
        }
        return '0 módulos';
      }
      var scopeSuffix =
        term !== '' && searchScope !== 'all'
          ? ' · ' + SCOPE_LABEL[searchScope]
          : '';
      var text = 'Mostrando ' + start + '–' + end + ' de ' + total;
      if (totalPages > 1) {
        text += ' · página ' + currentPage + ' de ' + totalPages;
        if (activeCategory !== 'all') {
          text += ' em ' + chipLabel(activeChip(), activeCategory);
        }
      } else if (term !== '') {
        text += total === 1 ? ' resultado' : ' resultados';
      } else if (activeCategory !== 'all') {
        text += ' em ' + chipLabel(activeChip(), activeCategory);
      } else {
        text += total === 1 ? ' módulo' : ' módulos';
        text +=
          ' · ' + totalAreas + (totalAreas === 1 ? ' área' : ' áreas');
      }
      return text + scopeSuffix;
    }

    /* Pontuação de um card para os tokens buscados; -1 = não casa.
       Cada token precisa ser PREFIXO de algum token de algum campo
       ("core" casa "core"/"coretool", nunca "score"). Vale o melhor
       campo de cada token. */
    function scoreEntry(entry, queryTokens, scope) {
      var allowed = SCOPES[scope || searchScope];
      var total = 0;
      for (var t = 0; t < queryTokens.length; t++) {
        var token = queryTokens[t];
        var best = -1;
        for (var f = 0; f < entry.fields.length; f++) {
          var field = entry.fields[f];
          if (allowed && allowed.indexOf(field.name) === -1) continue;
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

    /* ---------- paginação ----------
       Navegação construída aqui (sem JS ela nem aparece: o nav nasce
       hidden no HTML e o catálogo inteiro fica visível). Botões de
       verdade, alvo ≥44px, aria-current na página atual e elipse
       quando há páginas demais p/ caber (ex.: 6/página = 10 páginas
       em 320px). Ícones: chevrons Lucide inline 18px, mesmo teto
       dos demais ícones de botão. */
    var paginationEl = $('[data-pagination]');
    var paginationControls = paginationEl
      ? $('[data-pagination-controls]', paginationEl)
      : null;
    var paginationStatus = paginationEl
      ? $('[data-pagination-status]', paginationEl)
      : null;
    var perPageSelect = paginationEl
      ? $('[data-per-page]', paginationEl)
      : null;
    var catalogTitle = $('#catalogo-titulo');

    var CHEVRON_LEFT =
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg>';
    var CHEVRON_RIGHT =
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg>';

    /* Janela de números: tudo se couber (≤7); senão primeira, última
       e vizinhas da atual, com '…' nos saltos. No mobile (<560px)
       a janela encolhe p/ primeira/atual/última — 7 alvos de 44px
       + elipses não cabem em 320px sem partir a fileira. */
    var compactPagination =
      window.matchMedia && window.matchMedia('(max-width: 559px)');
    function pageWindow(totalPages) {
      if (compactPagination && compactPagination.matches && totalPages > 5) {
        var keepCompact = { 1: true };
        keepCompact[totalPages] = true;
        keepCompact[currentPage] = true;
        if (currentPage === 1) keepCompact[2] = true;
        if (currentPage === totalPages) keepCompact[totalPages - 1] = true;
        var compactPages = Object.keys(keepCompact)
          .map(Number)
          .sort(function (a, b) { return a - b; });
        var compactWindow = [];
        compactPages.forEach(function (page, idx) {
          if (idx > 0 && page - compactPages[idx - 1] > 1) {
            compactWindow.push('…');
          }
          compactWindow.push(page);
        });
        return compactWindow;
      }
      if (totalPages <= 7) {
        var all = [];
        for (var i = 1; i <= totalPages; i++) all.push(i);
        return all;
      }
      var keep = { 1: true };
      keep[totalPages] = true;
      for (var p = currentPage - 1; p <= currentPage + 1; p++) {
        if (p >= 1 && p <= totalPages) keep[p] = true;
      }
      /* Nas bordas, completa a janela p/ não mostrar elipse à toa
         (página 1: 1 2 3 … 10, não 1 2 … 10). */
      if (currentPage <= 3) { keep[2] = true; keep[3] = true; keep[4] = true; }
      if (currentPage >= totalPages - 2) {
        keep[totalPages - 1] = true;
        keep[totalPages - 2] = true;
        keep[totalPages - 3] = true;
      }
      var pages = Object.keys(keep)
        .map(Number)
        .sort(function (a, b) { return a - b; });
      var window_ = [];
      pages.forEach(function (page, idx) {
        if (idx > 0 && page - pages[idx - 1] > 1) window_.push('…');
        window_.push(page);
      });
      return window_;
    }

    function paginationButton(label, page, options) {
      options = options || {};
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'pagination__btn' + (options.modifier ? ' ' + options.modifier : '');
      btn.setAttribute('data-page', String(page));
      btn.setAttribute('aria-label', options.ariaLabel || label);
      if (options.current) btn.setAttribute('aria-current', 'page');
      if (options.disabled) btn.disabled = true;
      btn.innerHTML = options.html || '';
      if (label) {
        var span = document.createElement('span');
        if (options.hideLabelOnMobile) {
          span.className = 'pagination__btn-label';
        }
        span.textContent = label;
        btn.appendChild(span);
      }
      return btn;
    }

    var lastPaginationRender = null;
    function renderPagination(total, start, end, totalPages) {
      if (!paginationEl || !paginationControls) return;
      lastPaginationRender = {
        total: total, start: start, end: end, totalPages: totalPages
      };
      if (total === 0) {
        hide(paginationEl);
        return;
      }
      show(paginationEl);
      if (paginationStatus) {
        paginationStatus.textContent =
          'Página ' + currentPage + ' de ' + totalPages +
          ' · mostrando ' + start + '–' + end + ' de ' + total +
          (total === 1 ? ' módulo' : ' módulos');
      }
      if (perPageSelect && perPageSelect.value !== String(perPage)) {
        perPageSelect.value = String(perPage);
      }
      var frag = document.createDocumentFragment();
      frag.appendChild(
        paginationButton('Anterior', currentPage - 1, {
          modifier: 'pagination__btn--prev',
          ariaLabel: 'Página anterior',
          disabled: currentPage <= 1,
          html: CHEVRON_LEFT,
          hideLabelOnMobile: true
        })
      );
      pageWindow(totalPages).forEach(function (item) {
        if (item === '…') {
          var ellipsis = document.createElement('span');
          ellipsis.className = 'pagination__ellipsis';
          ellipsis.setAttribute('aria-hidden', 'true');
          ellipsis.textContent = '…';
          frag.appendChild(ellipsis);
          return;
        }
        frag.appendChild(
          paginationButton(String(item), item, {
            modifier: 'pagination__btn--num',
            ariaLabel:
              item === currentPage
                ? 'Página ' + item + ' (atual)'
                : 'Ir para a página ' + item,
            current: item === currentPage
          })
        );
      });
      frag.appendChild(
        paginationButton('Próxima', currentPage + 1, {
          modifier: 'pagination__btn--next',
          ariaLabel: 'Próxima página',
          disabled: currentPage >= totalPages,
          hideLabelOnMobile: true
        })
      );
      /* Chevron depois do rótulo no "Próxima" (ordem de leitura). */
      var nextBtn = frag.lastChild;
      nextBtn.insertAdjacentHTML('beforeend', CHEVRON_RIGHT);
      paginationControls.textContent = '';
      paginationControls.appendChild(frag);
    }

    /* Leva a vista p/ o topo do catálogo (sob header+ferramentas,
       via scroll-padding do html) sem animar a rolagem: troca de
       página é salto, como carregar outra página; quem anima é a
       cascata dos cards. */
    function scrollToCatalog() {
      var target = toolsEl || catalogTitle;
      if (!target) return;
      var root = document.documentElement;
      var previous = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      target.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = previous;
    }

    var firstApply = true;
    var enterTimer = null;

    /* options: { staggerAll, resetPage, push, pageChange } — o
       booleano antigo (apply(true) = cascata em todos) segue aceito. */
    function apply(options) {
      if (typeof options === 'boolean') options = { staggerAll: options };
      options = options || {};
      var staggerAll = !!options.staggerAll;
      var term = currentTerm();
      var queryTokens = tokensOf(term);
      /* Buscar/filtrar sempre recomeça da página 1; trocar de página
         não usa âncora de rolagem (salta p/ o topo do catálogo). */
      if (options.resetPage) currentPage = 1;
      /* Colapso por área é só visual da página atual: qualquer
         nova filtragem/página reabre tudo, p/ nenhum resultado
         ficar escondido atrás de um colapso antigo. */
      if (!firstApply) expandAllAreas();
      var anchor =
        firstApply || options.pageChange ? null : captureAnchor();
      var sectionHasVisible = new Map();
      var entered = [];
      var visibleCards = [];

      /* 1) Quem casa com busca+área (ainda sem fatiar a página). */
      entries.forEach(function (entry) {
        var matchesArea =
          activeCategory === 'all' || entry.category === activeCategory;
        entry.score = queryTokens.length
          ? scoreEntry(entry, queryTokens)
          : 0;
        entry.matched = matchesArea && entry.score >= 0;
        /* Casou só por sinônimo (sem trecho visível p/ destacar):
           o card ganha a nota "casou por palavra-chave". */
        entry.viaSynonym = !!(
          queryTokens.length && entry.score >= 0 && searchScope === 'all' &&
          !entry.fields.some(function (field) {
            return field.el && queryTokens.some(function (token) {
              return field.tokens.some(function (candidate) {
                return candidate.indexOf(token) === 0;
              });
            });
          })
        );
      });

      /* Contagens dos chips acompanham busca+escopo (ignoram a área
         ativa: cada chip mostra quantos resultados ele traria).
         Área sem resultado ganha .is-zero (tracejado), sem
         desabilitar — clicar ainda mostra o estado vazio útil. */
      var countsByArea = { all: 0 };
      entries.forEach(function (entry) {
        if (entry.score >= 0) {
          countsByArea.all += 1;
          countsByArea[entry.category] =
            (countsByArea[entry.category] || 0) + 1;
        }
      });
      chips.forEach(function (chip) {
        var cat = chip.getAttribute('data-filter-category') || 'all';
        var n = countsByArea[cat] || 0;
        var countSpan = $('.chip-count', chip);
        if (countSpan && countSpan.textContent !== String(n)) {
          countSpan.textContent = String(n);
        }
        chip.classList.toggle('is-zero', n === 0 && cat !== activeCategory);
      });
      positionChipIndicator(true);
      updateChipScrollAffordance();

      var reordered = reorderGrids(queryTokens.length > 0);

      /* 2) Ordem de exibição = ordem no DOM depois do ranking
         (áreas na ordem da prancha, ranking dentro de cada área).
         A página fatia ESSA lista, então o agrupamento por área e
         os cabeçalhos sobrevivem à paginação. */
      var matched = [];
      var gridsSeen = [];
      entries.forEach(function (entry) {
        var grid = entry.grid;
        if (!grid || gridsSeen.indexOf(grid) !== -1) return;
        gridsSeen.push(grid);
        Array.prototype.forEach.call(grid.children, function (child) {
          var childEntry = entryByCard.get(child);
          if (childEntry && childEntry.matched) matched.push(childEntry);
        });
      });
      /* Cards fora de grade conhecida (HTML futuro) não somem. */
      entries.forEach(function (entry) {
        if (entry.matched && matched.indexOf(entry) === -1) {
          matched.push(entry);
        }
      });
      lastMatched = matched;

      /* 3) Fatia da página, com clamp: ?pagina=99 cai na última. */
      var total = matched.length;
      var totalPages = Math.max(1, Math.ceil(total / perPage));
      if (currentPage > totalPages) {
        if (firstApply || options.pageChange) {
          urlIssues.push(
            'Essa página não existe nos resultados atuais — abri a última (' +
              totalPages + ').'
          );
        }
        currentPage = totalPages;
      }
      if (currentPage < 1) currentPage = 1;
      var startIndex = (currentPage - 1) * perPage;
      var pageEntries = matched.slice(startIndex, startIndex + perPage);
      var onPage = new Set(pageEntries);
      var start = total === 0 ? 0 : startIndex + 1;
      var end = startIndex + pageEntries.length;

      entries.forEach(function (entry) {
        entry.visible = onPage.has(entry);
        if (entry.visible) {
          if (entry.section) sectionHasVisible.set(entry.section, true);
          visibleCards.push(entry.card);
          if (!entry.wasVisible) entered.push(entry.card);
        }
      });

      entries.forEach(function (entry) {
        if (entry.visible) {
          show(entry.card);
        } else {
          entry.card.classList.remove('is-entering');
          hide(entry.card);
        }
        entry.wasVisible = entry.visible;
      });

      /* Seção de área sem nenhum card NA PÁGINA some inteira
         (cabeçalho junto); área que atravessa a virada de página
         reaparece com o cabeçalho na página seguinte. */
      sections.forEach(function (section) {
        if (sectionHasVisible.get(section)) show(section);
        else hide(section);
      });

      /* Destaque só nos cards visíveis; sem busca, restaura quem tinha
         <mark> (inclusive os escondidos pelo filtro de área). */
      var allowedFields = SCOPES[searchScope];
      entries.forEach(function (entry) {
        if (entry.noteEl) {
          if (entry.visible && entry.viaSynonym) show(entry.noteEl);
          else hide(entry.noteEl);
        }
        if (!entry.visible && queryTokens.length) return;
        entry.fields.forEach(function (field) {
          if (!field.el) return;
          var inScope =
            !allowedFields || allowedFields.indexOf(field.name) !== -1;
          renderHighlight(field, inScope ? queryTokens : []);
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

      if (countEl) {
        countEl.textContent = countText(total, term, start, end, totalPages);
      }
      renderPagination(total, start, end, totalPages);
      if (emptyEl) {
        if (total === 0) {
          updateEmptyState(term, queryTokens);
          show(emptyEl);
        } else hide(emptyEl);
      }
      if (urlIssues.length) {
        showNotice(urlIssues.join(' '));
        urlIssues = [];
      }

      /* Botões de limpar: o × aparece com texto; "limpar tudo" fora do
         estado vazio só aparece quando há filtro/busca ativos. */
      clearInputBtns.forEach(function (btn) {
        if (term !== '') show(btn);
        else hide(btn);
      });
      var filtering =
        term !== '' || activeCategory !== 'all' || searchScope !== 'all';
      clearAllBtns.forEach(function (btn) {
        var inEmpty = emptyEl && emptyEl.contains(btn);
        if (inEmpty || filtering) show(btn);
        else hide(btn);
      });

      if (!options.noSync) syncUrl(term, !!options.push);
      restoreAnchor(anchor);

      /* Foco gerenciado na troca de página: a navegação é
         reconstruída a cada apply (o botão clicado deixa de
         existir), então o foco vai p/ o título do catálogo — a
         contagem role=status anuncia a nova fatia e o próximo Tab
         cai na busca. No popstate, devolve o foco ao botão da
         página atual se ele estava na navegação. */
      if (pendingFocus === 'catalog' && catalogTitle) {
        catalogTitle.focus({ preventScroll: true });
      } else if (pendingFocus === 'current-page' && paginationControls) {
        var currentBtn = $('[aria-current="page"]', paginationControls);
        if (currentBtn) currentBtn.focus({ preventScroll: true });
      }
      pendingFocus = null;
    }

    /* Troca de página explícita (botão, âncora de área, seletor):
       pushState + cascata nos cards da nova página + topo do
       catálogo + foco no título. Página igual à atual: nada. */
    function goToPage(page, options) {
      options = options || {};
      var totalPages = Math.max(1, Math.ceil(lastMatched.length / perPage));
      page = Math.min(Math.max(1, page), totalPages);
      if (page === currentPage && !options.force) return false;
      currentPage = page;
      pendingFocus = options.focus === false ? null : 'catalog';
      apply({
        staggerAll: true,
        push: !options.noPush,
        noSync: !!options.noSync,
        pageChange: true
      });
      if (options.scroll !== false) scrollToCatalog();
      return true;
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
      apply({ resetPage: true });
      pulseSearchBox();
      if (refocus) input.focus();
    }

    function clearAll(refocus) {
      activeCategory = 'all';
      searchScope = 'all';
      syncScopeSelect();
      if (input) input.value = '';
      syncChips({ animate: true });
      apply({ staggerAll: true, resetPage: true });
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
        apply({ staggerAll: true, resetPage: true });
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
        timer = window.setTimeout(function () {
          apply({ resetPage: true });
        }, 120);
      });
      /* O × nativo de type=search dispara "search": aplica na hora. */
      input.addEventListener('search', function () {
        window.clearTimeout(timer);
        apply({ resetPage: true });
      });
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && input.value !== '') {
          event.preventDefault();
          window.clearTimeout(timer);
          clearSearch(false);
        } else if (event.key === 'Enter') {
          event.preventDefault();
          window.clearTimeout(timer);
          apply({ resetPage: true });
        }
      });
      /* Se a busca estiver dentro de um <form>, nunca recarregar a página. */
      var form = input.closest ? input.closest('form') : null;
      if (form) {
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          apply({ resetPage: true });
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
          clearInputBtns.indexOf(btn) === -1 &&
          !btn.hasAttribute('data-empty-action') &&
          !btn.hasAttribute('data-empty-suggest')
        ) {
          btn.addEventListener('click', function () {
            clearAll(true);
          });
        }
      });
    }

    /* Escopo: trocar refiltra da página 1 e espelha na URL. */
    if (scopeSelect) {
      scopeSelect.addEventListener('change', function () {
        searchScope = SCOPES.hasOwnProperty(scopeSelect.value)
          ? scopeSelect.value
          : 'all';
        syncScopeSelect();
        apply({ staggerAll: true, resetPage: true });
      });
    }

    /* Estado vazio útil: diz o que foi buscado (termo, área, escopo)
       e oferece as saídas que realmente têm resultado — outra área
       ou escopo maior — com a contagem de cada uma, além de termos
       comuns. Nada de beco sem saída. */
    var emptyTitle = emptyEl ? $('[data-empty-title]', emptyEl) : null;
    var emptyText = emptyEl ? $('[data-empty-text]', emptyEl) : null;
    var emptyAllAreasBtn = emptyEl
      ? $('[data-empty-action="all-areas"]', emptyEl) : null;
    var emptyAllScopeBtn = emptyEl
      ? $('[data-empty-action="all-scope"]', emptyEl) : null;

    function updateEmptyState(term, queryTokens) {
      if (!emptyEl) return;
      var where = [];
      if (term) where.push('“' + term + '”');
      if (activeCategory !== 'all') {
        where.push('em ' + chipLabel(activeChip(), activeCategory));
      }
      if (term && searchScope !== 'all') where.push(SCOPE_LABEL[searchScope]);
      if (emptyTitle) {
        emptyTitle.textContent = term
          ? 'Nenhum módulo para ' + where.join(' ')
          : 'Nenhum módulo encontrado';
      }
      if (emptyText) {
        emptyText.textContent =
          'Nada no catálogo bate com essa combinação. ' +
          (term
            ? 'Tente um termo mais curto (a busca casa pelo começo da palavra), o nome do arquivo ou uma das saídas abaixo.'
            : 'Limpe os filtros para ver o catálogo inteiro.');
      }
      var allAreas = 0;
      var allScope = 0;
      if (queryTokens.length) {
        entries.forEach(function (entry) {
          if (entry.score >= 0) allAreas += 1;
          var inArea =
            activeCategory === 'all' || entry.category === activeCategory;
          if (inArea && scoreEntry(entry, queryTokens, 'all') >= 0) {
            allScope += 1;
          }
        });
      }
      if (emptyAllAreasBtn) {
        if (activeCategory !== 'all' && allAreas > 0) {
          emptyAllAreasBtn.textContent =
            'Buscar em todas as áreas (' + allAreas + ')';
          show(emptyAllAreasBtn);
        } else hide(emptyAllAreasBtn);
      }
      if (emptyAllScopeBtn) {
        if (searchScope !== 'all' && allScope > 0) {
          emptyAllScopeBtn.textContent = 'Buscar em tudo (' + allScope + ')';
          show(emptyAllScopeBtn);
        } else hide(emptyAllScopeBtn);
      }
    }
    if (emptyAllAreasBtn) {
      emptyAllAreasBtn.addEventListener('click', function () {
        activeCategory = 'all';
        syncChips({ animate: true });
        apply({ staggerAll: true, resetPage: true });
        if (input) input.focus();
      });
    }
    if (emptyAllScopeBtn) {
      emptyAllScopeBtn.addEventListener('click', function () {
        searchScope = 'all';
        syncScopeSelect();
        apply({ staggerAll: true, resetPage: true });
        if (input) input.focus();
      });
    }
    if (emptyEl) {
      $$('[data-empty-suggest]', emptyEl).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (input) input.value = btn.getAttribute('data-empty-suggest') || '';
          activeCategory = 'all';
          searchScope = 'all';
          syncScopeSelect();
          syncChips({ animate: true });
          apply({ staggerAll: true, resetPage: true });
          if (input) input.focus();
        });
      });
    }

    /* ---------- copiar caminho + colapso por área ----------
       Botões injetados pelo JS (sem JS, nada disso aparece e o
       catálogo segue inteiro). Ícones Lucide 18px, teto do CSS. */
    var COPY_ICON =
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
    var CHECK_ICON =
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>';
    var CHEVRON_DOWN =
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        /* Rejeição (permissão/foco) também cai p/ o fallback. */
        return navigator.clipboard.writeText(text).catch(function () {
          return copyTextFallback(text);
        });
      }
      return copyTextFallback(text);
    }
    function copyTextFallback(text) {
      return new Promise(function (resolve, reject) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        if (area.setSelectionRange) area.setSelectionRange(0, text.length);
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error('copy failed'));
      });
    }

    /* Botões "copiar prompt" do bloco Instalar: texto vem do <pre>
       alvo (fonte única no HTML); clipboard + fallback (copyText) e
       feedback no botão + status aria-live. Se tudo falhar, seleciona
       o texto p/ cópia manual em vez de fingir sucesso. */
    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      var target = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!target) return;
      var card = btn.closest ? btn.closest('.install-card') : null;
      var status = card ? card.querySelector('[data-copy-status]') : null;
      var label = btn.getAttribute('data-copy-label') || 'Copiar';
      var resetTimer = null;
      btn.addEventListener('click', function () {
        var text = target.textContent.trim();
        copyText(text).then(function () {
          btn.classList.add('is-copied');
          btn.innerHTML = CHECK_ICON + '<span>Copiado!</span>';
          if (status) {
            status.classList.remove('is-error');
            status.textContent = 'Copiado — é só colar na sua IA.';
          }
        }).catch(function () {
          btn.innerHTML = COPY_ICON + '<span>Não copiou</span>';
          if (status) {
            status.classList.add('is-error');
            status.textContent =
              'Não consegui copiar automaticamente — selecionei o texto, copie manualmente.';
          }
          try {
            var range = document.createRange();
            range.selectNodeContents(target);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          } catch (err) { /* seleção é só ajuda; status já avisou */ }
        }).then(function () {
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            btn.innerHTML = COPY_ICON + '<span>' + label + '</span>';
          }, 2600);
        });
      });
    });

    entries.forEach(function (entry) {
      var pathField = null;
      entry.fields.forEach(function (f) {
        if (f.name === 'path') pathField = f;
      });
      var footer = $('.module-card__footer', entry.card);
      var desc = $('.module-card__desc', entry.card);
      var note = document.createElement('p');
      note.className = 'module-card__match';
      note.textContent = 'Casou por palavra-chave';
      note.hidden = true;
      if (desc && desc.parentNode) {
        desc.parentNode.insertBefore(note, desc.nextSibling);
      }
      entry.noteEl = note;
      if (!footer || !pathField) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'module-card__copy';
      btn.setAttribute('aria-label', 'Copiar caminho ' + pathField.text);
      btn.innerHTML = COPY_ICON + '<span>Copiar caminho</span>';
      var link = $('.module-card__link', footer);
      footer.insertBefore(btn, link);
      var resetTimer = null;
      btn.addEventListener('click', function () {
        var label = btn.querySelector('span');
        copyText(pathField.text).then(function () {
          btn.classList.add('is-copied');
          btn.innerHTML = CHECK_ICON + '<span>Copiado</span>';
          hideNotice();
        }).catch(function () {
          btn.innerHTML = COPY_ICON + '<span>Não copiou</span>';
          showNotice(
            'Não consegui copiar automaticamente. O caminho é ' +
              pathField.text + ' — dá para copiar do card.'
          );
        }).then(function () {
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            btn.innerHTML = COPY_ICON + '<span>Copiar caminho</span>';
          }, 1800);
          if (label) label = btn.querySelector('span');
        });
      });
    });

    var areaCollapses = [];
    sections.forEach(function (section) {
      var head = $('.area-head', section);
      var grid = $('.module-grid', section);
      var title = $('.area-title', section);
      if (!head || !grid) return;
      if (!grid.id) grid.id = 'grade-' + (section.id || 'area');
      var areaName = title ? title.textContent.trim() : 'área';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'area-collapse';
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-controls', grid.id);
      btn.setAttribute('aria-label', 'Recolher área ' + areaName);
      btn.innerHTML = '<span>Recolher área</span>' + CHEVRON_DOWN;
      head.appendChild(btn);
      var note = document.createElement('p');
      note.className = 'area-collapsed-note';
      note.hidden = true;
      grid.parentNode.insertBefore(note, grid);
      var item = { section: section, grid: grid, btn: btn, note: note, name: areaName };
      areaCollapses.push(item);
      btn.addEventListener('click', function () {
        var collapsed = btn.getAttribute('aria-expanded') === 'true';
        setAreaCollapsed(item, collapsed);
      });
    });

    function setAreaCollapsed(item, collapsed) {
      item.btn.setAttribute('aria-expanded', String(!collapsed));
      item.btn.setAttribute(
        'aria-label',
        (collapsed ? 'Expandir área ' : 'Recolher área ') + item.name
      );
      var label = item.btn.querySelector('span');
      if (label) label.textContent = collapsed ? 'Expandir área' : 'Recolher área';
      item.grid.hidden = collapsed;
      if (collapsed) {
        var n = entries.filter(function (entry) {
          return entry.section === item.section && entry.visible;
        }).length;
        item.note.textContent =
          n + (n === 1 ? ' módulo' : ' módulos') +
          ' desta página recolhido' + (n === 1 ? '' : 's') +
          ' — a paginação não muda.';
        show(item.note);
      } else {
        hide(item.note);
      }
    }
    function expandAllAreas() {
      areaCollapses.forEach(function (item) {
        if (item.btn.getAttribute('aria-expanded') === 'false') {
          setAreaCollapsed(item, false);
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

    /* Cliques na navegação (delegação: os botões são reconstruídos
       a cada apply). Página atual e botões desabilitados não fazem
       nada; as demais trocam com pushState. */
    if (paginationControls) {
      paginationControls.addEventListener('click', function (event) {
        var btn = event.target.closest
          ? event.target.closest('[data-page]')
          : null;
        if (!btn || btn.disabled) return;
        goToPage(parseInt(btn.getAttribute('data-page'), 10));
      });
    }
    /* Cruzar o breakpoint mobile/desktop muda a janela de números:
       reconstrói só a navegação (sem refiltrar), devolvendo o foco
       ao botão atual se ele estava nela. */
    if (compactPagination && compactPagination.addEventListener) {
      compactPagination.addEventListener('change', function () {
        if (!lastPaginationRender) return;
        var focusInPagination =
          paginationEl &&
          document.activeElement &&
          paginationEl.contains(document.activeElement);
        var r = lastPaginationRender;
        renderPagination(r.total, r.start, r.end, r.totalPages);
        if (focusInPagination && paginationControls) {
          var currentBtn = $('[aria-current="page"]', paginationControls);
          if (currentBtn) currentBtn.focus({ preventScroll: true });
        }
      });
    }
    /* Tamanho da página: mantém a pessoa no mesmo ponto do
       catálogo (primeiro item visível vira âncora da nova fatia),
       registra no histórico e volta o foco ao título. */
    if (perPageSelect) {
      perPageSelect.addEventListener('change', function () {
        var next = parsePerPageParam(perPageSelect.value);
        if (next === perPage) return;
        var firstVisibleIndex = (currentPage - 1) * perPage;
        perPage = next;
        currentPage = Math.floor(firstVisibleIndex / perPage) + 1;
        pendingFocus = 'catalog';
        apply({ staggerAll: true, push: true, pageChange: true });
        scrollToCatalog();
      });
    }

    /* Voltar/Avançar: restaura página/busca/área/tamanho da URL sem
       empurrar entrada nova. Se o foco estava na navegação (que é
       reconstruída), ele volta p/ o botão da página atual. */
    window.addEventListener('popstate', function () {
      var focusInPagination =
        paginationEl &&
        document.activeElement &&
        paginationEl.contains(document.activeElement);
      readUrlState();
      syncChips();
      pendingFocus = focusInPagination ? 'current-page' : null;
      apply({ staggerAll: true, pageChange: true });
    });

    /* Âncoras de área (#core, #workflows… no rodapé/hero): com
       paginação, a área pode estar noutra página — o clique vira a
       página certa antes de rolar até a seção, em vez de apontar
       p/ uma seção escondida. Se o filtro atual exclui a área,
       deixa o comportamento padrão (nada a mostrar). */
    document.addEventListener('click', function (event) {
      var link = event.target.closest
        ? event.target.closest('a[href^="#"]')
        : null;
      if (!link) return;
      var id = link.getAttribute('href').slice(1);
      var section = null;
      sections.forEach(function (candidate) {
        if (candidate.id === id) section = candidate;
      });
      if (!section) return;
      var page = pageOfSection(section);
      if (page === null) return;
      event.preventDefault();
      if (page !== currentPage) {
        /* Sem sync aqui: replaceState mutaria a entrada atual e o
           Voltar cairia na página nova sem âncora. A entrada única
           página+hash é empurrada logo abaixo. */
        goToPage(page, {
          focus: false, scroll: false, noPush: true, noSync: true
        });
      }
      try {
        var url = new URL(window.location.href);
        if (currentPage > 1) {
          url.searchParams.set('pagina', String(currentPage));
        } else {
          url.searchParams.delete('pagina');
        }
        url.hash = id;
        if (url.href !== window.location.href) {
          window.history.pushState(null, '', url.href);
        }
      } catch (err) { /* sem URL, a rolagem abaixo ainda funciona */ }
      var root = document.documentElement;
      var previous = root.style.scrollBehavior;
      if (prefersReducedMotion()) root.style.scrollBehavior = 'auto';
      section.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = previous;
    });

    initChipIndicator();
    syncChips();
    apply();

    /* Carga com âncora de área e sem ?pagina=: abre já na página
       que contém a área (o navegador tentou rolar p/ a seção
       escondida; aqui a página vira e a rolagem é refeita). */
    if (!urlHadPage && initialHash.length > 1) {
      var hashId = initialHash.slice(1);
      sections.forEach(function (section) {
        if (section.id !== hashId) return;
        var page = pageOfSection(section);
        if (page !== null && page !== currentPage) {
          goToPage(page, { focus: false, scroll: false, noPush: true });
          /* Devolve a âncora à URL (o syncUrl inicial a removeu):
             ?pagina=2#workflows continua compartilhável. */
          try {
            var url = new URL(window.location.href);
            url.hash = hashId;
            window.history.replaceState(null, '', url.href);
          } catch (err) { /* rolagem abaixo não depende da URL */ }
          var root = document.documentElement;
          var previous = root.style.scrollBehavior;
          root.style.scrollBehavior = 'auto';
          section.scrollIntoView({ block: 'start' });
          root.style.scrollBehavior = previous;
        }
      });
    }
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
      /* Ligou reduced-motion no meio da sessão: tudo assentado
         na hora, sem esperar rolar até cada área. */
      if (motionQuery && motionQuery.addEventListener) {
        motionQuery.addEventListener('change', function () {
          if (!prefersReducedMotion()) return;
          sections.forEach(settle);
          document.documentElement.classList.remove('reveal-ready');
        });
      }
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

    /* Cache de layout: o update de scroll NÃO lê layout.
       Antes eram ~23 getBoundingClientRect + scrollHeight por
       frame (header, ferramentas, main e seção+título de cada
       área). Agora as posições de documento são medidas em lote
       no refreshCache (resize, ResizeObserver de main/áreas/
       ferramentas — cobre busca, filtro e paginação mudando
       alturas —, fonte e load) e o scroll só faz aritmética
       com scrollY. Escrita no DOM só quando o estado muda. */
    var cache = null;
    var cacheDirty = true;
    var lastParked = null;
    var lastToTop = null;
    var lastRatio = -1;

    function docTop(el) {
      var top = 0;
      var node = el;
      while (node) {
        top += node.offsetTop || 0;
        node = node.offsetParent;
      }
      return top;
    }

    function refreshCache() {
      cacheDirty = false;
      var y = window.scrollY || 0;
      /* Leituras todas juntas, nenhuma escrita no meio. */
      var headerH = header ? header.getBoundingClientRect().height : 64;
      var toolsH = tools ? tools.getBoundingClientRect().height : 0;
      var mainBottom = mainEl
        ? mainEl.getBoundingClientRect().bottom + y : Infinity;
      var barGeom = bars.map(function (item) {
        var top = docTop(item.section);
        var height = item.section.offsetHeight || 0;
        var titleBottom = item.title.getBoundingClientRect().bottom + y;
        return { top: top, height: height, titleBottom: titleBottom };
      });
      cache = {
        vh: window.innerHeight || 1,
        docH: document.documentElement.scrollHeight,
        headerH: headerH,
        toolsH: toolsH,
        mainBottom: mainBottom,
        bars: barGeom
      };
    }

    function update() {
      ticking = false;
      if (document.hidden) return; /* volta da aba recalcula */
      if (cacheDirty || !cache) refreshCache();
      var y = window.scrollY || 0;
      var vh = cache.vh;

      /* Barra mobile encolhe ao rolar fundo, volta perto do topo
         (histerese: 520 p/ encolher, 200 p/ expandir). */
      if (tools) {
        var nextCompact = compact;
        if (!compact && y > 520) nextCompact = true;
        else if (compact && y < 200) nextCompact = false;
        if (nextCompact !== compact) {
          compact = nextCompact;
          tools.classList.toggle('is-compact', compact);
          /* A altura da barra muda com o compacto: o RO abaixo
             invalida o cache p/ o próximo frame (1 refresh por
             travessia do limiar, não por frame). */
          cacheDirty = true;
          requestUpdate();
        }

        /* Fim do catálogo: a barra sticky é contida pelo <main> e,
           sem isto, o rodapé a empurra para cima fatiando a
           fileira de chips sob o header. Quando o fim do <main>
           alcança a pilha sticky, a barra estaciona (some com
           fade, CSS .is-parked) em vez de fatiar; rolar p/ cima
           traz de volta. Com o foco dentro dela (teclado na
           busca/chips) ela fica — esconder roubaria o foco. */
        var parked = mainEl
          ? cache.mainBottom - y <= cache.headerH + cache.toolsH + 24 &&
            !tools.contains(document.activeElement)
          : false;
        if (parked !== lastParked) {
          lastParked = parked;
          tools.classList.toggle('is-parked', parked);
        }
      }

      if (toTop) {
        var showTop = y > Math.max(900, vh * 1.2);
        if (showTop !== lastToTop) {
          lastToTop = showTop;
          toTop.classList.toggle('is-on', showTop);
        }
      }

      if (progressBar && !supportsTimeline) {
        var max = cache.docH - vh;
        var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        if (Math.abs(ratio - lastRatio) > 0.001) {
          lastRatio = ratio;
          progressBar.style.transform =
            'scaleX(' + ratio.toFixed(4) + ')';
        }
      }

      /* Área atual: cabeçalho já passou sob o sticky e a seção
         ainda não acabou. Só a barra dela acende. A faixa de área
         colada na pilha (sem vão): o topo dela é
         header+ferramentas, e ela acende quando o título passa
         para baixo desse ponto. */
      var stickyTop = cache.headerH + (tools ? cache.toolsH : 0);
      bars.forEach(function (item, index) {
        var geom = cache.bars[index];
        var on = false;
        if (!item.section.hidden && geom) {
          /* Desliga quando a seção já está saindo (último terço
             da tela): no fim da página a faixa não fica acesa
             sobre a nota do catálogo/rodapé, e a passagem p/ a
             próxima área acontece sem duas faixas disputando. */
          on = geom.titleBottom - y <= stickyTop + 4 &&
            geom.top + geom.height - y >
              Math.max(stickyTop + 56, vh * 0.35);
        }
        if (on !== item._barOn) {
          item._barOn = on;
          item.bar.classList.toggle('is-on', on);
        }
        if (on && geom) {
          var span = Math.max(1, geom.height - vh * 0.4);
          var done = Math.min(1, Math.max(0,
            (stickyTop - (geom.top - y)) / span));
          if (Math.abs(done - (item._barProgress || 0)) > 0.002) {
            item._barProgress = done;
            item.bar.style.setProperty('--area-progress',
              done.toFixed(4));
          }
        }
      });
    }

    function requestUpdate() {
      if (ticking || document.hidden) return;
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(update);
      else update();
    }

    function invalidateCache() {
      cacheDirty = true;
      requestUpdate();
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', invalidateCache, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) requestUpdate();
    });
    /* Altura do conteúdo muda sem resize da janela: busca,
       filtro, paginação, colapso de área, fonte, compacto da
       barra. O RO invalida; o refresh acontece no próximo
       frame, em lote. Sem RO, resize + load/fonte cobrem o
       essencial e o scroll segue com o cache da carga. */
    if ('ResizeObserver' in window) {
      try {
        var layoutObserver = new ResizeObserver(invalidateCache);
        if (mainEl) layoutObserver.observe(mainEl);
        if (tools) layoutObserver.observe(tools);
        if (header) layoutObserver.observe(header);
        sections.forEach(function (section) {
          layoutObserver.observe(section);
        });
      } catch (err) { /* cache da carga + resize seguem valendo */ }
    }
    if (document.fonts && document.fonts.ready &&
        document.fonts.ready.then) {
      document.fonts.ready.then(invalidateCache);
    }
    if (document.readyState !== 'complete') {
      window.addEventListener('load', invalidateCache, { once: true });
    }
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
