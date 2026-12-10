# Adaptador — Gemini

Adaptador fino da Engineering Creative AI **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## O que copiar

Modo padrão: **instruções + anexos**. Forneça `SKILL.md` como
instrução/contexto e, por tarefa, os módulos que `CORE/ROUTER.md` indicar,
como anexos ou contexto do projeto no formato que o cliente documenta. Skill
nativa só se a versão em uso documentar esse formato — confirme na
**documentação atual do cliente** antes de assumir suporte ou diretório.

## Como verificar

Conversa nova, pedido dentro do escopo (ex.: "revisa esse endpoint que retorna
500 às vezes"). Passou se o agente reconhecer a Skill e nomear os módulos do
tema; depois peça um dado que você não forneceu — a resposta correta é
`[PREENCHER: campo]`/pendência, nunca invenção. Complete com os três testes de
[`../INSTALLATION.md`](../INSTALLATION.md).

## Limitações

Limites de anexo/contexto podem cortar módulos grandes: anexe o menor conjunto
suficiente. Sem persistência garantida entre sessões no uso só-chat. A Skill
não instala ferramentas nem concede permissões.
