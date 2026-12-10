# Portabilidade — usar a Skill em outros clientes de IA

Versão do pacote: **3.2.0** (2026-12-09) — a fonte declarada é o título de
`SKILL.md`; este número é espelho conferido a cada release (ver
[`RELEASE-AND-VERSIONING.md`](RELEASE-AND-VERSIONING.md)). Para instalar
pelo caminho rápido, comece pelo [`README.md`](../README.md) da raiz
("Início rápido"); este documento diz como levar a
Planta Azul para clientes diferentes sem duplicar regras: a fonte
única continua sendo [`../SKILL.md`](../SKILL.md) (entrada e princípios) +
[`../CORE/ROUTER.md`](../CORE/ROUTER.md) (qual módulo carregar por tarefa).
Os adaptadores em [`adapters/`](adapters/) são finos de propósito — só dizem
o que copiar e como verificar em cada cliente; nenhuma regra de comportamento
mora neles.

> **Honestidade de caminho:** diretórios de instalação, nomes de arquivo de
> instruções e formatos de importação mudam entre produtos e versões e **não**
> são afirmados aqui quando não verificáveis neste pacote. Onde este guia diz
> "pasta de skills/instruções do cliente", confirme o local e o formato na
> **documentação atual do cliente** antes de copiar. Não copie para um
> diretório só porque um tutorial antigo o citava.

## Os três modos (valem para qualquer cliente)

| Modo | O que copiar | Roteamento |
|---|---|---|
| **Skill nativa** | A pasta inteira do pacote, com `SKILL.md` na raiz da pasta da skill (sem nível extra de pasta do ZIP), para a pasta de skills que o cliente documenta | Automático pelo cliente, se ele suportar o formato de Skills |
| **Instruções + anexos** | `SKILL.md` como instrução (arquivo de instruções do projeto/usuário que o cliente documenta) e, por tarefa, os módulos que `CORE/ROUTER.md` indicar, anexados ou referenciados | Manual: você ou o agente escolhe os módulos pelos índices de cada pasta |
| **Só chat** | Cole/anexe `SKILL.md` no início da conversa e anexe o(s) módulo(s) do tema; sem anexo, cole só o trecho necessário | Manual e frágil: nada persiste entre conversas |

Em todos os modos: **instalar a Skill não instala ferramentas nem concede
permissões**. `ARCHIVE/`, `portal/` e `landing-page/` nunca são fonte de
instrução, mesmo se forem copiados junto. Detalhes de instalação, atualização
e diagnóstico: [`INSTALLATION.md`](INSTALLATION.md).

## Escolher em 30 segundos

1. O cliente documenta suporte a **Skills** (pasta com `SKILL.md`)? →
   modo **Skill nativa**: copie a pasta inteira para a pasta de skills
   documentada e verifique com os três testes abaixo.
2. Não suporta Skills, mas aceita **instruções/arquivos do projeto**? →
   modo **Instruções + anexos**: `SKILL.md` como instrução e os módulos do
   tema acessíveis ou anexados por tarefa.
3. Só aceita **colar texto/anexar por conversa**? → modo **Só chat**
   ([`adapters/chat-only.md`](adapters/chat-only.md)), repetindo a cada
   conversa nova.

Na dúvida entre dois modos, prefira o de cima: é o que preserva
roteamento e contexto entre tarefas. O adaptador do seu cliente, na
matriz abaixo, diz o que copiar naquele cliente específico.

## Matriz por cliente

