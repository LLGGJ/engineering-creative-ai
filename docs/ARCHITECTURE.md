# Arquitetura do pacote

Este documento é o dono do tema "como o pacote é organizado". O
[`README.md`](../README.md) mostra um diagrama resumido para quem chega;
aqui fica a arquitetura de verdade: camadas, fluxo de roteamento, mapa de
pastas e as regras para decidir onde um conteúdo novo entra.

## O que o pacote é (e não é)

É uma **biblioteca de instruções em Markdown** (uma Skill), não um runtime
de agentes: não treina pesos, não instala programas e não concede
permissões. A execução real depende do cliente de IA, das ferramentas
conectadas, do ambiente local e das autorizações do usuário. Os scripts em
`scripts/` validam o pacote; não executam engenharia reversa, produção de
vídeo nem qualquer tarefa de domínio automaticamente.

Consequência arquitetural: **o "código" deste projeto é texto roteável**.
Qualidade aqui significa (a) o agente certo encontrar o módulo certo,
(b) carregar pouco contexto, e (c) nenhuma regra viver em dois lugares
divergindo. Todo o desenho abaixo serve a esses três objetivos.

## Camadas

As camadas são ordenadas do que é sempre carregado para o que só é
carregado sob demanda. Uma camada só deve depender das camadas acima dela
(referenciar princípios e roteamento), nunca o contrário.

| # | Camada | Onde | Papel | Quando carrega |
|---|---|---|---|---|
| 0 | Entrada | `SKILL.md`, `AGENTS.md` | Identidade, gatilhos (`description`), princípios obrigatórios, proibições e mapa rápido | Sempre que a Skill dispara |
| 1 | Núcleo operacional | `CORE/` | Roteamento (`ROUTER.md`), modelo de operação, memória de projeto, inteligência de ferramentas/conectores, vetting de skills/MCPs, orçamento de tokens, autoria de Skills | Logo após a entrada, só os arquivos que a tarefa exige |
| 2 | Conhecimento de domínio | `SPECIALISTS/`, `KNOWLEDGE/`, `WEB/`, `VIDEO/` | O "como fazer bem" de cada domínio (APIs, Android, segurança, sites/LGPD, vídeo etc.) | Sob demanda, pelo roteador |
| 3 | Processo | `WORKFLOWS/`, `PROMPTS/` | Sequências repetíveis com entradas/saídas e briefings estruturados para outra IA ou para o próprio agente | Quando a tarefa é um processo conhecido ou pede um prompt |
| 4 | Verificação | `CHECKLISTS/`, `EVALUATIONS/`, `tests/`, `scripts/` | Critérios de pronto, casos de teste, gates de qualidade e validação automatizada do pacote | No fechamento da tarefa e na manutenção do pacote |
| 5 | Fontes externas | `REFERENCES/` | Índice governado de URLs oficiais: finalidade, módulo consumidor e data de verificação | Quando o assunto exige fonte atual (API, lei, versão) |
| 6 | Apresentação | `landing-page/`, `portal/` | Páginas estáticas de divulgação (GitHub Pages e portal local). Não fazem parte do comportamento da Skill | Nunca durante uma tarefa da Skill |
| 7 | Histórico | `ARCHIVE/` | Cópias preservadas de bases anteriores. **Zona proibida para roteamento**: não é fonte primária de nada | Só para consulta histórica explícita |
| — | Governança | `docs/`, `CHANGELOG.md`, manifestos na raiz | Arquitetura, política aditiva, migração de módulos, qualidade/evidência, release | Manutenção do pacote, não tarefas de usuário |

## Fluxo de roteamento

O roteamento é *progressive disclosure*: começa com o mínimo e só abre
módulos conforme a tarefa se revela. O fluxo canônico é:

