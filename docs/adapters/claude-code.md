# Adaptador — Claude Code

Adaptador fino da Planta Azul **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## A partir do link

Cole o **prompt pronto** do bootstrap canônico
[`../../INSTALAR-COM-IA.md`](../../INSTALAR-COM-IA.md) (fonte única do fluxo
link → IA; links oficiais: https://github.com/LLGGJ/engineering-creative-ai e o ZIP
https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip — `planta-azul` é o nome da
skill/pasta, nunca parte da URL). No Claude Code, o esperado é: com terminal/rede autorizados, baixar o ZIP/clonar, instalar a pasta inteira como skill `planta-azul` (sem aninhar pasta) e rodar o teste de fumaça. Limite
honesto: sem autorização/rede no cliente, ele não baixa nada — e a skill não concede essa permissão. Depende do plano/versão/recursos ativos — se ele disser que
não consegue abrir o link, acredite e use o modo manual abaixo; a skill não
concede ferramentas/permissões nem promete resultado perfeito.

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
