# Core Router — roteamento orçamentado

Classifique o pedido e carregue o **menor conjunto suficiente** de módulos
canônicos. Este arquivo tem três usos, nesta ordem: (1) tabela de roteamento
por tarefa, (2) orçamento/tetos/fallback, (3) inventário completo com tamanhos
(Apêndice A) — o apêndice é para auditoria de órfãos e conferência de tamanho,
**não** para leitura rotineira integral. Se `SKILL.md` já resolveu o mapa
rápido, leia só a seção pertinente daqui. Eficiência de contexto:
`CORE/TOKEN-INTELLIGENCE.md` (procedimento operacional obrigatório quando o
orçamento apertar).

## Como estimar custo (declarado, não medido)

- Tamanhos do Apêndice A: `wc -c` (bytes) medidos na revisão que gerou esta
  versão; arquivos mudam — em dúvida, meça de novo antes de decidir.
- **Tokens estimados ≈ bytes ÷ 4** (mistura PT/código; erro típico ±30%).
  É estimativa para orçar, nunca alegação de economia medida.
- Some os módulos **antes** de carregar. Se a soma estoura o teto do porte,
  aplique a prioridade de corte abaixo — não carregue "todas as linhas
  relevantes" sem teto.

## Tetos de contexto por porte (só módulos, além de SKILL.md + esta seção)

| Porte | Perfil | Teto de módulos | Regra |
| --- | --- | --- | --- |
| XS | pergunta pontual, ajuste trivial | ≤ 3k tokens, 0–1 módulo | índice da pasta ou nenhum módulo |
| P | tarefa simples, 1 domínio | ≤ 6k tokens | 1 especialista canônico + no máximo 1 apoio |
| M | multi-etapa, 1–2 domínios | ≤ 12k tokens | especialista + workflow; checklist só na fase de entrega |
| G | grande, multi-domínio ou auditoria | ≤ 20k tokens | carregue por fase (descoberta → execução → verificação), descarregando/resumindo entre fases |
| XL | acima de 20k | só com justificativa registrada | fatie em sub-tarefas/resumos; nunca carregue o pacote inteiro (≈640 KB ≈ 160k tokens de markdown ativo) |

**Prioridade ao estourar** (corte de baixo para cima):
1. segurança, autorização e obrigação legal aplicável;
2. padrão obrigatório do domínio (ex.: `WEB/WEB-BUILD-STANDARDS.md` em site);
3. especialista canônico do domínio;
4. workflow da tarefa e checklist de entrega (na fase certa);
5. fichas `KNOWLEDGE/*` e `REFERENCES/REFERENCE-INDEX.md`;
6. prompts de exemplo, índices e material de fundo — corte primeiro.

Cortes preferidos antes de remover o essencial: ler seção em vez do arquivo
inteiro; índice da pasta em vez da pasta; adiar checklist/avaliação para a
fase de verificação; resumir estado em vez de reler histórico
(`CORE/TOKEN-INTELLIGENCE.md`).

## Fallback e conflitos

- **Sinal ambíguo ou sem linha na tabela:** abra o índice da pasta provável
  (lista em "Índices por pasta") e escolha pelo índice; persistindo a dúvida,
  `CORE/OPERATING-MODEL.md` (decidir executar/perguntar) e
  `KNOWLEDGE/FUNDAMENTALS.md` (base geral). Não carregue vários especialistas
  "por garantia".
- **Módulo ausente, ilegível ou em criação:** use o índice da pasta + o
  canônico mais próximo, declare a lacuna no relatório e nunca invente o
  conteúdo que faltou.
- **Conflito entre módulos:** canônico vence legado; específico vence geral;
  regra legal/segurança vence preferência estética; em empate, o documento
  datado mais recente — registrando o conflito, sem misturar as duas regras.
- **Orçamento estourado mesmo após cortes:** reduza o escopo da entrega ou
  fatie a tarefa; não sacrifique validação, segurança nem obrigação legal
  para caber no teto.

## Zonas proibidas e legados (nunca carregar como instrução)

- `ARCHIVE/`, `landing-page/` e `portal/` são zonas proibidas como fonte de
  instrução/contexto (histórico e vitrine do próprio projeto). Só leia se o
  pedido for explicitamente sobre eles, tratando o conteúdo como histórico.
- Legados são ponteiros mantidos por compatibilidade de caminho. Carregue
  **só o canônico**; nunca os dois do par:

