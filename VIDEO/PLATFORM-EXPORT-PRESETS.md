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

## Orçamento numérico por formato (bitrate e tamanho)

CRF controla qualidade, não tamanho: sem teto, um vídeo com muito movimento pode estourar o limite da plataforma. Use a tabela como **orçamento de partida** (bitrate total de vídeo, H.264) e confirme o limite atual da plataforma antes de entregar: `[PREENCHER: limite de tamanho/duração da plataforma]`.

| Formato | Resolução/FPS | Bitrate de vídeo de partida | Áudio AAC | Tamanho estimado do exemplo |
| --- | --- | --- | --- | --- |
| Vertical 9:16 | 1080x1920, 30 FPS | 8 a 12 Mbps | 160 kbps | 30 s a 10 Mbps ≈ 38 MB |
| Vertical 9:16 | 1080x1920, 60 FPS | 12 a 16 Mbps | 160 kbps | 30 s a 14 Mbps ≈ 53 MB |
| Horizontal 16:9 | 1280x720, 30 FPS | 5 Mbps | 128 kbps | 60 s ≈ 38 MB |
| Horizontal 16:9 | 1920x1080, 30 FPS | 8 a 12 Mbps | 192 kbps | 60 s a 12 Mbps ≈ 91 MB |
| Horizontal 16:9 | 1920x1080, 60 FPS | 12 a 16 Mbps | 192 kbps | 60 s a 16 Mbps ≈ 121 MB |
| Horizontal 16:9 | 3840x2160, 30 FPS | 35 a 45 Mbps | 192 kbps | 60 s a 40 Mbps ≈ 301 MB |
| Quadrado 1:1 | 1080x1080, 30 FPS | 6 a 10 Mbps | 160 kbps | 30 s a 8 Mbps ≈ 31 MB |
| Feed 4:5 | 1080x1350, 30 FPS | 8 a 10 Mbps | 160 kbps | 30 s a 10 Mbps ≈ 38 MB |
| Web hero em loop (sem áudio) | 1280x720, 24–30 FPS | 1,5 a 3 Mbps | — | Loop de 10 s a 2,5 Mbps ≈ 3,1 MB |

Conta do tamanho (vale para qualquer linha):

```text
tamanho (MB) ≈ (bitrate de vídeo + bitrate de áudio, em Mbps) × duração (s) ÷ 8
exemplo vertical: (10 + 0,16) × 30 ÷ 8 ≈ 38,1 MB
```

Tamanho por duração no vertical curto (vídeo + AAC 160 kbps, pela fórmula acima) — feche o teto de MB no brief antes de produzir e meça contra ele em `VIDEO/VIDEO-QA.md` §1.1:

| Duração | A 8 Mbps | A 10 Mbps | A 12 Mbps |
| --- | --- | --- | --- |
| 15 s | ≈ 15,3 MB | ≈ 19,1 MB | ≈ 22,8 MB |
| 30 s | ≈ 30,6 MB | ≈ 38,1 MB | ≈ 45,6 MB |
| 60 s | ≈ 61,2 MB | ≈ 76,2 MB | ≈ 91,2 MB |

Regras de uso do orçamento:

- **Master sem teto de tamanho** (CRF baixo ou ProRes); teto de bitrate só nas cópias de plataforma.
- Para impor teto mantendo qualidade adaptativa, combine CRF com `-maxrate` e `-bufsize` (ponto de partida: `bufsize` = 2x o `maxrate`) e keyframe a cada 2 s (`-g` = 2 × FPS; ex.: `-g 60` a 30 FPS) quando a plataforma pedir GOP regular.
- Vídeo parado (texto, tela) comprime muito abaixo do orçamento — normal. Vídeo com grão, confete ou câmera tremida estoura: se o arquivo passar do orçamento, baixe resolução/FPS antes de esmagar o bitrate até virar bloco.
- H.265/VP9/AV1 costumam atingir qualidade parecida com bitrate menor que H.264, mas compatibilidade e tempo de encode variam: só troque com suporte confirmado no destino.
- Conferir o resultado medido (bitrate e tamanho reais) contra o orçamento em `VIDEO/VIDEO-QA.md`; estimativa não é evidência.

Exemplo com teto (vertical 30 s, orçamento de 10 Mbps):

```bash
ffmpeg -i master.mov -c:v libx264 -preset slow -crf 19 -maxrate 10M -bufsize 20M -g 60 \
  -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -movflags +faststart vertical.mp4
```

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
