# Especificação do banner de cookies (alinhada ao guia da ANPD)

Este documento traduz em requisitos de interface e código as orientações públicas da ANPD. Não é parecer jurídico. A aplicabilidade depende do caso concreto e das normas vigentes.

## Base

- A LGPD (Lei nº 13.709/2018) não cita cookies pelo nome. A ANPD publicou, em 18/10/2022, o guia orientativo "Cookies e Proteção de Dados Pessoais" (https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf).
- O guia é orientativo, mas reflete a leitura que a Autoridade faz da lei. A ANPD já enviou ofício a controladores pedindo, entre outras medidas, botão de fácil visualização para rejeitar cookies não necessários no banner de primeiro nível.
- Pontos legais de apoio (confirmar o texto vigente): consentimento livre, informado e inequívoco (art. 5, XII); ônus da prova do controlador (art. 8, par. 2); revogação a qualquer tempo por procedimento gratuito e facilitado (art. 8, par. 5); informação clara ao titular (art. 9).

## Requisitos de interface

| Requisito | Regra |
| --- | --- |
| Duas camadas | Primeira camada resumida; segunda camada com categorias, finalidades, prazos e fornecedores. |
| Primeira camada | Três ações: **Rejeitar opcionais**, **Configurar**, **Aceitar opcionais**. |
| Mesmo destaque | Os botões de rejeitar, configurar e aceitar têm tamanho, cor, contraste e posição equivalentes. Dar destaque só ao aceitar é prática não recomendada pela ANPD. |
| Sem pré-marcação | Todas as categorias opcionais começam desmarcadas. |
| Sem bloqueio indevido | Evite impedir o uso do site para forçar o aceite ("cookie wall"). Se houver necessidade, justifique e submeta a revisão jurídica. |
| Linguagem | Português claro, sem termos enganosos ("Entendi", "OK") nos botões de decisão. |
| Segunda camada | Explica cada categoria e informa como bloquear cookies nas configurações do navegador, incluindo aviso quando um item não puder ser desativado assim. |
| Retirada | Botão persistente "Preferências de cookies" (ícone Lucide `cookie`) em todas as páginas, tão fácil quanto aceitar. |
| Reabertura | Pedir nova escolha quando a política mudar ou após o prazo definido (padrão de 12 meses no exemplo). |
| Links | Política de cookies e política de privacidade visíveis no banner. |

## Requisitos técnicos

1. Estado inicial `unknown`: somente tecnologias necessárias ativas.
2. Scripts opcionais entram por fila do gerenciador e só são injetados quando a categoria foi consentida (`CookieConsent.loadScript`).
3. Guardar a escolha com versão da política e data. Em produção com base no consentimento, registrar também no servidor para prova (sem dados desnecessários).
4. Ao retirar o consentimento, o exemplo dispara `cookieconsent:revoked`. Scripts já carregados não podem ser descarregados com segurança: recarregue a página.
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

Com `googleConsentMode: true`, o exemplo envia `gtag('consent', 'update', ...)` a cada mudança.

## Configuração do exemplo

Defina `window.CookieConsentConfig` antes de carregar `cookie-consent.js`:

| Chave | Padrão | Uso |
| --- | --- | --- |
| `policyUrl` | `/politica-de-cookies` | Link da política de cookies. |
| `privacyUrl` | `/politica-de-privacidade` | Link da política de privacidade. |
| `policyVersion` | `"1"` | Mude quando a política mudar para pedir nova escolha. |
| `maxAgeDays` | `365` | Validade da escolha. |
| `googleConsentMode` | `false` | Envia atualizações ao Google Consent Mode. |

## Testes manuais obrigatórios

- [ ] Primeira visita: nenhuma requisição a domínio opcional (aba Rede) e nenhum cookie opcional (aba Aplicativo).
- [ ] Rejeitar: nada opcional carrega, inclusive após navegar e recarregar.
- [ ] Aceitar: scripts das categorias aceitas passam a carregar.
- [ ] Configurar: categorias desmarcadas por padrão; salvar respeita a escolha.
- [ ] Reabrir preferências em qualquer página; retirar e recarregar interrompe o carregamento opcional.
- [ ] Teclado completo, `Esc` fecha o diálogo, foco volta ao botão de origem.
- [ ] Contraste e tamanho dos três botões equivalentes; leitura em 320 px de largura.

## Fontes para validar

- Guia ANPD: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes
- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- Consulte também `COOKIE-CONSENT-REQUIREMENTS.md`, `COOKIE-CONSENT-IMPLEMENTATION.md` e `COOKIE-POLICY-TEMPLATE.md` neste diretório.