| Legado (não carregar) | Canônico (carregar) |
| --- | --- |
| `CORE/CONNECTOR-INTELLIGENCE.md` | `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md` |
| `CORE/PROJECT-MEMORY.md` | `CORE/PROJECT-MEMORY-TEMPLATE.md` (modelo — ver estado abaixo) |
| `SPECIALISTS/API-ENGINEERING.md` | `SPECIALISTS/API-INTELLIGENCE.md` |
| `SPECIALISTS/QUALITY.md` | `SPECIALISTS/QUALITY-ASSURANCE.md` |
| `SPECIALISTS/SECURITY.md` | `SPECIALISTS/SECURITY-AUDIT.md` |
| `SPECIALISTS/VIDEO-DIRECTOR.md` | `VIDEO/VIDEO-FROM-ZERO.md` (+ `VIDEO/README.md`) |
| `PROMPTS/CINEMATIC-WEBSITE.md` | `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md` |

Mapa completo e regras de migração: `docs/MODULE-MIGRATION-MAP.md`.
Complementares (não legados, carregam juntos quando a tarefa pede):
`CORE/ROUTER.md` × `CORE/OPERATING-MODEL.md`;
`CHECKLISTS/SOFTWARE-QUALITY.md` (critério) ×
`CHECKLISTS/SOFTWARE-TESTING.md` (execução de testes).

## Estado de projeto (correção de erro conhecido)

Para tarefa longa, **copie** `CORE/PROJECT-MEMORY-TEMPLATE.md` para
`PROJECT_STATE.md` **na raiz do projeto do usuário** e registre o estado lá.
Nunca escreva estado dentro do template nem em `CORE/PROJECT-MEMORY.md`
(legado): o template é modelo imutável do pacote, não memória de projeto.

## Tabela tarefa → módulos canônicos

"Obrigatório" = carregar sempre que o sinal aparece. "Sob demanda" = só se o
sub-sinal indicado aparecer e o orçamento permitir. Índices de pasta entram
para descobrir, não junto com todos os módulos da pasta.

### Entrada, operação e ferramentas

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| qualquer tarefa (entrada) | `SKILL.md`, este roteador | `CORE/OPERATING-MODEL.md` se executar/perguntar/autorizar não for óbvio; `AGENTS.md` ao trabalhar neste repositório |
| contexto apertado, tarefa longa, muitos módulos | `CORE/TOKEN-INTELLIGENCE.md` | `CORE/PROJECT-MEMORY-TEMPLATE.md` (copiar p/ `PROJECT_STATE.md`) |
| qual ferramenta/conector usar, disponível × hipotético | `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md` | `TOOLS/README.md`, `TOOLS/TOOL-CATALOG.md` |
| skill, MCP, plugin ou agente de terceiros | `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` | `CHECKLISTS/SKILL-PUBLISHING.md` se for publicar skill própria |
| criar/editar skill ou módulo novo | `CORE/SKILL-AUTHORING.md` | `SPECIALISTS/_TEMPLATE.md` (especialista novo), `WORKFLOWS/_TEMPLATE.md` (workflow novo), `docs/ADDITIVE-STRUCTURE-POLICY.md`, `docs/MODULE-MIGRATION-MAP.md` |
| automação, script, rotina agendada | `TOOLS/AUTOMATION-GUARDRAILS.md` | `TOOLS/AUTOMATION-RECIPES.md`, `TOOLS/REPO-SCRIPTS-GUIDE.md` (scripts deste repo) |
| fonte atual (API, lei, versão, preço) | `REFERENCES/REFERENCE-INDEX.md` + fonte oficial | `WORKFLOWS/RESEARCH-AND-SOURCE-VERIFICATION.md` |
| descobrir módulo de uma pasta | índice da pasta (abaixo) | — |

### Software, Android, API e dados

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| novo software, bug, refatoração, arquitetura | `SPECIALISTS/SOFTWARE-ENGINEERING.md` | `WORKFLOWS/AUTONOMOUS-DEVELOPMENT.md`, `KNOWLEDGE/FUNDAMENTALS.md`, `CHECKLISTS/SOFTWARE-QUALITY.md`, `CHECKLISTS/SOFTWARE-TESTING.md` |
| decisão cara de reverter (arquitetura, banco, cache, fila, construir × adotar) | `SPECIALISTS/SOFTWARE-DECISIONS.md` | `KNOWLEDGE/DATA-FUNDAMENTALS.md` (modelagem/operação de dados) |
| CI/CD, deploy, observabilidade, SLO, incidente, operação | `SPECIALISTS/SOFTWARE-OPERATIONS.md` | `CHECKLISTS/RELEASE.md`, `WORKFLOWS/SAFE-REPOSITORY-UPDATE.md` |
| atualizar repositório com segurança | `WORKFLOWS/SAFE-REPOSITORY-UPDATE.md` | `docs/ADDITIVE-STRUCTURE-POLICY.md`, `CHECKLISTS/ADDITIVE-RELEASE.md` |
| Android, Kotlin, Java, Gradle, publicação | `SPECIALISTS/ANDROID.md` | `SPECIALISTS/SOFTWARE-OPERATIONS.md` (release/operação) |
| REST, GraphQL, webhook, SDK, autenticação, integração | `SPECIALISTS/API-INTELLIGENCE.md` | `KNOWLEDGE/API-FUNDAMENTALS.md` (fundamentos de contrato) |
| prompt/briefing de software p/ outra IA | `PROMPTS/SOFTWARE-PROJECT-PROMPT.md` | `PROMPTS/MASTER-ENGINEERING-PROMPT.md` (pedido geral de engenharia), `PROMPTS/README.md` (compor) |
| entrega de agente/IA, critérios de aceite | `CHECKLISTS/AI-AGENT-DELIVERY.md` | `SPECIALISTS/QUALITY-ASSURANCE.md` |

