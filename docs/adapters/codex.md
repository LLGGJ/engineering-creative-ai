# Adaptador — Codex

Adaptador fino da Planta Azul **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## A partir do link

Cole o **prompt pronto** do bootstrap canônico
[`../../INSTALAR-COM-IA.md`](../../INSTALAR-COM-IA.md) (fonte única do fluxo
link → IA; links oficiais: https://github.com/LLGGJ/engineering-creative-ai e o ZIP
https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip — `planta-azul` é o nome da
skill/pasta, nunca parte da URL). No Codex, o esperado é: se a versão suportar Skills e tiver acesso a arquivos/rede, baixar e instalar a pasta inteira como skill `planta-azul`; senão, carregar `SKILL.md` + módulos como instruções do projeto. Limite
honesto: sem acesso ao repo, módulo não anexado não existe para a conversa. Depende do plano/versão/recursos ativos — se ele disser que
não consegue abrir o link, acredite e use o modo manual abaixo; a skill não
concede ferramentas/permissões nem promete resultado perfeito.

## O que copiar

1. Se a versão em uso suportar Skills: a pasta inteira do pacote, com
   `SKILL.md` na raiz da pasta da skill (sem nível extra de pasta do ZIP),
   para a pasta de skills que o cliente documenta.
2. Se não suportar: `SKILL.md` no arquivo de instruções do projeto que o
   cliente documenta, mantendo os módulos acessíveis por caminho relativo ou
   anexados por tarefa.

Confirme nome/local do arquivo de instruções e suporte a Skills na
**documentação atual do cliente** — este adaptador não afirma um caminho fixo.

## Como verificar

Conversa nova, pedido dentro do escopo (ex.: "monta o roteiro de um Shorts de
45 segundos"). Passou se o agente reconhecer a Skill, nomear/ler os módulos do
tema (não responder só do `SKILL.md`) e marcar dado faltante como pendência em
vez de inventar. Complete com os três testes de
[`../INSTALLATION.md`](../INSTALLATION.md).

## Limitações

Sem acesso aos arquivos do repositório, módulo não anexado não existe para a
conversa. A Skill não instala ferramentas nem concede permissões.
