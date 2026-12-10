# Adaptador — Cursor

Adaptador fino da Engineering Creative AI **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## O que copiar

Modo padrão: **regra/instrução do projeto + anexos**. Registre `SKILL.md`
como regra/instrução do projeto no formato que o cliente documenta, com os
módulos acessíveis no workspace ou anexados por tarefa conforme
`CORE/ROUTER.md`. Confirme formato, local e precedência das regras na
**documentação atual do cliente** — este adaptador não afirma um caminho fixo,
porque ele pode mudar entre versões.

## Como verificar

Conversa nova no projeto, pedido dentro do escopo (ex.: "monta o roteiro de um
Shorts de 45 segundos"). Passou se o agente reconhecer a Skill, carregar só os
módulos do tema e não tratar `ARCHIVE/`/`portal/`/`landing-page/` como regra.
Complete com os três testes de [`../INSTALLATION.md`](../INSTALLATION.md).

## Limitações

Regras muito longas podem ser cortadas pelo cliente — por isso este adaptador
só aponta para os arquivos. Instruções concorrentes do projeto podem prevalecer
sobre a Skill; em conflito, ajuste a precedência no cliente. A Skill não
instala ferramentas nem concede permissões.
