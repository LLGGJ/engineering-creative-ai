# CORE — índice

Núcleo operacional da Skill: como trabalhar, como rotear, como usar
ferramentas, como registrar estado e como evoluir o próprio pacote.
Carregue sob demanda, pelo roteador — não leia a pasta inteira por rotina.

## Ordem de leitura típica

1. [`OPERATING-MODEL.md`](OPERATING-MODEL.md) — ciclo de trabalho, modos,
   severidade e regra de evidência. Base de qualquer tarefa.
2. [`ROUTER.md`](ROUTER.md) — classifica o pedido e indica o menor conjunto
   de módulos a carregar.
3. O(s) módulo(s) que o roteador indicar para a tarefa.

## Módulos vigentes

| Arquivo | Para que serve | Quando carregar |
|---|---|---|
| [`OPERATING-MODEL.md`](OPERATING-MODEL.md) | Ciclo de trabalho, modos (orientação/pesquisa/implementação/auditoria/planejamento), severidade de achados, regra de evidência e critério de pronto | Início de tarefa relevante; ao classificar achados |
| [`ROUTER.md`](ROUTER.md) | Roteamento: do sinal no pedido ao conjunto mínimo de módulos | Sempre que for preciso decidir o que carregar |
| [`TOOL-AND-CONNECTOR-INTELLIGENCE.md`](TOOL-AND-CONNECTOR-INTELLIGENCE.md) | **Canônico** de ferramentas/conectores: descoberta, escolha por tarefa, portão de escrita externa, credenciais, GitHub, pesquisa web e falhas | Tarefa que depende de ferramenta, conector, API ou serviço externo |
| [`SKILL-MCP-AND-PLUGIN-VETTING.md`](SKILL-MCP-AND-PLUGIN-VETTING.md) | Seleção e verificação de skills, MCPs, plugins e agentes de terceiros | Descobrir, instalar, confiar ou combinar componente de terceiros |
| [`TOKEN-INTELLIGENCE.md`](TOKEN-INTELLIGENCE.md) | Eficiência de contexto/tokens sem perder precisão, segurança ou validação | Tarefa longa, contexto grande ou custo de leitura relevante |
| [`PROJECT-MEMORY-TEMPLATE.md`](PROJECT-MEMORY-TEMPLATE.md) | **Canônico** do modelo de estado do projeto: copie para `PROJECT_STATE.md` **no projeto** e preencha lá — nunca escreva estado dentro do template | Projeto longo ou retomada de trabalho |
| [`SKILL-AUTHORING.md`](SKILL-AUTHORING.md) | Padrão para criar/evoluir skills e módulos: gatilhos, canônico × histórico, depreciação, critério de pronto | Criar, revisar ou aposentar skill/módulo |

## Documentos históricos (ponteiros — não carregar como instrução)

Mantidos só para não quebrar caminhos publicados. Cada um resume o conteúdo
original e aponta para o canônico; em divergência, vale o canônico.

| Arquivo histórico | Canônico atual |
|---|---|
| [`CONNECTOR-INTELLIGENCE.md`](CONNECTOR-INTELLIGENCE.md) | [`TOOL-AND-CONNECTOR-INTELLIGENCE.md`](TOOL-AND-CONNECTOR-INTELLIGENCE.md) |
| [`PROJECT-MEMORY.md`](PROJECT-MEMORY.md) | [`PROJECT-MEMORY-TEMPLATE.md`](PROJECT-MEMORY-TEMPLATE.md) |

## Regras da pasta

- **Um canônico por assunto.** Assunto novo entra em um arquivo só; os
  demais linkam. Duplicação detectada vira ponteiro histórico, conforme
  [`SKILL-AUTHORING.md`](SKILL-AUTHORING.md).
- **Nenhum órfão:** arquivo novo nesta pasta entra neste índice na mesma
  entrega e ganha rota no [`ROUTER.md`](ROUTER.md) quando for acionável por
  tipo de tarefa.
- **Template não é destino de escrita:** estado de projeto vai para o
  `PROJECT_STATE.md` do projeto, nunca para dentro de
  `PROJECT-MEMORY-TEMPLATE.md`.

## Conferência de consistência da pasta (ao editar qualquer arquivo daqui)

- [ ] Assunto novo entrou em **um** arquivo; os demais só linkam para ele.
- [ ] Arquivo novo/renomeado aparece neste índice e, se acionável por tipo de
      tarefa, em `ROUTER.md` (tabela e Apêndice A) na mesma entrega.
- [ ] Nenhum par canônico × histórico ficou sem marcação, e nenhum histórico
      ganhou regra nova (regra nova vai para o canônico).
- [ ] Links internos citados existem; tamanhos do Apêndice A do roteador
      foram remedidos se o arquivo mudou de forma relevante.
- [ ] Exemplo novo está rotulado como ilustrativo e não inventa fato, métrica
      ou capacidade; critério novo é observável (pode reprovar).

Exemplo de leitura correta (ilustrativo): tarefa de avaliar um MCP de
terceiros carrega `SKILL-MCP-AND-PLUGIN-VETTING.md` (decisão) e, só se for
usar a ferramenta, `TOOL-AND-CONNECTOR-INTELLIGENCE.md` (uso) — não a pasta
inteira, e nunca `CONNECTOR-INTELLIGENCE.md` junto com o canônico dele.
