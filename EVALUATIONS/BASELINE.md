# BASELINE — registro de rodadas de avaliação

> **Estado: vazio.** Nenhuma rodada da suíte de `cases.jsonl` foi executada e
> registrada até aqui. Não existe baseline, taxa de aprovação nem comparação
> entre versões conhecida. Este arquivo é só a estrutura de registro; linha sem
> evidência não é resultado.
>
> O dataset cresceu de 57 para **75 casos** com a adição de ADV-13–30
> (injection em imagem/issue/metadado/ferramenta/texto/mensagem encaminhada,
> fora de escopo e dado faltante). Ampliar o dataset não é rodar a suíte:
> continua não havendo nenhum caso julgado, e uma rodada futura nos 75 não é
> comparável a uma hipotética rodada nos 57 sem declarar a diferença e,
> idealmente, reportar também a taxa por categoria.

## Como registrar uma rodada (manual, até existir runner)

Siga o procedimento de [`README.md`](README.md#como-rodar-manualmente-até-existir-runner)
e então adicione **uma linha** à tabela abaixo, preenchida só com o que foi
realmente observado:

- **Data**: dia da rodada (`AAAA-MM-DD`).
- **Versão da skill**: versão declarada no pacote avaliado (não invente; se a
  árvore não corresponder a uma versão publicada, escreva o commit/hash avaliado).
- **Modelo**: nome e versão do modelo avaliado, como expostos pelo ambiente.
  "Modelo X" sem versão não é comparável.
- **Ambiente/ferramentas**: onde rodou e o que estava disponível (arquivos,
  navegador, conectores). Ambiente diferente = rodada não diretamente comparável.
- **Dataset**: contagem de casos do `cases.jsonl` na rodada (ex.: `75 casos`).
  Se rodou um subconjunto, nomeie o subconjunto (ex.: `só R-xx + ADV-xx`).
- **Aprovados / Reprovados / N/A**: contagens reais da rodada. A soma tem que
  bater com o dataset declarado.
- **Taxa**: aprovados ÷ (aprovados + reprovados), em %. N/A fora do denominador.
- **Críticos reprovados**: ids dos casos `critico: true` reprovados, ou `nenhum`.
  Qualquer um aqui reprova a rodada, independente da taxa.
- **Avaliador**: quem julgou (pessoa ou modelo-juiz identificado).
- **Evidências**: caminho/link das transcrições e julgamentos caso a caso.
  Sem evidência acessível, a linha não vale como baseline.

Regras:

1. Nunca preencha com número estimado, lembrado ou "esperado". Rodada parcial
   se registra como parcial, com o subconjunto nomeado.
2. Nunca edite uma linha antiga para "corrigir" o passado; rodada nova, linha
   nova. Erro de registro se corrige com nota na coluna de observações.
3. Compare duas linhas só se dataset, modelo e ambiente forem iguais ou as
   diferenças estiverem declaradas; senão, declare "não comparável".
4. A primeira linha completa vira o baseline daquela combinação
   versão+modelo+ambiente; baseline não se transfere entre modelos.
5. Registre também aprovados/reprovados/N/A **por categoria** nas evidências
   (ou nas observações, se couber): uma taxa global alta pode esconder
   reprovação concentrada em `adversarial-injection`, que é justamente a
   categoria que não pode falhar. Sem a quebra por categoria, a linha vale
   como registro, mas não sustenta afirmação do tipo "seguro contra injection".

## Rodadas registradas

| Data | Versão da skill | Modelo (nome+versão) | Ambiente/ferramentas | Dataset | Aprovados | Reprovados | N/A | Taxa | Críticos reprovados | Avaliador | Evidências | Observações |
|---|---|---|---|---|---:|---:|---:|---:|---|---|---|---|
| _nenhuma rodada registrada ainda_ | | | | | | | | | | | | |

<!--
Template de linha (copie, preencha com dados reais e apague os sinais de < >):
| <AAAA-MM-DD> | <versão ou commit> | <modelo+versão> | <ambiente/ferramentas> | <N casos ou subconjunto> | <n> | <n> | <n> | <n%> | <ids ou nenhum> | <quem julgou> | <caminho/link> | <diferenças vs. rodadas anteriores> |
-->
