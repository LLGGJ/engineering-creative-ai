# Adaptador — Cursor

Adaptador fino da Planta Azul **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## A partir do link

Cole o **prompt pronto** do bootstrap canônico
[`../../INSTALAR-COM-IA.md`](../../INSTALAR-COM-IA.md) (fonte única do fluxo
link → IA; links oficiais: https://github.com/LLGGJ/engineering-creative-ai e o ZIP
https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip — `planta-azul` é o nome da
skill/pasta, nunca parte da URL). No Cursor, o esperado é: com o pacote no workspace, registrar `SKILL.md` como regra/instrução do projeto e ler os módulos do tema. Limite
honesto: não vira skill permanente fora do projeto; regra longa pode ser cortada pelo cliente. Depende do plano/versão/recursos ativos — se ele disser que
não consegue abrir o link, acredite e use o modo manual abaixo; a skill não
concede ferramentas/permissões nem promete resultado perfeito.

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
