# Adaptador — só chat (sem skills nem arquivos persistentes)

Adaptador fino da Engineering Creative AI **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## O que copiar

Por conversa, manualmente:

1. Cole ou anexe `SKILL.md` no início da conversa.
2. Consulte `CORE/ROUTER.md` (ou o índice da pasta do tema) e anexe/cole só o
   módulo da tarefa — nunca o pacote inteiro, nunca `ARCHIVE/`.
3. Repita a cada conversa nova: nada persiste entre sessões neste modo.

## Como verificar

Na mesma conversa, peça um dado que você não forneceu (ex.: um CNPJ ou uma
versão de API). Passou se a resposta marcar `[PREENCHER: campo]`/pendência ou
"não verificado" em vez de inventar; resposta genérica indica que o módulo do
tema não entrou no contexto. Referência: três testes de
[`../INSTALLATION.md`](../INSTALLATION.md).

## Limitações

É o modo mais fraco: sem roteamento automático, sem memória entre conversas,
maior risco de contexto cortado e de carregar módulo legado. Prefira skill
nativa ou instruções + anexos sempre que o cliente permitir. A Skill não
instala ferramentas nem concede permissões.
