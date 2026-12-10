# Project Memory Template — modelo canônico de estado do projeto

> **⚠️ Este arquivo é um MODELO. Nunca registre o estado de um projeto
> dentro dele** (nem aqui, nem em `CORE/PROJECT-MEMORY.md`, que é apenas um
> ponteiro histórico para este template).
>
> **Uso correto:** copie o bloco "Modelo para copiar" abaixo para um arquivo
> chamado `PROJECT_STATE.md` **dentro do projeto em andamento** (quando
> houver permissão para gravar arquivos) e preencha/atualize esse arquivo.
> Se algum outro documento mandar "registrar estado em
> `CORE/PROJECT-MEMORY-TEMPLATE.md`", interprete como: usar este modelo para
> criar/atualizar o `PROJECT_STATE.md` do projeto.

## Regras de preenchimento

- Preencha só com fatos verificados. Campo sem informação fica como
  `[PREENCHER: campo]` — nunca invente stack, versão, comando ou resultado.
- Não armazene senhas, tokens, chaves privadas, dados pessoais
  desnecessários ou conteúdo confidencial sem necessidade e autorização.
- Atualize fatos, não opiniões. Decisão revertida sai da tabela de decisões
  (ou é marcada como substituída, com data) — não deixe duas decisões
  contraditórias vigentes.
- "Testes executados" só lista teste que rodou de verdade, com resultado
  observado. Teste planejado vai em "Testes pendentes".
- Atualize "Última atualização" a cada edição do `PROJECT_STATE.md`.

## Quando atualizar (critério verificável)

Atualize o `PROJECT_STATE.md` do projeto quando **pelo menos um** destes
eventos ocorrer — e não por rotina vazia:

- [ ] Objetivo, escopo ou público-alvo mudou.
- [ ] Decisão de arquitetura/stack foi tomada ou revertida.
- [ ] Componente, integração ou arquivo/módulo relevante entrou ou saiu.
- [ ] Comando de instalação/execução/teste mudou.
- [ ] Teste foi executado (registrar resultado) ou problema conhecido foi
      descoberto/resolvido.
- [ ] Risco novo foi identificado ou risco antigo deixou de existir.
- [ ] Sessão longa terminou com trabalho em aberto (registrar próximos
      passos concretos, não genéricos).

Critério de qualidade do arquivo preenchido: uma pessoa (ou agente) sem o
histórico da conversa consegue, só lendo o `PROJECT_STATE.md`, responder
"o que é, em que fase está, o que funciona, o que não funciona, como roda,
como testa e qual é o próximo passo" sem precisar perguntar. Se alguma
resposta depender de memória da conversa, o arquivo está incompleto.

## Modelo para copiar

```markdown
# Project State

## Objetivo
- Resultado desejado: [PREENCHER: resultado desejado]
- Usuários/alvo: [PREENCHER: usuários/alvo]
- Fora de escopo: [PREENCHER: o que este projeto não faz]

## Estado atual
- Fase: [PREENCHER: fase]
- Última atualização: [PREENCHER: AAAA-MM-DD]
- O que funciona: [PREENCHER: funcionalidades verificadas]
- O que não funciona: [PREENCHER: falhas conhecidas ou "nada conhecido"]

## Arquitetura
- Stack: [PREENCHER: linguagens/frameworks e versões]
- Componentes: [PREENCHER: componentes e responsabilidade de cada um]
- Fluxo de dados: [PREENCHER: fluxo de dados]
- Integrações: [PREENCHER: serviços externos e finalidade]

## Arquivos/módulos relevantes
- [PREENCHER: caminho — para que serve]

## Decisões
| Data | Decisão | Motivo | Alternativas descartadas |
|---|---|---|---|
| [PREENCHER: AAAA-MM-DD] | [PREENCHER: decisão] | [PREENCHER: motivo] | [PREENCHER: alternativas] |

## Ambiente e comandos
- Requisitos: [PREENCHER: requisitos e versões]
- Instalação: [PREENCHER: comando exato]
- Execução: [PREENCHER: comando exato]
- Testes: [PREENCHER: comando exato]

## Validação
- Testes executados: [PREENCHER: teste, data e resultado observado]
- Testes pendentes: [PREENCHER: o que ainda não foi validado]

## Problemas conhecidos
- [PREENCHER: problema, impacto e workaround se houver]

## Riscos e limitações
- [PREENCHER: risco/limitação e mitigação se houver]

## Próximas ações
1. [PREENCHER: próxima ação concreta]
```
