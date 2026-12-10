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
3. **Banner** com a primeira camada contendo três ações de mesmo peso visual: Rejeitar opcionais, Configurar e Aceitar opcionais. Segunda camada com as quatro categorias (necessária, funcional, estatística e marketing), finalidade, prazo e fornecedores de cada uma — iguais aos da política de cookies — e como bloquear no navegador. Campo sem inventário fica `[PREENCHER]` e é pendência de publicação.
4. **Botão persistente** "Preferências de cookies" (ícone Lucide `cookie`) para alterar ou retirar o consentimento a qualquer momento, inclusive parcialmente (uma categoria por vez, sem precisar revogar todas).
5. **Carregamento condicional.** Scripts opcionais entram por um gerenciador que só injeta a tag depois do consentimento (exemplo em `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-EXAMPLE/`).
6. **Formulários.** Colete o mínimo, explique a finalidade junto ao campo, não pré-marque consentimentos de marketing e ofereça canal para direitos do titular.
7. **Terceiros.** Prefira hospedar fontes e bibliotecas no próprio domínio. Embeds (YouTube, mapas, redes sociais) carregam por clique ou após consentimento (padrão "facade").
8. **Evidência.** Registre versão do texto, data e escolhas quando houver base no consentimento, pois o ônus da prova é do controlador (LGPD, art. 8, par. 2; confirme o texto vigente).
9. **Sinal Global Privacy Control (GPC).** Quando o navegador enviar `Sec-GPC: 1` / `navigator.globalPrivacyControl`, trate-o como pedido de não vender/compartilhar dados para publicidade entre contextos e não o ignore silenciosamente: no mínimo, mantenha marketing/compartilhamento desligados até decisão documentada e registre como o sinal foi honrado. O GPC é um sinal transmitido por HTTP e pelo DOM para esse pedido, ainda em Working Draft no W3C — ele **não substitui** o banner nem a análise da base legal na LGPD [R6].
10. **Sem atalhos de rastreamento.** Não use fingerprinting, identificadores ocultos, `localStorage`/IndexedDB ou cache para contornar uma recusa: armazenamento no navegador segue a mesma classificação por finalidade dos cookies. Não coloque dado pessoal (e-mail, CPF, telefone, token) em URL, título de página, eventos de analytics/RUM ou logs.
11. **Cookies de terceiros não são garantidos.** Navegadores restringem/particionam cookies de terceiros de formas diferentes; a MDN recomenda reduzir a dependência deles e declarar `SameSite` explicitamente, pois o padrão varia entre navegadores [R7]. Funcionalidade essencial não pode depender de cookie de terceiro sem alternativa testada com ele bloqueado. Se um embed legítimo precisar de estado entre sites, avalie cookie particionado (CHIPS/`Partitioned`) com `SameSite=None; Secure` — particionar separa o armazenamento por site de topo, mas não dispensa consentimento quando ele for exigido [R7].
12. **Revisão humana.** Termine sempre com `WEB/LEGAL-COMPLIANCE/COMPLIANCE-REVIEW-CHECKLIST.md` e indique que a revisão jurídica final cabe a profissional habilitado.

## 3. Acessibilidade (WCAG 2.2 AA)

