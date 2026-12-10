# Especificação do banner de cookies (alinhada ao guia da ANPD)

Este documento traduz em requisitos de interface e código as orientações públicas da ANPD. Não é parecer jurídico. A aplicabilidade depende do caso concreto e das normas vigentes.

> **Governança de atualidade jurídica** — Última revisão deste documento: [PREENCHER: AAAA-MM-DD] · Responsável: [PREENCHER: nome/papel] · Fontes oficiais conferidas: [PREENCHER fonte: URLs + data de acesso] · Próxima revisão/gatilho: [PREENCHER]. Registro central em `README.md` deste diretório. Com `[PREENCHER]` aqui, as afirmações legais abaixo estão **não revisadas**.

## Base

- A LGPD (Lei nº 13.709/2018) não cita cookies pelo nome. A ANPD publicou, em 18/10/2022, o guia orientativo "Cookies e Proteção de Dados Pessoais" (https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf).
- O guia é orientativo, mas reflete a leitura que a Autoridade faz da lei. A ANPD já enviou ofício a controladores pedindo, entre outras medidas, botão de fácil visualização para rejeitar cookies não necessários no banner de primeiro nível.
- Pontos legais de apoio (confirmar o texto vigente): consentimento livre, informado e inequívoco (art. 5, XII); ônus da prova do controlador (art. 8, par. 2); revogação a qualquer tempo por procedimento gratuito e facilitado (art. 8, par. 5); informação clara ao titular (art. 9).

## Requisitos de interface

| Requisito | Regra |
| --- | --- |
| Duas camadas | Primeira camada resumida; segunda camada com categorias, finalidades, prazos e fornecedores. |
| Categorias | Quatro, nesta ordem: **necessária** (sempre ativa), **funcional** (preferências/conveniência), **estatística** e **marketing**. As três últimas são opcionais e começam desmarcadas. Não fundir funcional em necessária para fugir da escolha. |
| Primeira camada | Três ações: **Rejeitar opcionais**, **Configurar**, **Aceitar opcionais**. |
| Mesmo destaque | Os botões de rejeitar, configurar e aceitar têm tamanho, cor, contraste e posição equivalentes. Dar destaque só ao aceitar é prática não recomendada pela ANPD. |
| Sem pré-marcação | Todas as categorias opcionais começam desmarcadas. |
| Sem bloqueio indevido | Evite impedir o uso do site para forçar o aceite ("cookie wall"). Se houver necessidade, justifique e submeta a revisão jurídica. |
| Linguagem | Português claro, sem termos enganosos ("Entendi", "OK") nos botões de decisão. |
| Segunda camada | Para **cada** categoria (inclusive a necessária): finalidade, prazo/duração e fornecedores, preenchidos a partir do inventário real. Também informa como bloquear cookies nas configurações do navegador, incluindo aviso quando um item não puder ser desativado assim sem quebrar o funcionamento. Campo sem inventário fica `[PREENCHER]` visível e é pendência de publicação — nunca inventar prazo ou fornecedor para "completar" a tela. |
| Retirada | Botão persistente "Preferências de cookies" (ícone Lucide `cookie`) em todas as páginas, tão fácil quanto aceitar. |
| Reabertura | Pedir nova escolha quando a política mudar ou após o prazo definido (padrão de 12 meses no exemplo). |
| Links | Política de cookies e política de privacidade visíveis no banner. |

## Requisitos técnicos

1. Estado inicial `unknown`: somente tecnologias necessárias ativas.
2. Scripts opcionais entram por fila do gerenciador e só são injetados quando a categoria foi consentida (`CookieConsent.loadScript`).
3. Guardar a escolha com versão da política e data. Em produção com base no consentimento, registrar também no servidor para prova (sem dados desnecessários).
4. Ao retirar o consentimento — **total ou parcialmente** (ex.: desligar só marketing mantendo estatística) — o exemplo dispara `cookieconsent:revoked` com `detail.revokedCategories` (categorias que estavam consentidas e deixaram de estar), `detail.categories` (estado novo) e `detail.reloadRecommended`. Scripts já carregados não podem ser descarregados com segurança: quando `reloadRecommended` for `true`, recarregue a página ou execute a limpeza específica do fornecedor. Revogar uma categoria nunca pode depender de revogar todas.
5. Teclado: foco no diálogo ao abrir, foco preso enquanto modal, fechar com `Esc`, devolver o foco ao elemento que abriu.
6. Não roubar foco no carregamento da página e não cobrir conteúdo nem o foco de outros elementos de forma que impeça o uso (WCAG 2.2, foco não obscurecido).

