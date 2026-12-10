# Video Quality Assurance

QA mensurável: cada critério tem **limiar, método de medição e evidência**. "Parece bom" não aprova. Os limiares são orçamentos de partida deste módulo — se o brief ou a plataforma de destino definir outro valor, registre o valor adotado e meça contra ele. Complementa `VIDEO/PLATFORM-EXPORT-PRESETS.md` (orçamentos de exportação), `VIDEO/AUDIO-AND-CAPTIONS.md` (loudness e legendas) e `VIDEO/MOTION-DESIGN-PRINCIPLES.md` (linguagem visual).

## Entradas e saída

| Item | Conteúdo |
| --- | --- |
| Entradas | Arquivo final exportado (não a timeline); brief com plataforma, duração, proporção e FPS alvo; legendas laterais; registro de licenças/consentimentos |
| Saída | Relatório passa/reprova por critério, com valor medido e evidência (saída de `ffprobe`, quadro exportado, timestamp do defeito) |
| Regra | Critério bloqueante reprovado = não entrega, mesmo que todo o resto passe |

Se não for possível assistir ao vídeo no ambiente, declare que houve apenas validação técnica do arquivo, não revisão visual completa — e marque os critérios visuais como **não verificados**, nunca como aprovados.

## Severidade

| Severidade | Significado | Exemplos |
| --- | --- | --- |
| Bloqueante | Impede a entrega | Arquivo não abre; palavra cortada; texto essencial fora da safe area ou ilegível; clipping; licença/consentimento ausente; duração/proporção errada |
| Maior | Corrigir antes de publicar, salvo aceite registrado | Loudness fora da faixa; legenda rápida demais; frame preto/congelamento involuntário; sincronismo fora da tolerância |
| Menor | Registrar e corrigir se houver rodada | Desvio pequeno de bitrate/tamanho; respiro de cena longo; inconsistência leve de cor |

## Critérios mensuráveis

### 1. Arquivo e formato

| Critério | Passa se | Método |
| --- | --- | --- |
| Duração | Dentro de ±0,5 s do brief (ou ±2 frames em loop) | `ffprobe` (format duration) |
| Resolução/proporção | Exatamente a do preset (ex.: 1080x1920 em 9:16) | `ffprobe` (width/height) |
| FPS | Igual ao declarado (ex.: 30), constante | `r_frame_rate` = `avg_frame_rate`; divergência indica FPS variável — reprova para entrega social, salvo justificativa |
| Codec/pixel format | Conforme preset (ex.: H.264 `yuv420p`) | `ffprobe` (codec_name/pix_fmt) |
| Bitrate/tamanho | Dentro do orçamento de `VIDEO/PLATFORM-EXPORT-PRESETS.md` | `ffprobe` (bit_rate) e tamanho do arquivo |
| Áudio presente | Faixa de áudio existe quando o brief pede som, 48 kHz | `ffprobe` (streams) |

```bash
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,pix_fmt,sample_rate -show_entries format=duration,size,bit_rate -of default=nw=1 saida.mp4
```

### 2. Safe areas (zonas seguras)

Plataformas sobrepõem interface (botões, legenda automática, nome do perfil) às bordas, e essas zonas mudam: os valores abaixo são uma **zona de partida conservadora**, a confirmar na documentação atual da plataforma. Texto, rosto, logo e CTA essenciais fora dela = bloqueante.

| Formato | Margem lateral | Topo livre de essencial | Base livre de essencial | Área útil resultante |
| --- | --- | --- | --- | --- |
| 9:16 — 1080x1920 | 54 px de cada lado (5%); 120 px à direita onde há coluna de botões | 140 px | 360 px | x: 54–960, y: 140–1560 |
| 16:9 — 1920x1080 | 96 px de cada lado (5%) | 54 px (5%) | 108 px (10%, barra de progresso/legenda) | x: 96–1824, y: 54–972 |
| 1:1 — 1080x1080 | 54 px de cada lado (5%) | 54 px | 108 px | x: 54–1026, y: 54–972 |
| 4:5 — 1080x1350 | 54 px de cada lado (5%) | 68 px (5%) | 135 px (10%) | x: 54–1026, y: 68–1215 |

