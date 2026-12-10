# Adaptador — Copilot

Adaptador fino da Engineering Creative AI **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## O que copiar

Modo padrão: **instruções do repositório/projeto + anexos**. Coloque
`SKILL.md` — ou um ponteiro curto para ele — no arquivo de instruções que o
cliente documenta para o repositório, e mantenha os módulos no próprio repo
para referência por caminho. Confirme nome, local e escopo (repositório,
usuário ou organização) na **documentação atual do cliente**; este adaptador
não afirma um caminho fixo.

## Como verificar

Conversa nova dentro do repositório, pedido dentro do escopo (ex.: "revisa
esse endpoint que retorna 500 às vezes"). Passou se a resposta citar módulos
reais do pacote e o roteamento do tema, não regras genéricas. Complete com os
três testes de [`../INSTALLATION.md`](../INSTALLATION.md).

## Limitações

Instruções podem ser resumidas ou truncadas pelo cliente — por isso o ponteiro
é fino e as regras ficam nos arquivos. Chat sem acesso ao repositório não
enxerga os módulos: anexe os do tema. A Skill não instala ferramentas nem
concede permissões.
