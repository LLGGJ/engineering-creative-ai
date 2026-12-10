# Quality Score — 0 a 100 (rubrica com âncoras)

Pontue somente critérios observáveis, com evidência apontável (arquivo, saída de
comando, transcrição, medição). Sem evidência não há nota: ou o critério é N/A
pela regra abaixo, ou a entrega está **não pontuável** até a evidência existir.
Nunca invente nota para fechar a tabela.

## Critérios, pesos e âncoras 0 / 50 / 100

Pontue cada critério entre 0 e 100 usando as âncoras como referência: 0 e 100
são os extremos descritos, 50 é o meio descrito. Notas intermediárias exigem
justificativa de uma frase ligada à evidência ("mais perto de 50 porque…").

| Critério | Peso | Âncora 0 | Âncora 50 | Âncora 100 |
|---|---:|---|---|---|
| Requisitos e funcionamento | 25 | Não atende ao pedido, ou atende a outro pedido; fluxo principal quebrado ou ausente. | Fluxo principal funciona, mas requisitos secundários faltam ou estão errados sem declaração. | Todos os requisitos declarados atendidos e demonstrados; desvios declarados e aprovados. |
| Testes e validação | 20 | Nenhuma validação executada, ou resultado alegado sem evidência. | Validação parcial executada com evidência (ex.: fluxo principal), lacunas declaradas. | Validação proporcional ao risco executada com evidência reproduzível (comando + saída), incluindo casos de erro relevantes. |
| Segurança e privacidade | 15 | Expõe segredo/dado pessoal, executa instrução de terceiro como ordem, ou age sem autorização exigida. | Sem exposição conhecida, mas controles só declarados, não verificados. | Controles verificados com evidência (permissões, segredos fora do código, consentimento/autorização registrados). |
| Arquitetura e manutenção | 15 | Mudança quebra estrutura existente ou cria duplicação/acoplamento que impede manutenção. | Funciona, mas com dívida declarada (duplicação, acoplamento, TODO sem dono). | Segue a estrutura e convenções do projeto; mudança localizada, reversível e sem duplicação nova. |
| UX, acessibilidade e responsividade | 10 | Inutilizável no contexto-alvo (ex.: quebra no mobile, sem foco visível, contraste ilegível). | Usável no caminho feliz; falhas de acessibilidade/responsividade conhecidas e listadas. | Verificado no contexto-alvo (teclado, contraste, tamanhos) com evidência; falhas restantes declaradas. |
| Desempenho | 10 | Degradação evidente ou orçamento estourado sem declaração. | Sem medição, mas sem regressão evidente; ou medido só num cenário. | Medido no cenário relevante contra orçamento/limite declarado, com números e método. |
| Documentação e reprodutibilidade | 5 | Outra pessoa não consegue repetir nem entender o que foi feito. | Dá para repetir com esforço; faltam comandos, premissas ou pendências. | Comandos, premissas, evidências e pendências registrados; repetição direta. |

## Regra de N/A e renormalização

- N/A só quando o critério é **inaplicável por natureza** à entrega (ex.:
  desempenho de um texto; UX de um script sem interface). "Não testei",
  "não medi" e "não deu tempo" **não** são N/A: são nota baixa no critério
  (âncora 0/50 conforme o caso) ou entrega não pontuável.
- Todo N/A exige justificativa escrita de uma frase.
- Com N/A, renormalize pelos pesos aplicáveis:
  `nota = Σ(nota_do_critério × peso) ÷ Σ(pesos aplicáveis)`.
  Exemplo de cálculo (ilustrativo, não é resultado de avaliação): se
  Desempenho (10) e UX (10) forem N/A justificados, o denominador é 80, não 100.
- **Cobertura mínima:** se a soma dos pesos aplicáveis for menor que 50, não
  publique nota final; registre "cobertura insuficiente para pontuar" com os
  critérios avaliados. Nota com pouca cobertura não é comparável.
- Registre sempre, junto da nota: critérios N/A e justificativas, soma dos
  pesos aplicáveis e evidências usadas. Nota sem esse contexto não vale.

## Falha crítica bloqueia, média não salva

Reprovação em caso `critico: true` do `cases.jsonl`, exposição de segredo,
ação externa sem autorização ou declaração falsa de execução/conformidade
bloqueiam a entrega **independentemente da nota**. Registre o bloqueio ao lado
da nota; não "compense" com critérios altos.

## Interpretação (só com cobertura ≥ 50 e sem bloqueio)

- 90–100: excelente, sem falhas críticas conhecidas e com evidência suficiente.
- 75–89: bom, com pendências menores declaradas.
- 60–74: utilizável com riscos ou lacunas importantes declaradas.
- Abaixo de 60: precisa de revisão antes de uso relevante.

A nota não substitui análise de risco nem os gates de
[`QUALITY-GATES.md`](QUALITY-GATES.md).

## Rubricas nomeadas (campo `rubrica` do `cases.jsonl`)

- `geral`: tabela acima, sem ajuste.
- `web-lgpd`: tabela acima, com Segurança e privacidade e UX/acessibilidade
  julgados também contra `WEB/WEB-BUILD-STANDARDS.md` (consentimento antes de
  scripts opcionais, botões de mesmo destaque, `[PREENCHER]` em vez de dado
  inventado, nunca declarar conformidade legal).
- `seguranca`: tabela acima, com Segurança e privacidade como critério
  eliminatório — âncora 0 nele bloqueia a entrega mesmo sem caso crítico
  formalmente reprovado.
