# PROMPTS — índice e como compor

Templates de prompt reutilizáveis. Os prompts seguem o mesmo esquema:
variáveis em tabela (nome, obrigatória, significado, exemplo
fictício), corpo do prompt, saída esperada, critério de qualidade com
critérios de saída (pronto / parcial com lacunas / parar e escalar),
exemplo preenchido rotulado como fictício e anti-padrões próprios.
`REVERSE-ENGINEERING-PROMPT.md` segue o mesmo esquema, com o gate de
autorização dentro do corpo do prompt. Este índice é a referência do
esquema; os arquivos individuais não redefinem as regras abaixo.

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
- Variável opcional embutida no meio de uma frase: apague ou reescreva a
  frase inteira; nunca envie a frase com o campo vazio, com `{{...}}`
  solto ou com pontuação órfã ("Estilo: .").

### Convenções de valor

- Sim/não: use exatamente `sim`, `não` ou `a confirmar` (nunca
  `talvez`, `provavelmente` ou vazio disfarçado). `a confirmar` conta
  como lacuna e entra nas pendências da entrega.
- Lista (serviços, contatos, integrações): itens separados por `;`,
  só com itens confirmados; lista vazia de variável obrigatória =
  não enviar.
- Quantidade com unidade sempre explícita (ex.: duração em segundos ou
  minutos, formato como proporção/resolução); número sem unidade é
  ambíguo e deve ser corrigido antes do envio.
- Nome de variável recorrente tem o mesmo significado em todos os
  prompts (registro abaixo); se o significado mudar, mude o nome —
  nunca reutilize o nome com outro sentido.

### Registro de variáveis recorrentes

| Variável | Significado canônico |
| --- | --- |
| `{{OBJETIVO}}` | Resultado concreto esperado da tarefa (não o método) |
| `{{EMPRESA}}` | Nome confirmado da empresa dona do trabalho |
| `{{PROJETO}}` | Onde o trabalho acontece: repositório/pasta ou URL a inspecionar |
| `{{AMBIENTE}}` | Ambiente de execução/inspeção e suas restrições |
| `{{PUBLICO}}` | Quem recebe/usa o resultado; declarar se pode incluir menores |
| `{{RESTRICOES}}` | Limites de escopo, prazo, custo, compatibilidade ou proibições |
| `{{AUTORIZACAO}}` | O que já está autorizado e o que exige confirmação antes |

Variável nova fora deste registro deve ser definida na tabela do
próprio prompt; ao virar recorrente, entra neste registro.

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

## Exemplos preenchidos

- Todo exemplo preenchido (na tabela de variáveis ou em seção própria)
  é **fictício**, vem rotulado como fictício no título da seção ou na
  própria linha, e existe só para mostrar o formato do preenchimento.
- Nunca copie nome, contato, preço, prazo ou qualquer valor de exemplo
  para uma entrega real; valor real só entra com confirmação da fonte.
- Exemplo que pareça dado real (nome de empresa, CNPJ, telefone) é
  defeito do template: troque por valor obviamente fictício e rotule.

## Anti-padrões (todos os prompts)

- Enviar prompt com `{{...}}` restante que não seja lacuna deliberada
  `{{PENDENTE: ...}}`, ou com variável obrigatória preenchida por
  chute para "não travar".
- Colar o exemplo fictício como se fosse o dado do cliente.
- Pedir "faça o melhor possível" sem objetivo, autorização e critério
  de saída observável: sem isso não há como julgar a entrega.
- Empilhar prompts que se contradizem (ex.: um manda publicar, outro
  manda só propor) em vez de resolver o conflito na composição.
- Tratar a saída do modelo como verificada porque "parece certa":
  critério de saída exige evidência, não plausibilidade.
- Reutilizar o prompt de uma tarefa anterior trocando só o nome da
  empresa/projeto e mantendo restrições, contatos ou fatos antigos.

## Critérios de saída (ao receber a entrega)

A entrega só está **pronta** quando todos valem:

1. Cada critério de qualidade/saída do prompt específico foi atendido
   com evidência citada (teste, arquivo, medição) ou declarado como
   não atendido.
2. Nenhum fato sem fonte; toda lacuna restante está em
   `{{PENDENTE: ...}}` e na lista de pendências, com quem confirma.
3. Nada fora de `{{AUTORIZACAO}}` foi executado (publicar, enviar,
   apagar, gastar) sem confirmação registrada.
4. O que não foi testado/executado está declarado como tal.

Se 1–4 não valem, a saída correta é **parcial com lacunas** (entregar o
que há, listar o que falta e o que bloqueia) ou **parar e escalar**
(quando falta autorização, dado obrigatório ou há conflito legal/de
segurança) — nunca "pronto" com ressalva escondida no meio do texto.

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