```text
Pedido do usuário
  │
  ▼
1. SKILL.md dispara? ── não ──▶ a Skill não participa da tarefa
  │ sim (description casa com o pedido)
  ▼
2. Princípios e proibições do SKILL.md valem para toda a tarefa
  │
  ▼
3. CORE/ROUTER.md classifica o pedido (sinais → módulos)
  │   └─ CORE/OPERATING-MODEL.md complementa: como decidir
  │      executar / perguntar / pedir autorização / recusar
  ▼
4. Carregar SOMENTE os módulos das linhas que casam
  │   ├─ especialista(s) de domínio (camada 2)
  │   ├─ workflow ou prompt, se a tarefa for um processo (camada 3)
  │   └─ regra fixa: qualquer site carrega WEB/WEB-BUILD-STANDARDS.md
  ▼
5. Executar com as ferramentas realmente disponíveis
  │   ├─ ferramenta/skill/MCP de terceiro → CORE/SKILL-MCP-AND-PLUGIN-VETTING.md antes
  │   └─ fato mutável (API, lei, versão) → REFERENCES/REFERENCE-INDEX.md + fonte atual
  ▼
6. Verificar: CHECKLISTS/ e EVALUATIONS/ pertinentes (camada 4)
  ▼
7. Entregar separando verificado / inferido / não verificado / recomendado
      (contrato em QUALITY-AND-EVIDENCE.md)
```

Regras que sustentam o fluxo:

- **Menor conjunto suficiente.** Carregar "tudo que talvez sirva" derrota
  o desenho: custa contexto e mistura regras de domínios diferentes. Se
  duas linhas do roteador casam, carregam-se as duas — e só elas.
- **Um tema, um módulo canônico.** Quando existem pares legado × canônico,
  carrega-se o canônico; o legado só entra como complemento explícito.
  A lista de pares e a regra de cada um vivem em
  [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md) — nem o `SKILL.md`
  nem o `ROUTER.md` devem mandar carregar os dois lados de um par.
- **Órfão é defeito.** Todo módulo ativo precisa ser alcançável a partir
  de `SKILL.md` ou `CORE/ROUTER.md` (direto ou via índice da própria
  pasta, como `VIDEO/README.md` e `WEB/LEGAL-COMPLIANCE/README.md`).
  Módulo que ninguém roteia é peso morto: ou ganha rota, ou é marcado
  como legado no mapa de migração.
- **`ARCHIVE/`, `landing-page/` e `portal/` nunca são fonte de regra.**
  Busca textual no repositório inteiro encontra cópias antigas; quem
  responde a uma tarefa deve ignorar essas pastas salvo pedido histórico
  explícito.
- **Prompt é saída, não padrão.** A camada 3 só vira prompt para outra IA
  quando o usuário pede, quando o site é de cliente externo ou quando a
  execução direta está bloqueada (regra detalhada no `SKILL.md`).

## Mapa de pastas

