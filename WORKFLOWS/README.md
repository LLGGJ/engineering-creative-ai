# WORKFLOWS — Índice

Workflows são procedimentos executáveis ponta a ponta: um resultado
verificável por arquivo, com inputs, passos com evidência, outputs
(deliverables), critério de qualidade mensurável, critério de parada,
rollback quando aplicável, riscos e evidência de conclusão. Para conhecimento de domínio, carregue o especialista
correspondente em `SPECIALISTS/`; para conferência item a item, os
`CHECKLISTS/`. Workflow não substitui nenhum dos dois — ele os orquestra.

## Como escolher

| Situação | Workflow |
|---|---|
| Implementar/corrigir/refatorar código com autonomia | [`AUTONOMOUS-DEVELOPMENT.md`](AUTONOMOUS-DEVELOPMENT.md) |
| Analisar/extrair/editar imagem, PDF ou documento (OCR, comparação) | [`IMAGE-DOCUMENT-PIPELINE.md`](IMAGE-DOCUMENT-PIPELINE.md) |
| Auditar privacidade, cookies e consentimento de site empresarial | [`PRIVACY-AND-COOKIE-AUDIT.md`](PRIVACY-AND-COOKIE-AUDIT.md) |
| Conferir se uma entrega pronta atende aos critérios, antes de aprovar/publicar | [`QUALITY-VERIFICATION.md`](QUALITY-VERIFICATION.md) |
| Pesquisar e verificar fontes antes de afirmar fato externo | [`RESEARCH-AND-SOURCE-VERIFICATION.md`](RESEARCH-AND-SOURCE-VERIFICATION.md) |
| Analisar artefato próprio/autorizado (engenharia reversa) | [`REVERSE-ENGINEERING.md`](REVERSE-ENGINEERING.md) |
| Atualizar este pacote/repositório aditivo sem quebrar caminhos publicados | [`SAFE-REPOSITORY-UPDATE.md`](SAFE-REPOSITORY-UPDATE.md) |
| Produzir site: prompt para outra IA (cliente externo) ou implementação direta (projeto próprio) | [`WEBSITE-PRODUCTION.md`](WEBSITE-PRODUCTION.md) |

Combinações frequentes: produção de site usa o mapeamento que a auditoria
de privacidade depois confere; qualquer entrega relevante termina passando
por `QUALITY-VERIFICATION.md`; atualização deste pacote segue
`SAFE-REPOSITORY-UPDATE.md` mesmo quando o conteúdo editado veio de outro
workflow.

## Formato comum

Todo workflow desta pasta segue o mesmo esqueleto, derivado do
arquivo-modelo `PRIVACY-AND-COOKIE-AUDIT.md`:

1. **Quando usar / não usar** — fronteira com os workflows vizinhos.
2. **Inputs** — obrigatórios (sem eles, parar e pedir) e opcionais.
3. **Steps** — cada passo com a evidência que o comprova.
4. **Deliverables (outputs)** — artefatos nomeados, incluindo o que não
   foi feito.
5. **Critério de qualidade verificável** — limiar/teste, método de medição
   e o que fazer se falhar. Critério sem limiar não é critério.
6. **Critério de parada** — sucesso, bloqueio e escalada ao usuário.
7. **Rollback** — como desfazer, ou declaração fundamentada de
   não-aplicável (workflows somente leitura).
8. **Riscos** — o que pode dar errado neste workflow, como é detectado e
   qual é a mitigação ou a escalada correspondente.
9. **Evidência de conclusão** — conjunto mínimo e conferível que prova que
   o workflow terminou (outputs presentes + status por critério + o que
   ficou `NOT-TESTED`/pendente). Sem ela, a entrega é alegação, não
   conclusão.
10. **Statuses** — vocabulário único para o relatório:
    `PASS`, `FAIL`, `NEEDS-REVIEW`, `NOT-APPLICABLE`, `NOT-TESTED`.
    Status específico de um workflow (ex.: `BLOCKED-AUTHORIZATION`) pode
    coexistir, desde que mapeado para esse vocabulário no relatório.

Regras que valem para todos: não inventar fato, resultado de teste ou dado
jurídico — lacuna vira `[PREENCHER: campo]` e pendência listada; ação
externa, destrutiva, paga ou irreversível só com autorização explícita
para aquela ação; teste não executado é `NOT-TESTED`, nunca presumido.

## Criar um workflow novo

Copie [`_TEMPLATE.md`](_TEMPLATE.md), renomeie para
`NOME-DO-WORKFLOW.md` (maiúsculas com hífens), substitua todos os
`[PREENCHER]`, adicione a linha dele na tabela acima e registre a rota em
`SKILL.md`/`CORE/ROUTER.md` quando o workflow deve ser descoberto pelo
roteador. Um workflow = um resultado verificável; dois resultados
independentes são dois arquivos.
