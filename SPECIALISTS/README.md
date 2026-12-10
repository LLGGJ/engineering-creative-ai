# SPECIALISTS — índice de especialistas

Cada arquivo é um módulo de domínio carregado sob demanda: carregue só os que a
tarefa pede (roteamento em `CORE/ROUTER.md`), nunca a pasta inteira. Novo
especialista ou nivelamento de um existente segue `_TEMPLATE.md` (quando
carregar, escopo, processo, limites, saída, critério de pronto verificável,
referências).

## Vigentes

| Arquivo | Carregar quando |
| --- | --- |
| `AI-IMAGE-ANALYSIS.md` | Analisar ou editar imagem, screenshot, mockup, arte ou diagrama; comparação visual, legibilidade, OCR visual. |
| `ANDROID.md` | Desenvolver ou manter app Android (Kotlin/Java, Gradle, Compose, permissões, release). |
| `API-INTELLIGENCE.md` | Consumir, integrar, diagnosticar ou projetar API (HTTP/REST/GraphQL/WebSocket, auth, webhooks, idempotência). |
| `BUSINESS-INTELLIGENCE.md` | Pesquisar empresas/oportunidades comerciais com fontes públicas e diagnosticar presença digital. |
| `CINEMATIC-WEB-DESIGN.md` | Projetar site com direção visual cinematográfica (entrega em prompt para cliente; implementação direta só em projeto próprio/demo). |
| `DESIGN-3D-BUDGETS.md` | Fixar tetos numéricos de custo de cena 3D por tier (triângulos, peso, fallback) antes de desenhar; junto de `CINEMATIC-WEB-DESIGN.md` e `KNOWLEDGE/WEB-3D-PLAYBOOK.md`. |
| `DESIGN-EXAMPLE-WALKTHROUGH.md` | Ver o especialista cinematográfico aplicado ponta a ponta num exemplo fictício (briefing → decisão de tier → verificação); não substitui os arquivos que exemplifica. |
| `DOCUMENT-PROCESSING.md` | Extrair, resumir, comparar, converter ou fazer QA de documentos (PDF, DOCX, planilhas, scans). |
| `PRIVACY-LGPD-COMPLIANCE.md` | Privacidade, LGPD e cookies em sites brasileiros: mapeamento de dados, consentimento, políticas. |
| `QUALITY-ASSURANCE.md` | Estratégia e execução de testes, desenho de casos, relatório de teste e critério de pronto. |
| `RESEARCH.md` | Pesquisa técnica com fonte primária: pergunta verificável, estratégia de busca, evidência e refutação. |
| `REVERSE-ENGINEERING.md` | Análise autorizada de artefato/software (interoperabilidade, migração, recuperação, auditoria defensiva), com gate de autorização. |
| `SECURITY-AUDIT.md` | Auditoria defensiva autorizada, threat model, hardening e classificação de achados. |
| `SOFTWARE-DECISIONS.md` | Decisão técnica cara de reverter: matriz de alternativas, trade-offs e registro em ADR. |
| `SOFTWARE-ENGINEERING.md` | Criar, corrigir, refatorar ou revisar software em geral (feature, bug, arquitetura, dados). |
| `SOFTWARE-OPERATIONS.md` | Produção: CI/CD, deploy/rollback, observabilidade, SLI/SLO, incidente e postmortem. |
| `VIDEO-DIRECTOR.md` | Transformar briefing em plano audiovisual executável (roteiro, storyboard, planos, áudio, exportação). |

## Legados — ponteiros históricos (não carregar como instrução)

Mantidos porque caminhos já publicados não são removidos nem renomeados neste
pacote. Cada um resume o conteúdo original e aponta para o arquivo vigente.
Carregar legado + vigente juntos é redundante e pode gerar instrução divergente;
em conflito, vale o vigente.

| Arquivo legado | Use em vez dele |
| --- | --- |
| `API-ENGINEERING.md` | `API-INTELLIGENCE.md` |
| `QUALITY.md` | `QUALITY-ASSURANCE.md` |
| `SECURITY.md` | `SECURITY-AUDIT.md` (e `CHECKLISTS/SECURITY.md` para conferência) |

## Estrutura da pasta

- `_TEMPLATE.md` — template canônico para criar/nivelar especialista.
- `README.md` — este índice. Ao adicionar um especialista, inclua-o na tabela
  acima na mesma mudança; arquivo sem linha aqui é órfão de descoberta.
