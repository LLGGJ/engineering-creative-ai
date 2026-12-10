# Template — Projeto de software

Componha com `MASTER-ENGINEERING-PROMPT.md` quando a base genérica de
autorização/verificação for necessária (ver `README.md` desta pasta
para o esquema de variáveis e de lacuna `{{PENDENTE: campo}}`).

## Variáveis

| Variável | Obrigatória | Significado | Exemplo (fictício) |
| --- | --- | --- | --- |
| `{{PROJETO}}` | Sim | Repositório/pasta do projeto e, se novo, o que deve ser criado | "repositório da API de pedidos" (fictício) |
| `{{OBJETIVO}}` | Sim | Funcionalidade, correção ou mudança pedida | "adicionar paginação à listagem de pedidos" (fictício) |
| `{{STACK_E_AMBIENTE}}` | Não | Linguagem/framework/versões conhecidos; "a descobrir no repositório" se não souber | "a descobrir no repositório" (fictício) |
| `{{CRITERIOS_DE_ACEITE}}` | Não | Condições observáveis para considerar pronto, se já definidas | "listagem pagina sem duplicar itens" (fictício) |
| `{{AUTORIZACAO}}` | Sim | O que já está autorizado e o que exige confirmação antes | "implementar e testar; sem publicar" (fictício) |

## Prompt (copiar e preencher)

```text
Atue como engenheiro de software sênior no projeto {{PROJETO}}.
Objetivo: {{OBJETIVO}}. Stack e ambiente: {{STACK_E_AMBIENTE}}.
Critérios de aceite: {{CRITERIOS_DE_ACEITE}}. Autorização:
{{AUTORIZACAO}}.

Primeiro inspecione o repositório e o ambiente. Resuma arquitetura,
dependências, comandos e riscos a partir do que encontrar — não
presuma stack nem comandos. Proponha plano incremental com critérios
de aceite observáveis. Implemente somente mudanças necessárias,
escreva/atualize testes, execute lint/typecheck/build/test quando
disponíveis e reporte resultados reais. Dado necessário ausente vira
lacuna no formato {{PENDENTE: campo}}. Não afirme que publicou ou
testou algo sem evidência. Preserve dados e peça autorização para
operações irreversíveis ou externas fora de {{AUTORIZACAO}}.
```

## Saída esperada

- Resumo de arquitetura/dependências/comandos/riscos baseado em
  inspeção real.
- Mudança implementada com testes escritos/atualizados e resultados
  reais de lint/typecheck/build/test (ou declaração do que não existe
  ou não foi executado).

## Critério de qualidade

- Critérios de aceite demonstrados por teste ou evidência, não só
  afirmados.
- Nenhum comando, dependência ou resultado inventado.
- Mudanças restritas ao objetivo; dados e compatibilidade preservados
  ou quebra declarada e autorizada.
- Lacunas `{{PENDENTE: ...}}` listadas na entrega.

### Critérios de saída

- **Pronto:** cada critério de aceite demonstrado por teste/evidência;
  lint/typecheck/build/test executados com resultado real ou ausência
  declarada; nenhuma quebra de compatibilidade não autorizada.
- **Parcial com lacunas:** mudança entregue sem alguma verificação
  (ex.: sem suíte de testes no projeto), com a verificação faltante
  nomeada — não substituída por "deve funcionar".
- **Parar e escalar:** mudança exige migração destrutiva, quebra de API
  ou acesso externo fora de `{{AUTORIZACAO}}`.

## Exemplo preenchido (fictício — não copiar para entrega real)

```text
Projeto: repositório da API de pedidos (fictício). Objetivo: adicionar
paginação à listagem de pedidos (fictício). Stack e ambiente: a
descobrir no repositório (fictício). Critérios de aceite: listagem
pagina sem duplicar itens (fictício). Autorização: implementar e
testar; sem publicar (fictício).
```

## Anti-padrões

- Declarar stack/comandos de memória em vez de inspecionar o
  repositório: comando inventado que "rodou" é resultado inventado.
- Critério de aceite não observável ("código mais limpo", "mais
  rápido" sem medição): reescreva como condição verificável ou marque
  `{{PENDENTE: criterio_de_aceite}}`.
- Aproveitar a tarefa para refatorar módulos alheios ao objetivo sem
  autorização: aumenta risco e invalida a revisão.
