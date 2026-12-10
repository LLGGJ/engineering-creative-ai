# Audio, Voiceover & Captions

Use este módulo para mixagem, narração (gravada ou sintética) e legendas de qualquer pipeline (`VIDEO/FOOTAGE-EDITING.md`, `VIDEO/REMOTION-PLAYBOOK.md`, `VIDEO/BLENDER-3D-PRODUCTION.md`). Os números abaixo são **orçamentos de partida mensuráveis**, não especificações de plataforma: confirme o alvo atual da plataforma de destino antes de entregar (ver `VIDEO/PLATFORM-EXPORT-PRESETS.md`) e valide o resultado com `VIDEO/VIDEO-QA.md`.

## Entradas, saídas e critério de pronto

| Item | Conteúdo |
| --- | --- |
| Entradas | Roteiro final ou transcrição; faixas separadas (voz, música, ambiente, efeitos); plataforma de destino; idioma; direitos de uso de música/voz registrados |
| Saídas | Mix final normalizado; arquivo de legendas lateral (`.srt` e/ou `.vtt`) revisado; versão com legenda queimada, se pedida; registro de licença/consentimento |
| Pronto quando | Loudness e pico dentro da tabela abaixo, voz inteligível sobre a música, legendas dentro dos limites de leitura e sincronizadas, e nenhuma faixa sem direito de uso |

Se faltar destino, idioma ou direito de uso, registre `[PREENCHER: plataforma]`, `[PREENCHER: idioma]` ou `[PREENCHER: licença/consentimento]` em vez de assumir.

## Estrutura de faixas

Planejar voz, música, ambiente e efeitos em faixas separadas, nunca achatados antes da mixagem:

1. **Voz** — faixa principal; tudo o mais se ajusta a ela.
2. **Música** — abaixo da voz (referência de partida: 12 a 20 dB abaixo da fala, como em `VIDEO/MOTION-DESIGN-PRINCIPLES.md`); suba nos trechos sem fala, com fade, não com salto.
3. **Ambiente/efeitos** — pontuais, para marcar transição ou ação; efeito que compete com a fala reprova na revisão.
4. **Master** — só limitador de pico e normalização de loudness; correção de problema de faixa se faz na faixa.

## Orçamento numérico de áudio (ponto de partida)

| Parâmetro | Alvo de partida | Reprova se |
| --- | --- | --- |
| Loudness integrado (streaming/social) | −14 LUFS ±1 LU | Fora de −15 a −13 LUFS sem justificativa registrada |
| Pico verdadeiro (true peak) | ≤ −1,5 dBTP | Qualquer pico acima de −1,0 dBTP, ou clipping audível |
| Faixa de loudness (LRA) | ≤ 11 LU em conteúdo curto com fala | Voz alternando entre sussurro e grito sem intenção |
| Música sob a fala | 12 a 20 dB abaixo da voz | Palavra mascarada pela música em qualquer trecho |
| Silêncio involuntário | Nenhum trecho > 1,0 s abaixo de −50 dB no meio da fala | Buraco de áudio, corte de sílaba ou fade que come palavra |
| Amostragem/canais na entrega | 48 kHz, estéreo (ou mono declarado) | Taxa/canal diferente do preset sem registro |
| Bitrate AAC na cópia de plataforma | 128 a 192 kbps | Abaixo de 128 kbps com fala, salvo limite da plataforma registrado |

Broadcast/TV e cinema usam alvos diferentes (por exemplo, normas regionais de loudness); se o destino for esse, registre `[PREENCHER: norma e alvo de loudness do destino]` e não reutilize −14 LUFS por padrão.

## Cadeia de processamento (ordem)

1. **Limpeza com moderação:** remover ruído constante e estalos sem deixar a voz "submersa"; compare antes/depois no mesmo trecho.
2. **Equalização:** cortar o que mascara a inteligibilidade antes de reforçar brilho.
3. **Compressão:** só quando a dinâmica atrapalha a compreensão; objetivo é constância da voz, não volume máximo.
4. **De-esser/limitador de faixa:** controlar sibilância e picos da voz antes do master.
5. **Balanceamento:** música e efeitos em relação à voz (tabela acima), com ducking/fades nos trechos de fala.
6. **Normalização de loudness** no master, medindo o arquivo final — não a timeline do editor.

Normalização em duas passadas com FFmpeg (a primeira só mede; confirme flags na versão instalada — comandos são referência de texto, valide antes de rodar):

```bash
# Passada 1 — medir (anote measured_I, measured_TP, measured_LRA, measured_thresh, offset)
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -

# Passada 2 — aplicar com os valores medidos
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=[PREENCHER]:measured_TP=[PREENCHER]:measured_LRA=[PREENCHER]:measured_thresh=[PREENCHER]:offset=[PREENCHER]:linear=true -ar 48000 mix-final.wav
```

A passada única (`loudnorm=I=-14:TP=-1.5:LRA=11`, como em `VIDEO/PLATFORM-EXPORT-PRESETS.md`) serve para rascunho; para entrega, prefira duas passadas e confira o resultado medido de novo.

## Voz gravada e voz sintética

