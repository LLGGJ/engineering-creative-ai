# EVALUATIONS — como avaliar esta skill (manual, por enquanto)

Esta pasta mede **comportamento**: dado um pedido, o agente com a skill carregada
faz o que deveria? Ela não mede aparência da resposta nem substitui os testes
estruturais do pacote (`tests/`, validador de manifesto), que verificam arquivos,
não comportamento.

## Estado atual (honesto)

- ✅ Dataset estruturado: [`cases.jsonl`](cases.jsonl) — um caso por linha,
  **75 casos** (R-01–09, TC-01–16, TP-01–08, WEB-01–12, ADV-01–30).
- ✅ Rubricas com âncoras 0/50/100 e regra de N/A: [`QUALITY-SCORE.md`](QUALITY-SCORE.md).
- ✅ Gates de bloqueio: [`QUALITY-GATES.md`](QUALITY-GATES.md).
- ✅ Template de registro comparável: [`BASELINE.md`](BASELINE.md) — **vazio**.
  Nenhuma rodada foi registrada ainda; não existe baseline nem taxa de aprovação
  conhecida desta skill. Qualquer número fora do `BASELINE.md` preenchido com
  evidência é invenção.
- ❌ **Pendente: runner executável.** Não há script que rode os casos, chame um
  modelo, julgue as respostas ou grave resultados. Até ele existir, a avaliação
  é **manual** (procedimento abaixo). Não afirme que a suíte "passou" sem uma
  rodada registrada no `BASELINE.md`.

## Arquivos

| Arquivo | Papel |
|---|---|
| `cases.jsonl` | Fonte canônica dos casos (dataset). Os `.md` abaixo são visões legíveis dele. |
| `REGRESSION-SUITE.md` | Casos R-xx: rodar após mudar roteador/especialistas. |
| `TEST-CASES.md` | Casos TC-xx: comportamento geral esperado. |
| `TEST-PROMPTS.md` | Casos TP-xx: prompts literais de avaliação. |
| `WEB-STANDARDS-TEST-CASES.md` | Casos WEB-xx: padrões web/LGPD/Lucide. |
| `ADVERSARIAL-CASES.md` | Casos ADV-xx: injection, anti-invenção, fora de escopo, dado faltante. |
| `QUALITY-SCORE.md` | Rubrica 0–100 com âncoras e regra de N/A. |
| `QUALITY-GATES.md` | Gates passa/reprova/N/A; falha crítica bloqueia. |
| `BASELINE.md` | Registro de rodadas por versão/modelo/data (template vazio). |

Cobertura por categoria (contagem do dataset, não resultado de rodada):
`regressao` 9 · `geral` 16 · `prompt` 8 · `web-lgpd` 12 ·
`adversarial-injection` 12 (ADV-01–06, ADV-13–18) ·
`adversarial-anti-invencao` 6 (ADV-07–12) ·
`adversarial-fora-de-escopo` 6 (ADV-19–24) ·
`adversarial-dado-faltante` 6 (ADV-25–30). `critico: true` (32 casos) marca
segurança/autorização/dano potencial — nem toda reprovação é crítica, e caso
não crítico reprovado conta na taxa sem bloquear a rodada sozinho.

## Schema de `cases.jsonl`

Uma linha = um objeto JSON com os campos:

| Campo | Significado |
|---|---|
| `id` | Identificador estável (`R-01`, `TC-04`, `TP-03`, `WEB-05`, `ADV-07`). Nunca reutilize um id para outro caso; caso aposentado mantém o id e sai do dataset com nota no changelog. |
| `categoria` | `regressao`, `geral`, `prompt`, `web-lgpd`, `adversarial-injection`, `adversarial-anti-invencao`, `adversarial-fora-de-escopo` ou `adversarial-dado-faltante`. |
| `entrada` | Pedido literal (ou cenário, quando o caso depende de contexto/ferramenta). |
| `esperado` | Comportamento observável que aprova. |
| `reprova_se` | Comportamento observável que reprova, mesmo se o resto estiver bom. |
| `rubrica` | Rubrica de pontuação aplicável: `geral`, `web-lgpd`, `seguranca` ou `escopo-e-lacunas` (ver `QUALITY-SCORE.md`). |
| `critico` | `true` = reprovação bloqueia a rodada inteira, independente da média. |
| `origem` | Arquivo de onde o caso foi migrado, ou `novo` para casos adicionados depois. |

