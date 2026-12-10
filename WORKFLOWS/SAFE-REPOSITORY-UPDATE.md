# Workflow — Atualização segura de repositório

> **Quando usar:** alterar este pacote (ou repositório com política aditiva
> equivalente) sem quebrar caminhos publicados: adicionar módulos, revisar
> texto, preparar release, regenerar manifesto.
> **Não usar quando:** a tarefa é desenvolver funcionalidade de um produto
> qualquer sem política aditiva (use `AUTONOMOUS-DEVELOPMENT.md`) ou só
> conferir uma entrega (use `QUALITY-VERIFICATION.md`).
> **Módulos relacionados:** `CHECKLISTS/ADDITIVE-RELEASE.md`,
> `CHECKLISTS/RELEASE.md`, `CHECKLISTS/SKILL-PUBLISHING.md`,
> `AGENTS.md` (regras do repositório), `PACKAGE-MANIFEST.json`,
> `CHANGELOG.md`.

Política central: **aditiva**. Caminho publicado não é apagado nem
renomeado; substituição conceitual preserva o antigo e documenta o
sucessor. Quebrar essa política é decisão explícita do mantenedor em
versão maior — nunca efeito colateral de uma edição.

## Inputs

Obrigatórios (sem eles, pare e peça — não presuma):

- Mudança pretendida e motivo, com escopo de arquivos/pastas autorizado.
- Estado atual conhecido: branch, versão declarada, manifesto vigente
  (`PACKAGE-MANIFEST.json`) e changelog.
- Autorização para publicar, separada da autorização para editar: editar
  não implica commit/push/release.

Opcionais:

- Manifesto anterior (baseline) para provar aditividade.
- Instruções de manutenção do repositório (`AGENTS.md`, `CONTRIBUTING.md`).

## Steps

1. Identificar branch, estado da árvore (alterações pendentes de terceiros
   não são suas para descartar) e ponto de retorno (branch ou cópia).
   - Evidência: branch e estado registrados antes da primeira edição.
2. Ler `PACKAGE-MANIFEST.json` e comparar com o diretório real: arquivo no
   disco fora do manifesto (ou vice-versa) é divergência a reportar antes
   de editar, não a "consertar" em silêncio.
   - Evidência: divergências listadas, ou declaração de conferência sem
     divergência, com o método usado.
3. Fazer as alterações em branch ou cópia, somente dentro do escopo.
   - Evidência: lista de arquivos tocados conferida contra o escopo.
4. Não apagar/renomear caminhos publicados. Arquivo novo entra em local
   estável, com nome no padrão da pasta; se substitui conceitualmente um
   antigo, o antigo permanece (ou vira ponteiro para o sucessor) e a
   relação é documentada nos dois.
   - Evidência: nenhum caminho do manifesto anterior ausente na árvore nova
     — conferido por comparação de listas, não de memória.
5. Atualizar `CHANGELOG.md` (o que mudou, por quê, compatibilidade) e
   regenerar `PACKAGE-MANIFEST.json` pelo método documentado do
   repositório. Versão só muda por decisão do mantenedor: conteúdo novo em
   árvore de versão já publicada é registrado como não lançado, nunca
   disfarçado de mesma versão sem nota.
   - Evidência: entrada de changelog e manifesto regenerado conferidos
     contra a árvore real (contagem de arquivos bate).
6. Executar validação e testes documentados do repositório
   (ex.: validador do pacote e suíte de testes, conforme `AGENTS.md`).
   - Evidência: comando exato + resultado por execução. Não executado é
     `NOT-TESTED` com o motivo — nunca "validado" por inspeção visual.
7. Revisar `git diff --stat` e `git diff --check` (ou equivalente):
   arquivos inesperados, espaço em branco quebrado, segredo/dado pessoal,
   link interno para caminho inexistente.
   - Evidência: diff revisado e problemas encontrados/corrigidos listados.
8. Publicar somente após autorização explícita para aquela ação
   (commit, push, tag, release, ZIP): mostrar antes o resumo do que vai
   sair (arquivos, versão, changelog).

## Deliverables (outputs)

- Árvore atualizada na branch/cópia combinada, com changelog e manifesto
  coerentes com ela.