Método: exportar quadros-chave (primeiro, meio, último e cada cena com texto) e conferir visualmente contra a tabela; em republicação, testar também o recorte 1:1 e 4:5. Legenda queimada fica dentro da área útil, acima da faixa inferior.

### 3. Legibilidade de texto

| Critério | Passa se |
| --- | --- |
| Tamanho em 1080 de largura | Título ≥ 72 px; corpo e legenda queimada ≥ 48 px (equivale a 16 px com o quadro reduzido a 360 px de largura) |
| Contraste texto/fundo | ≥ 4,5:1, inclusive sobre imagem variável (usar sombra, faixa ou escurecimento) |
| Linhas | Título ≤ 3 linhas; legenda ≤ 2 linhas de ~40 caracteres |
| Tempo de leitura | Texto em tela ≥ palavras ÷ 3 palavras/s (ponto de partida de `VIDEO/MOTION-DESIGN-PRINCIPLES.md`); legenda ≤ ~20 CPS (ver `VIDEO/AUDIO-AND-CAPTIONS.md`) |
| Ortografia | Zero erro em nome, número, preço e CTA; revisão contra o roteiro aprovado |
| Movimento | Texto para de se mover antes de precisar ser lido; entrada de 6 a 15 frames a 30 FPS como referência |

### 4. Áudio

| Critério | Passa se | Método |
| --- | --- | --- |
| Loudness integrado | −14 LUFS ±1 LU (ou alvo do destino registrado) | Medição `loudnorm`/`ebur128` no arquivo final |
| True peak | ≤ −1,5 dBTP; reprova acima de −1,0 dBTP | Idem |
| Clipping/palavra cortada | Zero ocorrência | Ouvir início/fim de cada fala; inspeção de forma de onda |
| Silêncio involuntário | Nenhum trecho > 1,0 s abaixo de −50 dB no meio da fala | `silencedetect` + conferência nos timestamps |
| Música sob a voz | 12 a 20 dB abaixo da fala; nenhuma palavra mascarada | Ouvir em alto-falante de celular |
| Sincronismo | Áudio/imagem dentro de ±0,1 s (3 frames a 30 FPS); legenda dentro de ±0,25 s do início da fala | Conferir no início, meio e fim |

```bash
# Medir loudness e pico (não altera o arquivo; confirme flags na versão instalada)
ffmpeg -i saida.mp4 -vn -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -

# Localizar silêncios longos para conferência manual
ffmpeg -i saida.mp4 -vn -af silencedetect=noise=-50dB:d=1.0 -f null -
```

### 5. Imagem e montagem

| Critério | Passa se | Método |
| --- | --- | --- |
| Frame preto involuntário | Nenhum trecho preto > 0,5 s fora de transição intencional | `blackdetect` + conferência |
| Congelamento involuntário | Nenhum trecho congelado > 1,0 s fora de pausa intencional | `freezedetect` + conferência |
| Gancho (formato curto) | Resultado/pergunta/promessa visível nos primeiros 1 a 3 s | Assistir aos primeiros segundos sem som |
| Continuidade | Personagem, objeto, cenário e luz consistentes entre cenas | Quadros-chave por cena, lado a lado |
| Flashes | Nada pisca mais de 3 vezes por segundo (WCAG 2.3.1) | Revisão visual das transições/efeitos |
| Informação só por cor/som | Nenhuma informação essencial depende só de cor ou só de áudio | Assistir sem som e ouvir sem imagem |

```bash
ffmpeg -i saida.mp4 -vf "blackdetect=d=0.5:pix_th=0.10" -an -f null -
ffmpeg -i saida.mp4 -vf "freezedetect=n=-60dB:d=1.0" -an -f null -
```

