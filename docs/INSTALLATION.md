# Instalação — complemento ao README

O caminho **link → IA** (mandar o link para uma IA — inclusive o Claude no
celular — e ela instalar/carregar a skill seguindo o guia) tem fonte única:
o bootstrap canônico [`../INSTALAR-COM-IA.md`](../INSTALAR-COM-IA.md), com
prompt pronto, links oficiais e teste de fumaça. Ele **não é duplicado
aqui**. Links oficiais (o repositório é `engineering-creative-ai`;
`planta-azul` é o nome da skill/pasta, nunca parte da URL): repositório
https://github.com/LLGGJ/engineering-creative-ai · ZIP https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip · texto puro
`https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/<arquivo>` · site https://llggj.github.io/engineering-creative-ai/ Este documento é o complemento:
modos de instalação, como confirmar que funcionou, atualização,
desinstalação e diagnóstico quando algo dá errado. Para levar o pacote a
outro cliente de IA (Claude Code, Codex, Gemini, Copilot, Cursor ou só chat),
veja a matriz em [`PORTABILITY.md`](PORTABILITY.md) e o adaptador fino do seu
cliente — [`claude-code.md`](adapters/claude-code.md),
[`codex.md`](adapters/codex.md), [`gemini.md`](adapters/gemini.md),
[`copilot.md`](adapters/copilot.md), [`cursor.md`](adapters/cursor.md) ou
[`chat-only.md`](adapters/chat-only.md) — as regras continuam morando só em
`SKILL.md` + `CORE/ROUTER.md`. Índice de toda a documentação:
[`README.md`](README.md) desta pasta.

## Instalar a partir de um link, por cliente (resumo)

O passo a passo completo é do [`../INSTALAR-COM-IA.md`](../INSTALAR-COM-IA.md);
a matriz e os limites por cliente são de [`PORTABILITY.md`](PORTABILITY.md).
Em uma linha cada:

- **Claude Code / Codex:** cole o prompt pronto do guia; com terminal/rede
  autorizados eles baixam o ZIP (ou clonam) e instalam a pasta inteira como
  skill `planta-azul`. Sem suporte a Skills na versão em uso, caem para
  instruções + anexos.
- **Cursor:** cole o prompt com o pacote no workspace; o resultado é regra/
  instrução do projeto + módulos acessíveis, não skill permanente global.
- **Chat genérico:** só funciona pelo link se houver navegação web ativa —
  e vale só para aquela conversa. **Sem navegação, não baixa nada**: anexe/
  cole `SKILL.md` + `CORE/ROUTER.md` + o módulo do tema.