- HTML semântico (`header`, `nav`, `main`, `footer`, títulos em ordem), `lang="pt-BR"` e link "Pular para o conteúdo".
- Navegação completa por teclado, foco sempre visível e não encoberto por barras fixas ou pelo banner.
- Contraste mínimo de 4,5:1 para texto e 3:1 para componentes de interface e texto grande.
- Alvos de toque com pelo menos 24 por 24 px CSS (critério 2.5.8); prefira 44 px.
- Campos com `label` associado, erros descritos em texto e autenticação sem teste cognitivo obrigatório.
- Critérios novos da WCAG 2.2 nos níveis A/AA são obrigatórios nesta meta, não opcionais: foco não totalmente obscurecido por conteúdo do autor (2.4.11), alternativa de ponteiro simples para arrastar (2.5.7), ajuda consistente na mesma ordem relativa quando repetida (3.2.6), não exigir redigitar informação já fornecida no mesmo processo (3.3.7) e autenticação acessível (3.3.8) [R2]. Na prática: carrossel/slider/reordenar por arrastar precisa de botões ou seleção equivalente; checkout em etapas reaproveita dados já informados.
- Autenticação: permitir colar senha e gerenciador de senhas; não bloquear `autocomplete` em campos de identidade/contato — tokens válidos de `autocomplete` ajudam a identificar a finalidade do campo (critério 1.3.5) [R8]. CAPTCHA, se existir, precisa de alternativa acessível documentada.
- Imagens informativas com `alt` útil; decorativas com `alt=""`. Vídeo com legendas; áudio/vídeo essencial com transcrição ou descrição quando aplicável. Cor nunca é o único meio de transmitir estado, erro ou obrigatoriedade.
- Reflow e zoom: conteúdo e função utilizáveis em viewport estreita (equivalente a 320 px CSS) e com zoom de 200% sem perda nem rolagem horizontal de leitura, salvo conteúdo que exija layout bidimensional (mapas, tabelas de dados, diagramas) — conferir contra a WCAG 2.2 [R2].
- Respeitar `prefers-reduced-motion` — preferência do sistema para minimizar movimento não essencial, que pode causar desconforto vestibular [R9] — e oferecer alternativa a animações longas, 3D e vídeos automáticos. Testar também `forced-colors` (modo de cores forçadas): foco, bordas, ícones e estados não podem sumir quando o sistema substitui as cores.
- Diálogos (menu, banner, modal) com papel ARIA correto, foco preso quando modal, fechamento por `Esc` e retorno do foco. Preferir elementos nativos (`<button>`, `<a href>`, `<dialog>`, `<details>`) a ARIA reimplementada; ARIA só onde o nativo não cobre o padrão.

## 4. Desempenho e SEO

### 4.1 Desempenho (medir, não presumir)

- Metas de Core Web Vitals no percentil 75, segmentadas entre celular e desktop: LCP até 2,5 s, INP até 200 ms, CLS até 0,1 [R1]. Percentil 75 não é média nem melhor execução: declarar a meta atingida exige dado de campo (usuários reais) ou, na ausência dele, resultado de laboratório rotulado como laboratório — nunca apresentar um pelo outro.
- LCP: o elemento principal (imagem hero ou título) precisa ser descoberto cedo no HTML. Não aplicar `loading="lazy"` à imagem de LCP; usar `fetchpriority="high"` com parcimônia nela (o atributo sinaliza prioridade maior/menor que a inferida pelo navegador e o uso excessivo degrada o desempenho [R3]) e `preload` só para recurso crítico descoberto tarde (ex.: fundo em CSS, pôster de vídeo), sempre com `as` correto.
- INP: handlers de clique/tecla curtos; trabalho pesado fora do caminho da interação (dividir tarefas longas, adiar o não urgente, worker quando couber) e retorno visual imediato ao toque/clique. Script de terceiro entra nessa conta: medir com os opcionais aceitos, não só com tudo bloqueado.
- CLS: reservar espaço para imagem, vídeo, embed, banner de cookies, fonte e conteúdo injetado (dimensões/`aspect-ratio`/altura mínima); banner e barras fixas não podem empurrar nem cobrir o conteúdo ao aparecer.
- Imagens em AVIF ou WebP, com `width` e `height`, `loading="lazy"` abaixo da dobra, `decoding="async"` quando não for LCP e `srcset`/`sizes` coerentes com o layout real.
- Fontes hospedadas localmente, no máximo 2 famílias, `font-display: swap`, subset quando possível; `preload` de fonte só da usada acima da dobra.
- JavaScript mínimo na primeira carga; 3D e animações pesadas com carregamento tardio e fallback sem WebGL. Assets versionados por hash com cache longo/`immutable`; HTML e respostas personalizadas sem cache compartilhado indevido; compressão (Brotli ou gzip) ativa — conferir nos cabeçalhos reais da entrega, não presumir da hospedagem.
- Orçamento de desempenho por projeto: registrar na entrega os valores medidos (ferramenta, dispositivo/rede simulados ou campo, data) contra as metas acima. Sem medição, o item fica `[PREENCHER: medição]`, não "rápido".