## Integração opcional com Google Consent Mode v2

Se o site usa tags do Google, defina o padrão negado **antes** de carregar a tag e atualize após a escolha. Os quatro sinais da v2 são `ad_storage`, `analytics_storage`, `ad_user_data` e `ad_personalization`. Confirme a API na documentação oficial (https://developers.google.com/tag-platform/security/guides/consent). O modo de consentimento não substitui a análise de base legal.

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('consent', 'default', {
    ad_storage: 'denied', analytics_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  window.CookieConsentConfig = { googleConsentMode: true };
</script>
```

Com `googleConsentMode: true`, o exemplo envia `gtag('consent', 'update', ...)` a cada mudança. A categoria **funcional** não tem sinal equivalente na v2: não mapeá-la para `ad_*` nem para `analytics_storage`; ela é controlada só pelo bloqueio prévio do gerenciador.

## Configuração do exemplo

Defina `window.CookieConsentConfig` antes de carregar `cookie-consent.js`:

| Chave | Padrão | Uso |
| --- | --- | --- |
| `policyUrl` | `/politica-de-cookies` | Link da política de cookies. |
| `privacyUrl` | `/politica-de-privacidade` | Link da política de privacidade. |
| `policyVersion` | `"1"` | Mude quando a política mudar para pedir nova escolha. |
| `maxAgeDays` | `365` | Validade da escolha. |
| `googleConsentMode` | `false` | Envia atualizações ao Google Consent Mode. |
| `categoryDetails` | `{}` | Finalidade/prazo/fornecedores da segunda camada, por categoria (`necessary`, `functional`, `analytics`, `marketing`), cada um com `purpose`, `retention` e `providers`. Sem preenchimento, a tela mostra `[PREENCHER]` — pendência, não texto final. |

Exemplo de preenchimento (valores ilustrativos; substituir pelo inventário real, sem inventar fornecedor ou prazo):

```html
<script>
  window.CookieConsentConfig = {
    policyVersion: "[PREENCHER: versão da política publicada]",
    categoryDetails: {
      necessary:  { purpose: "[PREENCHER: ex. manter a sessão e a segurança do login]",
                    retention: "[PREENCHER: duração de cada tecnologia necessária]",
                    providers: "[PREENCHER: fornecedores reais ou \"nenhum\"]" },
      functional: { purpose: "[PREENCHER: ex. lembrar idioma/tema escolhidos]",
                    retention: "[PREENCHER: duração]",
                    providers: "[PREENCHER: fornecedores reais ou \"nenhum\"]" },
      analytics:  { purpose: "[PREENCHER: finalidade da medição]",
                    retention: "[PREENCHER: duração]",
                    providers: "[PREENCHER: fornecedor contratado]" },
      marketing:  { purpose: "[PREENCHER: finalidade publicitária]",
                    retention: "[PREENCHER: duração]",
                    providers: "[PREENCHER: fornecedores contratados]" }
    }
  };
</script>
```

## Testes manuais obrigatórios

- [ ] Primeira visita: nenhuma requisição a domínio opcional (aba Rede) e nenhum cookie opcional (aba Aplicativo).
- [ ] Rejeitar: nada opcional carrega, inclusive após navegar e recarregar.
- [ ] Aceitar: scripts das categorias aceitas passam a carregar.
- [ ] Configurar: funcional, estatística e marketing desmarcadas por padrão; segunda camada mostra finalidade, prazo e fornecedores de cada categoria (nenhum `[PREENCHER]` restante em produção); salvar respeita a escolha.
- [ ] Revogação parcial: aceitar tudo, reabrir, desligar só uma categoria e salvar — `cookieconsent:revoked` dispara com essa categoria em `revokedCategories`, as demais continuam consentidas e, após recarregar, só os scripts da categoria revogada deixam de carregar.
- [ ] Reabrir preferências em qualquer página; retirar e recarregar interrompe o carregamento opcional.
- [ ] Teclado completo, `Esc` fecha o diálogo, foco volta ao botão de origem.
- [ ] Contraste e tamanho dos três botões equivalentes; leitura em 320 px de largura.

## Fontes para validar

- Guia ANPD: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes
- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- Consulte também `COOKIE-CONSENT-REQUIREMENTS.md`, `COOKIE-CONSENT-IMPLEMENTATION.md` e `COOKIE-POLICY-TEMPLATE.md` neste diretório.
