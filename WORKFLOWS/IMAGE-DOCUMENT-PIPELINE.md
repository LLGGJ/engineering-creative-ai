# Workflow — Pipeline de imagem e documentos

> **Quando usar:** analisar, extrair, converter, editar ou resumir imagem,
> PDF ou documento (inclui OCR e comparação entre versões), entregando
> resultado conferível contra o original.
> **Não usar quando:** a tarefa é criar arte/design do zero sem artefato de
> origem, ou auditar site/privacidade (use
> `PRIVACY-AND-COOKIE-AUDIT.md`). Pesquisa em fontes externas segue
> `RESEARCH-AND-SOURCE-VERIFICATION.md`.
> **Módulos relacionados:** `SPECIALISTS/AI-IMAGE-ANALYSIS.md`,
> `SPECIALISTS/DOCUMENT-PROCESSING.md`.

Nunca trate análise visual ou documental como garantia sem validação real:
OCR erra, modelo de visão alucina detalhe e documento pode estar adulterado.
Toda afirmação extraída carrega sua origem e seu grau de confiança.

## Inputs

Obrigatórios (sem eles, pare e peça — não presuma):

- Arquivo(s) de origem acessível(is) e legível(is) — nome, formato e, se
  houver mais de um, qual é a referência.
- Objetivo e formato de saída (transcrição, extração estruturada, resumo,
  imagem editada, comparação) e critério de aceitação: o que precisa estar
  certo para a entrega servir.
- Autorização/origem do material quando ele contém dados pessoais,
  documento de terceiro ou conteúdo sigiloso; sem isso, processe só o
  mínimo e sinalize a dúvida.

Opcionais:

- Idioma esperado, campos exatos a extrair, tolerância a erro (ex.: valores
  financeiros exigem conferência dígito a dígito; resumo tolera paráfrase).
- Ferramenta preferida ou proibida; destino da entrega.

## Steps

1. Classificar a tarefa (imagem, documento, OCR, comparação, edição) e
   confirmar objetivo, saída e critério de aceitação dos inputs.
   - Evidência: registro curto da classificação e do critério adotado.
2. Verificar ferramentas, permissões e carregamento real do arquivo:
   abrir/renderizar o artefato e confirmar páginas, dimensões ou duração
   observados — arquivo que não abre é bloqueio, não "provavelmente ok".
   - Evidência: metadados observados (formato, páginas/dimensões, tamanho)
     e ferramenta/versão usada, quando aplicável.
3. Preservar a cópia original intacta antes de qualquer transformação;
   trabalhar sempre sobre cópia ou arquivo novo com nome distinto.
   - Evidência: caminho da cópia preservada; original sem alteração
     (hash antes/depois quando a integridade importar).
4. Executar a análise/extração/edição com o mínimo necessário: só as
   páginas/regiões/campos pedidos; dado pessoal fora do objetivo não é
   transcrito nem repetido na entrega.
   - Evidência: saída gerada + registro do que foi processado e do que foi
     deliberadamente ignorado.
5. Validar contra o original com critérios objetivos: legibilidade,
   completude (nada cortado/omitido sem aviso), aderência ao solicitado,
   valores/nomes/datas conferidos caractere a caractere quando críticos.
   Trecho ilegível ou ambíguo vira `[PREENCHER: trecho ilegível]` ou
   marcação explícita — nunca chute apresentado como leitura.
   - Evidência: conferência registrada (o que foi comparado, divergências
     encontradas e como foram resolvidas).
6. Documentar limitações, lacunas e riscos de interpretação: qualidade da
   origem, trechos incertos, o que a ferramenta não garante.
   - Evidência: seção de limitações na entrega, mesmo que seja "nenhuma
     limitação observada" com a base dessa afirmação.
7. Entregar resultado, evidência e próximos passos; se a entrega alimenta
   decisão jurídica/financeira/médica, recomendar conferência humana do
   original antes do uso.

## Deliverables (outputs)

