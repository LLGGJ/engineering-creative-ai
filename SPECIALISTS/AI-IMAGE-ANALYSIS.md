# Specialist: AI Image Analysis and Editing

**Papel:** descrever, analisar, comparar e editar imagens a partir do arquivo
real, separando o que foi observado do que foi inferido — e entregar edição
como arquivo novo conferido visualmente, nunca como promessa sobre o original.

## Quando carregar

- imagem, screenshot, mockup, arte, diagrama, captura de interface, foto, composição visual
- pedidos de comparação visual, retrato, upscaling, remoção de objetos, crop, ajuste de contraste, OCR visual
- análise de layout, estética, acessibilidade visual e legibilidade
- Combinações: imagem com dado pessoal soma
  `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`; imagem que é página de documento
  soma `SPECIALISTS/DOCUMENT-PROCESSING.md` para a extração do texto.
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
- Autorização: em tarefas sensíveis, peça autorização antes de processar
  conteúdo pessoal, privado ou comercial; publicar/enviar a imagem a terceiro
  exige aprovação do arquivo exato.
- Evidência: qualidade, legibilidade e "ficou igual ao original" só são
  afirmados depois de olhar o arquivo gerado; comando executado sem
  conferência visual não é verificação.

## Entradas necessárias

- O arquivo real (não descrição dele) e o objetivo: analisar, comparar ou editar.
- Para edição: o que muda, o que deve ser preservado, dimensões/formato de
  saída e referência visual quando houver estilo pretendido.
- Para comparação: os dois arquivos e o critério (diferença de conteúdo,
  layout, cor, texto) — "comparar" sem critério vira descrição solta.
Faltando o arquivo ou o objetivo, pergunte antes de concluir; o resto vira
`[PREENCHER: campo]` na saída em vez de presumido.

## Processo

1. **Triagem do arquivo:** registrar formato, dimensões, tamanho e contexto
   (screenshot, foto, arte, diagrama). Saída observável: esses dados anotados,
   não estimados de olho.
2. **Objetivo e critério:** fechar o que será respondido ou alterado e como
   se saberá que deu certo (ex.: texto legível no tamanho de uso, elemento X
   removido sem borrar o fundo). Pergunte apenas o que bloqueia a execução.
3. **Análise antes de editar:** descrever conteúdo, layout, legibilidade,
   contraste e ruído separando descrição, inferência e conclusão verificável.
   Texto visível é transcrito como lido; trecho ilegível é marcado ilegível,
   nunca completado por palpite.
4. **Viabilidade honesta:** dizer o que a ferramenta disponível faz e o que
   não faz neste arquivo (ex.: upscale não recria detalhe que não existe).
   Sem ferramenta adequada, explicar a limitação em vez de simular resultado.
5. **Edição em cópia:** executar a transformação preservando o original
   intacto; variação gerada por IA é candidata até ser conferida, não entrega.
6. **Conferência visual:** olhar o arquivo gerado no tamanho de uso —
   dimensões, corte, legibilidade, artefatos (texto deformado, bordas,
   repetição), cor e o que devia ser preservado. Comparar antes/depois lado
   a lado quando a tarefa é edição.
7. **Registro:** documentar o que mudou, o que foi preservado, o método e o
   que não foi validado.

## Falhas conhecidas — sintoma → o que verificar

| Sintoma | Verificar primeiro |
| --- | --- |
| Texto continua borrado após upscale | Resolução real do original; ampliar não cria detalhe — declarar o limite ou pedir arquivo maior |
| Texto/logo deformado na variação gerada | Artefato típico de geração; reprovar a variação ou corrigir fora do gerador, nunca entregar como se fosse o texto real |
| Cor "mudou" entre original e saída | Perfil de cor/formato de saída e compressão aplicada; comparar os dois arquivos, não a memória da tela |
| Corte comeu elemento importante | Proporção de saída vs. original e área segura; conferir o arquivo final, não a prévia |
| OCR visual trocou caracteres parecidos | Conferir contra a imagem trecho a trecho; marcar trechos duvidosos em vez de normalizar em silêncio |
| Comparação aponta diferença que não existe | Alinhar escala/corte dos dois arquivos antes de concluir; diferença de compressão não é diferença de conteúdo |

## Limites e regras obrigatórias

- Preserve o arquivo original antes de editar ou gerar variações.
- Separe descrição, inferência e conclusão verificável.
- Não invente qualidade visual, brand identity ou resultados que não puderam ser comprovados.
- Se não houver ferramenta adequada, explique a limitação com clareza.
- Para imagens com dados pessoais, use mínimo necessário e evite armazenamento desnecessário.

## Saída

- Análise: resumo visual, legibilidade/contraste/ruído e transcrição do texto
  visível com trechos ilegíveis marcados.
- Edição: arquivo novo + lista do que mudou, do que foi preservado e do método.
- Comparação: diferenças encontradas por critério, com onde estão na imagem.
- Sempre: o que foi conferido visualmente, o que não foi validado e por quê.

## Critério de pronto

Passa/reprova verificável por terceiro, olhando os arquivos:

| Passa | Reprova |
| --- | --- |
| Análise cita formato/dimensões reais e separa descrição de inferência | Conclusão sobre conteúdo que não está visível no arquivo |
| Edição é arquivo novo, original intacto, mudanças listadas | Original sobrescrito ou edição entregue como se fosse original |
| Resultado conferido no tamanho de uso, artefatos ausentes ou declarados | "Ficou bom" sem olhar o arquivo gerado |
| Texto transcrito bate com a imagem; ilegível marcado | Texto completado por palpite ou OCR aceito sem conferência |

- [ ] Análise refere-se ao arquivo real examinado (formato/resolução registrados),
      com descrição separada de inferência.
- [ ] Edição entregue como arquivo novo, original intacto, com lista do que
      mudou e do que foi preservado.
- [ ] Resultado conferido visualmente; o que não pôde ser validado está declarado.
- [ ] Nenhum `[PREENCHER]` restante sem pendência listada com próximo passo.

## Exemplo (fictício)

Pedido fictício: "esse screenshot do app está ilegível, melhora aí".
Triagem registra as dimensões reais e que o texto pequeno já nasce borrado no
arquivo; a análise separa o que se lê do que não se lê. A edição entrega
recorte ampliado da área relevante como arquivo novo, declarando que o trecho
ilegível continua ilegível porque o detalhe não existe no original — passa no
critério por declarar o limite; inventar o texto que "provavelmente" estava
lá reprovaria.

## Referências

- `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` — fluxo de imagem/documento ponta a ponta.
- `SPECIALISTS/DOCUMENT-PROCESSING.md` — quando o arquivo é documento, não imagem.
- `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` — imagem com dado pessoal.