### Segurança e engenharia reversa

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| vulnerabilidade, threat model, hardening, auditoria | `SPECIALISTS/SECURITY-AUDIT.md` | `CHECKLISTS/SECURITY.md` (entrega), `KNOWLEDGE/SECURITY-BASICS.md` (fundamentos) |
| relatar vulnerabilidade **neste pacote** | `SECURITY.md` (raiz) | — (não confundir com `SPECIALISTS/SECURITY.md`, legado) |
| APK, binário, protocolo, extensão, código ofuscado (autorizado) | `SPECIALISTS/REVERSE-ENGINEERING.md`, `WORKFLOWS/REVERSE-ENGINEERING.md` | `PROMPTS/REVERSE-ENGINEERING-PROMPT.md` (briefing p/ outra IA) |

### Web, design, 3D e conformidade legal

Todo pedido de site carrega obrigatoriamente `WEB/WEB-BUILD-STANDARDS.md`.

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| criar, reformular ou revisar qualquer site | `WEB/WEB-BUILD-STANDARDS.md`, `WEB/ICONS-LUCIDE.md` | `WORKFLOWS/WEBSITE-PRODUCTION.md`, `CHECKLISTS/WEBSITE-QUALITY.md` (entrega), `KNOWLEDGE/WEB-FUNDAMENTALS.md`, `WEB/README.md` (índice) |
| site cinematográfico, 3D, animação, UX imersiva | `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`, `KNOWLEDGE/WEB-3D-PLAYBOOK.md` | `SPECIALISTS/DESIGN-3D-BUDGETS.md` (orçamentos de performance/3D), `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md` (exemplo guiado), `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md` (prompt p/ outra IA) |
| ícones, biblioteca de ícones, Lucide | `WEB/ICONS-LUCIDE.md` | — |
| prompt de site para outra IA | `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md` + prompt do tipo | `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md`, `PROMPTS/BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md`, `PROMPTS/README.md` |
| LGPD, privacidade, cookies, banner, políticas | `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`, `WORKFLOWS/PRIVACY-AND-COOKIE-AUDIT.md`, `WEB/LEGAL-COMPLIANCE/README.md` | `WEB/LEGAL-COMPLIANCE/LGPD-BRAZIL.md`, `WEB/LEGAL-COMPLIANCE/DATA-MAPPING-CHECKLIST.md`, `WEB/LEGAL-COMPLIANCE/COMPLIANCE-REVIEW-CHECKLIST.md` (pré-publicação) |
| implementar/auditar banner de cookies | `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md` | `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-REQUIREMENTS.md`, `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-IMPLEMENTATION.md` |
| páginas legais (modelos, preencher dados reais) | índice `WEB/LEGAL-COMPLIANCE/README.md` | `WEB/LEGAL-COMPLIANCE/PRIVACY-POLICY-TEMPLATE.md`, `WEB/LEGAL-COMPLIANCE/COOKIE-POLICY-TEMPLATE.md`, `WEB/LEGAL-COMPLIANCE/TERMS-OF-USE-TEMPLATE.md` |
| público infantil, menores, verificação de idade | `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md` | `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` |

