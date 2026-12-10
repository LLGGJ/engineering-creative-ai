# Tools — catálogo, receitas e guardrails de automação

Esta pasta transforma "ferramentas opcionais" em decisão executável: **qual
ferramenta, para quê, com qual comando típico, qual fallback e qual risco**.
O pacote **não instala, não autentica e não executa** ferramenta alguma por
conta própria; toda execução é ação do usuário/agente no ambiente dele, sob
autorização compatível com o impacto.

## Mapa desta pasta

| Arquivo | Quando carregar | O que entrega |
|---|---|---|
| `TOOLS/README.md` (este) | Sempre que a tarefa citar ferramenta/automação | Índice, princípios e ordem de leitura |
| `TOOLS/TOOL-CATALOG.md` | Ao escolher ferramenta para uma tarefa | Catálogo por categoria: quando usar, comando típico genérico, fallback, risco, verificação |
| `TOOLS/REPO-SCRIPTS-GUIDE.md` | Ao manter **este** repositório | Uso, entradas, saídas, códigos de saída e riscos dos scripts existentes (`scripts/*.py`, patch histórico, workflows de CI) |
| `TOOLS/AUTOMATION-RECIPES.md` | Ao executar uma automação passo a passo | Receitas com pré-condições, passos, verificação, rollback e critério de parada |
| `TOOLS/AUTOMATION-GUARDRAILS.md` | Antes de qualquer comando que escreva, apague, publique ou toque segredo | Classificação de impacto, dry-run, backup, segredos em log, pinagem e registro de evidência |

## Princípios (valem para qualquer ferramenta)

1. **Disponibilidade se verifica, não se presume.** Antes de planejar em cima
   de uma ferramenta, confirme presença e versão (`<ferramenta> --version` ou
   equivalente de leitura). Se ausente, use o fallback do catálogo ou declare
   a lacuna — nunca invente saída de comando não executado.
2. **Leitura antes de escrita.** Inventário, `--help`, dry-run e diff vêm
   antes de qualquer comando que altere arquivos, estado remoto ou custo.
3. **Menor privilégio.** Prefira o comando mais estreito que resolve (um
   arquivo, não a árvore; um alvo, não `all`; leitura, não admin).
4. **Segredo nunca em log, argumento ou manifesto.** Token/senha não vai em
   linha de comando (fica visível em histórico/processos), nem em saída
   colada em relatório. Ver `TOOLS/AUTOMATION-GUARDRAILS.md`.
5. **Terceiro se audita antes de usar.** Skill, MCP, plugin, action de CI ou
   pacote novo passa por `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` antes da
   primeira execução.
6. **Fonte oficial manda.** Sintaxe e flags mudam entre versões; em caso de
   dúvida, a documentação oficial (índice em
   `REFERENCES/REFERENCE-INDEX.md`) prevalece sobre qualquer exemplo daqui.
   Os comandos do catálogo são **genéricos e ilustrativos**, com placeholders
   `<assim>`; adapte e confira na versão instalada.
7. **Evidência ou pendência.** Ao concluir, registre comando, versão da
   ferramenta, saída relevante (sem segredo) e o que **não** foi verificado.

## Ordem de decisão rápida

```text
1. A tarefa precisa mesmo de ferramenta externa, ou texto/edição resolve?
2. Qual categoria do catálogo cobre isso? (TOOL-CATALOG.md)
3. A ferramenta existe no ambiente? Versão? Licença/permissão ok?
4. O comando escreve/apaga/publica/custa? → guardrails + dry-run + backup.
5. Executar o passo mínimo → verificar saída → só então ampliar.
6. Registrar evidência e lacunas.
```

## Categorias cobertas no catálogo

- Busca e inspeção de texto/arquivos (grep, find, diff)
- Versionamento e colaboração (Git, GitHub CLI)
- Runtimes e pacotes (Python, Node.js)
- Navegador e pesquisa web
- Mídia (FFmpeg/FFprobe, Blender)
- Android (Gradle Wrapper, ADB, Android SDK)
- Dados estruturados e rede (jq, curl)
- Integridade e arquivos (hash SHA-256, compactação)

## Manutenção deste repositório

Os únicos scripts do próprio pacote estão em `scripts/` (três utilitários
Python) mais um patch histórico na raiz que **não deve ser executado** na
árvore atual. Uso seguro de cada um — incluindo o fato de que
`scripts/build_manifest.py` **sobrescreve o manifesto já ao ser importado** e
**ignora o `.gitignore`** na varredura — está documentado em
`TOOLS/REPO-SCRIPTS-GUIDE.md`, com procedimento seguro passo a passo.

## Como ler qualquer comando destes guias

| Convenção | Significado |
|---|---|
| `<nome>` | Placeholder: substitua pelo valor real **antes** de executar; nunca execute com os sinais `< >` |
| `[opcional]` | Trecho que pode ser omitido; omita na primeira execução e adicione só com necessidade |
| Uma linha = um passo | Execute, leia a saída e confira o código de saída antes da linha seguinte; não cole um bloco inteiro de uma vez |
| Aspas em `"<caminho>"` | Mantenha as aspas: protegem caminhos/termos com espaços de serem partidos pelo shell |
| `python` | Nome genérico do interpretador; se não existir no seu sistema, tente `python3` (Receita 0) e use esse nome em todos os passos seguintes |

**Código de saída:** por convenção, `0` = sucesso e qualquer outro valor =
falha, mesmo que a saída pareça normal. Para conferir o do último comando,
use `echo $?` (shells POSIX) ou `echo $LASTEXITCODE` (PowerShell)
imediatamente depois dele — qualquer outro comando no meio sobrescreve o
valor. Exceções documentadas deste pacote estão em
`TOOLS/REPO-SCRIPTS-GUIDE.md` (ex.: baseline ausente retorna `2`).

**Se um passo falhar:** pare na linha que falhou. Não repita o bloco inteiro
"para ver se passa", não pule para o passo seguinte e não amplie o escopo.
Anote comando exato, código de saída e primeira linha de erro (redigida) e
siga o diagnóstico da Receita 8 em `TOOLS/AUTOMATION-RECIPES.md`.

## Checklist de 30 segundos antes de executar

- [ ] Sei em qual pasta estou e qual é o alvo exato (arquivo/pasta/conta)?
- [ ] Confirmei presença e versão da ferramenta (Receita 0)?
- [ ] Classifiquei o impacto: leitura, escrita reversível, destrutiva,
      publicação ou custo (`TOOLS/AUTOMATION-GUARDRAILS.md` §1)?
- [ ] Se escreve: tenho prévia/dry-run ou saída com nome novo?
- [ ] Se sobrescreve/apaga/publica: tenho backup fora da árvore, rollback
      escrito e autorização para este passo e destino?
- [ ] Nenhum segredo vai em argumento, URL ou log?
- [ ] Sei qual saída/código prova sucesso — e qual me faz parar?