| Pasta | Conteúdo | Observações de arquitetura |
|---|---|---|
| `CORE/` | Roteador, modelo operacional, memória de projeto, conectores, vetting, tokens, autoria de Skills | Camada 1. Mudança aqui afeta todas as tarefas: revisar com o rigor de API pública |
| `SPECIALISTS/` | Um arquivo por domínio técnico | Camada 2. Nome do arquivo é o nome do domínio; pares legados apontados no mapa de migração |
| `KNOWLEDGE/` | Fundamentos e playbooks reutilizáveis entre domínios | Camada 2. Se o conteúdo serve a um domínio só, pertence ao especialista daquele domínio |
| `WEB/` | Padrão obrigatório de sites, ícones Lucide e `LEGAL-COMPLIANCE/` (LGPD, cookies, ECA Digital) | Camada 2 com regra fixa de carregamento para qualquer site |
| `VIDEO/` | Pipeline audiovisual: do zero, Remotion, motion, exportação, QA | Camada 2 com índice próprio (`VIDEO/README.md`) |
| `WORKFLOWS/` | Processos passo a passo com entregáveis | Camada 3. Workflow bom declara entradas, passos, saídas e critério de parada |
| `PROMPTS/` | Briefings estruturados e o preâmbulo de padrões web | Camada 3. Prompt referencia o módulo de domínio; não copia a regra dele |
| `CHECKLISTS/` | Listas de verificação por tipo de entrega | Camada 4. Item de checklist precisa ser observável (passa/falha), não aspiracional |
| `EVALUATIONS/` | Casos de teste, gates e scorecards da própria Skill | Camada 4. Mede a Skill; não é material de tarefa |
| `TOOLS/` | Catálogo de utilitários e instruções de ferramentas | Apoio às camadas 1–2; ferramenta citada precisa existir ou ser marcada como externa |
| `REFERENCES/` | `REFERENCE-INDEX.md`: URLs externas governadas | Camada 5. URL nova só entra com finalidade, módulo consumidor e data de verificação |
| `docs/` | Hub, governança, instalação e portabilidade (`PORTABILITY.md` + adaptadores finos em `adapters/`, um por cliente, sem regra própria) | Ver [`README.md`](README.md) desta pasta; especificidade de cliente mora aqui e em `INSTALLATION.md`, nunca nos módulos de domínio |
| `landing-page/` | Landing cinematográfica publicada via GitHub Pages | Camada 6. Mudança aqui não altera comportamento da Skill |
| `portal/` | Portal visual compacto para execução local | Camada 6, legado mantido por compatibilidade |
| `scripts/`, `tests/` | Validação do pacote (manifesto, caminhos citados, aditividade) | Camada 4 automatizada. Não executam tarefas de domínio |
| `ARCHIVE/` | Bases anteriores preservadas | Camada 7. Não rotear, não citar como regra vigente |
| Raiz | `SKILL.md`, `README.md`, `AGENTS.md`, `CHANGELOG.md`, manifestos (`PACKAGE-MANIFEST.json`, `ADDITIVE-PACKAGE-MANIFEST.json`), licença e documentos da comunidade | Entrada e governança. Arquivo novo na raiz precisa justificar por que não cabe numa pasta |

## Onde entra um conteúdo novo

Decida nesta ordem; pare na primeira resposta "sim":

1. É regra que vale para **toda** tarefa? → `SKILL.md` (com parcimônia:
   ele é carregado sempre) ou `CORE/` se for procedimento operacional.
2. É conhecimento de **um domínio**? → especialista existente daquele
   domínio; arquivo novo em `SPECIALISTS/` só para domínio novo de verdade.
3. É **processo repetível** com entradas e saídas? → `WORKFLOWS/`.
4. É **briefing para outra IA**? → `PROMPTS/`, referenciando o módulo de
   domínio em vez de copiar regras.
5. É **critério de verificação**? → `CHECKLISTS/` (entrega) ou
   `EVALUATIONS/` (a própria Skill).
6. É **fonte externa**? → linha no `REFERENCES/REFERENCE-INDEX.md`, não
   URL solta dentro de um módulo.
7. É **governança do pacote**? → `docs/`, com dono de tema claro no hub.

Antes de criar arquivo novo, confira o
[`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md): se o tema já tem
módulo canônico, o conteúdo novo entra nele. Criar um segundo arquivo
sobre o mesmo tema sem registrar o par no mapa é como nascem os legados
duplicados. E lembre que caminho publicado é contrato — ver
[`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md).

## Invariantes

- Nenhum caminho absoluto de máquina de autor dentro do pacote.
- Markdown puro e agnóstico de fornecedor nos módulos; especificidade de
  cliente (diretório de instalação etc.) mora na documentação de
  instalação, não no conhecimento de domínio.
- Toda afirmação factual mutável (versão, lei, API) ou aponta para fonte
  no índice de referências ou é marcada como não verificada.
- Apresentação (camada 6) e histórico (camada 7) nunca contaminam o
  roteamento: se uma busca encontra a regra só nessas pastas, a regra não
  existe para a Skill.
