# Portal de módulos

Índice navegável dos módulos do Engineering Creative AI: uma página estática
com busca, filtros por área e um card por módulo de entrada, cada um com
descrição curta e link para o arquivo correspondente no repositório.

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
do filtro da área, o chip "Todas", o contador da seção, o número no hero e o
texto inicial de `#results-count` em `index.html`, além desta tabela.

## Arquivos

| Arquivo | Papel |
| --- | --- |
| `index.html` | Estrutura e conteúdo: hero, busca, filtros, seções por área, cards, estado vazio, guia rápido e rodapé. |
| `styles.css` | Identidade visual compartilhada com a landing (preto, osso, vermelho, lima; Anton, Space Grotesk, DM Mono). Autossuficiente. |
| `script.js` | Busca e filtro dos cards, menu móvel, copiar comando, ano do rodapé. Progressivo: sem JavaScript, todo o conteúdo continua visível e navegável. |

Sem etapa de build e sem dependências JS externas. As fontes vêm do Google
Fonts (com `preconnect`); sem rede, a página usa as fontes locais de reserva
definidas no CSS. Os ícones são SVG inline, sem fonte de ícones.

## Como abrir localmente

Sirva a **raiz do repositório** (não só esta pasta), para os links relativos
para `../landing-page/` funcionarem:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000/portal/`. Abrir o `index.html` direto do
disco também funciona para leitura e busca; nesse caso, os links relativos
para a landing dependem de a estrutura de pastas estar intacta.

Os cards apontam para os arquivos no GitHub (`blob/main/...`), então o
portal continua útil mesmo publicado isolado da árvore do repositório.

## Busca e filtros

- Busca textual sobre nome, descrição, caminho do arquivo e palavras-chave
  de `data-search` de cada card; acentos são ignorados ("video" acha
  "vídeo"). Atalho: tecla `/` foca a busca; `Esc` dentro dela limpa.
- Filtros por área combinam com a busca; a contagem de resultados e o
  estado vazio são anunciados via `aria-live`.
- O estado vai para a URL (`?q=...&categoria=...`), então uma busca pode
  ser compartilhada por link. Valores de categoria: `core`, `specialists`,
  `workflows`, `prompts`, `checklists`, `web`, `video`, `knowledge`,
  `evaluations`, `tools`.

## Acessibilidade

Skip-link para o conteúdo, foco visível, contraste AA nos textos, menu
móvel com `aria-expanded`/`aria-controls`, alvos de toque amplos nos chips
e `prefers-reduced-motion` respeitado no CSS. A busca tem rótulo associado
e os resultados são anunciados para leitores de tela.

## Publicação e versão

Não confunda a existência do portal com uma publicação já realizada: quem
publica hoje é a landing page, pelo fluxo de GitHub Pages dela. Se o portal
for publicado, ele pode ir como pasta estática ao lado da landing, mantendo
os links relativos entre os dois.

O portal **não exibe número de versão** de propósito, para não divergir da
versão declarada no restante do pacote. Se um dia exibir, use a mesma fonte
única de versão do repositório — nunca um número digitado só aqui.

Metadados sociais (Open Graph/Twitter) estão no básico no `<head>`; URL
canônica e imagem de compartilhamento ficam para quando houver endereço
público confirmado do portal.