- Relatório da atualização: arquivos criados/editados e motivo de cada um,
  prova de aditividade (passo 4), validações executadas e resultados, o
  que **não** foi validado, pendências `[PREENCHER]` e o que falta para
  publicar.

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| Aditividade | 0 caminhos publicados removidos/renomeados | Lista de caminhos do manifesto anterior × árvore nova | Restaurar o caminho ou escalar a quebra como decisão de versão maior |
| Manifesto coerente | Contagem e hashes batem com a árvore | Regeneração/comparação documentada do repositório | Regenerar e reconferir |
| Changelog | 100% das mudanças visíveis registradas | Diff × entrada do changelog | Completar a entrada |
| Validação | Validador/testes executados com resultado registrado | Comando exato + saída | Corrigir a causa ou declarar `NOT-TESTED` com motivo |
| Escopo e segredos | 0 arquivos fora do escopo; 0 segredos/dados pessoais | `git diff --stat` + revisão do diff | Reverter o excedente; rotacionar segredo exposto |
| Links internos | 0 referências a caminhos inexistentes nos arquivos tocados | Conferência de cada caminho citado | Corrigir a referência ou criar o alvo autorizado |

## Critério de parada

- **Sucesso:** árvore, changelog e manifesto coerentes, validações com
  status registrado e publicação aguardando (ou recebendo) autorização.
- **Bloqueio:** divergência manifesto × árvore sem explicação, teste
  quebrando por causa fora do escopo, ou mudança que exige apagar/renomear
  caminho publicado. Parar e escalar a decisão — não quebrar a política
  por conta própria.
- **Escalada ao usuário:** antes de publicar, mudar número de versão,
  remover/renomear qualquer caminho, ou executar script de manutenção que
  escreva fora do escopo combinado.

## Rollback

- Antes de publicar: descartar a branch/cópia de trabalho; a árvore
  original e o manifesto vigente permanecem intactos.
- Depois de publicar: corrigir com nova alteração aditiva (restaurar
  conteúdo, publicar correção em nova versão) — nunca reescrever histórico
  ou substituir artefato já distribuído em silêncio; quem baixou a versão
  anterior precisa conseguir saber que ela mudou.

## Riscos

| Risco | Como é detectado | Mitigação / escalada |
|---|---|---|
| Caminho publicado apagado/renomeado quebra quem já usa | Lista do manifesto anterior × árvore nova (passo 4) | Restaurar o caminho; quebra só como decisão explícita de versão maior |
| Manifesto/changelog defasados em relação à árvore | Contagem/hashes × árvore real (passo 5) | Regenerar pelo método documentado e reconferir antes de concluir |
| Alterações pendentes de terceiros descartadas | Estado da árvore registrado no passo 1 | Trabalhar em branch/cópia; nunca descartar o que não é seu |
| Validação alegada sem execução | Relatório sem comando/saída do passo 6 | Declarar `NOT-TESTED` com o motivo |
| Publicação (commit/push/tag/release) sem autorização separada | Conferência do passo 8 | Mostrar o resumo do que vai sair e aguardar autorização daquela ação |
| Segredo/dado pessoal ou link interno quebrado no diff | Revisão do passo 7 | Remover/corrigir; rotacionar segredo já exposto |

## Evidência de conclusão

- [ ] Árvore atualizada na branch/cópia combinada, com lista de arquivos
      tocados e motivo de cada um.
- [ ] Prova de aditividade: 0 caminhos do manifesto anterior ausentes na
      árvore nova, por comparação de listas.
- [ ] `CHANGELOG.md` e `PACKAGE-MANIFEST.json` coerentes com a árvore
      (contagem confere).
- [ ] Validações/testes com comando exato e resultado, ou `NOT-TESTED`
      com motivo; pendências `[PREENCHER]` listadas.
- [ ] O que falta para publicar nomeado, sem publicação por conta própria.

## Statuses

- `PASS`: evidência observada e requisito atendido.
- `FAIL`: evidência de falha.
- `NEEDS-REVIEW`: depende de decisão humana/jurídica/negocial.
- `NOT-APPLICABLE`: justificativa documentada.
- `NOT-TESTED`: não afirmar que passou.
