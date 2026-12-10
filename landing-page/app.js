/* Engineering Creative AI — landing (app.js)
   Vanilla, sem dependências. Melhoria progressiva: sem este
   arquivo a página continua legível e navegável (nav vira lista,
   código selecionável, conteúdo visível, FAQ nativo).
   Hooks: .menu-toggle/#site-nav, .copy-btn[data-copy],
   [data-reveal] sob html.js-reveal, .site-header.is-scrolled. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  if (!root) return;

  /* Só o JS adiciona .js — libera no CSS o botão copiar e o
     painel do menu mobile. Sem JS, nada disso aparece. */
  root.classList.add('js');

  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { /* matchMedia ausente: assume movimento permitido */ }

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

  /* ---------------------------------------------------- menu mobile
     aria-expanded + aria-label ("Abrir menu"/"Fechar menu"), fecha
     com Esc (devolve o foco), ao clicar num link, ao clicar fora e
     ao voltar para largura de desktop. Foco preso entre botão e
     painel enquanto aberto (DESIGN.md §6). */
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

    function setOpen(next, returnFocus) {
      if (open === next) return;
      open = next;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      panel.classList.toggle('is-open', open);
      if (!open && returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () { setOpen(!open, false); });

    panel.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a[href]')) {
        setOpen(false, false);
      }
    });

    doc.addEventListener('click', function (event) {
      if (!open) return;
      if (panel.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false, false);
    });

    doc.addEventListener('keydown', function (event) {
      if (!open) return;
      if (event.key === 'Escape' || event.key === 'Esc') {
        setOpen(false, true);
        return;
      }
      if (event.key !== 'Tab') return;
      var items = [toggle].concat(focusables());
      if (items.length < 2) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth >= 1024) setOpen(false, false);
      }, 150);
    }, { passive: true });
  }

  /* ---------------------------------------------------- botão copiar
     Texto literal de data-copy. navigator.clipboard com fallback
     execCommand; feedback "Copiado" por 2s, anunciado via
     aria-live no próprio botão. */
  function fallbackCopy(text) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
    doc.body.removeChild(area);
    return ok;
  }

  function initCopy() {
    qsa('.copy-btn').forEach(function (btn) {
      var label = btn.querySelector('.copy-label');
      var original = label ? label.textContent.trim() : 'Copiar';
      if (!btn.getAttribute('aria-live')) btn.setAttribute('aria-live', 'polite');

      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        if (!text) return;

        function feedback(ok) {
          window.clearTimeout(btn._copyTimer);
          btn.classList.toggle('is-copied', ok);
          if (label) label.textContent = ok ? 'Copiado' : 'Copie manualmente';
          btn._copyTimer = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            if (label) label.textContent = original;
          }, 2000);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () { feedback(true); },
            function () { feedback(fallbackCopy(text)); }
          );
        } else {
          feedback(fallbackCopy(text));
        }
      });
    });
  }

  /* ------------------------------------------------- reveal on scroll
     Só esconde (via html.js-reveal no CSS) se houver
     IntersectionObserver E movimento permitido. Sem JS, sem IO ou
     com prefers-reduced-motion: tudo visível desde o início.
     Uma vez só por elemento; stagger de 60ms, no máximo 4 degraus
     (0/60/120/180ms). Rede de segurança: o que já está na viewport
     aparece mesmo se o IO não disparar. */
  function initReveal() {
    var items = qsa('[data-reveal]');
    if (!items.length) return;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    root.classList.add('js-reveal');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);

        var siblings = el.parentElement
          ? qsa('[data-reveal]', el.parentElement)
          : [el];
        var index = siblings.indexOf(el);
        if (index > 0) {
          el.style.transitionDelay = String(Math.min(index, 3) * 60) + 'ms';
          window.setTimeout(function () { el.style.transitionDelay = ''; }, 900);
        }
        el.classList.add('is-visible');
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { observer.observe(el); });

    window.setTimeout(function () {
      items.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          observer.unobserve(el);
          el.classList.add('is-visible');
        }
      });
    }, 1200);
  }

  /* ------------------------------------------------ header com sombra */
  function initHeader() {
    var header = doc.querySelector('.site-header');
    if (!header) return;
    var ticking = false;

    function update() {
      ticking = false;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  onReady(function () {
    initMenu();
    initCopy();
    initReveal();
    initHeader();
  });
})();
