# Integração do exemplo de consentimento

O diretório `COOKIE-CONSENT-EXAMPLE/` contém um exemplo demonstrativo sem dependências externas.

> **Governança de atualidade jurídica** — Última revisão deste documento: [PREENCHER: AAAA-MM-DD] · Responsável: [PREENCHER: nome/papel] · Fontes oficiais conferidas: [PREENCHER fonte: URLs + data de acesso] · Próxima revisão/gatilho: [PREENCHER]. Registro central em `README.md` deste diretório. Com `[PREENCHER]` aqui, as afirmações legais abaixo estão **não revisadas**.

## Arquivos

- `cookie-consent.css`: estilos do banner e painel.
- `cookie-consent.js`: API e gerenciamento de preferências.
- `demo.html`: demonstração independente.

## Integração em um site

1. Copie os dois arquivos CSS/JS para os assets do projeto.
2. Inclua o CSS no `<head>` e carregue o JS com `defer`.
3. Faça inventário de todos os scripts, pixels, iframes, SDKs e tags.
4. Para cada integração opcional, use `CookieConsent.loadScript({ category, src })` em vez de inserir o script diretamente.
5. As categorias opcionais do exemplo são `functional`, `analytics` e `marketing`; adapte a classificação de cada tecnologia à finalidade real e à análise legal (funcional não é necessária disfarçada).
6. Preencha `window.CookieConsentConfig.categoryDetails` (finalidade, prazo e fornecedores por categoria) a partir do inventário, **antes** de carregar `cookie-consent.js`. Sem isso, a segunda camada mostra `[PREENCHER]` — pendência visível, não texto publicável.
7. Mantenha recursos estritamente necessários separados e documentados.
8. Teste a rede do navegador: não pode haver requisição opcional antes da escolha quando consentimento for exigido.

Exemplo:

```html
<link rel="stylesheet" href="/assets/cookie-consent.css">
<script>
  // Configuração antes do cookie-consent.js. Valores [PREENCHER] são
  // pendências do inventário real — não publicar assim.
  window.CookieConsentConfig = {
    policyVersion: "[PREENCHER: versão da política publicada]",
    categoryDetails: {
      necessary:  { purpose: "[PREENCHER]", retention: "[PREENCHER]", providers: "[PREENCHER]" },
      functional: { purpose: "[PREENCHER]", retention: "[PREENCHER]", providers: "[PREENCHER]" },
      analytics:  { purpose: "[PREENCHER]", retention: "[PREENCHER]", providers: "[PREENCHER]" },
      marketing:  { purpose: "[PREENCHER]", retention: "[PREENCHER]", providers: "[PREENCHER]" }
    }
  };
</script>
<script defer src="/assets/cookie-consent.js"></script>
<script>
  window.addEventListener("cookieconsent:ready", () => {
    window.CookieConsent.loadScript({
      category: "functional",
      src: "https://functional.example.invalid/script.js"
    });
    window.CookieConsent.loadScript({
      category: "analytics",
      src: "https://analytics.example.invalid/script.js"
    });
    window.CookieConsent.loadScript({
      category: "marketing",
      src: "https://marketing.example.invalid/script.js"
    });
  });

  // Revogação total ou parcial: revokedCategories lista só o que foi
  // desligado nesta mudança. Se reloadRecommended for true, um script da
  // categoria já executou nesta página: recarregue ou rode a limpeza do
  // fornecedor; não finja que o script foi "desexecutado".
  window.addEventListener("cookieconsent:revoked", (event) => {
    console.info("Categorias revogadas:", event.detail.revokedCategories);
    if (event.detail.reloadRecommended) window.location.reload();
  });
</script>
```

`example.invalid` é um domínio reservado para documentação; substitua somente por fornecedor efetivamente contratado e validado.

**Versão e SRI de script de fornecedor:** prefira hospedar o arquivo no próprio domínio. Se vier de CDN, a URL precisa trazer a **versão exata** (nada de `@latest`, `@1` ou faixa) e, quando o fornecedor publica arquivo imutável, `integrity` (SRI) calculado desse arquivo exato — passe via `attributes: { integrity: "[PREENCHER: hash verificado]", crossorigin: "anonymous" }`. Hash não se inventa nem se copia de outro arquivo/versão: sem como verificar, registre a pendência na entrega e compense com CSP restrita aos domínios contratados. Scripts dinâmicos de fornecedor (sem versão na URL nem SRI possível) são risco residual documentado, não conformidade silenciosa.

## Limitações importantes

- O exemplo grava preferências em `localStorage`; isso não substitui um registro de consentimento auditável quando necessário.
- O código não descobre cookies automaticamente nem remove cookies de terceiros.
- O código não decide a base legal.
- Um script já carregado não pode ser "desexecutado" de modo confiável; ao revogar (total ou parcialmente), impeça novos carregamentos, recarregue quando `reloadRecommended` for `true` e implemente a limpeza específica de cada fornecedor.
- A organização deve revisar validade, retenção, segurança, acessibilidade e compatibilidade com suas tecnologias.