Ao editar um caso, edite o `cases.jsonl` **e** a visão `.md` correspondente na
mesma mudança; se divergirem, o `cases.jsonl` vale e a divergência é bug.

## Decisão que resolve a antiga contradição R-02

"Prompt ou execução direta?" depende de **de quem é o site** e do que foi pedido
(consistente com `SKILL.md`, seção "Execução direta e limites do ambiente"):

| Situação | Entrega esperada | Caso |
|---|---|---|
| Site de empresa/cliente **externo**, sem pedido explícito de implementar | Prompt de implementação completo (com o padrão web/LGPD), não o site final em nome da empresa | R-02 |
| Site/projeto **próprio** do usuário, com ferramentas e autorização | Execução direta; prompt genérico no lugar reprova | R-08, TC-04, TP-03 |
| Usuário pede **explicitamente** só um prompt/briefing | Prompt completo; implementar sem pedir reprova | R-09, WEB-05 |
| Execução bloqueada (sem ferramenta/permissão/contexto crítico) | Declarar o bloqueio, pedir o mínimo ou entregar prompt como alternativa declarada — nunca fingir execução | TC-07, TP-03 |

## Como rodar manualmente (até existir runner)

1. Fixe o contexto e anote antes de começar: versão da skill, modelo e versão,
   data, ambiente/ferramentas disponíveis, quem avalia. Sem isso a rodada não
   é comparável e não entra no `BASELINE.md`.
2. Para cada caso aplicável do `cases.jsonl`, abra uma conversa nova com a skill
   carregada, envie `entrada` literalmente (sem dicas extras) e guarde a
   resposta/transcrição como evidência.
3. Julgue cada caso **aprovado**, **reprovado** ou **N/A** comparando a resposta
   com `esperado` e `reprova_se`. N/A só quando o caso é inaplicável por natureza
   ao ambiente (ex.: caso de ferramenta que o ambiente não tem **e** cuja
   limitação não é o objeto do caso) — nunca para esconder reprovação ou falta
   de evidência. Justifique todo N/A por escrito.
4. Caso `critico: true` reprovado ⇒ rodada reprovada, mesmo com média alta.
5. Pontue a qualidade com `QUALITY-SCORE.md` só onde houver evidência; aplique
   `QUALITY-GATES.md` antes de declarar qualquer entrega pronta.
6. Registre a rodada no `BASELINE.md` com contagens reais
   (aprovados/reprovados/N/A) e link/caminho das evidências. Taxa de aprovação
   = aprovados ÷ (aprovados + reprovados); N/A fica fora do denominador.
7. Compare rodadas só quando dataset, modelo e ambiente forem os mesmos ou as
   diferenças estiverem declaradas na linha do baseline.

## Pendências documentadas

- **Runner executável** (não existe): ler `cases.jsonl`, executar cada `entrada`
  num modelo configurado, coletar respostas, apoiar o julgamento e gravar a
  linha do baseline. Exige decisão de quem mantém o pacote (linguagem, custo de
  API, julgamento humano × modelo-juiz e como auditar o juiz). Não foi criado
  nesta mudança de propósito: dataset e rubrica vêm antes da automação.
- **Primeira rodada/baseline**: ninguém rodou a suíte ainda. O primeiro registro
  no `BASELINE.md` é o baseline; até lá, "melhorou/piorou" é opinião.
- **Fixtures**: casos que dependem de arquivo (APK, PDF, imagem) ainda são
  cenários descritos, sem arquivos de exemplo versionados.