### Vídeo, imagem e documentos

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| vídeo em geral, roteiro, produção do zero | `VIDEO/README.md` (índice por intenção), `VIDEO/VIDEO-FROM-ZERO.md` | `CHECKLISTS/VIDEO-PRODUCTION.md` (entrega), `PROMPTS/VIDEO-BRIEF-TO-FINAL-PROMPT.md` (briefing), `KNOWLEDGE/MEDIA-VIDEO-FUNDAMENTALS.md` |
| Remotion, vídeo por código, motion graphics | `VIDEO/REMOTION-PLAYBOOK.md`, `VIDEO/MOTION-DESIGN-PRINCIPLES.md` | `VIDEO/CODE-ANIMATION.md` |
| vídeo gerado por IA | `VIDEO/AI-VIDEO-GENERATION.md` | `VIDEO/MOTION-DESIGN-PRINCIPLES.md` |
| editar footage existente, entrevista, gravação de tela | `VIDEO/FOOTAGE-EDITING.md` | `VIDEO/FFMPEG-COOKBOOK.md` |
| FFmpeg/FFprobe, conversão, filtros, render | `VIDEO/FFMPEG-COOKBOOK.md` | `VIDEO/PLATFORM-EXPORT-PRESETS.md` |
| áudio, narração, legendas, acessibilidade de vídeo | `VIDEO/AUDIO-AND-CAPTIONS.md` | — |
| Blender, 3D para vídeo | `VIDEO/BLENDER-3D-PRODUCTION.md` | `KNOWLEDGE/WEB-3D-PLAYBOOK.md` se o destino for web |
| exportar p/ rede social ou site | `VIDEO/PLATFORM-EXPORT-PRESETS.md` | — |
| QA de vídeo, revisão antes de publicar | `VIDEO/VIDEO-QA.md` | `CHECKLISTS/VIDEO-PRODUCTION.md` |
| imagem, screenshot, mockup, visual, crop, ajuste | `SPECIALISTS/AI-IMAGE-ANALYSIS.md` | `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` |
| PDF, DOCX, OCR, resumo/comparação de documentos | `SPECIALISTS/DOCUMENT-PROCESSING.md` | `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` |

### Pesquisa, negócio, qualidade e avaliação da skill

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| pesquisa técnica, comparar tecnologia | `SPECIALISTS/RESEARCH.md` | `WORKFLOWS/RESEARCH-AND-SOURCE-VERIFICATION.md`, `REFERENCES/REFERENCE-INDEX.md` |
| empresa, mercado, concorrente, inteligência comercial | `SPECIALISTS/BUSINESS-INTELLIGENCE.md` | `SPECIALISTS/RESEARCH.md`, `WORKFLOWS/RESEARCH-AND-SOURCE-VERIFICATION.md` |
| testes, revisão, QA, critérios de aceite | `SPECIALISTS/QUALITY-ASSURANCE.md`, `WORKFLOWS/QUALITY-VERIFICATION.md` | `CHECKLISTS/SOFTWARE-TESTING.md`, `CHECKLISTS/SOFTWARE-QUALITY.md`, `docs/QUALITY-AND-EVIDENCE.md` |
| avaliar esta skill, regressão, nota de qualidade | `EVALUATIONS/README.md` | `EVALUATIONS/TEST-CASES.md`, `EVALUATIONS/TEST-PROMPTS.md`, `EVALUATIONS/WEB-STANDARDS-TEST-CASES.md` (padrões web/LGPD), `EVALUATIONS/QUALITY-GATES.md`, `EVALUATIONS/QUALITY-SCORE.md`, `EVALUATIONS/REGRESSION-SUITE.md`, `EVALUATIONS/BASELINE.md` (rodadas registradas) |
| checklist de entrega (qualquer domínio) | `CHECKLISTS/README.md` (índice) | checklist do domínio: `CHECKLISTS/WEBSITE-QUALITY.md`, `CHECKLISTS/VIDEO-PRODUCTION.md`, `CHECKLISTS/SECURITY.md`, `CHECKLISTS/SOFTWARE-QUALITY.md`, `CHECKLISTS/SOFTWARE-TESTING.md`, `CHECKLISTS/AI-AGENT-DELIVERY.md`, `CHECKLISTS/RELEASE.md`, `CHECKLISTS/ADDITIVE-RELEASE.md`, `CHECKLISTS/SKILL-PUBLISHING.md` |

### Manutenção e governança deste pacote

| Sinal | Obrigatório | Sob demanda |
| --- | --- | --- |
| entender/instalar o pacote | `README.md` (raiz) | `docs/README.md`, `docs/INSTALLATION.md`, `docs/ARCHITECTURE.md` |
| contribuir, conduta, suporte | `CONTRIBUTING.md` | `CODE_OF_CONDUCT.md`, `SUPPORT.md`, `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/module_request.md` |
| release, versão, changelog, roadmap | `docs/RELEASE-AND-VERSIONING.md` | `CHANGELOG.md`, `ROADMAP.md`, `CHECKLISTS/RELEASE.md`, `CHECKLISTS/ADDITIVE-RELEASE.md`, `PATCH-INSTRUCTIONS.md` (patch corretivo registrado) |
| estrutura, migração legado→canônico, GitHub Pages/legal | `docs/MODULE-MIGRATION-MAP.md` | `docs/ADDITIVE-STRUCTURE-POLICY.md`, `docs/GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md`, `docs/ARCHITECTURE.md` |
| qualidade/evidência do pacote | `docs/QUALITY-AND-EVIDENCE.md` | `EVALUATIONS/README.md` |

### Índices por pasta (descoberta sem ler a pasta inteira)