### 4.2 SEO técnico e conteúdo

- Metadados por página: `title` e `description` únicos e descritivos, `canonical`, Open Graph, `sitemap.xml`, `robots.txt`. Título/descrição únicos ajudam o buscador a mostrar a relevância da página [R5]; não repetir o mesmo título em páginas distintas nem encher de palavras-chave.
- Links rastreáveis: páginas importantes alcançáveis por `<a href>` real a partir de outra página encontrável, com texto de link (ou `alt`, em imagem-link) relevante — é assim que o Googlebot navega entre URLs [R5]. Conteúdo essencial em texto no DOM e HTML semântico, não só em imagem, canvas ou `content` de CSS [R5].
- Canonical consistente: uma URL preferida por conteúdo; `rel="canonical"`, sitemap, links internos e redirecionamentos apontando para a mesma URL. O Google trata redirecionamento e `rel="canonical"` como sinais fortes e a inclusão no sitemap como sinal fraco, e orienta não usar `robots.txt` para canonicalização [R4].
- `robots.txt` controla rastreamento, não indexação: para impedir indexação usar `noindex` (ou autenticação); URL bloqueada no `robots.txt` ainda pode ser indexada sem conteúdo [R4][R5]. Sitemap lista só URLs canônicas e indexáveis (sem `noindex`, sem redirecionamento, sem erro); página removida de vez responde 404/410, mudança permanente usa 301 e temporária 302 [R5].
- Não bloquear no `robots.txt` CSS/JS/imagens necessários para renderizar a página; conferir a renderização como o buscador a vê (ex.: inspeção de URL) quando houver acesso [R5].
- Dados estruturados (JSON-LD, formato recomendado pelo Google [R10]) somente com fatos verificados e visíveis na página, na página que descrevem, sem bloquear o rastreamento delas; validar com a ferramenta de teste de resultados avançados quando aplicável e registrar o resultado — marcação inválida ou divergente do conteúdo visível é pendência, não enfeite.
- Site multilíngue: `hreflang` recíproco entre versões e `lang` correto por página; não servir conteúdo diferente ao robô e à pessoa (cloaking).
- SEO não é promessa de posição: nenhuma entrega afirma ranking, tráfego ou "primeira página" sem dado medido do próprio site. Páginas legais indexáveis e acessíveis em até dois cliques de qualquer página.

## 5. Segurança

