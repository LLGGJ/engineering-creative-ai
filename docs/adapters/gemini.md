# Adaptador — Gemini

Adaptador fino da Planta Azul **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## A partir do link

Cole o **prompt pronto** do bootstrap canônico
[`../../INSTALAR-COM-IA.md`](../../INSTALAR-COM-IA.md) (fonte única do fluxo
link → IA; links oficiais: https://github.com/LLGGJ/engineering-creative-ai e o ZIP
https://github.com/LLGGJ/engineering-creative-ai/archive/refs/heads/main.zip — `planta-azul` é o nome da
skill/pasta, nunca parte da URL). No Gemini, o esperado é: se a versão tiver navegação/anexos, ler o guia e os módulos e aplicar na conversa/projeto. Limite
honesto: suporte a Skills, navegação e persistência dependem de plano/versão — sem isso, é modo só-chat. Depende do plano/versão/recursos ativos — se ele disser que
não consegue abrir o link, acredite e use o modo manual abaixo; a skill não
concede ferramentas/permissões nem promete resultado perfeito.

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