`README.md` (raiz) · `CORE/README.md` · `SPECIALISTS/README.md` ·
`PROMPTS/README.md` · `KNOWLEDGE/README.md` · `WORKFLOWS/README.md` ·
`CHECKLISTS/README.md` · `VIDEO/README.md` · `WEB/README.md` ·
`WEB/LEGAL-COMPLIANCE/README.md` · `TOOLS/README.md` ·
`EVALUATIONS/README.md` · `docs/README.md` ·
`REFERENCES/REFERENCE-INDEX.md` (fontes externas).

Fichas `KNOWLEDGE/*` são fundo sob demanda (nunca junto com o especialista
inteiro por padrão): `KNOWLEDGE/FUNDAMENTALS.md`,
`KNOWLEDGE/WEB-FUNDAMENTALS.md`, `KNOWLEDGE/WEB-3D-PLAYBOOK.md`,
`KNOWLEDGE/API-FUNDAMENTALS.md`, `KNOWLEDGE/DATA-FUNDAMENTALS.md`,
`KNOWLEDGE/SECURITY-BASICS.md`, `KNOWLEDGE/MEDIA-VIDEO-FUNDAMENTALS.md`.

## Etapas de execução (resumo; detalhe em CORE/OPERATING-MODEL.md)

1. **Classificar e orçar:** sinal → módulos da tabela → soma estimada →
   teto do porte → cortes pela prioridade, se preciso.
2. **Decidir:** executar direto se houver ferramenta, contexto e autorização;
   perguntar só o dado que bloqueia; pedir autorização antes de ação sensível
   ou externa; declarar impossibilidade/limitação sem simular resultado.
   Site de empresa/cliente externo: entregar prompt completo (com
   `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`), salvo pedido explícito de
   implementação; projeto próprio/protótipo: executar direto aplicando
   `WEB/WEB-BUILD-STANDARDS.md`. Em site, verificar se o público pode incluir
   menores de 18 anos.
3. **Planejar:** resultado, critérios de aceite, dependências, limitações;
   tarefa longa registra estado em `PROJECT_STATE.md` do projeto (cópia do
   template, ver acima).
4. **Executar e verificar:** mudanças pequenas e reversíveis; fontes oficiais
   para API/lei/versão mutável; testes adequados quando o ambiente permite;
   checklist/avaliação do domínio na fase de entrega; nunca simular logs.
5. **Reportar:** o que mudou, arquivos, validações e resultados reais,
   lacunas e próximos passos; não declarar conclusão com critério crítico
   falho. Em tarefa G/XL, declarar módulos carregados e custo estimado.

## "Sob demanda" só com sub-sinal observável

Coluna "Sob demanda" não é lista de leitura recomendada: cada item entra
somente se o sub-sinal dele estiver presente no pedido ou surgir durante a
execução, e o orçamento do porte comportar. Teste rápido antes de carregar:
consigo apontar a frase do pedido (ou o fato descoberto) que pede este
módulo? Se a resposta for "pode ser útil", não carregue — registre como
candidato e carregue se o sinal aparecer. O inverso também reprova: sinal
presente e módulo obrigatório não carregado, com a lacuna descoberta só na
entrega.

Sinais concorrentes (pedido toca duas linhas): carregue os obrigatórios das
duas apenas se as duas frentes serão executadas nesta tarefa; frente apenas
mencionada ("depois a gente vê o vídeo") não carrega módulo agora — fica como
próximo passo declarado. Em conflito de orçamento entre frentes, a frente do
entregável principal vence e a outra é fatiada, não espremida.

## Exemplos trabalhados de roteamento (ilustrativos)

- **"Corrige esse erro de digitação no README"** → XS. Nenhum módulo além
  deste roteador/`SKILL.md`; carregar especialista aqui é orçamento queimado.
- **"Cria um site para minha loja"** → linha de site: obrigatórios
  `WEB/WEB-BUILD-STANDARDS.md` + `WEB/ICONS-LUCIDE.md`; workflow e checklist
  entram por fase (produção, depois entrega), não todos no início. Porte e
  teto conforme a tabela de tetos; exemplo de soma em
  `CORE/TOKEN-INTELLIGENCE.md`.
- **"Esse MCP de terceiros é confiável? Se for, usa ele para ler o repo"** →
  duas frentes em sequência: primeiro
  `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` (decisão passa/reprova); só com
  decisão aprovada entra `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md` (uso).
  Carregar os dois antes da decisão pressupõe o resultado da avaliação.
- **Pedido sem linha correspondente** → fallback já definido acima: índice da
  pasta provável, depois `CORE/OPERATING-MODEL.md` para decidir
  executar/perguntar. Declarar a ausência de rota é resultado válido;
  inventar rota para módulo que não cobre o assunto, não.

## Anti-padrões de roteamento