- Artefato de saída no formato combinado (texto/arquivo estruturado/imagem
  editada), nomeado de forma que não se confunda com o original.
- Registro de processamento: origem, ferramenta, o que foi feito, o que
  foi ignorado e por quê.
- Lista de incertezas: trechos ilegíveis/ambíguos como `[PREENCHER]` ou
  marcados com confiança baixa, e limitações do método.

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| Original preservado | Original idêntico ao recebido | Hash ou comparação de tamanho/data antes e depois | Restaurar da cópia e registrar o incidente |
| Completude | 0 páginas/regiões pedidas omitidas sem aviso | Contagem origem × saída | Processar o que faltou ou declarar a omissão |
| Fidelidade crítica | Valores, nomes, datas e identificadores conferidos 1 a 1 | Comparação direta saída × original | Corrigir; incerteza vira `[PREENCHER]` |
| Nenhuma invenção | 0 conteúdo sem origem no artefato | Reler a saída apontando a origem de cada afirmação | Remover ou marcar como inferência |
| Privacidade | 0 dado pessoal fora do objetivo na entrega | Revisão da saída contra o objetivo | Remover/redigir antes de entregar |

## Critério de parada

- **Sucesso:** saída entregue, validada contra o original e incertezas
  listadas; critério de aceitação `PASS` ou desvio aprovado.
- **Bloqueio:** arquivo ilegível/corrompido, senha/proteção sem autorização
  para contornar, ferramenta indisponível sem alternativa equivalente, ou
  origem/autorização do material duvidosa. Entregar o diagnóstico do
  bloqueio, não uma leitura inventada.
- **Escalada ao usuário:** antes de enviar o material a serviço externo,
  publicar resultado com dado pessoal, ou usar a extração como prova/
  documento oficial.

## Rollback

- O original nunca é alterado (passo 3), portanto rollback é descartar a
  saída/cópia de trabalho e, se necessário, reprocessar do original.
- Se uma edição já foi entregue/publicada com erro: emitir versão corrigida
  identificada como correção, apontando o que mudou — não substituir em
  silêncio quando alguém já pode ter usado a versão anterior.

## Riscos

| Risco | Como é detectado | Mitigação / escalada |
|---|---|---|
| OCR/visão erra ou inventa detalhe | Conferência saída × original do passo 5 | Corrigir; trecho incerto vira `[PREENCHER]` ou confiança baixa declarada |
| Original alterado ou sobrescrito | Hash/comparação antes e depois (passo 3) | Trabalhar só em cópia; restaurar e registrar o incidente se ocorrer |
| Dado pessoal/sigiloso vazado na entrega ou a serviço externo | Revisão da saída contra o objetivo (passo 4) | Processar o mínimo, redigir o excedente e escalar antes de envio externo |
| Documento adulterado tratado como autêntico | Divergência interna ou com a origem declarada | Sinalizar a dúvida; não atestar autenticidade sem validação humana |
| Extração usada como prova/documento oficial sem conferência | Destino declarado nos inputs | Escalar ao usuário e recomendar conferência humana do original |

## Evidência de conclusão

- [ ] Artefato de saída presente, nomeado sem se confundir com o original,
      e original confirmado intacto.
- [ ] Registro de processamento: origem, ferramenta, o que foi feito e o
      que foi deliberadamente ignorado.
- [ ] Conferência contra o original registrada (completude e campos
      críticos 1 a 1), com divergências e resoluções.
- [ ] Incertezas listadas (`[PREENCHER]`/confiança baixa) e limitações do
      método declaradas.
- [ ] Critério de aceitação com status; o não processado declarado, não
      omitido em silêncio.

## Statuses

- `PASS`: evidência observada e requisito atendido.
- `FAIL`: evidência de falha.
- `NEEDS-REVIEW`: depende de decisão humana/jurídica/negocial.
- `NOT-APPLICABLE`: justificativa documentada.
- `NOT-TESTED`: não afirmar que passou.