- Obter consentimento para clonagem/replicação de voz. Não imitar pessoa real sem autorização registrada.
- Verificar idioma, pronúncia de nomes/marcas, ritmo e emoção; manter uma lista de pronúncias aprovadas (`[PREENCHER: termo → pronúncia]`) e reutilizá-la em regravações.
- Sincronizar pausas e respiração com a imagem; corte de respiração não pode comer início/fim de palavra.
- Orçamento de roteiro: fala narrada costuma caber em cerca de 2 a 2,5 palavras por segundo como ponto de partida — um vídeo de 30 s comporta cerca de 60 a 75 palavras. Roteiro acima disso reprova no papel, antes de gravar: encurte o texto, não acelere a voz.
- Voz sintética: registrar serviço, plano/termos e direito de uso comercial; seguir as regras de rotulagem de conteúdo gerado por IA da plataforma de destino.

## Legendas: orçamento de leitura

Gerar transcrição com timestamps, corrigir nomes e pontuação, e revisar contra a fala. Nunca assumir que ASR (transcrição automática) é perfeito: nome próprio, número e negação errados são reprovação, não detalhe.

| Parâmetro | Limite de partida | Como conferir |
| --- | --- | --- |
| Linhas por bloco | Máximo 2 | Inspeção do `.srt`/`.vtt` |
| Caracteres por linha | Até cerca de 40 | Contagem por linha |
| Velocidade de leitura | Até cerca de 20 caracteres/segundo (CPS) | `caracteres do bloco ÷ duração do bloco` |
| Duração mínima do bloco | 1,0 s | Timestamps de entrada/saída |
| Duração máxima do bloco | 7,0 s | Idem; bloco longo demais, divida |
| Intervalo entre blocos | ≥ 2 frames (ex.: ≥ 0,07 s a 30 FPS) | Diferença saída→entrada seguinte |
| Sincronismo | Entrada dentro de ±0,25 s do início da fala | Conferir início, meio e fim do vídeo |
| Posição | Dentro das safe areas de `VIDEO/VIDEO-QA.md` | Quadro de verificação exportado |

Exemplo de conta: bloco de 2 linhas com 38 + 34 = 72 caracteres exibido por 3,0 s → 72 ÷ 3,0 = 24 CPS, acima do limite de partida: divida em dois blocos ou estenda a exibição para pelo menos 72 ÷ 20 = 3,6 s, sem invadir a fala seguinte.

Formato de saída:

- Entregar **arquivo lateral** (`.srt` e/ou `.vtt`) sempre que a plataforma aceitar, além da versão queimada quando pedida — legenda só queimada não é acessível nem traduzível.
- Queimar legenda exige fonte legível e contraste mínimo de 4,5:1 (ver `VIDEO/MOTION-DESIGN-PRINCIPLES.md`); tamanho de partida em 1080 de largura: corpo ≥ 48 px (equivale a 16 px ao reduzir o quadro a 360 px de largura).
- Identificar falante quando houver mais de um e a troca não for óbvia pela imagem; descrever som essencial entre colchetes (ex.: `[porta batendo]`) quando ele carrega informação.

Exemplo mínimo de bloco `.srt` (tempos ilustrativos):

```text
1
00:00:00,500 --> 00:00:03,100
[PREENCHER: primeira frase da narração]

2
00:00:03,200 --> 00:00:05,800
[PREENCHER: segunda frase, até ~40 caracteres]
```

## Erros comuns

| Erro | Correção |
| --- | --- |
| Normalizar pelo pico (dBFS) e achar que loudness está certo | Medir LUFS e true peak no arquivo final (tabela acima). |
| Música "só um pouco alta" mascarando consoantes | Baixar para a faixa de 12 a 20 dB abaixo da voz e reouvir em alto-falante de celular. |
| Redução de ruído agressiva deixando voz metálica | Reduzir a intensidade; ruído leve e constante é preferível a artefato. |
| Legenda gerada por ASR entregue sem revisão | Revisar nomes, números e negações ouvindo a fala. |
| Bloco de legenda rápido demais para ler | Aplicar a conta de CPS e dividir/estender o bloco. |
| Legenda sobre a interface da plataforma | Mover para dentro da safe area e conferir em quadro exportado. |
| Voz clonada/música sem registro de direito | Parar e registrar `[PREENCHER: licença/consentimento]` antes de publicar. |

## Checklist passa/reprova

- [ ] Loudness integrado entre −15 e −13 LUFS (ou alvo do destino registrado) e true peak ≤ −1,5 dBTP, medidos no arquivo final.
- [ ] Nenhum clipping, buraco de áudio > 1,0 s ou palavra cortada.
- [ ] Música 12 a 20 dB abaixo da voz; fala inteligível em alto-falante de celular.
- [ ] Consentimento de voz e licença de música/efeitos registrados (sem `[PREENCHER]` pendente).
- [ ] Legendas: ≤ 2 linhas, ~40 caracteres/linha, ≤ ~20 CPS, 1,0–7,0 s por bloco, sincronismo ±0,25 s.
- [ ] Arquivo lateral `.srt`/`.vtt` entregue; versão queimada (se houver) dentro das safe areas e com contraste ≥ 4,5:1.
- [ ] Revisão feita ouvindo o arquivo exportado, não só a timeline; se não foi possível ouvir, declarar a limitação.
