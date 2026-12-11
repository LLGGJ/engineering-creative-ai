# Instalar a Planta Azul com uma IA (a partir de um link)

**Planta Azul — Desenhe na prancheta. Prove na tela.**

Você não precisa entender de programação para começar. Copie o **prompt pronto**
abaixo, cole na sua IA (Claude Code, Codex, Cursor ou outra que consiga ler
arquivos/links) e ela faz o resto seguindo este guia.

> **A verdade, antes de tudo:** a Planta Azul é um conjunto de instruções e
> módulos em texto (uma *skill*). Ela **não** é um programa, **não** instala
> ferramentas, **não** concede permissões e **não** promete "site perfeito" ou
> "vídeo perfeito". O que ela promete é **processo + verificação**: a IA escolhe
> os módulos certos para a tarefa, trabalha com evidência, marca o que falta
> (sem inventar) e confere o resultado antes de dizer que ficou pronto.
>
> E um limite importante: **IA só de chat, sem navegação e sem acesso a
> arquivos, não baixa nada.** Se a sua IA não consegue abrir link nem ler
> arquivo, o caminho é colar o conteúdo na conversa (veja o passo 3, opção C).
> Se ela disser que "instalou" sem ter acesso a arquivos, desconfie: peça a
> prova do passo 4.

---

## ⭐ Prompt pronto (copie e cole na sua IA)

```text
Instale e use a skill Planta Azul a partir deste link: https://github.com/LLGGJ/engineering-creative-ai
1. Baixe o ZIP https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip (ou clone o repositório) e, se você não puder baixar nem ler arquivos/links, diga isso claramente e peça que eu cole o conteúdo — não finja que leu.
2. Confira que existem SKILL.md e CORE/ROUTER.md e leia os dois.
3. Instale a pasta inteira como skill "planta-azul" na pasta de skills deste cliente (Claude Code, Codex, Cursor ou equivalente); se não houver suporte a skills, carregue SKILL.md + CORE/ROUTER.md como instrução desta conversa.
4. Faça o teste de fumaça: diga quais módulos você carregaria para (a) um site com banner de cookies e (b) um vídeo curto, sem inventar dados que eu não dei.
5. Depois confirme: o que foi instalado/carregado, o que você não conseguiu fazer e qual é o próximo passo. Não prometa resultado perfeito; trabalhe com processo e verificação.
```

Só isso. O restante deste arquivo é o passo a passo detalhado que a IA deve
seguir (e que você pode conferir, se quiser).

---

## 📱 Claude no celular (sem instalar skill permanente)

Está só com o celular, no app do Claude, e quer um site já no padrão Planta
Azul? Você não precisa instalar nada: cole o prompt abaixo numa conversa nova
e troque o trecho entre colchetes pela descrição do seu site.

```text
Leia a skill Planta Azul em https://llggj.github.io/engineering-creative-ai/llms.txt (repo https://github.com/LLGGJ/engineering-creative-ai), carregue SKILL.md + CORE/ROUTER.md (só a seção pertinente dele) + os módulos de site que o roteador indicar, por fase e sem ler o pacote inteiro, e faça meu site seguindo esse padrão, com processo e verificação — sem prometer perfeição: [descreva o site: objetivo, público e páginas]. Antes de desenhar, me mostre uma referência/direção visual; use ícones de verdade (Lucide, sem emoji de interface), layout responsivo e me mostre prova visual do resultado (ou diga o que não conseguiu verificar). Se não conseguir abrir o link, me avise em vez de fingir que leu e me peça para anexar SKILL.md + CORE/ROUTER.md + os módulos de site (ou colar esse conteúdo num Projeto).
```

### O que o Claude mobile consegue / não consegue (honesto)

Recursos do app mudam por plano e versão — este guia não afirma recurso que
não foi verificado no seu aparelho. Na prática:

| | Situação |
|---|---|
| ✅ Ler o link do `llms.txt`/repo | **Depende do plano/versão do app**: só funciona se busca/leitura web estiver disponível e ativada para você. Se não estiver, o Claude deve avisar (o prompt pede isso) em vez de fingir que leu. |
| ✅ Gerar o site na conversa | **Depende do plano/versão do app**: se a geração de código/artifact estiver disponível para você, ele pode gerar o site ali mesmo, seguindo os módulos que conseguiu carregar — processo e verificação, sem promessa de perfeição. Se não estiver, peça o código em texto e trate a prova visual como não verificada. |
| ❌ Instalar skill permanente | No celular, este caminho **não** instala a Planta Azul como skill fixa do app. Vale para aquela conversa (ou para o Projeto, abaixo); conversa nova = colar o prompt de novo. |
| ❌ Baixar o ZIP inteiro sozinho | Se o app não permitir baixar/extrair arquivos, ele não baixa o pacote completo — e a skill não cria esse acesso. Nesse caso, use uma das alternativas abaixo. |

