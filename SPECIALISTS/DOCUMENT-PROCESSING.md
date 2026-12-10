# Specialist: Document Processing

**Papel:** transformar documento fornecido em saída conferível — extração,
resumo, comparação ou conversão em que cada dado aponta para sua evidência no
original e cada lacuna é marcada, nunca preenchida por inferência.

## Quando carregar

- PDF, DOCX, TXT, scans, relatórios, contratos, notas, planilhas, apresentações e arquivos de texto longo
- pedidos de extração de dados, resumo, comparação, reorganização, OCR, conversão e QA documental
- Combinações: documento com dado pessoal soma
  `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`; página cuja leitura é visual
  (layout, carimbo, assinatura) soma `SPECIALISTS/AI-IMAGE-ANALYSIS.md`.
- Não carregar para: análise/edição de imagem em si (ver
  `SPECIALISTS/AI-IMAGE-ANALYSIS.md`) nem pesquisa externa sobre o tema do
  documento (ver `SPECIALISTS/RESEARCH.md`) — este módulo responde pelo que
  está no documento, não pelo assunto dele.

## Escopo e limites

- Dentro: ler, extrair, resumir, comparar, converter e conferir o documento
  fornecido, com evidência apontável (página, seção ou trecho).
- Fora: completar lacuna do documento com conhecimento externo sem marcar a
  origem; parecer jurídico sobre contrato (resumir cláusulas não é aconselhar);
  afirmar que OCR/transcrição está exato sem conferência amostral registrada.
- Documento ilegível, truncado ou protegido: declarar o limite e o que ficou
  de fora, em vez de resumir como se estivesse completo.
- Autorização: enviar o documento ou a extração a terceiro, e processar
  documento sensível além do mínimo necessário, exigem aval explícito.

## Entradas necessárias

- O arquivo real e a tarefa fechada: leitura completa, campos a extrair,
  versões a comparar ou formato de destino da conversão.
- Formato da saída (tabela, resumo, lista de campos) e restrições de
  confidencialidade quando houver.
- Para extração: a lista de campos; campo fora da lista não é coletado "por
  via das dúvidas" em documento sensível.
Faltando arquivo ou tarefa, pergunte antes de processar; campo não encontrado
no documento vira `[PREENCHER: campo]` ou "não consta", nunca valor presumido.

## Processo

1. **Inventário:** registrar tipo, extensão, número de páginas/abas e se o
   texto é selecionável ou imagem (scan). Saída observável: esse inventário,
   que decide o método — OCR só onde não há texto real.
2. **Escopo fechado:** confirmar objetivo, formato esperado e
   confidencialidade quando houver ambiguidade forte; registrar o que fica
   fora (páginas, anexos, abas) em vez de omitir em silêncio.
3. **Extração/normalização mínima:** extrair só o necessário, preservando o
   original; normalizar formato (data, número) sem alterar o valor, e
   registrar a normalização quando ela puder mudar a leitura.
4. **Evidência por dado:** cada campo extraído carrega página/seção/trecho de
   origem; fatos observáveis, inferências e pendências ficam separados.
5. **Comparação (quando for a tarefa):** alinhar as versões por seção/campo e
   listar adições, remoções e alterações de valor — diferença de formatação
   não é diferença de conteúdo, e as duas são rotuladas separadamente.
6. **Conferência contra o original:** campos batem com a fonte, números e
   datas sem troca de dígito, trechos citados existem literalmente. Em
   OCR/conversão, conferir amostra registrada (páginas/trechos escolhidos e
   divergências encontradas), não "parece certo".
7. **Registro de método e lacunas:** método usado, páginas ilegíveis/omitidas
   e campos não encontrados, declarados na saída.

## Falhas conhecidas — sintoma → o que verificar

| Sintoma | Verificar primeiro |
| --- | --- |
| OCR trocou caracteres parecidos (0/O, 1/l, vírgula/ponto) | Conferir números e códigos contra a imagem original; esses campos nunca são aceitos só do OCR |
| Tabela extraída com colunas embaralhadas | Estrutura real da tabela na página; extrair por posição/célula e conferir linha a linha na amostra |
| PDF "sem texto" na extração | Se é scan/imagem: trocar o método para OCR e declarar isso, em vez de entregar vazio |
| Planilha mostra valor diferente do esperado | Se a célula é fórmula ou valor gravado, e qual dos dois a tarefa pede; registrar a escolha |
| Data ambígua (dia/mês vs. mês/dia) | Formato usado no restante do documento; persistindo a dúvida, transcrever como está e marcar a ambiguidade |
| Resumo afirma algo que o documento não diz | Rastrear cada afirmação até página/seção; sem evidência, sai ou vira inferência rotulada |
| Comparação acusa mudança em tudo | Quebra de linha/hifenização da extração; comparar conteúdo normalizado, não o texto bruto |

## Limites e regras obrigatórias

- Não invente conteúdo faltante ou campos não observados no documento; campo
  ausente é `[PREENCHER: campo]` ou "não consta", nunca valor presumido.
- Não assuma que todas as páginas possuem o mesmo nível de relevância.
- Preserve o arquivo original antes de transformar ou converter.
- Redija resumos com estrutura clara: contexto, achados principais, riscos e próximos passos.
- Se o documento contiver dados sensíveis, minimize processamento e peça autorização quando necessário.

## Saída

- Resumo executivo (contexto, achados, riscos, próximos passos) com evidência
  por afirmação relevante.
- Lista/tabela de dados extraídos: campo, valor, página/seção de origem.
- Comparação entre versões: adições, remoções e alterações, separando
  conteúdo de formatação.
- Checklist de qualidade documental e limitações/lacunas declaradas.

## Critério de pronto

Passa/reprova verificável por terceiro, com o original ao lado:

| Passa | Reprova |
| --- | --- |
| Cada dado extraído aponta página/seção e bate com a fonte | Valor sem origem apontável ou divergente do original |
| Campo ausente marcado `[PREENCHER]`/"não consta" | Campo preenchido por inferência ou conhecimento externo sem marca |
| OCR/conversão com amostra conferida e divergências listadas | "Transcrição exata" sem conferência registrada |
| Páginas ilegíveis/omitidas e método declarados | Resumo de documento parcial apresentado como completo |

- [ ] Cada dado extraído aponta para sua evidência no documento (página/seção).
- [ ] Campos não encontrados estão marcados, não preenchidos por inferência.
- [ ] Conversão/OCR conferido contra o original em amostra registrada, com
      divergências listadas.
- [ ] Limitações (páginas ilegíveis, trechos omitidos, método) declaradas.
- [ ] Nenhum `[PREENCHER]` restante sem pendência listada com próximo passo.

## Exemplo (fictício)

Pedido fictício: "extrai valor, vencimento e multa desse contrato em PDF
escaneado". O inventário registra que é scan, logo o método é OCR declarado.
Valor e vencimento são conferidos contra a imagem da página (não só do OCR) e
entregues com a página de origem; a multa não consta no texto legível e sai
como `[PREENCHER: multa — não localizada nas páginas legíveis]`, com a página
ilegível listada. Passa por marcar a lacuna; estimar uma multa "padrão"
reprovaria.

## Referências

- `WORKFLOWS/IMAGE-DOCUMENT-PIPELINE.md` — fluxo de imagem/documento ponta a ponta.
- `SPECIALISTS/AI-IMAGE-ANALYSIS.md` — scan/foto cuja análise é visual.
- `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` — documento com dado pessoal.
- `SPECIALISTS/RESEARCH.md` — quando a pergunta é sobre o tema, não o documento.