Detecção automática aponta candidatos, não vereditos: cada ocorrência é conferida no timestamp antes de reprovar (fade para preto intencional e cena estática de texto são legítimos).

### 6. Legendas e acessibilidade

- [ ] Arquivo lateral `.srt`/`.vtt` entregue quando há fala; blocos dentro dos limites de `VIDEO/AUDIO-AND-CAPTIONS.md` (≤ 2 linhas, ~40 caracteres/linha, ≤ ~20 CPS, 1,0–7,0 s).
- [ ] Transcrição revisada contra a fala: nomes, números e negações corretos (ASR sem revisão = maior).
- [ ] Legenda queimada, se houver, dentro da safe area e com contraste ≥ 4,5:1.
- [ ] Vídeo para web: poster, `prefers-reduced-motion` e controle de pausa conforme `VIDEO/PLATFORM-EXPORT-PRESETS.md`.

### 7. Direitos e integridade

- [ ] Música, imagens, fontes, footage, voz e marca com licença/consentimento registrados — ausência é bloqueante, não pendência cosmética.
- [ ] Nenhum depoimento, número, preço ou cliente inventado em roteiro/arte; dado sem fonte vira `[PREENCHER: fonte do dado]`.
- [ ] Conteúdo gerado por IA rotulado conforme a regra atual da plataforma de destino.

## Amostragem mínima de revisão

1. Assistir/ouvir o arquivo final do início ao fim, no formato de destino, uma vez com som e uma vez sem som.
2. Exportar e conferir quadros: primeiro, último, meio e um por cena com texto/rosto/CTA.
3. Conferir sincronismo e legenda em três pontos (início, meio, fim) — deriva de sincronismo aparece no fim, não no começo.
4. Ouvir um trecho em alto-falante de celular (é onde a maioria assiste) e ler o texto com o quadro reduzido a ~360 px de largura.

## Modelo de relatório

```text
Arquivo: [PREENCHER: nome] | Plataforma/formato: [PREENCHER] | Duração alvo/medida: [PREENCHER]/[PREENCHER]
Formato (resolução/FPS/codec/bitrate): medido [PREENCHER] — PASSA/REPROVA
Safe areas e legibilidade: [PREENCHER: evidência/quadros] — PASSA/REPROVA
Áudio (LUFS/true peak/silêncios): [PREENCHER: valores] — PASSA/REPROVA
Imagem (pretos/congelamentos/continuidade): [PREENCHER] — PASSA/REPROVA
Legendas (CPS/sincronismo/revisão): [PREENCHER] — PASSA/REPROVA
Direitos (licenças/consentimentos): [PREENCHER] — PASSA/REPROVA
Não verificado: [PREENCHER: o que não pôde ser assistido/ouvido e por quê]
Veredito: APROVADO / APROVADO COM RESSALVAS (menores listados) / REPROVADO (bloqueantes listados)
```

## Checklist final passa/reprova

- [ ] Formato medido com `ffprobe` igual ao preset (duração ±0,5 s, FPS constante, codec/`pix_fmt`, bitrate no orçamento).
- [ ] Texto/rosto/CTA dentro da safe area; título ≥ 72 px e corpo/legenda ≥ 48 px em 1080 de largura; contraste ≥ 4,5:1.
- [ ] Loudness −14 ±1 LUFS (ou alvo registrado), true peak ≤ −1,5 dBTP, zero clipping/palavra cortada.
- [ ] Sem frame preto > 0,5 s nem congelamento > 1,0 s involuntários; gancho em 1–3 s no formato curto.
- [ ] Legendas revisadas, ≤ ~20 CPS, sincronismo ±0,25 s, arquivo lateral entregue.
- [ ] Licenças/consentimentos registrados; nenhum dado inventado; rotulagem de IA conforme a plataforma.
- [ ] Relatório preenchido com valores medidos e itens não verificados declarados.
- [ ] Projeto editável e assets organizados e entregues junto do arquivo final.
