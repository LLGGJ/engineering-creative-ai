# Adaptador — Copilot

Adaptador fino da Planta Azul **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## A partir do link

Cole o **prompt pronto** do bootstrap canônico
[`../../INSTALAR-COM-IA.md`](../../INSTALAR-COM-IA.md) (fonte única do fluxo
link → IA; links oficiais: https://github.com/LLGGJ/engineering-creative-ai e o ZIP
https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip — `planta-azul` é o nome da
skill/pasta, nunca parte da URL). No Copilot, o esperado é: com o pacote no repositório, apontar as instruções do repo para `SKILL.md` e ler os módulos por caminho. Limite
honesto: chat sem acesso ao repositório não enxerga os módulos; anexe os do tema. Depende do plano/versão/recursos ativos — se ele disser que
não consegue abrir o link, acredite e use o modo manual abaixo; a skill não
concede ferramentas/permissões nem promete resultado perfeito.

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
