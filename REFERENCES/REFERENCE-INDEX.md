# Reference Index — índice governado de fontes externas

Toda URL externa que o pacote recomenda vive aqui, com **finalidade**,
**módulo consumidor** (quem deve consultar a fonte e em que situação) e
**data de verificação**. URL solta dentro de um módulo, sem linha neste
índice, é defeito de governança: ou ganha linha aqui, ou sai do módulo.

> **Estado das datas:** nenhuma URL abaixo foi reverificada na revisão
> que criou este formato; por isso todas estão `[PREENCHER: data]`.
> Preencher significa: abrir a fonte, confirmar que ela ainda é a oficial
> do assunto, que o conteúdo corresponde à finalidade declarada e
> registrar a data (AAAA-MM-DD). Não preencha data sem abrir a fonte.

## Seções deste índice

[Web 3D e animação](#web-3d-e-animação) ·
[Web e acessibilidade](#web-e-acessibilidade) · [Ícones](#ícones) ·
[Vídeo e motion](#vídeo-e-motion) ·
[Privacidade, LGPD e menores](#privacidade-lgpd-e-menores) ·
[Android](#android) ·
[Engenharia reversa e análise](#engenharia-reversa-e-análise) ·
[Segurança](#segurança) ·
[Desenvolvimento e versionamento](#desenvolvimento-e-versionamento) ·
[Skills, MCP e distribuição](#skills-mcp-e-distribuição) ·
[Referência estética solicitada](#referência-estética-solicitada)

Seção nova só entra com linha aqui em cima — seção sem apontamento neste
sumário é órfã de descoberta, mesmo com as linhas governadas.

## Como usar

- Links são pontos de partida. Consulte a documentação atual, confirme
  versões e licenças antes de usar — especialmente APIs, leis e termos
  comerciais, que mudam sem avisar este pacote.
- Ao citar uma fonte numa entrega, cite também a data em que **você** a
  consultou; a data deste índice é a última verificação de manutenção,
  não a sua.
- Este índice não implica endosso nem incorpora automaticamente código ou
  ativos de terceiros. Verifique licenças, termos, versões e segurança
  de qualquer coisa baixada a partir daqui.
- Ferramenta/skill/MCP de terceiro encontrado via estas fontes passa
  antes por `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md`.

## Governança do índice

1. **Entrada:** URL nova só entra com finalidade em uma frase, pelo menos
   um módulo consumidor real e `[PREENCHER: data]` (ou a data, se quem
   adicionou acabou de verificar). Prefira a fonte oficial/primária;
   agregador e blog só quando não houver fonte primária — e marcados
   como tal na finalidade.
2. **Verificação:** responsável `[PREENCHER: responsável]` e cadência
   `[PREENCHER: cadência, ex.: a cada release MINOR]` a definir pela
   manutenção. Verificar é abrir, confirmar oficialidade e finalidade, e
   atualizar a data — não é só conferir se o link responde.
3. **Link quebrado ou fonte substituída:** corrigir a URL na mesma linha
   (a finalidade continua), registrar a troca no `CHANGELOG.md` e zerar a
   data para `[PREENCHER: data]` até reverificar. Não apagar a linha em
   silêncio: módulo consumidor pode estar apontando para ela.
4. **Saída:** referência que nenhum módulo consome mais sai do índice na
   mesma manutenção que removeu o consumo. Índice inchado de fontes
   órfãs é tão ruim quanto URL sem governança.
5. **Referência estética/comercial** (seção própria abaixo) nunca é
   fonte de fato técnico nem de regra: é inspiração a analisar ao vivo,
   com data, antes de descrever qualquer característica.

## Web 3D e animação

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Three.js | https://threejs.org/docs/ | Documentação oficial da biblioteca 3D para web | `KNOWLEDGE/WEB-3D-PLAYBOOK.md`, `SPECIALISTS/CINEMATIC-WEB-DESIGN.md` | [PREENCHER: data] |
| React Three Fiber | https://r3f.docs.pmnd.rs/ | Documentação do renderer React para Three.js | `KNOWLEDGE/WEB-3D-PLAYBOOK.md` | [PREENCHER: data] |
| GSAP | https://gsap.com/docs/ | Documentação oficial de animação web (scroll, timelines) | `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`, `KNOWLEDGE/WEB-3D-PLAYBOOK.md` | [PREENCHER: data] |
| Blender Manual | https://docs.blender.org/manual/ | Manual oficial do Blender (modelagem, render, vídeo 3D) — linha única do índice; a seção "Vídeo e motion" aponta para cá em vez de duplicar a URL | `VIDEO/BLENDER-3D-PRODUCTION.md`, `KNOWLEDGE/WEB-3D-PLAYBOOK.md`, `SPECIALISTS/CINEMATIC-WEB-DESIGN.md` | [PREENCHER: data] |
| glTF | https://www.khronos.org/gltf/ | Especificação oficial do formato de modelo 3D glTF | `KNOWLEDGE/WEB-3D-PLAYBOOK.md` | [PREENCHER: data] |

## Web e acessibilidade

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| MDN Web Docs | https://developer.mozilla.org/ | Referência de HTML/CSS/JS e APIs do navegador | `WEB/WEB-BUILD-STANDARDS.md` | [PREENCHER: data] |
| web.dev | https://web.dev/ | Guias de performance e qualidade web do Google | `WEB/WEB-BUILD-STANDARDS.md` | [PREENCHER: data] |
| W3C WCAG | https://www.w3.org/WAI/standards-guidelines/wcag/ | Página oficial das diretrizes de acessibilidade WCAG | `WEB/WEB-BUILD-STANDARDS.md`, `CHECKLISTS/WEBSITE-QUALITY.md` | [PREENCHER: data] |
| WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | Texto normativo da WCAG 2.2 (critérios de sucesso) | `WEB/WEB-BUILD-STANDARDS.md` | [PREENCHER: data] |
| WAI-ARIA | https://www.w3.org/WAI/ARIA/ | Práticas e especificação ARIA para componentes acessíveis | `WEB/WEB-BUILD-STANDARDS.md` | [PREENCHER: data] |
| Core Web Vitals | https://web.dev/articles/vitals | Definição e limiares das métricas Core Web Vitals | `WEB/WEB-BUILD-STANDARDS.md`, `CHECKLISTS/WEBSITE-QUALITY.md` | [PREENCHER: data] |

## Ícones

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Lucide | https://lucide.dev | Biblioteca de ícones obrigatória do padrão de sites | `WEB/ICONS-LUCIDE.md`, `WEB/WEB-BUILD-STANDARDS.md` | [PREENCHER: data] |
| Lucide — instalação | https://lucide.dev/guide/installation | Instalação do Lucide por framework/bundler | `WEB/ICONS-LUCIDE.md` | [PREENCHER: data] |
| Lucide — catálogo | https://lucide.dev/icons | Catálogo para escolher ícone pelo nome exato | `WEB/ICONS-LUCIDE.md` | [PREENCHER: data] |
| Simple Icons | https://simpleicons.org | Logotipos de marcas (quando o ícone é a marca, não um conceito) | `WEB/ICONS-LUCIDE.md` | [PREENCHER: data] |

## Vídeo e motion

Seção criada para o domínio `VIDEO/`, que antes não tinha fontes no
índice. Só entram URLs já citadas pelos módulos de vídeo ou oficiais das
ferramentas que eles nomeiam; ferramenta nova citada num módulo de vídeo
precisa ganhar linha aqui na mesma manutenção.

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Remotion | https://www.remotion.dev | Site oficial do framework de vídeo programático (React/TypeScript) | `VIDEO/REMOTION-PLAYBOOK.md`, `VIDEO/CODE-ANIMATION.md` | [PREENCHER: data] |
| Remotion — documentação | https://www.remotion.dev/docs | API atual do Remotion; consultar antes de escrever código, pois a API evolui | `VIDEO/REMOTION-PLAYBOOK.md` | [PREENCHER: data] |
| Remotion — licença | https://www.remotion.dev/license | Condições de licença para uso comercial; verificar antes de recomendar a empresas | `VIDEO/REMOTION-PLAYBOOK.md` | [PREENCHER: data] |
| Remotion — skills oficiais | https://github.com/remotion-dev/skills | Skills oficiais do projeto Remotion (pesquisa; a fonte de verdade continua sendo a documentação) | `VIDEO/REMOTION-PLAYBOOK.md`, `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` | [PREENCHER: data] |

Blender para vídeo/3D: ver a linha única "Blender Manual" na seção
[Web 3D e animação](#web-3d-e-animação) (consumidor
`VIDEO/BLENDER-3D-PRODUCTION.md` registrado lá) — URL duplicada em duas
seções divergiria na manutenção.

Pendências desta seção: os módulos `VIDEO/FFMPEG-COOKBOOK.md`,
`VIDEO/AUDIO-AND-CAPTIONS.md`, `VIDEO/FOOTAGE-EDITING.md`,
`VIDEO/AI-VIDEO-GENERATION.md` e `VIDEO/PLATFORM-EXPORT-PRESETS.md`
nomeiam ferramentas/plataformas sem fonte oficial registrada aqui.
Adicionar as URLs oficiais correspondentes — verificadas na abertura,
não de memória — é trabalho de manutenção pendente:
`[PREENCHER: URLs oficiais de FFmpeg, legendas/áudio, edição, geração de vídeo por IA e especificações de exportação por plataforma]`.

## Privacidade, LGPD e menores

Fontes jurídicas envelhecem e têm consequência prática: trate data de
verificação vencida nesta seção como "não verificado" e reconsulte a
fonte antes de orientar um site real. Nada aqui substitui revisão
jurídica.

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| LGPD (Lei 13.709/2018) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm | Texto oficial da Lei Geral de Proteção de Dados | `WEB/LEGAL-COMPLIANCE/LGPD-BRAZIL.md`, `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` | [PREENCHER: data] |
| ANPD | https://www.gov.br/anpd/pt-br | Site oficial da Autoridade Nacional de Proteção de Dados | `WEB/LEGAL-COMPLIANCE/README.md`, `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` | [PREENCHER: data] |
| Guia ANPD sobre cookies | https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf | Guia orientativo oficial sobre cookies e proteção de dados | `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`, `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-REQUIREMENTS.md` | [PREENCHER: data] |
| ECA Digital — perguntas e respostas | https://www.gov.br/mj/pt-br/assuntos/sua-protecao/sedigi/eca-digital/faq_eca-digital_defeso-eleitoral.pdf | FAQ oficial sobre o ECA Digital | `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md` | [PREENCHER: data] |
| ECA Digital — decretos | https://www.gov.br/mj/pt-br/assuntos/arquivos-imprensa/sedigi/decretos-eca-digital.pdf | Decretos oficiais relacionados ao ECA Digital | `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md` | [PREENCHER: data] |
| Google Consent Mode | https://developers.google.com/tag-platform/security/guides/consent | Documentação oficial do Consent Mode (integração de consentimento com tags Google) | `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-IMPLEMENTATION.md` | [PREENCHER: data] |

## Android

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Android Developers | https://developer.android.com/ | Documentação oficial da plataforma Android | `SPECIALISTS/ANDROID.md` | [PREENCHER: data] |
| Kotlin | https://kotlinlang.org/docs/ | Documentação oficial da linguagem Kotlin | `SPECIALISTS/ANDROID.md` | [PREENCHER: data] |
| Gradle | https://docs.gradle.org/ | Documentação oficial do sistema de build Gradle | `SPECIALISTS/ANDROID.md` | [PREENCHER: data] |
| Android Studio | https://developer.android.com/studio | Página oficial da IDE Android Studio | `SPECIALISTS/ANDROID.md` | [PREENCHER: data] |

## Engenharia reversa e análise

Uso apenas em sistemas próprios ou com autorização explícita; a fonte
não concede autorização nenhuma.

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| JADX | https://github.com/skylot/jadx | Decompilador DEX/APK (repositório oficial) | `SPECIALISTS/REVERSE-ENGINEERING.md`, `WORKFLOWS/REVERSE-ENGINEERING.md` | [PREENCHER: data] |
| Apktool | https://apktool.org/ | Ferramenta de engenharia reversa de APK (site oficial) | `SPECIALISTS/REVERSE-ENGINEERING.md`, `WORKFLOWS/REVERSE-ENGINEERING.md` | [PREENCHER: data] |
| MobSF | https://github.com/MobSF/Mobile-Security-Framework-MobSF | Framework de análise de segurança mobile (repositório oficial) | `SPECIALISTS/REVERSE-ENGINEERING.md`, `SPECIALISTS/SECURITY-AUDIT.md` | [PREENCHER: data] |
| OWASP MAS | https://mas.owasp.org/ | Padrão de segurança de aplicações móveis da OWASP | `SPECIALISTS/ANDROID.md`, `SPECIALISTS/SECURITY-AUDIT.md` | [PREENCHER: data] |

## Segurança

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| OWASP Top 10 | https://owasp.org/www-project-top-ten/ | Principais riscos de segurança em aplicações web | `SPECIALISTS/SECURITY-AUDIT.md`, `CHECKLISTS/SECURITY.md` | [PREENCHER: data] |
| OWASP Cheat Sheet Series | https://cheatsheetseries.owasp.org/ | Guias práticos de implementação segura por tema | `SPECIALISTS/SECURITY-AUDIT.md` | [PREENCHER: data] |
| OWASP Secure Headers | https://owasp.org/www-project-secure-headers/ | Cabeçalhos de segurança HTTP recomendados | `WEB/WEB-BUILD-STANDARDS.md`, `SPECIALISTS/SECURITY-AUDIT.md` | [PREENCHER: data] |
| NIST Cybersecurity Framework | https://www.nist.gov/cyberframework | Framework de cibersegurança do NIST | `SPECIALISTS/SECURITY-AUDIT.md` | [PREENCHER: data] |

## Desenvolvimento e versionamento

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Git | https://git-scm.com/doc | Documentação oficial do Git | `SPECIALISTS/SOFTWARE-ENGINEERING.md`, `WORKFLOWS/SAFE-REPOSITORY-UPDATE.md` | [PREENCHER: data] |
| GitHub Docs | https://docs.github.com/ | Documentação oficial do GitHub (Actions, Pages, repositórios) | `docs/GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md`, `SPECIALISTS/SOFTWARE-ENGINEERING.md` | [PREENCHER: data] |
| TypeScript | https://www.typescriptlang.org/docs/ | Documentação oficial do TypeScript | `SPECIALISTS/SOFTWARE-ENGINEERING.md`, `VIDEO/REMOTION-PLAYBOOK.md` | [PREENCHER: data] |
| Node.js | https://nodejs.org/docs/ | Documentação oficial do Node.js | `SPECIALISTS/SOFTWARE-ENGINEERING.md` | [PREENCHER: data] |

## Skills, MCP e distribuição

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Claude Code Skills | https://code.claude.com/docs/en/skills | Documentação oficial de Skills no Claude Code (instalação e formato) | `docs/INSTALLATION.md`, `CORE/SKILL-AUTHORING.md` | [PREENCHER: data] |
| Agent Skills | https://agentskills.io/ | Especificação aberta do formato Agent Skills | `CORE/SKILL-AUTHORING.md`, `docs/INSTALLATION.md`, `docs/PORTABILITY.md`, `docs/adapters/` | [PREENCHER: data] |
| Model Context Protocol | https://modelcontextprotocol.io | Especificação e documentação do MCP | `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md`, `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md` | [PREENCHER: data] |
| GitHub README | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes | Documentação oficial sobre README de repositório | `README.md` (manutenção), `CORE/SKILL-AUTHORING.md` | [PREENCHER: data] |

## Referência estética solicitada

| Referência | URL | Finalidade | Módulo consumidor | Verificado em |
|---|---|---|---|---|
| Profitize Build | https://profitize.com.br/build | Referência estética externa indicada pelo mantenedor. Acessar e analisar ao vivo antes de descrever características; não assumir conteúdo, tecnologias ou detalhes visuais sem verificação, e registrar a data da análise na entrega | `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`, `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md` | [PREENCHER: data] |

Esta é a única referência não oficial do índice. Ela não sustenta fato
técnico, não substitui o padrão de sites (`WEB/WEB-BUILD-STANDARDS.md`) e
se ficar inacessível ou mudar de conteúdo, o comportamento correto é
declarar isso e seguir sem ela — não descrevê-la de memória.
