# Presets de exportação por plataforma

Valores de partida para exportar com FFmpeg. **Plataformas mudam especificações com frequência**: confirme limites de tamanho, duração, bitrate e áreas seguras nas páginas oficiais da plataforma antes de entregar. Veja também `VIDEO/FFMPEG-COOKBOOK.md` e `VIDEO/VIDEO-QA.md`.

## Regra geral
Mantenha um **master** de alta qualidade (por exemplo, ProRes, ou H.264 com CRF baixo) e gere cópias otimizadas por plataforma a partir dele. Nunca recomprima uma cópia já otimizada.

| Uso | Resolução | FPS | Codec de vídeo | Áudio |
| --- | --- | --- | --- | --- |
| Vertical (Reels, Shorts, TikTok) | 1080x1920 | 30 (ou o do original) | H.264, `yuv420p` | AAC 128 a 192 kbps, 48 kHz |
| Horizontal (YouTube, site) | 1920x1080 (ou 3840x2160) | 24, 25 ou 30 | H.264 ou H.265, `yuv420p` | AAC 192 kbps, 48 kHz |
| Quadrado ou feed (1:1, 4:5) | 1080x1080 ou 1080x1350 | 30 | H.264, `yuv420p` | AAC 128 a 192 kbps |
| Web (hero em loop, sem áudio) | 1280x720 ou 1920x1080 | 24 a 30 | H.264 e WebM (VP9 ou AV1) | sem faixa de áudio |

## Comandos de partida

H.264 compatível em quase todo lugar:

```bash
ffmpeg -i master.mov -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart saida.mp4
```

Vertical 9:16 a partir de um horizontal, com enquadramento central (revise o enquadramento manualmente):

```bash
ffmpeg -i master.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" \
  -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart vertical.mp4
```

Normalização de loudness (ponto de partida de -14 LUFS para streaming; confirme o alvo da plataforma):

```bash
ffmpeg -i entrada.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy saida.mp4
```

Vídeo para web sem áudio, leve:

```bash
ffmpeg -i master.mp4 -an -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart hero.mp4
ffmpeg -i master.mp4 -an -c:v libvpx-vp9 -crf 34 -b:v 0 hero.webm
```

Quadro de capa (poster):

```bash
ffmpeg -ss 00:00:01 -i master.mp4 -frames:v 1 poster.jpg
```

Legendas queimadas (requer FFmpeg com libass):

```bash
ffmpeg -i video.mp4 -vf "subtitles=legendas.srt" -c:a copy legendado.mp4
```

## Para vídeo em site
- Respeite `prefers-reduced-motion`: ofereça imagem estática (poster) no lugar do vídeo em loop.
- Autoplay só com `muted`, `playsinline` e sem áudio; ofereça controle de pausa.
- Defina `width`, `height` e `poster` para evitar salto de layout. Carregue abaixo da primeira dobra com `preload="none"` ou `metadata`.
- Hospede no próprio domínio. Embeds de plataformas (YouTube, Vimeo) seguem o padrão de consentimento em `WEB/WEB-BUILD-STANDARDS.md`.
- Entregue legendas (`<track kind="captions">`) quando houver fala.

## Verificação do arquivo final

```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,duration -of default=nw=1 saida.mp4
```

- [ ] Resolução, FPS, codec e `pix_fmt` conforme a tabela.
- [ ] Duração e tamanho dentro dos limites da plataforma.
- [ ] Áudio presente quando esperado, sem corte nem clipping.
- [ ] `faststart` aplicado para reprodução progressiva.
- [ ] Assistido do início ao fim no formato de destino.