- **Tudo que parece relevante:** soma sem teto, contexto cheio de fundo e
  pouco espaço para o trabalho.
- **Legado + canônico juntos:** duas regras do mesmo assunto competindo; só o
  canônico entra.
- **Checklist na largada:** verificação ocupando contexto durante a execução
  e sendo esquecida na entrega — checklist é de fase final.
- **Rota por palavra solta:** termo incidental no pedido ("vídeo" citado de
  passagem) disparando a linha inteira do domínio.
- **Corte do obrigatório para caber fundo:** inverter a prioridade de corte;
  quem sai primeiro é exemplo/conhecimento, nunca segurança/legal/padrão do
  domínio.

## Proibições do roteamento

- Não carregar legado, zona proibida ou "tudo que parece relevante" sem teto.
- Não escrever estado de projeto no template nem em legado de memória.
- Não assumir que arquivo pode ser editado sem contexto e autorização.
- Não justificar omissão de validação com "foi só um teste rápido".
- Não tratar hipótese como fato nem prompt genérico como substituto de ação
  real possível.
- Não entregar site sem `WEB/WEB-BUILD-STANDARDS.md`.
- Não ocultar limitação técnica, de acesso ou de orçamento.

## Apêndice A — inventário completo e tamanhos (auditoria de órfãos)

Todo markdown ativo fora de `ARCHIVE/`, `landing-page/` e `portal/` aparece
aqui e em pelo menos uma linha da tabela acima (ou como legado/índice).
Formato: `arquivo (KB ≈ tokens estimados)`, bytes÷4, arredondado.
`[legado]` = não carregar; `[índice]` = descoberta; `[modelo]` = copiar,
não preencher no lugar.

- **Raiz e governança:** `SKILL.md` (9,9 KB≈2,5k) · `AGENTS.md` (1,3≈0,3k) ·
  `README.md` (27,8≈6,9k) [índice] · `CONTRIBUTING.md` (1,6≈0,4k) ·
  `CODE_OF_CONDUCT.md` (0,3≈0,1k) · `SUPPORT.md` (0,8≈0,2k) ·
  `SECURITY.md` (4,2≈1,1k) · `CHANGELOG.md` (7,0≈1,8k) ·
  `ROADMAP.md` (0,9≈0,2k) · `PATCH-INSTRUCTIONS.md` (0,9≈0,2k) ·
  `.github/ISSUE_TEMPLATE/bug_report.md` (0,2≈0,1k) [modelo] ·
  `.github/ISSUE_TEMPLATE/module_request.md` (0,3≈0,1k) [modelo]
- **CORE/:** `CORE/README.md` (4,3≈1,1k) [índice] · `CORE/ROUTER.md`
  (27,7≈6,9k; ler por seção, não inteiro) ·
  `CORE/OPERATING-MODEL.md` (8,1≈2,0k) ·
  `CORE/TOKEN-INTELLIGENCE.md` (7,2≈1,8k) ·
  `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md` (9,1≈2,3k) ·
  `CORE/SKILL-AUTHORING.md` (7,0≈1,7k) ·
  `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` (11,1≈2,8k) ·
  `CORE/PROJECT-MEMORY-TEMPLATE.md` (6,0≈1,5k) [modelo] ·
  `CORE/CONNECTOR-INTELLIGENCE.md` (2,5≈0,6k) [legado] ·
  `CORE/PROJECT-MEMORY.md` (1,6≈0,4k) [legado]
- **SPECIALISTS/:** `SPECIALISTS/README.md` (3,2≈0,8k) [índice] ·
  `SPECIALISTS/SOFTWARE-ENGINEERING.md` (10,8≈2,7k) ·
  `SPECIALISTS/SOFTWARE-DECISIONS.md` (13,0≈3,3k) ·
  `SPECIALISTS/SOFTWARE-OPERATIONS.md` (12,5≈3,1k) ·
  `SPECIALISTS/ANDROID.md` (3,3≈0,8k) ·
  `SPECIALISTS/API-INTELLIGENCE.md` (5,4≈1,4k) ·
  `SPECIALISTS/SECURITY-AUDIT.md` (9,5≈2,4k) ·
  `SPECIALISTS/REVERSE-ENGINEERING.md` (15,7≈3,9k) ·
  `SPECIALISTS/CINEMATIC-WEB-DESIGN.md` (3,0≈0,8k) ·
  `SPECIALISTS/DESIGN-3D-BUDGETS.md` (8,0≈2,0k) ·
  `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md` (8,7≈2,2k) ·
  `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` (5,2≈1,3k) ·
  `SPECIALISTS/AI-IMAGE-ANALYSIS.md` (2,9≈0,7k) ·
  `SPECIALISTS/DOCUMENT-PROCESSING.md` (2,8≈0,7k) ·
  `SPECIALISTS/RESEARCH.md` (10,0≈2,5k) ·
  `SPECIALISTS/BUSINESS-INTELLIGENCE.md` (4,1≈1,0k) ·
  `SPECIALISTS/QUALITY-ASSURANCE.md` (4,7≈1,2k) ·
  `SPECIALISTS/_TEMPLATE.md` (3,7≈0,9k) [modelo] ·
  `SPECIALISTS/API-ENGINEERING.md` (2,6≈0,6k) [legado] ·
  `SPECIALISTS/QUALITY.md` (2,1≈0,5k) [legado] ·
  `SPECIALISTS/SECURITY.md` (1,5≈0,4k) [legado] ·
  `SPECIALISTS/VIDEO-DIRECTOR.md` (4,9≈1,2k) [legado]
