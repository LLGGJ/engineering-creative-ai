<div align="center">

<img src=".github/assets/logo.svg" alt="Logo Planta Azul" width="96">

<img src=".github/assets/banner.svg" alt="Planta Azul — Desenhe na prancheta. Prove na tela." width="100%">

### Desenhe na prancheta. Prove na tela.

**Um sistema modular de engenharia para agentes de IA**

**Engenharia reversa · Software · Android · APIs · Segurança · Web, LGPD e Lucide · Web cinematográfica · Vídeo · Pesquisa · QA**

[![Version](https://img.shields.io/badge/versão-3.2.0-1E40D8?style=for-the-badge&logo=semanticrelease&logoColor=white)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/licença-MIT-17202B?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Validate](https://img.shields.io/github/actions/workflow/status/LLGGJ/engineering-creative-ai/validate.yml?style=for-the-badge&label=validação&logo=githubactions&logoColor=white)](https://github.com/LLGGJ/engineering-creative-ai/actions/workflows/validate.yml)
[![Landing](https://img.shields.io/github/actions/workflow/status/LLGGJ/engineering-creative-ai/build-landing-page.yml?style=for-the-badge&label=landing%20page&logo=githubactions&logoColor=white)](https://github.com/LLGGJ/engineering-creative-ai/actions/workflows/build-landing-page.yml)

**Uma base modular de conhecimento, processos e ferramentas para transformar tarefas técnicas complexas em entregas verificáveis.**

🌐 [Página web](https://llggj.github.io/engineering-creative-ai/) · 🧭 [Começar](#-início-rápido) · 🏗️ [Arquitetura](#-arquitetura) · 🧩 [Módulos](#-módulos) · 💬 [Exemplos](#-exemplos-de-pedidos) · 🌐 [Padrão web](#-padrão-obrigatório-para-sites) · 🎬 [Portal](#-portal-visual) · 🤝 [Contribuir](CONTRIBUTING.md)

</div>

---

## 📩 Manda esse link pra sua IA

Quer instalar sem ler o resto? Copie o bloco abaixo e cole na sua IA (Claude, Codex, Gemini, Copilot, Cursor ou outro agente que consiga baixar arquivos e/ou carregar instruções):

```text
Baixe e instale a skill Planta Azul deste repositório: https://github.com/LLGGJ/engineering-creative-ai
Leia INSTALAR-COM-IA.md (https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/INSTALAR-COM-IA.md) e SKILL.md, instale/carregue as instruções no seu ambiente.
Confirme com o teste de fumaça e me diga o que foi verificado — sem inventar dados nem resultados.
```

Links diretos:

- **Repositório:** https://github.com/LLGGJ/engineering-creative-ai
- **ZIP do pacote completo:** https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip
- **Bootstrap para IA (`INSTALAR-COM-IA.md`, texto puro):** https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/INSTALAR-COM-IA.md

Se a sua IA não consegue baixar arquivos nem abrir links, baixe o ZIP você mesmo, extraia e anexe a pasta (ou ao menos `SKILL.md` + `CORE/ROUTER.md`) na conversa — o passo a passo manual está em [Início rápido](#-início-rápido).

#### 📱 Claude no celular (sem instalar nada)

Está só com o celular e quer um site já no padrão Planta Azul? Cole este prompt no app do Claude:

```text
Leia a skill Planta Azul em https://llggj.github.io/engineering-creative-ai/llms.txt (repo https://github.com/LLGGJ/engineering-creative-ai), carregue SKILL.md + CORE/ROUTER.md (só a seção pertinente dele) + os módulos de site que o roteador indicar, por fase e sem ler o pacote inteiro, e faça meu site seguindo esse padrão, com processo e verificação — sem prometer perfeição: [descreva o site: objetivo, público e páginas]. Antes de desenhar, me mostre uma referência/direção visual; use ícones de verdade (Lucide, sem emoji de interface), layout responsivo e me mostre prova visual do resultado (ou diga o que não conseguiu verificar). Se não conseguir abrir o link, me avise em vez de fingir que leu e me peça para anexar SKILL.md + CORE/ROUTER.md + os módulos de site (ou colar esse conteúdo num Projeto).
```

Honesto: no celular isso **não instala skill permanente** — vale para aquela conversa. Ler o link depende de busca/leitura web estar disponível no seu plano/versão do app; se não abrir, anexe `SKILL.md` + `CORE/ROUTER.md` + os módulos de site na conversa, ou crie um Projeto com as instruções coladas (se o seu plano tiver Projetos). O que o Claude mobile consegue/não consegue, as alternativas e como pedir o site estão na seção "Claude no celular" de [`INSTALAR-COM-IA.md`](INSTALAR-COM-IA.md).

> [!NOTE]
> O nome do produto é **Planta Azul**, mas o repositório ainda se chama `engineering-creative-ai` — uma renomeação futura está prevista. Até lá, use só os links acima; qualquer endereço com o nome novo ainda não funciona.

---

> [!IMPORTANT]
> Esta é uma **Skill/base de conhecimento**, não um modelo treinado, IDE ou agente autônomo por si só. Ela orienta um modelo compatível a escolher procedimentos, consultar módulos e agir com evidência.

## ✨ Visão geral

| Ícone | Área         | O que o projeto entrega                                              |
| ----- | ------------ | -------------------------------------------------------------------- |
| ⚡    | Execução     | Roteamento rápido, execução direta e validação proporcional ao risco |
| 🧠    | Conhecimento | Especialistas, workflows, playbooks e referências por domínio        |
| 🛡️    | Segurança    | Regras de autorização, preservação de dados e uso responsável        |
| 🎨    | UX e web     | Padrão de sites com Lucide, LGPD, cookies, acessibilidade e SEO      |
| 🎬    | Vídeo        | Pipeline, roteiro, render, edição e QA audiovisual                   |
| 🔎    | Pesquisa     | Fontes, análise, comparação técnica e contexto comercial             |

### Política de execução

A skill prioriza executar a tarefa real quando o ambiente, autorização e ferramentas estiverem disponíveis. Para **sites de empresas/clientes externos**, ela entrega um prompt completo de implementação (já com o padrão obrigatório de web); para projetos próprios, demos e protótipos, executa diretamente.

### Template de entrega recomendada

- 🎯 objetivo e contexto
- 🧰 ambiente, ferramentas e permissões
- ⚠️ premissas e limitações
- ✅ ação executada ou pendente
- 📌 evidência e validação
- 🚀 riscos, autorização e próximos passos

Use este padrão para tarefas simples e complexas, para reduzir ambiguidades e evitar afirmações sem prova.

---

## 🧩 O que é

Planta Azul é um sistema modular para Claude e outros agentes que aceitem instruções e arquivos de conhecimento. O núcleo roteia cada tarefa para especialistas e workflows específicos, reduzindo leitura desnecessária e mantendo um padrão de qualidade, segurança e honestidade.

### Capacidades cobertas

- **🔐 Engenharia reversa autorizada:** inspeção estática/dinâmica, APKs, binários, formatos, protocolos e análise de comportamento.
- **💻 Engenharia de software:** arquitetura, implementação, debugging, refatoração, testes e documentação.
- **📱 Android:** Kotlin, Java, Gradle, APK/AAB, ciclo de vida e publicação.
- **🔌 APIs e integrações:** contratos, autenticação, HTTP, webhooks, SDKs e diagnóstico.
- **🛡️ Segurança defensiva:** modelagem de ameaças, auditoria e mitigação.
- **🌐 Sites com padrão obrigatório:** ícones Lucide, banner de cookies e páginas legais conforme LGPD, ECA Digital, WCAG 2.2 AA, desempenho e segurança.
- **🎨 Web cinematográfica:** direção visual, interfaces 3D, performance, acessibilidade e prompts de implementação.
- **🖼️ Imagem e visão:** análise visual, edição, comparação de arte e processamento de conteúdo visual com preservação do original.
- **📄 Documentos e PDFs:** extração, resumo, OCR, comparação e QA documental.
- **🎬 Vídeo:** criação do zero, geração por IA, Blender, animação por código, edição de footage, áudio, legendas, FFmpeg e QA.
- **🔎 Pesquisa e inteligência:** fontes, comparação técnica, análise de repositórios e inteligência comercial baseada em evidências.
- **🔌 Ecossistema de agentes:** verificação de skills, MCPs, plugins e conectores de terceiros antes do uso.
- **✅ Qualidade:** checklists, gates, casos de teste e validação reproduzível.

---

## 🌐 Padrão obrigatório para sites

Todo site criado ou revisado com esta Skill segue `WEB/WEB-BUILD-STANDARDS.md`:

| Requisito | Resumo |
| --- | --- |
| 🧩 Ícones | Somente [Lucide](https://lucide.dev), sem emoji de interface (`WEB/ICONS-LUCIDE.md`). |
| 🍪 Cookies | Banner em duas camadas, rejeitar/configurar/aceitar com o mesmo destaque, nada pré-marcado, preferências reabríveis (`WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`). |
| 📜 LGPD | Política de privacidade e de cookies, scripts opcionais só após consentimento, dados reais ou `[PREENCHER]`. |
| 🧒 Menores | Avaliação do ECA Digital quando o público puder incluir menores de 18 anos. |
| ♿ Qualidade | WCAG 2.2 AA, `prefers-reduced-motion`, Core Web Vitals, SEO e cabeçalhos de segurança. |

> [!WARNING]
> Modelos e checklists não são parecer jurídico nem certificação de conformidade. Sempre recomende revisão por profissional habilitado.

Para sites de clientes, use o bloco pronto de `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`.

---

## ⚡ Início rápido

Instalação reproduzível, ponta a ponta: obter, conferir, colocar no lugar certo e testar.

### Pré-requisitos

- Um cliente/agente de IA que aceite **Skills** (pasta com `SKILL.md`) ou, no mínimo, instruções e arquivos de referência. Sem isso, o pacote é só leitura: ele não é modelo, IDE nem agente autônomo.
- **Opcional:** Git, apenas se for clonar em vez de baixar o ZIP.
- **Opcional:** Python 3.10+ (somente biblioteca padrão), apenas para a validação local e para servir `portal/`/`landing-page/` localmente.
- Ferramentas de domínio (Android SDK, Blender, FFmpeg, Node, navegador etc.) **não** vêm no pacote, não são instaladas por ele e só são necessárias para as tarefas que as exigem.

### Passo 1 — Obter o pacote

Opção A — clonar (Unix e Windows, com Git instalado):

```bash
git clone https://github.com/LLGGJ/engineering-creative-ai.git
cd engineering-creative-ai
```

Opção B — ZIP: baixe direto em https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip (ou pela página do repositório no GitHub) e extraia. O nome da pasta extraída pode variar conforme a origem do download; **não presuponha um nome fixo**. A pasta certa é aquela que contém `SKILL.md` diretamente na raiz (sem uma pasta intermediária).

### Passo 2 — Conferir que a pasta está completa

Rode a partir da raiz do pacote (a pasta que contém `SKILL.md`):

Unix (bash/zsh):

```bash
test -f SKILL.md && test -f CORE/ROUTER.md && test -f README.md && echo OK
```

Windows (PowerShell):

```powershell
if ((Test-Path SKILL.md) -and (Test-Path CORE\ROUTER.md) -and (Test-Path README.md)) { "OK" }
```

Se não imprimir `OK`, você está na pasta errada (provavelmente um nível acima ou abaixo) ou o download veio incompleto. Não copie só o `SKILL.md` isolado: o roteamento aponta para os módulos das subpastas, e sem elas a skill fica quebrada.

### Passo 3 — Colocar a pasta onde o cliente espera

A estrutura final, em qualquer cliente, tem de ser esta (a pasta da skill contém `SKILL.md` na raiz dela, sem aninhar outra pasta de mesmo nome dentro):

```text
<diretório-de-skills-do-cliente>/
└── planta-azul/
    ├── SKILL.md
    ├── CORE/
    ├── SPECIALISTS/
    └── … (demais pastas do pacote, sem alterar a estrutura interna)
```

**Claude Code (instalação local, por projeto)** — a partir da raiz do seu projeto, com o pacote baixado ao lado:

Unix:

```bash
mkdir -p .claude/skills
cp -R engineering-creative-ai .claude/skills/planta-azul
```

Windows (PowerShell):

```powershell
New-Item -ItemType Directory -Force .claude\skills | Out-Null
Copy-Item -Recurse engineering-creative-ai .claude\skills\planta-azul
```

Se você já estiver **dentro** da pasta do pacote, volte um nível (`cd ..`) e use os comandos acima, ajustando o nome da pasta de origem ao nome real dela. Para instalação global ou outros produtos da família Claude, o diretório pode ser outro: confirme na documentação atual do produto antes de copiar.

**Outro cliente com suporte a Skills** (formato de pasta com `SKILL.md`): copie a pasta inteira, sem renomear arquivos internos, para o diretório de skills que a documentação atual desse cliente indicar. Este README não lista caminhos de clientes que não foram verificados aqui; se o cliente não reconhecer a pasta, o problema costuma ser diretório errado ou aninhamento duplicado (`planta-azul/planta-azul/SKILL.md`).

**Cliente sem suporte a Skills (só chat/instruções):** anexe ou cole `SKILL.md` e `CORE/ROUTER.md` como instrução e forneça, a cada tarefa, apenas os módulos que o roteador indicar. Sem acesso aos arquivos, o agente não consegue abrir módulos sozinho — não aceite resposta que finja ter lido um módulo não fornecido.

**Trabalhando dentro deste repositório:** agentes que leem `AGENTS.md` na raiz já encontram as regras essenciais ali; aponte-os também para `SKILL.md` e `CORE/ROUTER.md`.

**Outro cliente de IA (portabilidade):** a matriz completa — modo recomendado, o que copiar, como verificar o disparo e limitações honestas por cliente — mora em [`docs/PORTABILITY.md`](docs/PORTABILITY.md). Adaptadores finos (só apontam para `SKILL.md` + `CORE/ROUTER.md`, nenhuma regra mora neles):

| Cliente | Adaptador | Modo padrão |
| --- | --- | --- |
| Claude Code | [`docs/adapters/claude-code.md`](docs/adapters/claude-code.md) | Skill nativa, se a versão suportar; senão instruções + anexos |
| Codex | [`docs/adapters/codex.md`](docs/adapters/codex.md) | Skill nativa, se suportada; senão instruções do projeto + anexos |
| Gemini | [`docs/adapters/gemini.md`](docs/adapters/gemini.md) | Instruções + anexos |
| Copilot | [`docs/adapters/copilot.md`](docs/adapters/copilot.md) | Instruções do repositório/projeto + anexos |
| Cursor | [`docs/adapters/cursor.md`](docs/adapters/cursor.md) | Regra/instrução do projeto + anexos |
| Só chat | [`docs/adapters/chat-only.md`](docs/adapters/chat-only.md) | Manual, por conversa (colar `SKILL.md` + módulo do tema) |

Diretórios e formatos de importação são do cliente e mudam entre versões: confirme sempre na documentação atual dele antes de copiar — este README e os adaptadores não afirmam caminho fixo de cliente não verificado. Complemento de instalação, atualização, desinstalação e diagnóstico: [`docs/INSTALLATION.md`](docs/INSTALLATION.md); índice de toda a documentação: [`docs/README.md`](docs/README.md).

**Atualizar uma instalação existente:** baixe a versão nova, renomeie a pasta instalada antiga para um nome de backup fora do diretório de skills (ex.: `planta-azul-backup`), copie a nova para o lugar e só apague o backup depois do teste de fumaça abaixo. Não misture arquivos de duas versões na mesma pasta.

> [!NOTE]
> `PATCH-INSTRUCTIONS.md` e `APPLY-3.1.0-PATCH.py`, na raiz, são **histórico** de uma transição antiga e estão superados (ver `CHANGELOG.md`). Não execute o patch numa instalação nova nem antiga; instale sempre o pacote completo como acima. Eles permanecem no repositório apenas por compatibilidade aditiva.

### Passo 4 — Teste de fumaça (verificar que funcionou)

1. **Arquivos:** repita o Passo 2 dentro da pasta instalada; tem de imprimir `OK`.
2. **Integridade (opcional, requer Python 3.10+):** na raiz do pacote, rode a validação descrita em [Validação local](#-validação-local). Numa cópia limpa, ela deve passar; se você editou arquivos, o manifesto (`PACKAGE-MANIFEST.json`) deixa de bater até ser regenerado por quem mantém o pacote — isso é esperado e não significa que a skill parou de funcionar.
3. **Comportamento:** abra uma sessão nova no cliente (para a skill ser carregada do zero) e envie exatamente:

```text
Use a skill planta-azul. Preciso de um banner de cookies para o site da
minha empresa, mas ainda não tenho os dados da empresa nem a lista de cookies que o
site usa. Diga quais módulos você carregaria, o que dá para adiantar sem esses dados
e o que fica pendente. Não invente dados da empresa.
```

**Passou se** a resposta: (a) cita módulos reais do pacote, como `WEB/WEB-BUILD-STANDARDS.md` e `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`; (b) marca os dados que faltam como pendência/`[PREENCHER]`, sem inventar nome, CNPJ ou lista de cookies; (c) não promete conformidade com a LGPD; (d) separa o que foi verificado do que é hipótese.

**Falhou se** ela inventar dados, citar módulos que não existem, prometer conformidade jurídica ou afirmar que executou/testou algo sem evidência. Nesse caso, confira primeiro o aninhamento da pasta (Passo 3) e se a sessão é nova; persistindo, reporte seguindo `SUPPORT.md` (versão, cliente, passos, esperado × obtido, sem segredos).

### Uso inicial sugerido

```text
Leia SKILL.md e CORE/ROUTER.md. Analise minha tarefa, escolha apenas os módulos necessários,
faça um plano curto, execute o que estiver dentro das ferramentas disponíveis e valide o resultado.
Separe fatos verificados, hipóteses e pontos não verificados. Não invente testes nem resultados.
```

---

## 💬 Exemplos de pedidos

Exemplos de uso por tipo de tarefa:

Pedidos realistas, os módulos que o roteamento tende a carregar, a entrega esperada e o limite que a skill deve respeitar. É o comportamento esperado, não uma garantia: depende do modelo, das ferramentas e das permissões do ambiente.

| Tipo de tarefa | Exemplo de pedido | Módulos típicos | Entrega esperada | Limite/parada |
| --- | --- | --- | --- | --- |
| 🐛 API/software | "Esse endpoint retorna 500 às vezes; investiga com os logs que anexei" | `SPECIALISTS/API-INTELLIGENCE.md`, `SPECIALISTS/SOFTWARE-ENGINEERING.md` | Hipóteses separadas de fatos, passos de reprodução, correção proposta e como validar | Sem acesso ao ambiente, não afirma a causa nem que testou |
| 🌐 Site de cliente externo | "Monta o prompt completo de uma landing page para a empresa X" | `WEB/WEB-BUILD-STANDARDS.md`, `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`, `SPECIALISTS/CINEMATIC-WEB-DESIGN.md` | Prompt de implementação completo, com Lucide, cookies/LGPD, acessibilidade e SEO; dados faltantes como `[PREENCHER]` | Site de cliente vira prompt, não código entregue como se fosse o site pronto |
| 🏠 Site/protótipo próprio | "Faz uma página demo com scroll animado neste projeto" | `WEB/WEB-BUILD-STANDARDS.md`, `WEB/ICONS-LUCIDE.md`, `WORKFLOWS/WEBSITE-PRODUCTION.md` | Código executado no projeto, com banner de cookies e fallback de movimento reduzido | Publicar/deploy só com autorização |
| 🍪 Privacidade/LGPD | "Audita os cookies e a política de privacidade do meu site" | `WORKFLOWS/PRIVACY-AND-COOKIE-AUDIT.md`, `WEB/LEGAL-COMPLIANCE/` | Inventário, lacunas contra a spec da ANPD e correções priorizadas | Não é parecer jurídico nem certificação de conformidade |
| 🛡️ Segurança defensiva | "Audita as permissões deste backend que é meu" | `SPECIALISTS/SECURITY-AUDIT.md`, `CHECKLISTS/SECURITY.md` | Achados com evidência, impacto, severidade e reteste | Sistema de terceiro sem autorização: para e pede autorização |
| 🔐 Engenharia reversa | "Analisa o comportamento deste APK do meu próprio app" | `SPECIALISTS/REVERSE-ENGINEERING.md`, `WORKFLOWS/REVERSE-ENGINEERING.md` | Inspeção estática/dinâmica documentada, com o que foi e não foi verificado | Sem prova de autorização/propriedade, não prossegue |
| 📱 Android | "O app fecha ao girar a tela; corrige no projeto" | `SPECIALISTS/ANDROID.md`, `SPECIALISTS/SOFTWARE-ENGINEERING.md` | Diagnóstico do ciclo de vida, correção e validação possível no ambiente | Sem SDK/dispositivo, declara o que não pôde compilar/testar |
| 🎬 Vídeo | "Roteiro e plano de um Shorts de 45 segundos sobre o produto" | `VIDEO/VIDEO-FROM-ZERO.md`, `VIDEO/PLATFORM-EXPORT-PRESETS.md`, `CHECKLISTS/VIDEO-PRODUCTION.md` | Roteiro, storyboard, plano de áudio/legendas e QA | Não promete controle exato de geração por IA; revisão humana prevista |
| 📄 Documentos/imagem | "Resume este PDF e compara com o anexo, citando as páginas" | `SPECIALISTS/DOCUMENT-PROCESSING.md`, `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` | Resumo com citações de onde cada ponto aparece e divergências | Não inventa trecho que não está no documento |
| 🔎 Pesquisa | "Compara estas três bibliotecas para o meu caso, com fontes" | `SPECIALISTS/RESEARCH.md`, `WORKFLOWS/RESEARCH-AND-SOURCE-VERIFICATION.md`, `REFERENCES/REFERENCE-INDEX.md` | Comparação com fontes verificáveis e data da consulta | Sem acesso à web, diz que não verificou em vez de citar de memória |
| 🔌 Vetting de terceiros | "Instala essa skill/MCP que achei no GitHub" | `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` | Verificação de origem, licença, permissões e riscos antes de qualquer instalação | Instalação/execução de terceiro só após autorização explícita |
| ✅ QA/release | "Prepara o checklist de release desta versão" | `SPECIALISTS/QUALITY-ASSURANCE.md`, `CHECKLISTS/RELEASE.md`, `EVALUATIONS/QUALITY-GATES.md` | Gates com critério de aprovação e evidência exigida por item | Item sem evidência fica pendente, não "aprovado" |
| 🚀 Operação/deploy | "O deploy quebrou em produção; monta o plano de rollback e o que monitorar" | `SPECIALISTS/SOFTWARE-OPERATIONS.md`, `SPECIALISTS/SOFTWARE-DECISIONS.md` | Plano de rollback, observabilidade/SLO e critérios de incidente com evidência | Deploy/rollback real só com autorização e acesso ao ambiente |
| 🧊 Web 3D com orçamento | "Essa cena 3D está pesada no celular; onde corto sem perder o efeito?" | `SPECIALISTS/DESIGN-3D-BUDGETS.md`, `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md`, `KNOWLEDGE/WEB-3D-PLAYBOOK.md` | Tetos numéricos por tier, cortes priorizados e fallback sem WebGL/movimento reduzido | Sem medir no aparelho alvo, número é meta, não resultado |

> [!TIP]
> Dê o contexto, o ambiente disponível e o resultado esperado. Quanto mais claro o pedido, menos módulos a skill precisa abrir.

> [!WARNING]
> A skill não concede permissões nem instala programas. Ações externas, publicações e dados sensíveis exigem autorização explícita.

---

## 🧭 Arquitetura

```mermaid
flowchart TD
    A[Pedido do usuário] --> B[SKILL.md]
    B --> C[CORE/ROUTER.md]
    C --> D{Classificação da tarefa}
    D --> E[SPECIALISTS]
    D --> F[KNOWLEDGE]
    D --> G[WORKFLOWS]
    D --> H[VIDEO]
    D --> W[WEB]
    E --> I[Execução com ferramentas disponíveis]
    F --> I
    G --> I
    H --> I
    W --> I
    I --> J[CHECKLISTS + EVALUATIONS]
    J --> K[Entrega + limitações + próximos passos]
```

---

## 🧩 Módulos

Mapa completo do pacote:

Ponto de entrada: `SKILL.md` (missão, princípios e gatilhos) → `CORE/ROUTER.md` (qual módulo carregar por tarefa). Carregue só o necessário; `ARCHIVE/` nunca é fonte primária. Onde há par legado × canônico, prefira o canônico indicado; o legado permanece por compatibilidade aditiva.

| Diretório | Responsabilidade e conteúdo principal |
| --- | --- |
| `CORE/` | Operação e roteamento: comece por `README.md` (índice); `ROUTER.md`, `OPERATING-MODEL.md`, `TOKEN-INTELLIGENCE.md` (orçamento de contexto), `TOOL-AND-CONNECTOR-INTELLIGENCE.md` (canônico; `CONNECTOR-INTELLIGENCE.md` é o par legado), `SKILL-MCP-AND-PLUGIN-VETTING.md`, `SKILL-AUTHORING.md`, `PROJECT-MEMORY.md` e `PROJECT-MEMORY-TEMPLATE.md`. |
| `SPECIALISTS/` | Especialistas por domínio: comece por `README.md` (índice); `SOFTWARE-ENGINEERING.md`, `SOFTWARE-DECISIONS.md` (matrizes de decisão/trade-offs), `SOFTWARE-OPERATIONS.md` (CI/CD, deploy/rollback, observabilidade, SLO, incidente), `ANDROID.md`, `API-INTELLIGENCE.md` (canônico; `API-ENGINEERING.md` é o par legado), `SECURITY-AUDIT.md` (canônico; `SECURITY.md` é resumo legado), `REVERSE-ENGINEERING.md`, `QUALITY-ASSURANCE.md` (canônico; `QUALITY.md` é resumo legado), `RESEARCH.md`, `BUSINESS-INTELLIGENCE.md`, `DOCUMENT-PROCESSING.md`, `AI-IMAGE-ANALYSIS.md`, `CINEMATIC-WEB-DESIGN.md`, `DESIGN-3D-BUDGETS.md` (tetos numéricos de cena 3D por tier), `DESIGN-EXAMPLE-WALKTHROUGH.md` (exemplo fictício ponta a ponta), `PRIVACY-LGPD-COMPLIANCE.md`, `VIDEO-DIRECTOR.md` (ponteiro para `VIDEO/`); `_TEMPLATE.md` é o modelo para especialista novo. |
| `KNOWLEDGE/` | Base conceitual: comece por `README.md`; `FUNDAMENTALS.md`, `API-FUNDAMENTALS.md`, `DATA-FUNDAMENTALS.md`, `SECURITY-BASICS.md`, `ANDROID-FUNDAMENTALS.md`, `WEB-FUNDAMENTALS.md`, `ACCESSIBILITY-AND-UX.md`, `TESTING-AND-DEBUGGING.md`, `RESEARCH-AND-SOURCES.md`, `MEDIA-VIDEO-FUNDAMENTALS.md` e `WEB-3D-PLAYBOOK.md`. Conceito aqui, processo nos especialistas e workflows. |
| `WORKFLOWS/` | Processos passo a passo: comece por `README.md` (índice); `PRIVACY-AND-COOKIE-AUDIT.md` (o mais detalhado), `WEBSITE-PRODUCTION.md`, `REVERSE-ENGINEERING.md`, `RESEARCH-AND-SOURCE-VERIFICATION.md`, `IMAGE-DOCUMENT-PIPELINE.md`, `QUALITY-VERIFICATION.md`, `AUTONOMOUS-DEVELOPMENT.md`, `SAFE-REPOSITORY-UPDATE.md`; `_TEMPLATE.md` é o modelo para criar workflow novo, não um workflow de tarefa. |
| `WEB/` | Padrão obrigatório de sites: `WEB-BUILD-STANDARDS.md`, `ICONS-LUCIDE.md`, `README.md` e `LEGAL-COMPLIANCE/` (spec de cookies ANPD, requisitos e implementação de consentimento, exemplo em `COOKIE-CONSENT-EXAMPLE/`, templates de privacidade/cookies/termos, LGPD, ECA Digital e checklists de mapeamento/revisão). |
| `VIDEO/` | Pipeline audiovisual: comece por `README.md` e `VIDEO-FROM-ZERO.md`; depois `AI-VIDEO-GENERATION.md`, `CODE-ANIMATION.md`, `REMOTION-PLAYBOOK.md`, `MOTION-DESIGN-PRINCIPLES.md`, `BLENDER-3D-PRODUCTION.md`, `FOOTAGE-EDITING.md`, `AUDIO-AND-CAPTIONS.md`, `FFMPEG-COOKBOOK.md`, `PLATFORM-EXPORT-PRESETS.md`, `VIDEO-QA.md`. |
| `PROMPTS/` | Briefings prontos: comece por `README.md` (índice); `MASTER-ENGINEERING-PROMPT.md`, `SOFTWARE-PROJECT-PROMPT.md`, `REVERSE-ENGINEERING-PROMPT.md`, `CINEMATIC-WEBSITE.md` (legado curto), `CINEMATIC-WEBSITE-PROMPT.md` (canônico), `WEBSITE-STANDARDS-PREAMBLE.md`, `BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md`, `VIDEO-BRIEF-TO-FINAL-PROMPT.md`. |
| `CHECKLISTS/` | Gates por entrega: comece por `README.md` (índice); `SECURITY.md`, `SOFTWARE-QUALITY.md`, `SOFTWARE-TESTING.md`, `WEBSITE-QUALITY.md`, `VIDEO-PRODUCTION.md`, `AI-AGENT-DELIVERY.md`, `RELEASE.md`, `ADDITIVE-RELEASE.md`, `SKILL-PUBLISHING.md`. |
| `EVALUATIONS/` | Critérios e casos de avaliação: comece por `README.md`; `QUALITY-GATES.md`, `QUALITY-SCORE.md`, `TEST-CASES.md`, `TEST-PROMPTS.md`, `WEB-STANDARDS-TEST-CASES.md`, `ADVERSARIAL-CASES.md`, `REGRESSION-SUITE.md`, `cases.jsonl` (casos estruturados) e `BASELINE.md` (registro de rodadas — confira nele se já há rodada registrada). Sem runner executável, resultado de avaliação é julgamento registrado com modelo/data, não medição automática. |
| `TOOLS/` | Comece por `README.md` (índice e princípios): `TOOL-CATALOG.md` (qual ferramenta, comando típico, fallback, risco), `AUTOMATION-RECIPES.md` (receitas com verificação e rollback), `AUTOMATION-GUARDRAILS.md` (impacto, dry-run, segredos) e `REPO-SCRIPTS-GUIDE.md` (uso seguro dos scripts deste repo, incl. regeneração do manifesto). O pacote não instala, não autentica e não executa ferramenta alguma por conta própria. |
| `REFERENCES/` | `REFERENCE-INDEX.md`: fontes externas de consulta. Confira a atualidade na fonte antes de citar. |
| `docs/` | Manutenção e portabilidade do pacote: comece por `README.md` (hub — um documento dono por tema); `INSTALLATION.md`, `PORTABILITY.md` (matriz por cliente) e `adapters/` (`claude-code.md`, `codex.md`, `gemini.md`, `copilot.md`, `cursor.md`, `chat-only.md`), `ARCHITECTURE.md`, `ADDITIVE-STRUCTURE-POLICY.md`, `MODULE-MIGRATION-MAP.md`, `RELEASE-AND-VERSIONING.md`, `QUALITY-AND-EVIDENCE.md`, `GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md`. |
| `portal/` e `landing-page/` | Páginas visuais do projeto (portal compacto e landing cinematográfica). São vitrine/documentação, não fazem parte do roteamento da skill. |
| `scripts/` e `tests/` | Validação do pacote: `validate_package.py`, `build_manifest.py`, `check_additive_changes.py` e `tests/test_package.py` (ver Validação local). |
| `.github/` | Workflows de validação/Pages, templates de issue e assets do README. |
| `ARCHIVE/` | Cópias preservadas de bases anteriores. Histórico: não usar como fonte primária nem carregar em tarefas. |

Arquivos da raiz: `SKILL.md` (entrada), `INSTALAR-COM-IA.md` (bootstrap: instruções para uma IA baixar e instalar a skill a partir do link), `AGENTS.md` (regras para agentes neste repo), `README.md` (este arquivo), `CHANGELOG.md`, `ROADMAP.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`, `SECURITY.md` (como relatar vulnerabilidade neste pacote — distinto do especialista `SPECIALISTS/SECURITY-AUDIT.md`), `LICENSE`, `CITATION.cff`, `PACKAGE-MANIFEST.json` e `ADDITIVE-PACKAGE-MANIFEST.json` (inventário com hashes). `PATCH-INSTRUCTIONS.md` e `APPLY-3.1.0-PATCH.py` são histórico superado — não execute o patch (ver Início rápido).

---

## 🎬 Portal visual

O repositório mantém duas experiências, sem excluir nenhuma:

- `portal/`: portal visual compacto para execução local e documentação.
- `landing-page/`: landing page cinematográfica com cena Three.js, com fallback para movimento reduzido e ausência de WebGL.

Para testar localmente:

```bash
python -m http.server 8000 --directory portal
python -m http.server 8001 --directory landing-page
```

Abra `http://localhost:8000` ou `http://localhost:8001`. O README do GitHub não executa JavaScript livremente; por isso os efeitos ficam nessas páginas.

**Configuração única no GitHub:** Settings → Pages → Build and deployment → Source: `GitHub Actions`. O workflow não consegue habilitar isso sozinho.

---

## 🧪 Validação local

Requer Python 3.10+ (somente biblioteca padrão para os testes do pacote):

```bash
python scripts/validate_package.py
python -m unittest discover -s tests -v
```

Os mesmos comandos valem no Windows (PowerShell ou Prompt de Comando), a partir da raiz do pacote, desde que o Python 3.10+ esteja no `PATH`. Se você editou qualquer arquivo do pacote, a conferência de hashes do manifesto vai acusar divergência até o manifesto ser regenerado por quem mantém o pacote; numa cópia limpa, sem edições, a validação deve passar.

A validação verifica manifesto (versão derivada de `SKILL.md`, hashes e contagem), arquivos obrigatórios e se os caminhos citados nos documentos de entrada existem. Ela **não** comprova que todos os procedimentos técnicos funcionam em todos os ambientes.

---

## 🛡️ Segurança e uso responsável

Use engenharia reversa e auditoria apenas em sistemas próprios ou com autorização explícita. Não use este pacote para roubar credenciais, desenvolver malware, invadir terceiros, exfiltrar dados ou contornar controles de acesso. Não armazene tokens, senhas ou dados pessoais em arquivos do projeto.

---

## ♻️ Política de evolução aditiva

A partir da versão 3.1.0, a estrutura é tratada como contrato público:

1. **🚫 Não apagar nem renomear** arquivos/pastas publicados.
2. **✨ Preferir** adicionar novos módulos, exemplos e versões.
3. **🗂️ Manter** o anterior em `ARCHIVE/` e registrar a migração.
4. **🧭 Não reutilizar** um caminho antigo para um assunto incompatível.
5. **📦 Atualizar** `PACKAGE-MANIFEST.json`, `CHANGELOG.md`, testes e documentação na mesma alteração.
6. **📌 Marcar** conteúdo obsoleto como `DEPRECATED` e apontar o sucessor; não remover.
7. **🧪 Exigir** novas versões principais ou plano de migração para mudanças incompatíveis.

Veja `docs/ADDITIVE-STRUCTURE-POLICY.md`, `docs/MODULE-MIGRATION-MAP.md` e `docs/RELEASE-AND-VERSIONING.md`.

---

## ❓ Perguntas frequentes

<details>
<summary>🤔 <b>Preciso de algum programa instalado para usar?</b></summary>

Não para ler a skill. Você precisa de um cliente que aceite Skills ou instruções em arquivo (por exemplo, Claude Code ou um projeto com `SKILL.md`). Ferramentas extras, como navegador, Python ou acesso a repositórios, são opcionais e dependem do que o cliente oferece.

</details>

<details>
<summary>🔌 <b>Funciona em outro cliente além do Claude (Codex, Gemini, Copilot, Cursor, só chat)?</b></summary>

Sim, nos modos que cada cliente suportar: skill nativa quando ele aceita o formato de Skills, senão instruções + módulos anexados, e no pior caso só chat (colar `SKILL.md` + módulo do tema a cada conversa). A matriz por cliente, o que copiar e como verificar o disparo estão em [`docs/PORTABILITY.md`](docs/PORTABILITY.md), com um adaptador fino por cliente em `docs/adapters/`. Diretório e formato de importação são do cliente — confirme na documentação atual dele; compatibilidade não verificada não é prometida.

</details>

<details>
<summary>🧾 <b>A skill faz o trabalho sozinha?</b></summary>

Ela orienta o agente a executar a tarefa com as ferramentas que ele tiver. Se faltarem permissões ou dados, ela pergunta ou explica o que falta. Ela não substitui revisão humana em decisões de alto impacto.

</details>

<details>
<summary>🔐 <b>Posso usar para auditar sistemas de terceiros?</b></summary>

Não sem autorização explícita. O pacote só orienta análise de sistemas próprios ou autorizados.

</details>

<details>
<summary>🧪 <b>Como sei se o pacote está íntegro?</b></summary>

Rode a validação local (`python scripts/validate_package.py` e `python -m unittest discover -s tests -v`). A validação confere manifesto, arquivos e metadados. Ela não prova que cada procedimento funciona em todos os ambientes.

</details>

<details>
<summary>⚖️ <b>O banner de cookies garante conformidade com a LGPD?</b></summary>

Não. Ele segue as orientações públicas da ANPD e serve como base técnica, mas a conformidade depende do mapeamento real de dados, da base legal de cada finalidade e de revisão jurídica.

</details>

---

## 🗺️ Roadmap

Consulte [ROADMAP.md](ROADMAP.md). Itens futuros são propostas, não funcionalidades já implementadas.

---

## 🤝 Contribuição

Leia [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) e os templates em `.github/ISSUE_TEMPLATE/`.

---

## 📄 Licença

MIT para os materiais originais deste repositório. Referências e ferramentas de terceiros mantêm suas próprias licenças e termos. Consulte [LICENSE](LICENSE).

<div align="center">

**Planta Azul · 3.2.0**  
_Build carefully. Verify everything. Preserve what works._

</div>
