# Workflow — Privacy & Cookie Audit for Business Websites

> **Quando usar:** auditar privacidade, cookies e consentimento de site
> empresarial existente (ou em produção), do inventário técnico ao relatório
> de achados.
> **Não usar quando:** a tarefa é produzir o site (use
> `WEBSITE-PRODUCTION.md`, que já exige mapeamento e banner) ou dar parecer
> jurídico — este workflow produz evidência e rascunhos, não conformidade
> declarada.
> **Módulos relacionados:** `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`,
> `WEB/LEGAL-COMPLIANCE/README.md`,
> `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`,
> `PROMPTS/BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md`.
> Este é o arquivo-modelo de formato dos workflows; ver `_TEMPLATE.md` e
> o índice em `README.md` desta pasta.

## Inputs
- URL ou repositório do site.
- Países/mercados e setor.
- Nome e dados jurídicos confirmados da organização.
- Responsável por privacidade e canal de contato, se existentes.
- Lista de fornecedores e integrações conhecida.

Sem URL/repositório acessível ou sem dados jurídicos confirmados, os
respectivos achados nascem `PENDENTE`/`[PREENCHER]` — nunca presumidos.

## Steps
1. Mapear páginas, formulários, tags, pixels, embeds e integrações.
2. Fazer varredura de cookies/storage antes e depois de cada escolha.
3. Criar inventário técnico com nome, domínio, finalidade, fornecedor e duração observados.
4. Entrevistar o responsável para validar finalidades, controlador, operadores, retenção e bases legais.
5. Marcar cada informação como `VERIFICADA`, `DECLARADA PELO CLIENTE`, `HIPÓTESE` ou `PENDENTE`.
6. Revisar textos de privacidade, cookies e termos contra a implementação.
7. Verificar banner e preferências com teclado, leitor de tela e mobile.
8. Testar rede: nenhum script opcional deve disparar antes da escolha quando consentimento for exigido.
9. Testar rejeição, aceitação por categoria, persistência, alteração e revogação.
10. Gerar relatório de achados, severidade, evidência, correção e responsável.
11. Bloquear a alegação de conformidade final enquanto houver pendências críticas ou ausência de validação jurídica necessária.

Evidência mínima por passo: páginas/integrações observadas (1), registros
antes/depois de cada escolha (2, 8, 9), inventário com valores observados —
não copiados de documentação do fornecedor sem conferir (3), respostas do
responsável ou ausência de resposta registrada (4), e resultado de cada
teste de acessibilidade com dispositivo/ferramenta (7). Teste não executado
é `NOT-TESTED`.

## Deliverables
- `DATA-MAPPING.md`
- `COOKIE-INVENTORY.md`
- `PRIVACY-POLICY-DRAFT.md`
- `COOKIE-POLICY-DRAFT.md`
- `TERMS-DRAFT.md` (se aplicável)
- `AUDIT-REPORT.md`
- `OPEN-QUESTIONS.md`

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| Consentimento prévio | 0 scripts/cookies opcionais antes da escolha, quando consentimento for exigido | Aba Rede + varredura de storage com cache limpo (passos 2 e 8) | Achado crítico no relatório; bloquear alegação de conformidade |
| Escolhas funcionam | Rejeitar, aceitar por categoria, persistir, alterar e revogar produzem o efeito prometido | Teste manual registrado por ação (passo 9) | Achado com severidade e correção |
| Inventário completo | 100% dos cookies/storage observados com nome, domínio, finalidade, fornecedor e duração ou `PENDENTE` nomeado | Inventário × varredura | Completar ou registrar a lacuna |
| Nenhuma invenção jurídica | 0 dados da organização, bases legais ou prazos sem marcação do passo 5 | Reler rascunhos contra as marcações | Marcar `PENDENTE`/`[PREENCHER]` |
| Acessibilidade do banner | Operável por teclado, leitor de tela e mobile | Teste registrado (passo 7) | Achado com correção |

## Critério de parada

- **Sucesso:** deliverables gerados, achados com severidade/evidência/
  correção/responsável e pendências em `OPEN-QUESTIONS.md`. Sucesso da
  auditoria não é declaração de conformidade.
- **Bloqueio:** site inacessível, responsável que não valida
  finalidades/bases legais, ou fornecedor sem informação suficiente para o
  inventário. Entregar o parcial com o bloqueio nomeado.
- **Escalada ao usuário:** antes de publicar políticas/banner corrigidos,
  remover integração de terceiro, ou afirmar conformidade a cliente,
  autoridade ou público.

## Rollback

- Auditoria é somente leitura sobre o site: nenhum artefato de origem é
  alterado; os deliverables são removíveis sem impacto.
- Se correções forem aplicadas a partir do relatório (fora deste workflow):
  preservar versão anterior de banner/políticas e registrar a data da troca,
  pois consentimentos coletados sob a versão antiga continuam existindo.

## Statuses
- `PASS`: evidência observada e requisito atendido.
- `FAIL`: evidência de falha.
- `NEEDS-REVIEW`: depende de decisão jurídica/negocial.
- `NOT-APPLICABLE`: justificativa documentada.
- `NOT-TESTED`: não afirmar que passou.
