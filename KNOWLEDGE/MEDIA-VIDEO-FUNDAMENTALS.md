# Mídia e vídeo — fundamentos de formato e qualidade

Conceitos para exportar vídeo/imagem leve sem destruir qualidade. Produção
passo a passo, presets por plataforma e QA são dos módulos de vídeo —
não duplicar aqui: `VIDEO/README.md` (índice), `VIDEO/PLATFORM-EXPORT-PRESETS.md`,
`VIDEO/VIDEO-QA.md`, `VIDEO/FFMPEG-COOKBOOK.md`.

**Quando carregar:** arquivo pesado demais, vídeo borrado/pixelado após
exportar ou postar, áudio baixo/estourado, legenda, escolher resolução/fps.

## Conceitos que mudam decisão

- **Container × codec** — MP4/MOV/WebM é a caixa; H.264/H.265/AV1/VP9 é a
  compressão dentro dela. Quando importa: "não abre no aparelho" costuma
  ser codec incompatível, não extensão errada. H.264 em MP4 é o denominador
  comum de compatibilidade; codecs mais novos comprimem mais e exigem
  conferir suporte do destino.
- **Bitrate manda no peso** — tamanho ≈ bitrate × duração. Quando importa:
  reduzir peso é reduzir bitrate (ou duração/resolução/fps), não "exportar
  de novo torcendo". Bitrate de partida para H.264: 1080p ≈ 8–16 Mb/s,
  720p ≈ 5–8 Mb/s, vertical 1080×1920 na mesma faixa do 1080p — ajustar
  pelo conteúdo (movimento e detalhe pedem mais) e pelo limite da
  plataforma de destino.
- **Resolução × nitidez percebida** — subir resolução sem bitrate espalha
  os mesmos bits por mais pixels e pode piorar. Quando importa: exportar na
  resolução de exibição real; ampliar (upscale) não cria detalhe.
- **FPS** — 24/25/30 para conteúdo comum; 60 só quando o movimento pede
  (jogo, câmera rápida) e dobra o custo de bits/quadros. Quando importa:
  converter fps sem critério gera quadro duplicado/pulado perceptível.
- **Áudio** — loudness percebido se mede em LUFS integrado; plataformas de
  streaming normalizam em torno de −14 LUFS (conferir o destino atual, o
  valor muda). Quando importa: vídeo "baixo" ao lado dos outros ou
  estourando (clipping) — medir, não confiar no ouvido com volume do
  aparelho em qualquer nível. Pico verdadeiro abaixo de 0 dBTP, com margem.
- **Legenda** — arquivo de legenda (SRT/WebVTT) é texto buscável/editável;
  legenda queimada na imagem é permanente e legível em qualquer player.
  Quando importa: acessibilidade e reutilização pedem arquivo; rede social
  com reprodução muda costuma pedir queimada ou faixa enviada à plataforma.
  Contraste e área segura decidem se dá para ler no celular.
- **Imagem** — foto: JPEG/WebP/AVIF com qualidade ~75–85 costuma ser
  indistinguível e muito menor; gráfico/logo com transparência: PNG/WebP.
  Quando importa: PNG de foto é o clássico arquivo 10× maior sem ganho.

## Erros comuns

- Reexportar vídeo já comprimido várias vezes (geração sobre geração):
  cada passe perde qualidade; editar a partir do original.
- Exportar 4K para plataforma que exibe 1080p e recomprime: peso e tempo
  sem ganho, às vezes com pior resultado.
- Áudio gravado estourado "consertado" baixando volume: clipping não volta.
- Texto/legenda colado na borda, cortado pela interface da plataforma
  (área segura ignorada).
- Julgar qualidade só no monitor grande: o destino é celular, com brilho e
  tamanho reais.

## Como verificar

- Conferir o arquivo final, não o projeto: duração, resolução, fps, codec e
  bitrate reais (ffprobe ou propriedades do player) contra o preset do
  destino em `VIDEO/PLATFORM-EXPORT-PRESETS.md`.
- Assistir ao exportado inteiro em tamanho de celular, com som em fone e no
  alto-falante; pausar em quadro de movimento para ver pixelação.
- Loudness medido (LUFS integrado e pico) registrado; legenda conferida
  contra o áudio, não só gerada.
- Peso final comparado ao limite do destino antes de enviar.

## Referências internas

- Produção, presets e QA: `VIDEO/README.md`, `VIDEO/PLATFORM-EXPORT-PRESETS.md`,
  `VIDEO/VIDEO-QA.md`, `VIDEO/AUDIO-AND-CAPTIONS.md`.
- Vídeo programático: `VIDEO/REMOTION-PLAYBOOK.md`.
- Imagem em site: `KNOWLEDGE/WEB-FUNDAMENTALS.md`.