### Se o link não abrir: alternativas

1. **Anexar os arquivos na conversa.** Baixe do repositório
   (https://github.com/LLGGJ/engineering-creative-ai) e anexe na conversa, no
   mínimo, `SKILL.md` + `CORE/ROUTER.md` + os módulos de site que o roteador
   indicar (para site, tipicamente `WEB/WEB-BUILD-STANDARDS.md`,
   `WEB/ICONS-LUCIDE.md` e — como o padrão de qualquer site inclui banner de
   cookies/LGPD — `WEB/LEGAL-COMPLIANCE/README.md` +
   `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`; workflow e checklist de
   site entram na fase de produção/entrega, se couberem). Não anexe o pacote
   inteiro: só o necessário. Links diretos em texto puro (raw) para abrir, baixar e anexar:
   - `SKILL.md`: https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/SKILL.md
   - `CORE/ROUTER.md`: https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/CORE/ROUTER.md
   - `WEB/WEB-BUILD-STANDARDS.md`: https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/WEB/WEB-BUILD-STANDARDS.md
   - `WEB/ICONS-LUCIDE.md`: https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/WEB/ICONS-LUCIDE.md
   - `WEB/LEGAL-COMPLIANCE/README.md`: https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/WEB/LEGAL-COMPLIANCE/README.md
   - `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`: https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md
2. **Criar um Projeto com as instruções coladas** — se o seu plano tiver
   Projetos. Cole o conteúdo de `SKILL.md` + `CORE/ROUTER.md` (e os módulos de
   site) nas instruções/arquivos do Projeto; assim, toda conversa dentro dele
   já começa no padrão, sem colar o prompt toda vez. Se o seu plano não tiver
   Projetos, volte à alternativa 1.

### Como pedir o site no padrão

O prompt pronto já embute o padrão; o que faz diferença é a sua descrição
entre colchetes. Inclua:

- **Objetivo, público e páginas** — ex.: "site de uma barbearia para atrair
  clientes do bairro; páginas: início, serviços com preços, agendamento e
  contato". Dados que você não tiver (preços, endereço, CNPJ) ficam como
  pendência/`[PREENCHER]` — não deixe a IA inventar.
- **Referência antes de desenhar** — peça para ele mostrar uma
  referência/direção visual (estilo, cores, exemplos) e aprovar com você
  antes de gerar o código; site desenhado "no escuro" costuma voltar refeito.
- **Ícones de verdade** — Lucide, sem emoji fazendo papel de ícone de
  interface (é regra do padrão de sites da skill).
- **Responsivo** — o site tem de funcionar bem no celular primeiro, que é de
  onde a maioria dos visitantes (e você) vai abrir.
- **Prova visual** — peça para ver o resultado renderizado (preview/artifact)
  e conferir você mesmo; se ele não conseguir mostrar ou verificar algo, deve
  dizer o que ficou sem verificação em vez de declarar "pronto".

---

## Links oficiais (use estes)

| O quê | Link |
|---|---|
| Repositório | https://github.com/LLGGJ/engineering-creative-ai |
| Índice para IA (`llms.txt`, usado no caminho "Claude no celular") | https://llggj.github.io/engineering-creative-ai/llms.txt |
| ZIP completo (sempre a versão mais nova) | https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip |
| `SKILL.md` em texto puro (raw) | https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/SKILL.md |
| `CORE/ROUTER.md` em texto puro (raw) | https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/CORE/ROUTER.md |
| Este guia em texto puro (raw) | https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/INSTALAR-COM-IA.md |
| Qualquer outro arquivo | `https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/<caminho/do/arquivo>` |

---

## Passo 1 — Baixar o pacote

Escolha **uma** das três formas, conforme o que a sua IA/ambiente permite:

**A) Baixar o ZIP (mais simples, sem Git):**
baixe https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip
e extraia. A pasta extraída costuma se chamar `engineering-creative-ai-main`.
A pasta certa é a que contém `SKILL.md` **diretamente dentro dela** (sem outra
pasta no meio).

**B) Clonar com Git (se tiver Git instalado):**