- HTTPS obrigatório com HSTS (ativar `includeSubDomains`/`preload` só após confirmar que todos os subdomínios servem HTTPS).
- Cabeçalhos: `Content-Security-Policy` (incluindo `frame-ancestors` em vez de depender só de `X-Frame-Options`), `X-Content-Type-Options: nosniff`, `Referrer-Policy` restritiva (ex.: `strict-origin-when-cross-origin` ou mais fechada, para não vazar caminho/query a terceiros) e `Permissions-Policy` desligando recursos não usados (câmera, microfone, geolocalização etc.).
- Avaliar `Cross-Origin-Opener-Policy: same-origin` (ou `same-origin-allow-popups` se houver popup de login/pagamento) e `Cross-Origin-Resource-Policy`: COOP `same-origin` restringe o compartilhamento do grupo de contexto de navegação a documentos da mesma origem [R11]; testar fluxos de popup/OAuth antes de fechar, pois a política pode cortar a referência ao `window.opener`.
- CSP nova ou endurecida entra primeiro em `Content-Security-Policy-Report-Only` com endpoint de relatório (`Reporting-Endpoints`/`report-to`) quando houver onde receber, e só vira bloqueio após janela sem violação legítima; relatório de violação não pode coletar dado pessoal além do necessário.
- Scripts de terceiros: prefira hospedar no próprio domínio. Se vier de CDN, a URL traz a **versão exata** (`x.y.z`) — proibido `@latest`, `@1`, `@0` ou qualquer faixa que mude o arquivo sem mudança no código — e `integrity` (SRI) calculado do arquivo exato, com `crossorigin="anonymous"`. Modelo (não copiar sem preencher e verificar):

  ```html
  <!-- PENDÊNCIA até preencher: versão exata conferida na documentação do
       fornecedor e hash SRI calculado desse arquivo. Hash não se inventa
       nem se reaproveita de outra versão; sem verificação possível,
       hospede o arquivo ou registre o risco residual na entrega. -->
  <script src="https://cdn.example.invalid/biblioteca@[PREENCHER: x.y.z]/arquivo.min.js"
          integrity="[PREENCHER: hash SRI verificado]"
          crossorigin="anonymous" defer></script>
  ```

  Script dinâmico de fornecedor, sem versão na URL nem SRI possível, entra na entrega como risco residual documentado, com CSP restrita aos domínios contratados — nunca como se estivesse fixado.
- Nenhum segredo, chave de API ou token no código do navegador ou no repositório.
- Formulários com validação no servidor, limite de taxa e proteção contra spam. Não registrar dados pessoais em logs sem necessidade.
- Cookies próprios com `Secure`, `HttpOnly` quando possível, `SameSite` explícito (`Lax` como padrão razoável quando couber; `None` exige `Secure` [R7]), caminho/escopo mínimos e expiração proporcional à finalidade. Prefixos `__Host-`/`__Secure-` quando o cookie for de sessão/autenticação e as condições deles forem atendidas.

## 6. Escolhas por stack

| Stack | Observações |
| --- | --- |
| HTML/CSS/JS estático | Copie o exemplo de cookies; ícones Lucide inline ou pacote `lucide`. |
| React / Next.js | `lucide-react` com imports nomeados; scripts opcionais carregados só após o evento de consentimento. |
| Vue / Svelte / Astro / Angular | Pacote Lucide do framework (`WEB/ICONS-LUCIDE.md`). |
| WordPress / CMS | Avalie plugins de consentimento (CMP) pela conformidade real, não pela promessa comercial, e confirme que bloqueiam os scripts antes da escolha. |

## 7. Evidências de verificação (não declarar sem executar)

1. Abrir o site com cache limpo e aba Rede aberta: nenhuma requisição a domínios de analytics, anúncios ou embeds antes da escolha.
2. Clicar em Rejeitar: continuar sem requisições opcionais. Clicar em Aceitar: elas começam. Retirar o consentimento: recarregar e confirmar que cessam. Revogar só uma categoria (ex.: marketing): após recarregar, só os scripts dela cessam; funcional e estatística seguem como escolhidas.
3. Auditoria Lighthouse (acessibilidade, SEO, boas práticas, desempenho) e uma ferramenta automática de acessibilidade, como axe. Ferramenta automática não prova conformidade WCAG: registrar também o teste manual (teclado, foco não obscurecido por banner/barra fixa, zoom 200%/viewport estreita, `prefers-reduced-motion`, `forced-colors`, arrastar com alternativa, autenticação com colar/gerenciador de senhas).
4. Teste manual por teclado e em celular, incluindo alvo de toque e ajuda consistente entre páginas.
5. Desempenho rotulado: laboratório (ferramenta, perfil de dispositivo/rede, URL, data) e, quando existir tráfego e acesso, campo no percentil 75 por celular/desktop [R1]; medir também com opcionais aceitos e com cookies de terceiros bloqueados (funcionalidade essencial de pé, sem erro silencioso).
6. Privacidade além do banner: com `Sec-GPC: 1` ativo, confirmar o comportamento registrado na seção 2; buscar dado pessoal em URL, eventos e logs; conferir `SameSite`/`Secure`/`HttpOnly` reais dos cookies definidos.
7. SEO técnico: canonical × sitemap × links internos sem conflito, nenhuma página importante com `noindex` acidental ou bloqueada no `robots.txt`, títulos/descrições únicos, JSON-LD validado e igual ao conteúdo visível, status 301/302/404 corretos nas rotas migradas/removidas.
8. Validação de HTML, verificação de links e envio real de formulários em ambiente de teste.
9. Conferir os itens de `CHECKLISTS/WEBSITE-QUALITY.md`.

