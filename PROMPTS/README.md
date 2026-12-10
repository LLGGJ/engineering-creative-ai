# PROMPTS — índice e como compor

Templates de prompt reutilizáveis. Os prompts seguem o mesmo esquema:
variáveis em tabela, corpo do prompt, saída esperada e critério de
qualidade (`REVERSE-ENGINEERING-PROMPT.md` mantém estrutura própria em
torno do seu gate de autorização, com a mesma tabela de variáveis).
Este índice é a referência do esquema; os arquivos individuais não
redefinem as regras abaixo.

## Esquema único de variáveis

- Variável a preencher antes do uso: `{{NOME_DA_VARIAVEL}}` — caixa alta,
  sem acentos, palavras separadas por `_`. Ex.: `{{EMPRESA}}`,
  `{{OBJETIVO_CONVERSAO}}`.
- Cada prompt traz uma tabela **Variáveis** com: nome, se é obrigatória,
  significado e um exemplo. Todo exemplo da tabela é **fictício** e vem
  marcado como tal; nunca copie um exemplo para uma entrega real.
- Variável obrigatória vazia = não enviar o prompt; peça o dado ou
  declare a lacuna (abaixo) de forma explícita.
- Variável opcional vazia = apague a linha correspondente do corpo do
  prompt (não deixe `{{...}}` solto no texto enviado).
- Não use outras formas de campo: nada de `[EMPRESA]`, `[PREENCHER]`,
  `<empresa>` ou `XXX`. Se encontrar alguma, é resíduo antigo — corrija
  para o esquema acima.

## Forma única de lacuna

Dado necessário que não foi confirmado (na entrada ou descoberto durante
o trabalho) é marcado **sempre** assim, e só assim:

```text
{{PENDENTE: descricao_curta_do_campo}}
```

Ex.: `{{PENDENTE: cnpj_do_controlador}}`, `{{PENDENTE: preco_do_servico}}`.

Regras:

- Nunca invente o dado para "fechar" a lacuna, e nunca apresente uma
  lacuna como fato na entrega.
- Toda lacuna que sobreviver até a entrega aparece também na lista de
  pendências do relatório final, com quem pode confirmá-la.
- Formas antigas (`[PENDENTE DE CONFIRMAÇÃO PELO CLIENTE]`,
  `[PREENCHER: campo]`, "placeholder" genérico) estão aposentadas; ao
  revisar um texto que as contenha, converta para `{{PENDENTE: ...}}`.

## Índice

| Arquivo | Para quê | Compõe com |
| --- | --- | --- |
| `MASTER-ENGINEERING-PROMPT.md` | Base genérica de entrega de engenharia verificável | Qualquer prompt específico abaixo |
| `SOFTWARE-PROJECT-PROMPT.md` | Tarefa em repositório de software existente ou novo | `MASTER-ENGINEERING-PROMPT.md` |
| `WEBSITE-STANDARDS-PREAMBLE.md` | Bloco de padrões obrigatórios (ícones, LGPD, acessibilidade, desempenho, segurança) para colar no início de prompt de site | Todo prompt de site |
| `CINEMATIC-WEBSITE-PROMPT.md` | **Canônico**: site empresarial premium/3D cinematográfico | `WEBSITE-STANDARDS-PREAMBLE.md` (+ privacidade, se houver coleta de dados) |
| `CINEMATIC-WEBSITE.md` | Ponteiro histórico para o canônico acima; não usar em trabalho novo | — |
| `BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md` | Camada técnica de privacidade/cookies (LGPD/ANPD) em site empresarial brasileiro | `WEBSITE-STANDARDS-PREAMBLE.md` |
| `VIDEO-BRIEF-TO-FINAL-PROMPT.md` | Vídeo do brief ao arquivo final | `MASTER-ENGINEERING-PROMPT.md` (opcional) |
| `REVERSE-ENGINEERING-PROMPT.md` | Investigação autorizada de artefato (gate de autorização antes de qualquer inspeção) | Usar sozinho; fundamentos em `SPECIALISTS/REVERSE-ENGINEERING.md` e fluxo em `WORKFLOWS/REVERSE-ENGINEERING.md` |

## Como compor

Ordem de montagem do texto final enviado:

1. **Preâmbulo de padrões** (só para site): cole o bloco de
   `WEBSITE-STANDARDS-PREAMBLE.md` uma única vez, no início.
2. **Base** (opcional): `MASTER-ENGINEERING-PROMPT.md` quando a tarefa
   for de engenharia em geral e o prompt específico não cobrir
   autorização/verificação.
3. **Prompt específico** da tarefa, com as variáveis preenchidas.
4. **Complemento** quando aplicável: ex. site que coleta dados pessoais
   soma `BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md` depois do prompt
   do site.

Receitas prontas:

- Site empresarial premium: preâmbulo + `CINEMATIC-WEBSITE-PROMPT.md`
  (+ privacidade se houver formulário/analytics/pixel).
- Só privacidade/cookies num site existente: preâmbulo (se ainda não
  aplicado) + `BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md`.
- Software: `MASTER-ENGINEERING-PROMPT.md` + `SOFTWARE-PROJECT-PROMPT.md`.
- Vídeo: `VIDEO-BRIEF-TO-FINAL-PROMPT.md` (base opcional).
- Artefato para investigar: `REVERSE-ENGINEERING-PROMPT.md` sozinho —
  não combine com prompts que incentivem execução antes do gate de
  autorização dele.

Regras de composição:

- Não cole o mesmo bloco duas vezes; se o prompt específico já repete uma
  regra do preâmbulo, mantenha a do preâmbulo e apague a repetida.
- Em conflito, vale nesta ordem: autorização/segurança/legalidade >
  preâmbulo de padrões > prompt específico > referência estética opcional.
- Preencha as variáveis **uma vez** e confira que nenhum `{{...}}`
  restou, exceto lacunas deliberadas no formato `{{PENDENTE: ...}}`.
- Referência estética externa, quando um prompt a citar, é opcional e
  datada, com critérios e fallback no próprio prompt; nunca é requisito
  nem fonte de fatos sobre o cliente.