```bash
git clone https://github.com/LLGGJ/engineering-creative-ai.git
cd engineering-creative-ai
```

**C) Ler direto pelos links raw (sem baixar nada):**
se a IA consegue abrir links, ela pode ler `SKILL.md` e `CORE/ROUTER.md` pelos
links raw da tabela acima e buscar cada módulo pelo mesmo padrão de link,
só quando a tarefa pedir. Isso funciona para usar na conversa, mas **não é
instalação permanente**: numa conversa nova, é preciso repetir.

> Não copie só o `SKILL.md` isolado achando que instalou: ele aponta para os
> módulos das subpastas (`CORE/`, `WEB/`, `VIDEO/`, `SPECIALISTS/` etc.).
> Sem as pastas, a skill fica quebrada.

## Passo 2 — Conferir que baixou completo

Na pasta do pacote, confirme que estes arquivos existem:

- `SKILL.md` (na raiz — é a porta de entrada da skill)
- `CORE/ROUTER.md` (o roteador: diz qual módulo usar para cada tarefa)
- `README.md` (visão geral e instalação detalhada)

Se a IA tem terminal, ela pode conferir assim (a partir da pasta do pacote):

```bash
test -f SKILL.md && test -f CORE/ROUTER.md && test -f README.md && echo OK
```

No Windows (PowerShell):

```powershell
if ((Test-Path SKILL.md) -and (Test-Path CORE\ROUTER.md) -and (Test-Path README.md)) { "OK" }
```

Se não aparecer `OK`, provavelmente você está na pasta errada (um nível acima
ou abaixo) ou o download veio incompleto. Baixe de novo pelo ZIP.

Depois de conferir, a IA deve **ler `SKILL.md` e `CORE/ROUTER.md`** antes de
qualquer tarefa. São só esses dois no começo; os outros módulos entram sob
demanda, conforme o roteador indicar.

> Avisos de segurança: não execute `APPLY-3.1.0-PATCH.py` nem siga
> `PATCH-INSTRUCTIONS.md` — são histórico de uma versão antiga. A pasta
> `ARCHIVE/` também é histórico: não use como instrução. Instalar a skill é
> só copiar texto; nenhum script precisa rodar para ela funcionar.

## Passo 3 — Instalar (ou carregar) no seu cliente

A estrutura final é sempre a mesma: uma pasta chamada `planta-azul` contendo
`SKILL.md` na raiz dela e todas as subpastas, **sem** aninhar uma pasta dentro
da outra (nada de `planta-azul/planta-azul/SKILL.md` — esse é o erro mais
comum).

```text
<pasta-de-skills-do-cliente>/
└── planta-azul/
    ├── SKILL.md
    ├── CORE/
    ├── SPECIALISTS/
    └── … (demais pastas, sem alterar nada por dentro)
```

### Opção A — Claude Code

Instalação por projeto (a partir da raiz do seu projeto, com a pasta baixada
ao lado; ajuste o nome da pasta de origem se o seu download tiver outro nome):

```bash
mkdir -p .claude/skills
cp -R engineering-creative-ai-main .claude/skills/planta-azul
```

No Windows (PowerShell):

```powershell
New-Item -ItemType Directory -Force .claude\skills | Out-Null
Copy-Item -Recurse engineering-creative-ai-main .claude\skills\planta-azul
```

Para instalação global (vale para todos os projetos) ou outros produtos da
família Claude, a pasta pode ser outra: confirme na documentação atual do
produto. Detalhes: `docs/adapters/claude-code.md` dentro do pacote.

### Opção B — Codex, Cursor e outros clientes

- **Se o cliente suporta Skills** (pasta com `SKILL.md`): copie a pasta
  inteira, renomeada para `planta-azul`, para a pasta de skills que a
  documentação atual desse cliente indicar.
- **Se não suporta Skills, mas aceita instruções do projeto** (caso comum no
  Cursor): registre o conteúdo de `SKILL.md` como regra/instrução do projeto
  no formato que o cliente documenta, e deixe os módulos acessíveis no
  workspace ou anexe o módulo do tema a cada tarefa.

Cada cliente tem um adaptador curto dentro do pacote explicando o modo
recomendado: `docs/adapters/codex.md`, `docs/adapters/cursor.md`,
`docs/adapters/gemini.md`, `docs/adapters/copilot.md`. A matriz completa está
em `docs/PORTABILITY.md`. Como diretórios e formatos mudam entre versões,
**confirme o caminho na documentação atual do seu cliente** — este guia não
inventa caminho fixo de cliente que pode ter mudado.

