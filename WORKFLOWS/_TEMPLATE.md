# Workflow — [PREENCHER: nome curto e específico]

<!--
Template canônico de workflow desta skill, derivado do arquivo-modelo
`PRIVACY-AND-COOKIE-AUDIT.md`. Copie, renomeie para `NOME-DO-WORKFLOW.md`
(maiúsculas com hífens, como os demais) e substitua todos os `[PREENCHER]`.
Regras do template:
- Um workflow = um resultado verificável. Se houver dois resultados
  independentes, são dois workflows.
- Todo passo produz ou consome uma evidência nomeável (arquivo, saída de
  comando, captura, registro). Passo sem evidência é intenção, não passo.
- Critério de qualidade sem limiar ou sem método de medição não é critério:
  escreva número, comparação ou teste que outra pessoa possa repetir.
- Não invente fato, prazo, preço, dado jurídico ou resultado de teste.
  Lacuna vira `[PREENCHER: campo]` e entra em "Pendências" da entrega.
- Remova esta caixa de comentário e as seções marcadas como opcionais
  quando não se aplicarem — mas declare "Não aplicável" com o motivo em
  vez de apagar silenciosamente "Inputs", "Deliverables (outputs)",
  "Critério de parada", "Rollback", "Riscos" e "Evidência de conclusão":
  todo workflow declara os seis, mesmo que um deles seja não-aplicável.
-->

> **Quando usar:** [PREENCHER: situação concreta que dispara este workflow]
> **Não usar quando:** [PREENCHER: situação parecida que pertence a outro workflow/módulo, com o caminho dele]
> **Módulos relacionados:** [PREENCHER: caminhos reais de SPECIALISTS/, CHECKLISTS/, WEB/ etc.]

## Inputs

Obrigatórios (sem eles, pare e peça — não presuma):

- [PREENCHER: input] — formato esperado: [PREENCHER]; se faltar: `[PREENCHER: campo]` + pendência listada.
- [PREENCHER: autorização necessária, se houver ação externa/destrutiva]

Opcionais (melhoram o resultado; ausência é registrada, não bloqueia):

- [PREENCHER: input opcional]

## Steps

1. [PREENCHER: ação no infinitivo, escopo fechado].
   - Evidência: [PREENCHER: artefato/saída que comprova o passo].
2. [PREENCHER: ação].
   - Evidência: [PREENCHER].
   - Se [PREENCHER: condição de falha]: [PREENCHER: desvio, escalada ou parada].
3. [PREENCHER: verificação independente do que foi produzido — reler, reexecutar, comparar com o input].
   - Evidência: [PREENCHER: resultado da verificação, com data/ambiente quando relevante].

## Deliverables (outputs)

- `[PREENCHER: NOME-DO-ARQUIVO.md]` — [PREENCHER: conteúdo mínimo e quem consome].
- Relatório final contendo: o que foi feito, evidências, o que **não** foi
  testado/feito, pendências `[PREENCHER]` e próximo passo recomendado.

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| [PREENCHER] | [PREENCHER: número ou comparação] | [PREENCHER: comando/ferramenta/inspeção repetível] | [PREENCHER: corrigir, registrar FAIL ou escalar] |
| Nenhum fato inventado | 0 afirmações sem fonte ou sem `[PREENCHER]` | Reler a entrega contra os inputs/fontes | Corrigir ou marcar pendência |
| Escopo respeitado | 0 arquivos/ações fora do escopo autorizado | Comparar diff/registro de ações com o escopo | Reverter o excedente (ver Rollback) |

## Critério de parada

- **Sucesso:** todos os deliverables existem e todos os critérios de
  qualidade estão `PASS` ou `NOT-APPLICABLE` justificado.
- **Bloqueio:** [PREENCHER: condição que impede continuar — input ausente,
  autorização negada, ferramenta indisponível]. Ao bloquear: entregar o
  parcial com o que falta nomeado, nunca simular conclusão.
- **Escalada ao usuário:** antes de [PREENCHER: ação irreversível, externa,
  paga ou juridicamente sensível deste workflow].

## Rollback

- [PREENCHER: como desfazer cada efeito colateral — branch, backup, cópia
  original, reversão de configuração — e como confirmar que voltou ao
  estado anterior.]
- Se o workflow for somente leitura/análise: declarar
  "Não aplicável — nenhum artefato de origem é alterado; o único efeito é
  a criação dos deliverables, removíveis sem impacto."
- Como confirmar que o rollback funcionou: [PREENCHER: verificação do
  estado restaurado].

## Riscos

| Risco | Como é detectado | Mitigação / escalada |
|---|---|---|
| [PREENCHER: risco concreto deste workflow] | [PREENCHER: sinal observável] | [PREENCHER: prevenção, contenção ou a quem escalar] |
| Fato inventado ou teste presumido | Reler a entrega contra inputs/fontes; critério sem evidência | Marcar `[PREENCHER]`/`NOT-TESTED`; nunca declarar `PASS` sem prova |
| Ação fora do escopo autorizado | Comparar diff/registro de ações com o escopo dos inputs | Parar, reverter o excedente (Rollback) e escalar |

## Evidência de conclusão

A entrega só está concluída quando todos os itens abaixo existem e são
conferíveis por outra pessoa:

- [ ] Cada output de "Deliverables (outputs)" presente no local combinado
      (ou ausência declarada com o motivo).
- [ ] Status por critério de qualidade, cada `PASS` com evidência
      nomeável (arquivo, saída de comando, captura ou registro).
- [ ] O que **não** foi feito/testado listado como `NOT-TESTED`, e
      pendências `[PREENCHER]` nomeadas — nenhuma lacuna disfarçada.
- [ ] Critério de parada atingido identificado (sucesso, bloqueio ou
      escalada) e próximo passo recomendado.
- [ ] Ponto de retorno/rollback identificado, ou não-aplicável declarado
      com o motivo.

## Statuses

Use exatamente este vocabulário (o mesmo do arquivo-modelo) para cada
critério/entregável no relatório:

- `PASS`: evidência observada e requisito atendido.
- `FAIL`: evidência de falha.
- `NEEDS-REVIEW`: depende de decisão humana/jurídica/negocial.
- `NOT-APPLICABLE`: justificativa documentada.
- `NOT-TESTED`: não afirmar que passou.
