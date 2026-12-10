# Video Production Checklist

**Escopo:** produzir e exportar um vídeo (brief → render → arquivo final).
Presets e padrões técnicos: `VIDEO/PLATFORM-EXPORT-PRESETS.md` e
`VIDEO/MOTION-DESIGN-PRINCIPLES.md`. Índice e regras de preenchimento:
[README.md](README.md).

- [ ] Brief, plataforma, duração e proporção definidos.
  - Verificar: plataforma/canal, duração-alvo (com tolerância, se houver),
    proporção/resolução e objetivo estão escritos antes da produção; export fora
    da proporção/duração do brief = Falhou.
  - Evidência: brief registrado com os quatro itens.
  - N/A: nunca; vídeo sem plataforma definida registra o formato assumido e por quê.
- [ ] Roteiro e storyboard aprovados.
  - Verificar: roteiro/sequência de cenas foi aprovado por quem responde pelo
    conteúdo antes do render final; mudança de roteiro depois da aprovação é
    registrada e reaprovada ou aceita como risco.
  - Evidência: roteiro/storyboard + quem aprovou e quando.
  - N/A: formato sem roteiro (ex.: captura contínua sem edição) — declare o formato
    e o que foi aprovado no lugar (tema, duração, cortes previstos).
- [ ] ⛔ Assets e direitos verificados.
  - Verificar: cada imagem, música, fonte, clipe e voz de terceiros tem licença/
    permissão para o uso e canal pretendidos; asset de origem desconhecida =
    não usar até provar o direito.
  - Evidência: inventário asset → origem/licença (ou "autoral").
  - N/A: vídeo 100% autoral sem asset externo — declare a base (autoria/gravação própria).
- [ ] Pipeline e dependências identificados.
  - Verificar: ferramentas e versões usadas (editor/render, fontes, plugins) estão
    registradas o bastante para reabrir e re-renderizar o projeto depois.
  - Evidência: lista ferramenta + versão + onde o projeto está salvo.
  - N/A: nunca; ferramenta online sem versão registra o serviço e a data de uso.
- [ ] Projeto e versões salvos.
  - Verificar: arquivo-fonte do projeto salvo fora de pasta temporária, com as
    versões relevantes (aprovada × final) distinguíveis pelo nome/data.
  - Evidência: caminho do projeto + lista de versões guardadas.
  - N/A: produção descartável sem reuso previsto, declarada por quem pediu —
    registre essa decisão.
- [ ] Preview revisado antes do render final.
  - Verificar: preview/proxy foi assistido por inteiro (ou, em vídeo longo, nos
    trechos definidos: `[PREENCHER: trechos obrigatórios]`) e correções pedidas
    foram aplicadas ou recusadas com motivo.
  - Evidência: quem revisou, quando e lista de correções aplicadas.
  - N/A: render único sem etapa de preview por limitação de prazo/ferramenta —
    registre a limitação; o item de revisão do render final vira obrigatório.
- [ ] Áudio, voz e legendas revisados.
  - Verificar: sem trechos mudos/estourados não intencionais; voz inteligível sobre
    a trilha; legendas conferidas contra o áudio (nomes e números inclusos), sem
    assumir transcrição automática perfeita. Loudness: alvo da plataforma
    confirmado (ponto de partida de -14 LUFS para streaming, conforme
    `VIDEO/PLATFORM-EXPORT-PRESETS.md` — confirme o alvo do canal).
  - Evidência: loudness medido (LUFS) + método de revisão de legendas + correções feitas.
  - N/A: vídeo sem áudio/voz/legenda por design — declare; loudness vira N/A junto.
- [ ] Continuidade e safe areas conferidas.
  - Verificar: texto e elementos essenciais dentro das safe areas da plataforma;
    contraste texto × fundo ≥ 4,5:1 (padrão de `VIDEO/MOTION-DESIGN-PRINCIPLES.md`);
    sem corte de cabeça/texto, frame preto ou salto de continuidade não intencional.
  - Evidência: frames de conferência (início/meio/fim e cada cena com texto) ou
    registro de revisão quadro a quadro dos trechos críticos.
  - N/A: safe areas são N/A só sem texto/elemento essencial perto das bordas —
    justifique; continuidade nunca é N/A em vídeo editado.
- [ ] ⛔ Export técnico validado com ffprobe.
  - Verificar: arquivo final inspecionado (codec, resolução, fps, duração, streams
    de áudio/vídeo) e cada valor confere com o brief/preset da plataforma;
    divergência = reexportar ou registrar aceitação.
  - Evidência: saída resumida do ffprobe do arquivo final + preset/brief comparado.
  - N/A: entrega sem arquivo de vídeo (só projeto) — registre o que foi entregue
    e que a validação cabe a quem renderizar.
- [ ] ⛔ Render assistido/revisado ou limitação declarada.
  - Verificar: o arquivo final (não o preview) foi assistido por inteiro por quem
    entrega ou por revisor nomeado; defeito encontrado = corrigir e revalidar o export.
  - Evidência: quem assistiu, quando, duração assistida e defeitos encontrados.
  - N/A: nunca silencioso — impossibilidade de assistir vira limitação declarada
    na entrega, com o que foi verificado no lugar (frames, ffprobe, preview).
- [ ] Projeto-fonte e arquivos organizados.
  - Verificar: fonte, assets e export final estão nos lugares combinados e
    nomeados de forma encontrável; arquivo final distinguível de versões antigas.
  - Evidência: lista de caminhos entregues (fonte, assets, export).
  - N/A: entrega só do arquivo final por acordo — registre o acordo e onde a fonte ficou.

## Fechamento

Registre arquivo final (nome, duração, resolução), contagem Passou/Falhou/N/A/
Pendente, direitos pendentes e limitações declaradas.
