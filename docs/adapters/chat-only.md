# Adaptador — só chat (sem skills nem arquivos persistentes)

Adaptador fino da Planta Azul **3.2.0**. Nenhuma regra mora aqui:
a fonte única é [`../../SKILL.md`](../../SKILL.md) + [`../../CORE/ROUTER.md`](../../CORE/ROUTER.md).
Visão geral e matriz: [`../PORTABILITY.md`](../PORTABILITY.md).

## A partir do link

O fluxo link → IA tem fonte única: [`../../INSTALAR-COM-IA.md`](../../INSTALAR-COM-IA.md)
(prompt pronto e links oficiais — repositório https://github.com/LLGGJ/engineering-creative-ai;
`planta-azul` é o nome da skill, nunca parte da URL). Neste modo, o link só
funciona **se o chat tiver navegação web ativa**, e mesmo assim vale só para
aquela conversa: ele lê o guia/módulos pelos links raw e aplica ali. **Chat
sem navegação não baixa nada** — se ele disser que "instalou" sem acesso a
link/arquivo, desconfie e peça a prova (teste de fumaça do guia). A skill não
concede ferramentas nem permissões e não promete "site perfeito".

## Claude no celular (caso principal)

O uso pensado: mandar o link no Claude do celular e fazer o site ali mesmo,
sem computador. O que dá para esperar — tudo **depende do plano, da versão do
app e dos recursos ativos na conta**; confira no seu aparelho em vez de
assumir:

- **Consegue, se houver navegação:** abrir o link, ler o
  `INSTALAR-COM-IA.md` e os módulos necessários pelos links raw e seguir o
  processo na conversa.
- **Consegue, se houver artefatos/código na conversa:** gerar o site ali
  (prévia/código para você conferir e baixar/compartilhar, conforme o
  recurso disponível).
- **Não consegue:** instalar uma pasta de skill permanente no aparelho,
  acessar arquivos locais do celular, publicar/hospedar o site sozinho, nem
  garantir "site perfeito". Sem navegação, ele também não baixa nada pelo
  link — nesse caso, o caminho é o anexo/Projeto abaixo.

Prompt pronto (link + site na mesma mensagem):

```text
Use a skill Planta Azul a partir deste link: https://github.com/LLGGJ/engineering-creative-ai
Leia https://raw.githubusercontent.com/LLGGJ/engineering-creative-ai/main/INSTALAR-COM-IA.md
e os módulos de site que o roteador indicar. Se você não conseguir abrir
links, diga isso e peça que eu anexe SKILL.md + CORE/ROUTER.md + o módulo
de site — não finja que leu.
Depois faça o site de [o que é o negócio/produto], para [público], com
[seções que você quer: ex. início, serviços, contato]. Use só os dados que
eu dei; o que faltar, marque [PREENCHER] e liste as pendências no fim —
não invente nome, preço, endereço nem depoimento. Mostre o site para eu
conferir no celular e diga o que ficou pendente e o próximo passo.
```

Se o link não abrir, nesta ordem:

1. **Anexar os arquivos:** baixe do repositório (ou peça a alguém) e anexe
   `SKILL.md` + `CORE/ROUTER.md` + só o módulo do tema (para site, o que o
   roteador indicar em `WEB/`) — nunca o pacote inteiro. Vale para aquela
   conversa.
2. **Projeto com instruções (se o plano tiver Projetos):** crie um Projeto,
   cole nas instruções o prompt acima (sem a parte do site) e adicione
   `SKILL.md`, `CORE/ROUTER.md` e os módulos que você mais usa como arquivos
   do Projeto. Aí cada conversa nova dentro do Projeto já nasce com a skill
   carregada — é o mais perto de "instalado" que o celular chega.
3. **Colar o texto:** sem anexo nem Projeto, cole o conteúdo de `SKILL.md` e
   do módulo do tema no início da conversa (links raw no guia).

Confira o resultado como em qualquer cliente: módulos citados existem, dado
faltante virou `[PREENCHER]`/pendência (não invenção), e ele separou o que
fez do que não conseguiu fazer. Publicar o site (hospedagem/domínio) é um
passo seu, fora do chat — a skill orienta o processo, não executa a
publicação nem concede acesso a contas.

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
