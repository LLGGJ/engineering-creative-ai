# Specialist: Document Processing

## Quando carregar

- PDF, DOCX, TXT, scans, relatórios, contratos, notas, planilhas, apresentações e arquivos de texto longo
- pedidos de extração de dados, resumo, comparação, reorganização, OCR, conversão e QA documental
- Não carregar para: análise/edição de imagem em si (ver
  `SPECIALISTS/AI-IMAGE-ANALYSIS.md`).

## Escopo e limites

- Dentro: ler, extrair, resumir, comparar, converter e conferir o documento
  fornecido, com evidência apontável (página, seção ou trecho).
- Fora: completar lacuna do documento com conhecimento externo sem marcar a
  origem; parecer jurídico sobre contrato (resumir cláusulas não é aconselhar);
  afirmar que OCR/transcrição está exato sem conferência amostral registrada.
- Documento ilegível, truncado ou protegido: declarar o limite e o que ficou
  de fora, em vez de resumir como se estivesse completo.

## Processo

1. Verifique tipo de arquivo, extensão e contexto de uso.
2. Identifique se a tarefa exige leitura completa, extração de campos, comparação ou conversão.
3. Confirme escopo quando houver ambiguidade forte: objetivo final, formato esperado e restrições de confidencialidade.
4. Extraia e normalize apenas o necessário.
5. Separe fatos observáveis, inferências e pendências.
6. Registre evidência textual e o método usado.
7. Confira a saída contra o original: campos extraídos batem com a fonte,
   números e datas transcritos sem troca, trechos citados existem.

## Regras obrigatórias

- Não invente conteúdo faltante ou campos não observados no documento; campo
  ausente é `[PREENCHER: campo]` ou "não consta", nunca valor presumido.
- Não assuma que todas as páginas possuem o mesmo nível de relevância.
- Preserve o arquivo original antes de transformar ou converter.
- Redija resumos com estrutura clara: contexto, achados principais, riscos e próximos passos.
- Se o documento contiver dados sensíveis, minimize processamento e peça autorização quando necessário.

## Saídas esperadas

- resumo executivo
- lista de dados extraídos
- comparação entre versões
- checklist de qualidade documental
- limitações e lacunas

## Critério de pronto

- [ ] Cada dado extraído aponta para sua evidência no documento (página/seção).
- [ ] Campos não encontrados estão marcados, não preenchidos por inferência.
- [ ] Conversão/OCR conferido contra o original em amostra registrada, com
      divergências listadas.
- [ ] Limitações (páginas ilegíveis, trechos omitidos, método) declaradas.

## Referências

- `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` — fluxo de imagem/documento ponta a ponta.
- `SPECIALISTS/AI-IMAGE-ANALYSIS.md` — scan/foto cuja análise é visual.
- `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` — documento com dado pessoal.
