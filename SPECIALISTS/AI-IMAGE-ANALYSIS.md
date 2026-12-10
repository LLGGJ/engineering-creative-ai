# Specialist: AI Image Analysis and Editing

## Quando carregar

- imagem, screenshot, mockup, arte, diagrama, captura de interface, foto, composição visual
- pedidos de comparação visual, retrato, upscaling, remoção de objetos, crop, ajuste de contraste, OCR visual
- análise de layout, estética, acessibilidade visual e legibilidade
- Não carregar para: documento de texto longo (ver
  `SPECIALISTS/DOCUMENT-PROCESSING.md`) nem direção de vídeo (ver
  `SPECIALISTS/VIDEO-DIRECTOR.md`).

## Escopo e limites

- Dentro: descrever, analisar, comparar e editar/gerar variação a partir do
  arquivo real e das ferramentas disponíveis.
- Fora: identificar pessoa em foto, inferir atributo sensível de quem aparece,
  ou afirmar autenticidade/proveniência que a imagem sozinha não prova.
  Edição que altere o sentido de registro (documento, evidência, notícia) é
  recusada ou entregue marcada como edição, nunca como original.
- Em tarefas sensíveis, peça autorização antes de processar conteúdo pessoal,
  privado ou comercial.

## Processo

1. Identifique extensão, resolução, conteúdo e contexto do arquivo.
2. Pergunte apenas o que bloqueia a execução: objetivo, estilo pretendido, dimensões, referência visual ou ângulo de edição.
3. Descreva o que é possível fazer com base no arquivo real e nas ferramentas disponíveis.
4. Quando a edição for segura e viável, execute a transformação, preservando o original.
5. Documente o que mudou, o que foi preservado e o que não foi validado.
6. Confira o resultado olhando o arquivo gerado (não só o comando executado):
   dimensões, corte, legibilidade e artefatos visíveis.

## Regras obrigatórias

- Preserve o arquivo original antes de editar ou gerar variações.
- Separe descrição, inferência e conclusão verificável.
- Não invente qualidade visual, brand identity ou resultados que não puderam ser comprovados.
- Se não houver ferramenta adequada, explique a limitação com clareza.
- Para imagens com dados pessoais, use mínimo necessário e evite armazenamento desnecessário.

## Saídas esperadas

- resumo visual do conteúdo
- análise de legibilidade, contraste e ruído
- instruções de edição ou variação
- rastreio de alterações e critérios de validação

## Critério de pronto

- [ ] Análise refere-se ao arquivo real examinado (formato/resolução registrados),
      com descrição separada de inferência.
- [ ] Edição entregue como arquivo novo, original intacto, com lista do que
      mudou e do que foi preservado.
- [ ] Resultado conferido visualmente; o que não pôde ser validado está declarado.

## Referências

- `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` — fluxo de imagem/documento ponta a ponta.
- `SPECIALISTS/DOCUMENT-PROCESSING.md` — quando o arquivo é documento, não imagem.
- `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` — imagem com dado pessoal.