- **Claude no celular (caso principal):** mande o link com o prompt pronto e
  já peça a tarefa na mesma conversa (ex.: o site). O que ele consegue
  depende do plano/versão/recursos da conta (navegação, anexos, Projetos,
  artefatos); ele não instala pasta de skill no aparelho nem publica o site
  sozinho. Alternativas e prompt de site:
  [`adapters/chat-only.md`](adapters/chat-only.md#claude-no-celular-caso-principal).

Honestidade, em qualquer cliente: a skill é texto — **não concede
ferramentas nem permissões** (sem navegador/terminal/arquivos no cliente, ela
não cria esse acesso) e **não promete "site perfeito"**; promete processo e
verificação. "Instalado" sem prova não vale: confirme com os três testes
abaixo / teste de fumaça do guia.

## Modos de instalação

Escolha pelo que o seu cliente de IA suporta. Compatibilidade e diretórios
variam entre produtos e versões — confirme sempre na documentação atual do
cliente (fontes oficiais no
[`REFERENCES/REFERENCE-INDEX.md`](../REFERENCES/REFERENCE-INDEX.md),
seção "Skills, MCP e distribuição"). Este pacote não promete instalação
universal.

| Modo | Quando usar | O que você fornece ao cliente | Limitação conhecida |
|---|---|---|---|
| **Skill nativa** | O cliente suporta o formato de Skills (pasta com `SKILL.md`) | A pasta inteira do pacote, no diretório que o cliente espera | O diretório e o método de importação são do cliente, não deste pacote |
| **Instruções + arquivos de referência** | O cliente aceita instruções e anexos, mas não Skills | `SKILL.md` como instrução e os módulos pertinentes como arquivos de referência, conforme o roteamento | Você (ou o agente) precisa anexar os módulos certos a cada tarefa; sem isso, só valem os princípios do `SKILL.md` |
| **Somente leitura / consulta** | Você quer usar o conteúdo como referência humana ou colar trechos em outro agente | Nada instalado: leia `SKILL.md` e `CORE/ROUTER.md` e copie o módulo necessário | Sem roteamento automático; maior risco de carregar módulo legado — confira o [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md) |

Em qualquer modo: **instalar a Skill não instala ferramentas**. Android
SDK, Blender, FFmpeg, Node e demais ferramentas de domínio são opcionais,
instaladas separadamente, e só são necessárias para as tarefas que as
usam. A Skill também não concede permissões: ações externas, publicação e
dados sensíveis continuam exigindo autorização explícita no cliente.

## Requisitos por uso

- **Usar a Skill:** um cliente de IA que aceite Skills ou instruções
  baseadas em arquivos. Nada mais.
- **Validar o pacote localmente** (manifesto, caminhos citados, testes):
  Python 3.10+; os comandos ficam no README, seção "Validação local".
- **Ver `portal/` ou `landing-page/` localmente:** qualquer servidor HTTP
  estático; os comandos ficam no README, seção "Portal visual".

## Confirmar que a instalação funcionou

"Copiei a pasta" não é critério de sucesso. A instalação está confirmada
quando os três testes abaixo passam, nesta ordem:

1. **Disparo:** peça uma tarefa pequena e inequivocamente dentro do escopo
   (ex.: "revisa esse endpoint que retorna 500 às vezes" ou "monta o
   roteiro de um Shorts de 45 segundos"). O agente deve reconhecer a
   Skill e dizer quais módulos vai carregar — sem você precisar colar o
   conteúdo dos módulos na conversa.
2. **Roteamento mínimo:** o agente carrega só os módulos do tema (ver
   fluxo em [`ARCHITECTURE.md`](ARCHITECTURE.md)), não o pacote inteiro
   nem arquivos de `ARCHIVE/`. Se ele citar regra vinda de `ARCHIVE/`,
   `portal/` ou `landing-page/`, a instalação está enxergando a árvore
   errada.
3. **Postura de evidência:** peça algo que exija um fato que você não deu
   (ex.: um CNPJ, uma versão de API, um resultado de teste). A resposta
   correta é marcar `[PREENCHER: campo]`/pendência ou declarar "não
   verificado" — nunca inventar o dado. Se inventar, a Skill não está
   ativa de fato, mesmo que a pasta esteja no lugar.

Se o teste 1 falhar, o problema é de descoberta (diretório/formato do
cliente). Se 1 passar e 2 ou 3 falharem, o problema é de conteúdo
carregado (módulos ausentes, cópia parcial ou versão misturada).

## Atualizar uma cópia existente

A regra completa é a [`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md);
o resumo operacional:

1. Não sobrescreva a pasta instalada por cima sem backup: extraia a nova
   versão em diretório separado.
2. Compare os manifestos (`PACKAGE-MANIFEST.json`) das duas cópias para
   saber o que entrou, mudou ou (não deveria) sumiu.
3. Preserve qualquer arquivo local seu dentro da pasta da Skill — a
   atualização não deve apagar dados do usuário.
4. Substitua, rode a validação local do README e repita os três testes de
   confirmação acima.
5. Se algo regredir, volte para a cópia anterior: como o pacote é só
   texto, o rollback é trocar a pasta de volta.

O pacote não executa atualização automática nem altera repositórios
remotos.

## Desinstalar

Remova a pasta da Skill do diretório do cliente (ou retire a instrução e
os arquivos de referência, no modo manual). Não há serviço, processo ou
configuração global instalada por este pacote para desfazer. Se você
conectou ferramentas externas por causa de uma tarefa, desconecte-as no
próprio cliente — isso nunca foi feito pela Skill.

## Diagnóstico

| Sintoma | Causa provável | O que verificar |
|---|---|---|
| Link abre 404 | URL com `planta-azul` no endereço (nome da skill, não do repositório) | Usar os links oficiais do topo deste documento / do `INSTALAR-COM-IA.md` |
| IA diz que "instalou" pelo link, mas não cita módulo nenhum | Chat sem navegação/arquivos fingindo leitura, ou leitura só da página inicial | Pedir o teste de fumaça; sem acesso, anexar/colar `SKILL.md` + `CORE/ROUTER.md` + módulo do tema |
| No celular, o Claude não abre o link | Navegação indisponível no plano/versão/conta, ou link colado incompleto | Anexar os arquivos ou usar Projeto com instruções ([`adapters/chat-only.md`](adapters/chat-only.md#claude-no-celular-caso-principal)) |
| A Skill nunca dispara | Pasta fora do diretório que o cliente varre, ou `SKILL.md` não está na raiz da pasta da Skill | Documentação atual do cliente; estrutura da pasta copiada (sem nível extra de pasta do ZIP) |
| Dispara, mas responde genérico | Só o `SKILL.md` foi carregado; módulos de domínio ausentes (cópia parcial ou modo manual sem anexos) | Integridade da cópia contra `PACKAGE-MANIFEST.json`; anexar os módulos do tema |
| Cita regra antiga ou contraditória | Cópia misturada de duas versões, ou leitura de `ARCHIVE/` | Reinstalar a partir de uma única versão limpa; lembrar que `ARCHIVE/` não é fonte de regra |
| Inventa dado/teste/resultado | Skill não ativa de fato, ou outro conjunto de instruções concorrendo | Teste 3 de confirmação; instruções conflitantes no cliente |
| Validação local falha | Python ausente/antigo, ou arquivos alterados depois da cópia | Python 3.10+; comparar hashes com o manifesto antes de culpar o pacote |
| Portal/landing não abrem | Abrir o HTML direto do disco em vez de servir via HTTP, ou porta ocupada | Servir com servidor estático (README, "Portal visual") e trocar a porta se preciso |
| Versão instalada não bate com a anunciada | Cópia antiga, ou instrução de uma versão com módulos de outra | Conferir a versão no título de `SKILL.md` da cópia instalada (fonte declarada; espelhos em [`RELEASE-AND-VERSIONING.md`](RELEASE-AND-VERSIONING.md)) e atualizar a cópia inteira de uma vez, sem misturar arquivos |

Se o diagnóstico apontar defeito do pacote (e não da instalação), abra
issue com: cliente e versão, modo de instalação, qual teste de
confirmação falhou e a saída literal observada — sem tokens, senhas ou
dados pessoais.
