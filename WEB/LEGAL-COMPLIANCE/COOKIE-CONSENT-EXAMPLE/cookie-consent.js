(() => {
  "use strict";

  const KEY = "eca_cookie_consent_v1";
  const VERSION = 1;
  // Categorias alinhadas a WEB-BUILD-STANDARDS.md e COOKIE-BANNER-ANPD-SPEC.md:
  // necessary (sempre ativa) + functional, analytics e marketing (opcionais).
  const OPTIONAL = ["functional", "analytics", "marketing"];
  // Segunda camada: finalidade, prazo e fornecedores de cada categoria.
  // Os padrões são placeholders de propósito: preencher via
  // window.CookieConsentConfig.categoryDetails com o inventário real
  // (ver DATA-MAPPING-CHECKLIST.md) antes de publicar. Nunca inventar
  // fornecedor ou prazo; sem preenchimento, o texto [PREENCHER] fica visível.
  const PLACEHOLDER_DETAILS = {
    purpose: "[PREENCHER: finalidade real desta categoria]",
    retention: "[PREENCHER: prazo/duração de cada tecnologia]",
    providers: "[PREENCHER: fornecedores reais ou \"nenhum\"]"
  };
  const cfg = Object.assign({
    policyUrl: "/politica-de-cookies",
    privacyUrl: "/politica-de-privacidade",
    policyVersion: "1",
    maxAgeDays: 365,
    googleConsentMode: false,
    categoryDetails: {}
  }, window.CookieConsentConfig || {});
  const listeners = new Set();
  const queuedScripts = [];
  let state = null;
  // Categorias cujos scripts já foram injetados nesta página. Um script já
  // executado não pode ser "desexecutado": revogar uma dessas categorias
  // exige recarregar a página (reloadRecommended no evento de revogação).
  const injectedCategories = new Set();
  let lastFocus = null;

  // Lucide "cookie" icon (ISC license), https://lucide.dev/icons/cookie
  const COOKIE_ICON = '<svg class="eca-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>';

  const defaults = () => ({
    version: VERSION,
    policyVersion: String(cfg.policyVersion),
    status: "unknown",
    updatedAt: null,
    categories: { necessary: true, functional: false, analytics: false, marketing: false }
  });

  function expired(parsed) {
    const maxMs = Number(cfg.maxAgeDays) * 86400000;
    const t = Date.parse(parsed.updatedAt);
    return !Number.isFinite(t) || (Number.isFinite(maxMs) && maxMs > 0 && Date.now() - t > maxMs);
  }

  function read() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!parsed || parsed.version !== VERSION || !parsed.categories) return defaults();
      // Escolha gravada antes da categoria functional existir não cobre a
      // categoria nova: pedir nova escolha em vez de presumir consentimento.
      if (typeof parsed.categories.functional !== "boolean") return defaults();
      if (String(parsed.policyVersion || "1") !== String(cfg.policyVersion)) return defaults();
      if (expired(parsed)) return defaults();
      return {
        ...defaults(),
        ...parsed,
        categories: {
          necessary: true,
          functional: parsed.categories.functional === true,
          analytics: parsed.categories.analytics === true,
          marketing: parsed.categories.marketing === true
        }
      };
    } catch {
      return defaults();
    }
  }

  function snapshot(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function syncConsentMode() {
    // A categoria functional não tem sinal equivalente no Google Consent
    // Mode v2: não mapeá-la para ad_* nem analytics_storage.
    if (!cfg.googleConsentMode || typeof window.gtag !== "function") return;
    const a = state.categories.analytics ? "granted" : "denied";
    const m = state.categories.marketing ? "granted" : "denied";
    window.gtag("consent", "update", {
      analytics_storage: a,
      ad_storage: m,
      ad_user_data: m,
      ad_personalization: m
    });
  }

  function persist(next) {
    // Categorias consentidas antes desta mudança, para detectar revogação
    // total ou parcial (ex.: desligar só marketing mantendo analytics).
    const previouslyConsented = OPTIONAL.filter((category) => hasConsent(category));
    state = {
      version: VERSION,
      policyVersion: String(cfg.policyVersion),
      status: next.status,
      updatedAt: new Date().toISOString(),
      categories: {
        necessary: true,
        functional: next.categories.functional === true,
        analytics: next.categories.analytics === true,
        marketing: next.categories.marketing === true
      }
    };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage may be unavailable */ }
    syncConsentMode();
    window.dispatchEvent(new CustomEvent("cookieconsent:change", { detail: snapshot(state) }));
    listeners.forEach((fn) => fn(snapshot(state)));
    flushScripts();
    // Revogação parcial também dispara o evento: qualquer categoria que
    // estava consentida e deixou de estar entra em revokedCategories.
    // reloadRecommended só é true se algum script da categoria revogada já
    // foi injetado nesta página (não dá para "desexecutar" um script).
    const revokedCategories = previouslyConsented.filter((category) => !hasConsent(category));
    if (revokedCategories.length) {
      window.dispatchEvent(new CustomEvent("cookieconsent:revoked", {
        detail: {
          revokedCategories,
          reloadRecommended: revokedCategories.some((category) => injectedCategories.has(category)),
          categories: snapshot(state.categories)
        }
      }));
    }
    render();
  }

  function hasConsent(category) {
    if (category === "necessary") return true;
    return OPTIONAL.includes(category) && Boolean(state?.categories?.[category]);
  }

  function loadScript({ category, src, async = true, defer = false, attributes = {} } = {}) {
    if (!OPTIONAL.includes(category)) {
      throw new Error("A categoria deve ser functional, analytics ou marketing neste exemplo.");
    }
    if (!src || typeof src !== "string") throw new Error("Informe a URL do script.");
    const item = { category, src, async, defer, attributes };
    if (hasConsent(category)) return inject(item);
    queuedScripts.push(item);
    return null;
  }

  function inject(item) {
    if (document.querySelector(`script[data-eca-src="${CSS.escape(item.src)}"]`)) return null;
    const script = document.createElement("script");
    script.src = item.src;
    script.async = item.async;
    script.defer = item.defer;
    script.dataset.ecaSrc = item.src;
    Object.entries(item.attributes || {}).forEach(([key, value]) => {
      if (/^on/i.test(key) || key === "src" || key === "type") return;
      script.setAttribute(key, String(value));
    });
    document.head.appendChild(script);
    injectedCategories.add(item.category);
    return script;
  }

  function flushScripts() {
    const stillPending = [];
    queuedScripts.forEach((item) => {
      if (hasConsent(item.category)) inject(item);
      else stillPending.push(item);
    });
    queuedScripts.splice(0, queuedScripts.length, ...stillPending);
  }

  function safeUrl(value, fallback) {
    try {
      const u = new URL(String(value), window.location.href);
      return u.protocol === "http:" || u.protocol === "https:" ? u.href : fallback;
    } catch {
      return fallback;
    }
  }

  function updateFromForm(form) {
    const categories = { necessary: true };
    OPTIONAL.forEach((category) => { categories[category] = form.elements[category].checked; });
    persist({
      status: OPTIONAL.some((category) => categories[category]) ? "custom" : "rejected",
      categories
    });
  }

  function ensureUI() {
    if (document.getElementById("eca-consent-root")) return;
    const root = document.createElement("section");
    root.id = "eca-consent-root";
    root.className = "eca-consent";
    root.setAttribute("aria-label", "Preferências de privacidade");
    root.innerHTML = `
      <div class="eca-consent__banner" role="region" aria-label="Aviso de cookies" hidden>
        <div class="eca-consent__copy">
          <strong>Suas escolhas de privacidade</strong>
          <p>Usamos tecnologias necessárias para o funcionamento do site. Com sua escolha, também poderemos ativar tecnologias opcionais descritas na <a data-link="cookies" href="#">política de cookies</a> e na <a data-link="privacy" href="#">política de privacidade</a>.</p>
        </div>
        <div class="eca-consent__actions">
          <button type="button" data-action="reject">Rejeitar opcionais</button>
          <button type="button" data-action="settings">Configurar</button>
          <button type="button" data-action="accept">Aceitar opcionais</button>
        </div>
      </div>
      <button type="button" class="eca-consent__reopen" data-action="settings" aria-label="Abrir preferências de cookies" hidden>${COOKIE_ICON}<span>Preferências de cookies</span></button>
      <div class="eca-consent__dialog" role="dialog" aria-modal="true" aria-labelledby="eca-title" hidden>
        <div class="eca-consent__panel">
          <h2 id="eca-title">Configurar preferências</h2>
          <p>As tecnologias necessárias ficam ativas para permitir o funcionamento básico. Você pode escolher as categorias opcionais e alterar sua escolha quando quiser.</p>
          <form>
            <!-- Segunda camada (spec ANPD): cada categoria mostra finalidade,
                 prazo e fornecedores. Os textos [PREENCHER] são substituídos
                 por window.CookieConsentConfig.categoryDetails; publicar com
                 [PREENCHER] visível é pendência, não conformidade. -->
            <div class="eca-category">
              <div class="eca-category__head"><span><b>Necessários</b><small>Essenciais para funções solicitadas e segurança; sempre ativos.</small></span><input type="checkbox" checked disabled aria-label="Necessários sempre ativos"></div>
              <dl class="eca-category__details">
                <div><dt>Finalidade</dt><dd data-detail="necessary-purpose">[PREENCHER: finalidade real desta categoria]</dd></div>
                <div><dt>Prazo</dt><dd data-detail="necessary-retention">[PREENCHER: prazo/duração de cada tecnologia]</dd></div>
                <div><dt>Fornecedores</dt><dd data-detail="necessary-providers">[PREENCHER: fornecedores reais ou "nenhum"]</dd></div>
              </dl>
            </div>
            <div class="eca-category">
              <div class="eca-category__head"><label for="eca-cat-functional"><b>Funcional</b><small>Preferências e recursos de conveniência, se aplicável.</small></label><input id="eca-cat-functional" name="functional" type="checkbox"></div>
              <dl class="eca-category__details">
                <div><dt>Finalidade</dt><dd data-detail="functional-purpose">[PREENCHER: finalidade real desta categoria]</dd></div>
                <div><dt>Prazo</dt><dd data-detail="functional-retention">[PREENCHER: prazo/duração de cada tecnologia]</dd></div>
                <div><dt>Fornecedores</dt><dd data-detail="functional-providers">[PREENCHER: fornecedores reais ou "nenhum"]</dd></div>
              </dl>
            </div>
            <div class="eca-category">
              <div class="eca-category__head"><label for="eca-cat-analytics"><b>Estatística</b><small>Ajuda a compreender o uso do site, se aplicável.</small></label><input id="eca-cat-analytics" name="analytics" type="checkbox"></div>
              <dl class="eca-category__details">
                <div><dt>Finalidade</dt><dd data-detail="analytics-purpose">[PREENCHER: finalidade real desta categoria]</dd></div>
                <div><dt>Prazo</dt><dd data-detail="analytics-retention">[PREENCHER: prazo/duração de cada tecnologia]</dd></div>
                <div><dt>Fornecedores</dt><dd data-detail="analytics-providers">[PREENCHER: fornecedores reais ou "nenhum"]</dd></div>
              </dl>
            </div>
            <div class="eca-category">
              <div class="eca-category__head"><label for="eca-cat-marketing"><b>Marketing</b><small>Permite tecnologias de publicidade, se aplicável.</small></label><input id="eca-cat-marketing" name="marketing" type="checkbox"></div>
              <dl class="eca-category__details">
                <div><dt>Finalidade</dt><dd data-detail="marketing-purpose">[PREENCHER: finalidade real desta categoria]</dd></div>
                <div><dt>Prazo</dt><dd data-detail="marketing-retention">[PREENCHER: prazo/duração de cada tecnologia]</dd></div>
                <div><dt>Fornecedores</dt><dd data-detail="marketing-providers">[PREENCHER: fornecedores reais ou "nenhum"]</dd></div>
              </dl>
            </div>
            <p><small>Você também pode bloquear cookies nas configurações do seu navegador. Atenção: bloquear pelo navegador pode impedir funções do site, e tecnologias estritamente necessárias podem não ser desativáveis dessa forma sem quebrar o funcionamento básico.</small></p>
            <div class="eca-consent__actions">
              <button type="button" data-action="close">Cancelar</button>
              <button type="submit" class="eca-primary">Salvar preferências</button>
            </div>
          </form>
        </div>
      </div>`;
    root.querySelectorAll("a[data-link]").forEach((a) => {
      const isCookies = a.dataset.link === "cookies";
      a.href = safeUrl(isCookies ? cfg.policyUrl : cfg.privacyUrl, "#");
    });
    // Preenche finalidade/prazo/fornecedores da segunda camada a partir da
    // configuração, sempre via textContent (sem interpretar HTML do config).
    ["necessary", ...OPTIONAL].forEach((category) => {
      const details = (cfg.categoryDetails && cfg.categoryDetails[category]) || {};
      ["purpose", "retention", "providers"].forEach((field) => {
        const el = root.querySelector(`[data-detail="${category}-${field}"]`);
        if (el) el.textContent = String(details[field] || PLACEHOLDER_DETAILS[field]);
      });
    });
    document.body.appendChild(root);

    root.addEventListener("click", (event) => {
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (!action) return;
      if (action === "accept") persist({ status: "accepted", categories: { necessary: true, functional: true, analytics: true, marketing: true } });
      if (action === "reject") persist({ status: "rejected", categories: { necessary: true, functional: false, analytics: false, marketing: false } });
      if (action === "settings") openDialog();
      if (action === "close") closeDialog();
    });

    root.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      updateFromForm(event.currentTarget);
      closeDialog();
    });

    root.querySelector(".eca-consent__dialog").addEventListener("keydown", onDialogKeydown);
  }

  function dialogEl() {
    return document.querySelector("#eca-consent-root .eca-consent__dialog");
  }

  function focusables(dialog) {
    return Array.from(dialog.querySelectorAll("button, input, a[href]")).filter((el) => !el.disabled && !el.hidden);
  }

  function onDialogKeydown(event) {
    const dialog = dialogEl();
    if (!dialog || dialog.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
      return;
    }
    if (event.key !== "Tab") return;
    const items = focusables(dialog);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openDialog() {
    const dialog = dialogEl();
    if (!dialog) return;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.hidden = false;
    OPTIONAL.forEach((category) => {
      dialog.querySelector(`[name="${category}"]`).checked = hasConsent(category);
    });
    const first = focusables(dialog)[0];
    if (first) first.focus();
  }

  function closeDialog() {
    const dialog = dialogEl();
    if (dialog) dialog.hidden = true;
    const reopen = document.querySelector("#eca-consent-root .eca-consent__reopen");
    const target = lastFocus && document.contains(lastFocus) && !lastFocus.hidden ? lastFocus : reopen;
    if (target && !target.hidden) target.focus();
    lastFocus = null;
  }

  function render() {
    const root = document.getElementById("eca-consent-root");
    if (!root) return;
    const banner = root.querySelector(".eca-consent__banner");
    const reopen = root.querySelector(".eca-consent__reopen");
    const hasChoice = state.status !== "unknown";
    banner.hidden = hasChoice;
    reopen.hidden = !hasChoice;
  }

  function reset() {
    const revokedCategories = OPTIONAL.filter((category) => hasConsent(category));
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    state = defaults();
    syncConsentMode();
    window.dispatchEvent(new CustomEvent("cookieconsent:change", { detail: snapshot(state) }));
    listeners.forEach((fn) => fn(snapshot(state)));
    if (revokedCategories.length) {
      window.dispatchEvent(new CustomEvent("cookieconsent:revoked", {
        detail: {
          revokedCategories,
          reloadRecommended: revokedCategories.some((category) => injectedCategories.has(category)),
          categories: snapshot(state.categories)
        }
      }));
    }
    render();
  }

  function init() {
    state = read();
    ensureUI();
    render();
    syncConsentMode();
    window.dispatchEvent(new CustomEvent("cookieconsent:ready", { detail: snapshot(state) }));
  }

  window.CookieConsent = Object.freeze({
    hasConsent,
    getPreferences: () => snapshot(state || defaults()),
    onChange: (callback) => { listeners.add(callback); return () => listeners.delete(callback); },
    openPreferences: openDialog,
    reset,
    loadScript
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