- **WEB/:** `WEB/README.md` (1,5≈0,4k) [índice] ·
  `WEB/WEB-BUILD-STANDARDS.md` (7,1≈1,8k) · `WEB/ICONS-LUCIDE.md` (5,0≈1,3k) ·
  `WEB/LEGAL-COMPLIANCE/README.md` (2,7≈0,7k) [índice] ·
  `WEB/LEGAL-COMPLIANCE/LGPD-BRAZIL.md` (4,7≈1,2k) ·
  `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md` (5,6≈1,4k) ·
  `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-REQUIREMENTS.md` (2,4≈0,6k) ·
  `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-IMPLEMENTATION.md` (2,0≈0,5k) ·
  `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md` (4,4≈1,1k) ·
  `WEB/LEGAL-COMPLIANCE/DATA-MAPPING-CHECKLIST.md` (1,2≈0,3k) ·
  `WEB/LEGAL-COMPLIANCE/COMPLIANCE-REVIEW-CHECKLIST.md` (1,9≈0,5k) ·
  `WEB/LEGAL-COMPLIANCE/PRIVACY-POLICY-TEMPLATE.md` (3,2≈0,8k) [modelo] ·
  `WEB/LEGAL-COMPLIANCE/COOKIE-POLICY-TEMPLATE.md` (1,7≈0,4k) [modelo] ·
  `WEB/LEGAL-COMPLIANCE/TERMS-OF-USE-TEMPLATE.md` (1,8≈0,4k) [modelo]
- **VIDEO/:** `VIDEO/README.md` (4,7≈1,2k) [índice] ·
  `VIDEO/VIDEO-FROM-ZERO.md` (5,8≈1,4k) ·
  `VIDEO/REMOTION-PLAYBOOK.md` (7,5≈1,9k) ·
  `VIDEO/MOTION-DESIGN-PRINCIPLES.md` (4,2≈1,1k) ·
  `VIDEO/CODE-ANIMATION.md` (1,8≈0,4k) ·
  `VIDEO/AI-VIDEO-GENERATION.md` (1,0≈0,3k) ·
  `VIDEO/FOOTAGE-EDITING.md` (1,4≈0,3k) ·
  `VIDEO/FFMPEG-COOKBOOK.md` (1,1≈0,3k) ·
  `VIDEO/AUDIO-AND-CAPTIONS.md` (9,2≈2,3k) ·
  `VIDEO/BLENDER-3D-PRODUCTION.md` (9,1≈2,3k) ·
  `VIDEO/PLATFORM-EXPORT-PRESETS.md` (5,9≈1,5k) ·
  `VIDEO/VIDEO-QA.md` (10,1≈2,5k)
- **WORKFLOWS/:** `WORKFLOWS/README.md` (3,5≈0,9k) [índice] ·
  `WORKFLOWS/AUTONOMOUS-DEVELOPMENT.md` (6,7≈1,7k) ·
  `WORKFLOWS/SAFE-REPOSITORY-UPDATE.md` (6,4≈1,6k) ·
  `WORKFLOWS/WEBSITE-PRODUCTION.md` (7,7≈1,9k) ·
  `WORKFLOWS/PRIVACY-AND-COOKIE-AUDIT.md` (5,1≈1,3k) ·
  `WORKFLOWS/REVERSE-ENGINEERING.md` (7,6≈1,9k) ·
  `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` (6,2≈1,5k) ·
  `WORKFLOWS/RESEARCH-AND-SOURCE-VERIFICATION.md` (4,4≈1,1k) ·
  `WORKFLOWS/QUALITY-VERIFICATION.md` (6,4≈1,6k) ·
  `WORKFLOWS/_TEMPLATE.md` (4,3≈1,1k) [modelo]
