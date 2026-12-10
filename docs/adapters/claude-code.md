# Adaptador — Claude Code

Adaptador fino da Engineering Creative AI **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## O que copiar

1. Se a versão em uso suportar Skills: a pasta inteira do pacote, com
   `SKILL.md` na raiz da pasta da skill (sem nível extra de pasta do ZIP),
   para a pasta de skills que o cliente documenta.
2. Se não suportar: `SKILL.md` como instrução do projeto/usuário no local que
   o cliente documenta, e os módulos indicados pelo roteador sob demanda.

Confirme diretório e formato na **documentação atual do cliente** — este
adaptador não afirma um caminho fixo, porque ele pode mudar entre versões.

## Como verificar

Conversa nova, pedido dentro do escopo (ex.: "revisa esse endpoint que retorna
500 às vezes"). Passou se o agente reconhecer a Skill, nomear os módulos que
vai carregar e não citar `ARCHIVE/`/`portal/`/`landing-page/` como regra.
Complete com os três testes de [`../INSTALLATION.md`](../INSTALLATION.md).

## Limitações

Contexto finito pode truncar módulos grandes — carregue o menor conjunto
suficiente. A Skill não instala ferramentas nem concede permissões; ações
externas continuam exigindo autorização no cliente.
