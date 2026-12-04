<div align="center">

<img src=".github/assets/logo.svg" alt="Logo Engineering Creative AI" width="120">

<img src=".github/assets/banner.svg" alt="Engineering Creative AI — banner animado" width="100%">

### 🧠 Um sistema modular de engenharia para agentes de IA

**Engenharia reversa · Software · Android · APIs · Segurança · Web, LGPD e Lucide · Web cinematográfica · Vídeo · Pesquisa · QA**

[![Version](https://img.shields.io/badge/versão-3.1.0-7c3aed?style=for-the-badge&logo=semanticrelease&logoColor=white)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/licença-MIT-16a34a?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Validate](https://img.shields.io/github/actions/workflow/status/LLGGJ/engineering-creative-ai/validate.yml?style=for-the-badge&label=validação&logo=githubactions&logoColor=white)](https://github.com/LLGGJ/engineering-creative-ai/actions/workflows/validate.yml)
[![Landing](https://img.shields.io/github/actions/workflow/status/LLGGJ/engineering-creative-ai/build-landing-page.yml?style=for-the-badge&label=landing%20page&logo=githubactions&logoColor=white)](https://github.com/LLGGJ/engineering-creative-ai/actions/workflows/build-landing-page.yml)

**Uma base modular de conhecimento, processos e ferramentas para transformar tarefas técnicas complexas em entregas verificáveis.**

🌐 [Página web](https://llggj.github.io/engineering-creative-ai/) · 🧭 [Começar](#-início-rápido) · 🏗️ [Arquitetura](#-arquitetura) · 🧩 [Módulos](#-módulos) · 💬 [Exemplos](#-exemplos-de-pedidos) · 🌐 [Padrão web](#-padrão-obrigatório-para-sites) · 🎬 [Portal](#-portal-visual) · 🤝 [Contribuir](CONTRIBUTING.md)

</div>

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

Engineering Creative AI é um sistema modular para Claude e outros agentes que aceitem instruções e arquivos de conhecimento. O núcleo roteia cada tarefa para especialistas e workflows específicos, reduzindo leitura desnecessária e mantendo um padrão de qualidade, segurança e honestidade.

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

1. 📦 Baixe o ZIP desta versão ou clone o repositório.
2. 📖 Leia `SKILL.md` e `CORE/ROUTER.md`.
3. 🛠️ Instale/import a Skill conforme o ambiente e a documentação atual do cliente.
4. 🔌 Conecte separadamente as ferramentas que o agente realmente usará.
5. 🧪 Peça uma tarefa pequena e valide se o agente seleciona os módulos corretos.

### Claude Code (exemplo de instalação local)

```bash
mkdir -p .claude/skills
cp -R engineering-creative-ai-v3.1.0 .claude/skills/engineering-creative-ai
```

Se já estiver dentro do repositório da Skill, copie a pasta para `.claude/skills/engineering-creative-ai/`. Para uso global, consulte a documentação atual do Claude Code sobre diretórios de Skills. O caminho e o método de importação podem variar entre produtos e versões.

### Uso inicial sugerido

```text
Leia SKILL.md e CORE/ROUTER.md. Analise minha tarefa, escolha apenas os módulos necessários,
faça um plano curto, execute o que estiver dentro das ferramentas disponíveis e valide o resultado.
Separe fatos verificados, hipóteses e pontos não verificados. Não invente testes nem resultados.
```

---

## 💬 Exemplos de pedidos

| Você pede | A skill tende a… |
| --- | --- |
| 🐛 "Esse endpoint retorna 500 às vezes, investiga" | 🔌 Carregar `API-INTELLIGENCE` e `SOFTWARE-ENGINEERING`, reproduzir e separar hipótese de fato |
| 🌐 "Monta uma landing page com scroll animado" | 🎨 Carregar `WEB-BUILD-STANDARDS` e `CINEMATIC-WEB-DESIGN`, incluir banner de cookies, ícones Lucide e acessibilidade |
| 🍪 "Coloca um banner de cookies LGPD no meu site" | 📜 Carregar `COOKIE-BANNER-ANPD-SPEC`, bloquear scripts opcionais até o consentimento e testar na aba Rede |
| 🔐 "Audita as permissões desse backend" | 🛡️ Carregar `SECURITY-AUDIT` e pedir autorização antes de qualquer teste ativo |
| 🎞️ "Faz um roteiro de Shorts de 45 segundos" | 🎬 Carregar `VIDEO-FROM-ZERO` e entregar roteiro, storyboard e checklist de QA |
| 📄 "Resume esse PDF e compara com o anexo" | 📑 Carregar `DOCUMENT-PROCESSING` e citar onde cada ponto aparece |
| 🔌 "Instala essa skill do GitHub" | 🧐 Carregar `SKILL-MCP-AND-PLUGIN-VETTING`, verificar origem, licença e permissões antes de pedir autorização |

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

| Diretório             | Responsabilidade                                                          |
| --------------------- | ------------------------------------------------------------------------- |
| `CORE/`               | Roteamento, operação, memória, conectores, verificação de skills/MCPs, tokens e autoria de Skills. |
| `SPECIALISTS/`        | Especialistas por domínio técnico.                                        |
| `KNOWLEDGE/`          | Fundamentos e playbooks reutilizáveis.                                    |
| `WORKFLOWS/`          | Processos passo a passo e entregáveis, incluindo imagem, documentos e QA. |
| `WEB/`                | Padrão de sites, ícones Lucide, LGPD, cookies e ECA Digital.              |
| `VIDEO/`              | Pipeline audiovisual completo.                                            |
| `PROMPTS/`            | Briefings e prompts estruturados, incluindo o preâmbulo de padrões web.   |
| `CHECKLISTS/`         | Segurança, testes, release e qualidade.                                   |
| `EVALUATIONS/`        | Casos de teste, gates e scorecards.                                       |
| `TOOLS/`              | Utilitários e instruções de ferramentas.                                  |
| `REFERENCES/`         | Fontes oficiais e referências externas.                                   |
| `docs/`               | Arquitetura, governança e manutenção.                                     |
| `portal/`             | Portal visual compacto para execução local.                               |
| `landing-page/`       | Landing page cinematográfica com cena Three.js (fonte do GitHub Pages).   |
| `scripts/` e `tests/` | Validação automatizada do pacote.                                         |
| `ARCHIVE/`            | Cópias preservadas das bases anteriores. Não usar como fonte primária.    |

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

**Engineering Creative AI · 3.1.0**  
_Build carefully. Verify everything. Preserve what works._

</div>
