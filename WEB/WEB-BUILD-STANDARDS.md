# Padrão obrigatório para criar sites

Aplique este padrão sempre que a tarefa for **criar, reformular ou revisar um site** (institucional, landing page, loja, portfólio, blog ou aplicação web). Ele vale nos dois modos de entrega:

- **Implementação direta** (projeto próprio, protótipo, ferramenta interna): o agente implementa seguindo este padrão.
- **Prompt para outra IA** (site de empresa ou cliente externo): o prompt **deve conter** estes requisitos. Use o bloco pronto de `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`.

Os itens jurídicos são boas práticas técnicas. Não constituem parecer jurídico nem certificação de conformidade.

## 1. Requisitos obrigatórios

| # | Requisito | Como cumprir |
| --- | --- | --- |
| 1 | Ícones Lucide | Somente Lucide, sem emoji como ícone de interface. Veja `WEB/ICONS-LUCIDE.md`. |
| 2 | Banner de cookies conforme LGPD | Duas camadas, rejeitar com o mesmo destaque de aceitar, nada pré-marcado, preferências reabríveis. Veja `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`. |
| 3 | Scripts opcionais só após consentimento | Analytics, pixels, remarketing, chat, mapas e vídeos de terceiros não carregam antes da escolha quando a base legal exigir consentimento. |
| 4 | Páginas legais | Política de privacidade e política de cookies, mais termos de uso quando aplicável, com link no rodapé e no banner. Modelos em `WEB/LEGAL-COMPLIANCE/`. |
| 5 | Dados reais ou placeholder | Nunca inventar razão social, CNPJ, endereço, encarregado, e-mail de privacidade, prazos de retenção ou fornecedores. Use `[PREENCHER: ...]` e liste as pendências na entrega. |
| 6 | Acessibilidade | Meta WCAG 2.2 nível AA (seção 3). |
| 7 | Segurança básica | Seção 5. |
| 8 | Desempenho | Seção 4. |
| 9 | Conteúdo íntegro | Nenhum depoimento, número, prêmio, cliente ou preço inventado. |
| 10 | Público infantil | Se o site pode ser acessado por menores de 18 anos, aplicar `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md` e recomendar revisão jurídica. |

## 2. Privacidade e LGPD na prática

1. **Mapeie antes de escrever políticas.** Liste cookies, SDKs, formulários, embeds e fornecedores realmente usados (`WEB/LEGAL-COMPLIANCE/DATA-MAPPING-CHECKLIST.md`).
2. **Classifique** cada tecnologia: necessária, funcional, estatística ou marketing. Só as necessárias carregam sem escolha.
3. **Banner** com a primeira camada contendo três ações de mesmo peso visual: Rejeitar opcionais, Configurar e Aceitar opcionais. Segunda camada com categorias, finalidades e como bloquear no navegador.
4. **Botão persistente** "Preferências de cookies" (ícone Lucide `cookie`) para alterar ou retirar o consentimento a qualquer momento.
5. **Carregamento condicional.** Scripts opcionais entram por um gerenciador que só injeta a tag depois do consentimento (exemplo em `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-EXAMPLE/`).
6. **Formulários.** Colete o mínimo, explique a finalidade junto ao campo, não pré-marque consentimentos de marketing e ofereça canal para direitos do titular.
7. **Terceiros.** Prefira hospedar fontes e bibliotecas no próprio domínio. Embeds (YouTube, mapas, redes sociais) carregam por clique ou após consentimento (padrão "facade").
8. **Evidência.** Registre versão do texto, data e escolhas quando houver base no consentimento, pois o ônus da prova é do controlador (LGPD, art. 8, par. 2; confirme o texto vigente).
9. **Revisão humana.** Termine sempre com `WEB/LEGAL-COMPLIANCE/COMPLIANCE-REVIEW-CHECKLIST.md` e indique que a revisão jurídica final cabe a profissional habilitado.

## 3. Acessibilidade (WCAG 2.2 AA)

- HTML semântico (`header`, `nav`, `main`, `footer`, títulos em ordem), `lang="pt-BR"` e link "Pular para o conteúdo".
- Navegação completa por teclado, foco sempre visível e não encoberto por barras fixas ou pelo banner.
- Contraste mínimo de 4,5:1 para texto e 3:1 para componentes de interface e texto grande.
- Alvos de toque com pelo menos 24 por 24 px CSS (critério 2.5.8); prefira 44 px.
- Campos com `label` associado, erros descritos em texto e autenticação sem teste cognitivo obrigatório.
- Imagens informativas com `alt` útil; decorativas com `alt=""`.
- Respeitar `prefers-reduced-motion` e oferecer alternativa a animações longas, 3D e vídeos automáticos.
- Diálogos (menu, banner, modal) com papel ARIA correto, foco preso quando modal, fechamento por `Esc` e retorno do foco.

## 4. Desempenho e SEO

- Metas de Core Web Vitals no percentil 75: LCP até 2,5 s, INP até 200 ms, CLS até 0,1.
- Imagens em AVIF ou WebP, com `width` e `height`, `loading="lazy"` abaixo da dobra e `srcset`.
- Fontes hospedadas localmente, no máximo 2 famílias, `font-display: swap`.
- JavaScript mínimo na primeira carga; 3D e animações pesadas com carregamento tardio e fallback sem WebGL.
- Metadados: `title`, `description`, `canonical`, Open Graph, `sitemap.xml`, `robots.txt`. Dados estruturados (JSON-LD) somente com fatos verificados.
- Páginas legais indexáveis e acessíveis em até dois cliques de qualquer página.

## 5. Segurança

- HTTPS obrigatório com HSTS.
- Cabeçalhos: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Scripts de terceiros com versão fixada e `integrity` (SRI) quando servidos por CDN; prefira hospedar.
- Nenhum segredo, chave de API ou token no código do navegador ou no repositório.
- Formulários com validação no servidor, limite de taxa e proteção contra spam. Não registrar dados pessoais em logs sem necessidade.
- Cookies próprios com `Secure`, `HttpOnly` quando possível e `SameSite`.

## 6. Escolhas por stack

| Stack | Observações |
| --- | --- |
| HTML/CSS/JS estático | Copie o exemplo de cookies; ícones Lucide inline ou pacote `lucide`. |
| React / Next.js | `lucide-react` com imports nomeados; scripts opcionais carregados só após o evento de consentimento. |
| Vue / Svelte / Astro / Angular | Pacote Lucide do framework (`WEB/ICONS-LUCIDE.md`). |
| WordPress / CMS | Avalie plugins de consentimento (CMP) pela conformidade real, não pela promessa comercial, e confirme que bloqueiam os scripts antes da escolha. |

## 7. Evidências de verificação (não declarar sem executar)

1. Abrir o site com cache limpo e aba Rede aberta: nenhuma requisição a domínios de analytics, anúncios ou embeds antes da escolha.
2. Clicar em Rejeitar: continuar sem requisições opcionais. Clicar em Aceitar: elas começam. Retirar o consentimento: recarregar e confirmar que cessam.
3. Auditoria Lighthouse (acessibilidade, SEO, boas práticas, desempenho) e uma ferramenta automática de acessibilidade, como axe.
4. Teste manual por teclado e em celular.
5. Validação de HTML, verificação de links e envio real de formulários em ambiente de teste.
6. Conferir os itens de `CHECKLISTS/WEBSITE-QUALITY.md`.

## 8. Entrega

Relate: o que foi implementado, quais pendências `[PREENCHER]` restam, quais verificações rodaram e com qual resultado, e o que exige decisão ou revisão jurídica. Não declare conformidade legal.
