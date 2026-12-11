# Portal de módulos

Índice navegável dos módulos da Planta Azul — *Desenhe na prancheta.
Prove na tela.* Uma página estática com busca, filtros por área e um card
por módulo de entrada, cada um com descrição curta e link para o arquivo
correspondente no repositório.

O portal é **só o índice**. Ele não executa a Skill, não instala nada e não
substitui os índices de cada pasta — cada seção linka o índice completo da
área. Arquivos legados de pares duplicados e pastas de arquivo morto ficam
fora de propósito: são histórico, não instrução vigente.

## Áreas e contagem atual

| Área | Cards no portal |
| --- | ---: |
| CORE | 6 |
| SPECIALISTS | 10 |
| WORKFLOWS | 8 |
| PROMPTS | 6 |
| CHECKLISTS | 6 |
| WEB | 5 |
| VIDEO | 6 |
| KNOWLEDGE | 5 |
| EVALUATIONS | 4 |
| TOOLS | 4 |
| **Total** | **60** |

São os módulos de entrada principais de cada área, não a lista exaustiva de
arquivos. Ao adicionar ou remover um card, atualize na mesma edição: o chip
do filtro da área, o chip "Todas", o contador da seção (eyebrow), o número
no lead e nas meta descriptions e o texto inicial da contagem
(`[data-results-count]`) em `index.html`, além desta tabela.

## Arquivos

| Arquivo | Papel |
| --- | --- |
| `index.html` | Estrutura e conteúdo: hero, busca, filtros, seções por área, cards, estado vazio, nota do catálogo e rodapé. |
| `styles.css` | Identidade visual compartilhada com a landing (papel, tinta grafite-azulada, cobalto, signal; Fraunces, Archivo, IBM Plex Mono). Autossuficiente. |
| `script.js` | Busca e filtro dos cards (com destaque e ranking), menu móvel, medição das alturas sticky e reveal dos cabeçalhos. Progressivo: sem JavaScript, todo o conteúdo continua visível e navegável. |

Sem etapa de build e sem dependências JS externas. As fontes vêm do Google
Fonts (com `preconnect`); sem rede, a página usa as fontes locais de reserva
definidas no CSS. Os ícones são SVG inline, sem fonte de ícones.

## Como abrir localmente

Sirva a **raiz do repositório** (não só esta pasta):

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000/portal/`. Abrir o `index.html` direto do
disco também funciona para leitura e busca. Atenção: os links de volta
(`../`, `../privacidade.html`) pressupõem a topologia publicada — landing na
raiz do site e portal em `/portal/` —, então servindo o repositório eles
apontam para a raiz servida, não para a pasta `landing-page/`.

Os cards apontam para os arquivos no GitHub (`blob/main/...`), então o
portal continua útil mesmo publicado isolado da árvore do repositório.

## Busca e filtros

- Busca textual sobre nome, descrição, caminho do arquivo e palavras-chave
  de `data-search` de cada card; acentos são ignorados ("video" acha
  "vídeo"). Atalho: tecla `/` foca a busca; `Esc` dentro dela limpa.
- Filtros por área combinam com a busca; a contagem de resultados e o
  estado vazio são anunciados via `aria-live`.
- O estado vai para a URL (`?q=...&area=...`), então uma busca pode
  ser compartilhada por link. Valores de categoria: `core`, `specialists`,
  `workflows`, `prompts`, `checklists`, `web`, `video`, `knowledge`,
  `evaluations`, `tools`.

## Acessibilidade

Skip-link para o catálogo, foco visível, contraste AA nos textos, menu
móvel com `aria-expanded`/`aria-controls`, alvos de toque amplos nos chips
e `prefers-reduced-motion` respeitado no CSS. A busca tem rótulo associado
e os resultados são anunciados para leitores de tela.

## Publicação e versão

Topologia publicada: a landing fica na raiz do site e o portal em
`/portal/`, ao lado dela — é para isso que os links relativos `../` e
`../privacidade.html` apontam. A URL canônica é
`https://llggj.github.io/engineering-creative-ai/portal/`.

O portal exibe a versão do pacote (**v3.2.0**) na marca, no hero, no rodapé
e nas meta descriptions. Ao subir a versão, atualize todos esses pontos na
mesma edição, a partir da fonte única de versão do repositório — nunca um
número digitado só aqui.

Metadados sociais (Open Graph/Twitter) estão no `<head>`, com canonical
e `og:url` para o endereço acima. A imagem de compartilhamento é o
`og.svg` da landing (`https://llggj.github.io/engineering-creative-ai/og.svg`,
`image/svg+xml`, 1200×630), compartilhada com a página inicial. O
favicon é um data-URI inline da folha conferida simplificada, igual ao
`logo.svg` da landing.