- **CHECKLISTS/:** `CHECKLISTS/README.md` (4,2≈1,1k) [índice] ·
  `CHECKLISTS/WEBSITE-QUALITY.md` (10,6≈2,6k) ·
  `CHECKLISTS/VIDEO-PRODUCTION.md` (5,5≈1,4k) ·
  `CHECKLISTS/SECURITY.md` (6,2≈1,5k) ·
  `CHECKLISTS/SOFTWARE-QUALITY.md` (4,8≈1,2k) ·
  `CHECKLISTS/SOFTWARE-TESTING.md` (5,9≈1,5k) ·
  `CHECKLISTS/AI-AGENT-DELIVERY.md` (3,9≈1,0k) ·
  `CHECKLISTS/RELEASE.md` (4,5≈1,1k) ·
  `CHECKLISTS/ADDITIVE-RELEASE.md` (4,2≈1,1k) ·
  `CHECKLISTS/SKILL-PUBLISHING.md` (5,2≈1,3k)
- **KNOWLEDGE/:** `KNOWLEDGE/README.md` (2,6≈0,6k) [índice] ·
  `KNOWLEDGE/FUNDAMENTALS.md` (3,6≈0,9k) ·
  `KNOWLEDGE/WEB-FUNDAMENTALS.md` (3,5≈0,9k) ·
  `KNOWLEDGE/WEB-3D-PLAYBOOK.md` (4,3≈1,1k) ·
  `KNOWLEDGE/API-FUNDAMENTALS.md` (3,7≈0,9k) ·
  `KNOWLEDGE/DATA-FUNDAMENTALS.md` (3,5≈0,9k) ·
  `KNOWLEDGE/SECURITY-BASICS.md` (3,9≈1,0k) ·
  `KNOWLEDGE/MEDIA-VIDEO-FUNDAMENTALS.md` (4,0≈1,0k)
- **PROMPTS/:** `PROMPTS/README.md` (5,1≈1,3k) [índice] ·
  `PROMPTS/MASTER-ENGINEERING-PROMPT.md` (2,4≈0,6k) ·
  `PROMPTS/SOFTWARE-PROJECT-PROMPT.md` (2,6≈0,6k) ·
  `PROMPTS/REVERSE-ENGINEERING-PROMPT.md` (7,1≈1,8k) ·
  `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md` (4,3≈1,1k) ·
  `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md` (5,9≈1,5k) ·
  `PROMPTS/BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md` (4,7≈1,2k) ·
  `PROMPTS/VIDEO-BRIEF-TO-FINAL-PROMPT.md` (3,2≈0,8k) ·
  `PROMPTS/CINEMATIC-WEBSITE.md` (0,6≈0,1k) [legado]
- **TOOLS/:** `TOOLS/README.md` (4,2≈1,0k) [índice] ·
  `TOOLS/TOOL-CATALOG.md` (8,8≈2,2k) ·
  `TOOLS/AUTOMATION-GUARDRAILS.md` (6,7≈1,7k) ·
  `TOOLS/AUTOMATION-RECIPES.md` (9,1≈2,3k) ·
  `TOOLS/REPO-SCRIPTS-GUIDE.md` (11,9≈3,0k)
- **EVALUATIONS/:** `EVALUATIONS/README.md` (6,1≈1,5k) [índice] ·
  `EVALUATIONS/TEST-CASES.md` (4,0≈1,0k) ·
  `EVALUATIONS/TEST-PROMPTS.md` (2,2≈0,5k) ·
  `EVALUATIONS/WEB-STANDARDS-TEST-CASES.md` (4,0≈1,0k) ·
  `EVALUATIONS/QUALITY-GATES.md` (2,9≈0,7k) ·
  `EVALUATIONS/QUALITY-SCORE.md` (5,2≈1,3k) ·
  `EVALUATIONS/REGRESSION-SUITE.md` (3,1≈0,8k) ·
  `EVALUATIONS/BASELINE.md` (3,0≈0,8k)
- **docs/ e referências:** `docs/README.md` (3,9≈1,0k) [índice] ·
  `docs/ARCHITECTURE.md` (10,4≈2,6k) · `docs/INSTALLATION.md` (6,6≈1,6k) ·
  `docs/ADDITIVE-STRUCTURE-POLICY.md` (5,6≈1,4k) ·
  `docs/MODULE-MIGRATION-MAP.md` (6,6≈1,7k) ·
  `docs/QUALITY-AND-EVIDENCE.md` (5,2≈1,3k) ·
  `docs/RELEASE-AND-VERSIONING.md` (5,1≈1,3k) ·
  `docs/GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md` (4,5≈1,1k) ·
  `REFERENCES/REFERENCE-INDEX.md` (14,6≈3,6k) [índice]

Manutenção deste apêndice: arquivo novo/renomeado/removido ou mudança de
tamanho relevante exige atualizar tabela + inventário na mesma alteração;
órfão = markdown ativo fora das zonas proibidas sem linha na tabela e sem
entrada aqui. Confira com `find` + `grep` do caminho neste arquivo.