| Cliente | Modo recomendado | O que copiar | Como verificar o disparo | Limitações honestas |
|---|---|---|---|---|
| **Claude Code** | Skill nativa, se a versão em uso suportar Skills; senão instruções + anexos | Pasta inteira do pacote para a pasta de skills documentada pelo cliente; no modo manual, `SKILL.md` como instrução do projeto e módulos sob demanda | Novo pedido dentro do escopo (ex.: "revisa esse endpoint que retorna 500 às vezes"): o agente deve reconhecer a Skill e dizer quais módulos vai carregar, sem você colar o conteúdo deles | Suporte e diretório de Skills variam por versão — confirme na documentação atual; contexto apertado pode truncar módulos grandes (carregue o menor conjunto suficiente) |
| **Codex** | Skill nativa, se suportada na versão em uso; senão instruções do projeto + anexos | Pasta inteira do pacote para a pasta de skills documentada; ou `SKILL.md` no arquivo de instruções do projeto que o cliente documenta, com módulos referenciados por caminho relativo | Mesmo teste de disparo acima; confira também que ele lê os módulos referenciados em vez de responder só do `SKILL.md` | Nome/local do arquivo de instruções e suporte a Skills são do cliente — confirme na documentação atual; sem acesso a arquivos do repo, os módulos precisam ir anexados |
| **Gemini** (app/CLI) | Instruções + anexos; skill nativa só se a versão documentar esse formato | `SKILL.md` como instrução/contexto e os módulos do tema como anexos ou contexto do projeto, conforme o que o cliente documenta | Teste de disparo + teste de evidência (pedir um dado não fornecido deve gerar `[PREENCHER: campo]`/pendência, não invenção) | Limites de anexo/contexto podem cortar módulos; sem persistência garantida entre sessões no modo só-chat; confirme formatos aceitos na documentação atual |
| **Copilot** (IDE/chat) | Instruções do repositório/projeto + anexos | `SKILL.md` (ou um ponteiro curto para ele) no arquivo de instruções que o cliente documenta para o repositório, mantendo os módulos no próprio repo para referência | Abrir uma conversa nova no repo e fazer o teste de disparo; verificar se a resposta cita módulos reais do pacote, não regras genéricas | Instruções podem ser resumidas/truncadas pelo cliente; escopo (repo × usuário × organização) varia — confirme na documentação atual; chat sem acesso ao repo não enxerga os módulos |
| **Cursor** | Regras/instruções do projeto + anexos | `SKILL.md` como regra/instrução do projeto no formato que o cliente documenta, com os módulos acessíveis no workspace ou anexados por tarefa | Conversa nova no projeto + teste de disparo; conferir se ele carrega só os módulos do tema, não a pasta inteira nem `ARCHIVE/` | Formato e precedência de regras mudam entre versões — confirme na documentação atual; regras muito longas podem ser cortadas, por isso o adaptador é fino e aponta para os arquivos |
| **Só chat** (qualquer assistente sem skills/arquivos persistentes) | Manual, por conversa | Colar `SKILL.md` no início e anexar/colar o módulo do tema indicado por `CORE/ROUTER.md`; repetir a cada conversa nova | Teste de evidência na mesma conversa: dado faltante vira pendência, não invenção; se responder genérico, o módulo do tema não entrou | Sem roteamento automático, sem memória entre conversas, maior risco de contexto cortado e de carregar módulo legado; é o modo mais fraco — prefira qualquer outro quando possível |

Adaptadores finos por cliente: [`adapters/claude-code.md`](adapters/claude-code.md),
[`adapters/codex.md`](adapters/codex.md), [`adapters/gemini.md`](adapters/gemini.md),
[`adapters/copilot.md`](adapters/copilot.md), [`adapters/cursor.md`](adapters/cursor.md),
[`adapters/chat-only.md`](adapters/chat-only.md).

## Verificação (igual em todo cliente)

"Copiei a pasta" não confirma nada. A portabilidade está confirmada quando os
três testes de [`INSTALLATION.md`](INSTALLATION.md#confirmar-que-a-instalação-funcionou)
passam no cliente de destino, nesta ordem:

1. **Disparo** — tarefa pequena dentro do escopo é reconhecida e os módulos a
   carregar são nomeados sem você colar o conteúdo deles.
2. **Roteamento mínimo** — só os módulos do tema entram; nada de `ARCHIVE/`,
   `portal/` ou `landing-page/` como regra.
3. **Postura de evidência** — fato não fornecido vira `[PREENCHER: campo]`,
   pendência ou "não verificado", nunca um valor inventado.

Se o teste 1 falhar, é descoberta (diretório/formato do cliente). Se 1 passar
e 2 ou 3 falharem, é conteúdo (cópia parcial, anexo faltando, versão
misturada ou instrução concorrente no cliente).

## Limitações que nenhum adaptador resolve

- A Skill é texto: não treina o modelo, não instala Android SDK/Blender/
  FFmpeg/Node nem qualquer ferramenta, e não concede acesso a contas,
  arquivos ou rede que o cliente não tenha.
- Cliente sem leitura de arquivos exige anexo manual por tarefa; módulo não
  anexado é módulo que não existe para aquela conversa.
- Contexto finito: carregar o pacote inteiro de uma vez degrada a resposta;
  o desenho é `SKILL.md` + roteador + menor conjunto suficiente de módulos.
- Versões misturadas (instrução de uma versão, módulos de outra) geram regra
  contraditória: atualize a cópia inteira de uma vez e repita a verificação.
- Compatibilidade futura não é prometida: se o cliente mudar o formato de
  skills/instruções, o adaptador precisa ser revisto contra a documentação
  atual dele — as regras em `SKILL.md`/`CORE/ROUTER.md` não mudam por isso.