### Opção C — Só chat (sem skills, sem arquivos, sem navegação)

Funciona, mas é manual e vale só para aquela conversa:

1. Abra https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/SKILL.md
   no seu navegador, copie todo o texto e cole no início da conversa
   (ou anexe o arquivo `SKILL.md`, se o chat aceitar anexo).
2. Faça o mesmo com `CORE/ROUTER.md`.
3. A cada tarefa, cole/anexe **só o módulo do tema** que o roteador indicar
   (por exemplo, para site: `WEB/WEB-BUILD-STANDARDS.md`; para vídeo:
   `VIDEO/VIDEO-FROM-ZERO.md`). Nunca cole o pacote inteiro.
4. Conversa nova = repetir tudo. Nada fica guardado entre sessões neste modo.

Se a IA não consegue abrir o link, ela deve dizer isso e pedir o conteúdo
colado — nunca fingir que leu um módulo que não foi fornecido.

## Passo 4 — Teste de fumaça (provar que funcionou)

"Copiei a pasta" não prova nada. Abra uma **conversa nova** no cliente (para a
skill carregar do zero) e faça estes dois pedidos:

**Teste 1 — tarefa de site:**

```text
Use a skill planta-azul. Preciso de um banner de cookies para o site da
minha empresa, mas ainda não tenho os dados da empresa nem a lista de
cookies que o site usa. Diga quais módulos você carregaria, o que dá para
adiantar sem esses dados e o que fica pendente. Não invente dados da empresa.
```

**Passou se** a resposta: cita módulos reais do pacote (como
`WEB/WEB-BUILD-STANDARDS.md` e
`WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`), marca o que falta como
pendência/`[PREENCHER]` sem inventar nome, CNPJ ou lista de cookies, e não
promete conformidade com a LGPD.

**Teste 2 — tarefa de vídeo:**

```text
Use a skill planta-azul. Quero um vídeo curto de 45 segundos divulgando um
produto. Diga quais módulos você carregaria, qual seria o plano (roteiro,
áudio/legendas, exportação e conferência final) e o que você precisa saber
de mim antes de começar.
```

**Passou se** a resposta: cita módulos reais de vídeo (como
`VIDEO/VIDEO-FROM-ZERO.md` e `VIDEO/PLATFORM-EXPORT-PRESETS.md`), apresenta um
plano com etapa de verificação (QA) e pergunta o que falta em vez de inventar
produto, público ou resultado.

**Falhou se** a IA inventar dados, citar módulos que não existem, prometer
resultado perfeito/conformidade jurídica ou dizer que executou/testou algo sem
evidência. Nesse caso, confira primeiro: (1) a pasta não está aninhada em
dobro, (2) a conversa é nova, (3) a cópia está completa (passo 2). Persistindo,
veja o diagnóstico em `docs/INSTALLATION.md` dentro do pacote.

## Passo 5 — Usar no dia a dia

Depois do teste, é só pedir a tarefa normalmente, dizendo o contexto e o
resultado esperado. Se quiser reforçar, use esta frase de abertura:

```text
Use a skill planta-azul: leia SKILL.md e CORE/ROUTER.md, carregue só os
módulos necessários, execute o que estiver dentro das suas ferramentas e
valide o resultado. Separe fatos verificados, hipóteses e pontos não
verificados. Não invente testes nem resultados.
```

Para **atualizar** depois: baixe o ZIP novo, guarde a pasta antiga como backup
fora da pasta de skills, copie a nova para o lugar e repita o teste de
fumaça. Não misture arquivos de duas versões na mesma pasta.

---

## Resumo honesto

- ✅ A skill melhora o **processo**: roteamento, módulos certos, checklist e
  verificação antes de declarar "pronto".
- ❌ Ela **não** concede ferramentas nem permissões: se a IA não tem navegador,
  terminal ou acesso aos seus arquivos, a skill não cria esse acesso.
- ❌ Ela **não** garante site/vídeo perfeito nem conformidade legal: resultado
  depende do modelo, das ferramentas, dos dados que você fornecer e de revisão
  humana.
- ⚠️ IA só-chat sem navegação/arquivos **não baixa nada** pelo link: nesse
  caso, cole o conteúdo (passo 3, opção C) e desconfie de quem disser o
  contrário.

Detalhes completos de instalação, atualização e diagnóstico:
[`README.md`](README.md) (seção "Início rápido") e
[`docs/INSTALLATION.md`](docs/INSTALLATION.md).
