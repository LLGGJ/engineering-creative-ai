# Landing page

Página pública da Planta Azul — *Desenhe na prancheta. Prove na tela.*
(fonte do GitHub Pages, https://llggj.github.io/engineering-creative-ai/), com o portal
de módulos em `portal/` publicado ao lado dela, em `/portal/`. É
HTML/CSS/JS estático, sem build: o conteúdo vive em `index.html`
e deve refletir apenas fatos do repositório (`README.md` e `SKILL.md` são a
fonte da copy — sem métricas, depoimentos, preços ou usuários inventados;
dado faltante vira remoção da afirmação ou `[PREENCHER]`).

O desenho segue o conceito "Prancheta de engenharia": papel pautado, tinta
grafite-azulada, anotações em mono, numeração de prancha e o diagrama do
roteador como peça central. A cor signal fica restrita a eyebrow, itálico de
título (no máximo 3 dos 7 H2 de seção) e numeração.

## Arquivos

| Arquivo | Papel |
| --- | --- |
| `index.html` | Estrutura e copy da página (seções abaixo). |
| `styles.css` | Único CSS da landing e da página de privacidade. |
| `app.js` | Menu mobile, botões de copiar, reveal e sombra do header. Vanilla, sem dependências. |
| `scene.js` | Desenho técnico em canvas 2D na faixa em L à direita/abaixo do painel do roteador; quadro estático em movimento reduzido. |
| `logo.svg` | Favicon: folha conferida simplificada (tile cobalto, folha papel, check signal), legível a 16px. |
| `og.svg` | Cartão de compartilhamento 1200×630 (símbolo, tagline, selo conferido). |
| `privacidade.html` | Aviso de privacidade da página (linkado no rodapé). |
| `llms.txt` | Resumo do projeto para agentes/LLMs. |
| `sitemap.xml` | Mapa de URLs públicas para buscadores (página inicial e privacidade). |
| `robots.txt` | Diretivas para robôs de busca, apontando para o `sitemap.xml`. |

Dependência de CDN: só as fontes do Google Fonts (Fraunces, Archivo e IBM
Plex Mono, com `preconnect` e `display=swap`). Ícones são SVG inline no
HTML (paths do Lucide) — sem CDN de ícones. Sem conexão com a CDN, o
conteúdo continua legível com fontes de sistema; sem JavaScript, o menu
vira lista visível, os botões de copiar somem (o código segue selecionável),
nada fica escondido pelo reveal e o FAQ (`<details>` nativo) continua
acessível.

## Estrutura da página (`index.html`)

HTML semântico, uma seção por assunto, cada uma com `id` estável e
`aria-labelledby` apontando para o seu título. As bandas de fundo alternam
a cada duas seções (papel, papel, banda, banda…), não em zebra.

| `id` | Seção |
| --- | --- |
| — (hero) | Proposta de valor, CTA primário + ghost, painel do roteador com canvas em L e comando de clone. No mobile: CTAs → painel → comando. |
| — (fatos) | Faixa com versão, módulos, arquivos roteados e casos de avaliação. |
| `#como-funciona` | Prancha 01 — os 5 passos do ciclo. |
| `#modulos` | Prancha 02 — lista-catálogo dos 12 módulos com arquivo de entrada. |
| `#roteador` | Prancha 03 — tabela de tetos de tokens por porte. |
| `#instalacao` | Prancha 04 — trilho lateral com índice dos 4 passos e pré-requisitos; passos com código e teste de fumaça. |
| `#exemplos` | Prancha 05 — pedidos de exemplo em lista pautada com anotação na margem. |
| `#principios` | Prancha 06 — três gates em linhas numeradas e como a skill é medida. |
| `#faq` | Prancha 07 — perguntas frequentes (`<details>`/`<summary>`) com trilho de anotação. |
| — (CTA + rodapé) | Fechamento escuro e rodapé com navegação e links do projeto. |

Acessibilidade embutida: skip-link para `#conteudo` (`<main>` com
`tabindex="-1"`), navegação com `aria-label`, botão de menu com
`aria-expanded`/`aria-controls`, ícones decorativos com `aria-hidden="true"`,
links externos com aviso "abre em nova guia", foco visível global, alvos de
toque de pelo menos 44px e `prefers-reduced-motion` respeitado no reveal,
nas transições e no canvas.

## Contrato de classes e hooks (não renomear sem atualizar CSS/JS)

Hooks de JavaScript que o HTML precisa manter:

- `.menu-toggle` + `#site-nav` (menu mobile; `app.js` alterna `.is-open` no
  painel e `aria-expanded`/`aria-label` no botão; sem JS o CSS mostra a nav
  como lista rolável);
- `.copy-btn` com `data-copy="texto literal"` e `.copy-label` dentro (o
  feedback "Copiado" dura 2s e é anunciado via `aria-live`);
- `[data-reveal]` nos cabeçalhos de seção e grupos principais — o CSS só
  esconde sob `html.js-reveal`, classe que o `app.js` adiciona apenas com
  `IntersectionObserver` e movimento permitido; stagger de 60ms, no máximo
  4 degraus;
- `canvas.hero-canvas` + `.router-panel` (o `scene.js` lê a caixa do painel
  e desenha nós/trilhas/pulso só na faixa exposta em L);
- `.site-header.is-scrolled` (sombra ao rolar, via `app.js`).

Classes de layout que carregam decisão de desenho: `.hero-grid` (DOM:
copy → painel → `.hero-install`; o grid recoloca o comando sob o texto no
desktop), `.section--band` (banda a cada duas seções), `.install-layout` /
`.install-rail` (trilho de 260–280px no desktop, índice em chips no
mobile), `.faq-layout` / `.faq-rail`, `.example-card` (lista pautada com
margem de anotação) e `.principle-card` (linha numerada via contador CSS).

## Desenvolvimento local

Na raiz do repositório:

```bash
python -m http.server 8001 --directory landing-page
```

Abra `http://localhost:8001`. A cena do hero é canvas 2D do próprio site;
com movimento reduzido ela vira um quadro estático e, sem JavaScript, vale
só a pauta do papel.

## Publicação e artifact

- `.github/workflows/deploy-github-pages.yml` publica a pasta `landing-page/`
  inteira no GitHub Pages (requer, uma única vez, Settings → Pages → Source:
  `GitHub Actions`; o workflow não habilita isso sozinho).
- `.github/workflows/build-landing-page.yml` gera o artifact
  `planta-azul-landing-page` copiando todos os arquivos do site:
  `index.html`, `privacidade.html`, `styles.css`, `app.js`,
  `scene.js`, `logo.svg`, `og.svg`, `llms.txt`, `sitemap.xml` e `robots.txt`.