## 8. Entrega

Relate: o que foi implementado, quais pendências `[PREENCHER]` restam, quais verificações rodaram e com qual resultado, e o que exige decisão ou revisão jurídica. Não declare conformidade legal. Afirmação legal só entra na entrega com fonte oficial datada e revisão registrada (governança em `WEB/LEGAL-COMPLIANCE/README.md`); sem isso, vai como pendência `[PREENCHER fonte]`.

Exemplo de registro de evidência (formato ilustrativo; números e resultados são os medidos no projeto real, nunca copiados daqui):

| Verificação | Método | Resultado observado |
| --- | --- | --- |
| Bloqueio prévio | Aba Rede, cache limpo, primeira visita | Nenhuma requisição a domínios opcionais antes da escolha |
| Revogação parcial | Aceitar tudo → Configurar → desligar marketing → recarregar | Scripts de marketing cessaram; estatística permaneceu |
| Acessibilidade | Teclado completo + ferramenta automática | Foco visível em banner e diálogo; [PREENCHER: achados e correções] |
| Desempenho | Medição em [PREENCHER: ferramenta/condições] | LCP/INP/CLS medidos contra as metas da seção 4: [PREENCHER: valores reais] |

## 9. Referências (consultadas em 2026-12-10)

Afirmação técnica externa neste documento aponta para uma destas fontes primárias; ao atualizar o padrão, reconferir a fonte e a data — limiar, critério ou suporte de navegador citado sem fonte conferida vira `[PREENCHER fonte]`.

- [R1] web.dev — *How the Core Web Vitals metrics thresholds were defined* (limiares LCP/INP/CLS e percentil 75): https://web.dev/articles/defining-core-web-vitals-thresholds
- [R2] W3C/WAI — *What's New in WCAG 2.2* (critérios novos 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8 e níveis): https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- [R3] MDN — atributo `fetchpriority` (uso parcimonioso; prioridade relativa à inferida): https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/fetchpriority
- [R4] Google Search Central — *How to Specify a Canonical* (força dos sinais; não usar `robots.txt` para canonicalizar): https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?hl=en&visit_id=639255452850826313-102581374&rd=1
- [R5] Google Search Central — guias para desenvolvedores e de manutenção de SEO (links rastreáveis, texto no DOM, `robots.txt` × `noindex`, sitemap, 301/302, recursos renderizáveis): https://developers.google.com/search/docs/fundamentals/get-started-developers e https://developers.google.com/search/docs/fundamentals/get-started
- [R6] W3C — *Global Privacy Control* (Working Draft; sinal `Sec-GPC`/DOM de não vender/compartilhar): https://www.w3.org/TR/2026/WD-gpc-20260218/
- [R7] MDN — *Third-party cookies* (reduzir dependência, `SameSite` explícito, `SameSite=None` exige `Secure`, cookies particionados/CHIPS): https://Developer.Mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies
- [R8] MDN — atributo `autocomplete` (tokens e critério WCAG 1.3.5): https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete
- [R9] MDN — `prefers-reduced-motion` (minimizar movimento não essencial; desconforto vestibular): https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- [R10] Google Search Central — *General Structured Data Guidelines* (JSON-LD recomendado; não bloquear a página marcada): https://developers.google.com/search/docs/guides/sd-policies
- [R11] MDN — cabeçalho `Cross-Origin-Opener-Policy` (valores e isolamento de contexto): https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Opener-Policy
