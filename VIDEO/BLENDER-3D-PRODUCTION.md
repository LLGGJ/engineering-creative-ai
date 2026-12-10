# Blender 3D Video Production

Use este módulo quando a cena exige 3D de verdade: câmera em movimento num espaço, produto girando, personagem/objeto modelado, luz e sombra físicas. Para texto/UI/gráfico animado, `VIDEO/CODE-ANIMATION.md` e `VIDEO/REMOTION-PLAYBOOK.md` são mais rápidos e determinísticos; para cena realista sem modelagem, avalie `VIDEO/AI-VIDEO-GENERATION.md`. Os números abaixo são **orçamentos de partida do projeto**, não limites do Blender: ajuste ao hardware e ao prazo reais e registre o adotado.

A interface, os nomes de operadores e as opções de render mudam entre versões. Registre a versão usada (`[PREENCHER: versão do Blender]`) e confirme qualquer passo na documentação dessa versão antes de instruir ou automatizar. Não afirmar que renderizou sem saída verificável (sequência de frames, arquivo final, `ffprobe`).

## Entradas, saídas e critério de pronto

| Item | Conteúdo |
| --- | --- |
| Entradas | Brief e storyboard; referências visuais; assets com licença registrada; formato/duração/FPS de destino; hardware disponível para render |
| Saídas | Arquivo `.blend` versionado e organizado; sequência de frames renderizada; master montado com áudio/legendas; registro de versão e render settings |
| Pronto quando | Test render aprovado antes do render completo, sequência completa sem frame faltante, master aprovado em `VIDEO/VIDEO-QA.md` |

## Fundamentos que o pipeline usa

Modelagem, topologia, UV, materiais PBR, iluminação, câmeras, keyframes, rigging, constraints, física, composição, render engines, color management e export. Cada etapa abaixo diz o que conferir nela — fundamento sem conferência vira retrabalho no render.

## Pipeline com portões de qualidade

1. **Brief e storyboard.** Definir duração, proporção, FPS, cenas e o que é essencial em cada plano. Portão: storyboard aprovado antes de modelar.
2. **Blocking de cena e escala.** Volumes simples, câmera e timing em baixa qualidade. Trabalhar em escala real (1 unidade = 1 m como convenção de partida) para luz e física se comportarem. Portão: animatic/blocking aprovado — mudar câmera depois do detalhamento custa o render inteiro.
3. **Modelagem ou importação de assets licenciados.** Registrar origem e licença de cada asset; asset sem licença registrada não entra na cena final.
4. **Materiais, UV e texturas.** UV sem sobreposição onde há textura pintada; texturas no tamanho do orçamento abaixo; nomear materiais pelo que são, não `Material.001`.
5. **Iluminação e câmera.** Uma fonte principal legível por plano; conferir exposição em test render, não só no viewport. Enquadramento dentro das safe areas de `VIDEO/VIDEO-QA.md`.
6. **Animação, timing e curvas.** Keyframes com curvas revisadas (ease-out na entrada, ease-in na saída, como em `VIDEO/MOTION-DESIGN-PRINCIPLES.md`); movimento linear só quando intencional.
7. **Simulações apenas se necessárias.** Física (tecido, fluido, partículas) entra com cache salvo e orçamento de tempo próprio; simulação sem cache aprovado reprova o plano de render.
8. **Test render e otimização.** Renderizar frames representativos (primeiro, meio, último e o plano mais pesado) nas settings finais e medir tempo por frame antes de comprometer o prazo.
9. **Render por sequência de frames** (PNG ou EXR numerados) para permitir retomada após falha — nunca direto para vídeo como única saída.
10. **Composição, áudio e montagem final.** Compor, montar a sequência com FFmpeg (`VIDEO/FFMPEG-COOKBOOK.md`), mixar áudio e legendas (`VIDEO/AUDIO-AND-CAPTIONS.md`), exportar por plataforma (`VIDEO/PLATFORM-EXPORT-PRESETS.md`) e passar por `VIDEO/VIDEO-QA.md`.

## Escolha do render engine

| Necessidade | Ponto de partida | Custo/risco |
| --- | --- | --- |
| Iteração rápida, stylized, prazo curto | Engine em tempo real (Eevee) | Reflexo/refração e sombra menos fiéis; conferir no test render |
| Fotorrealismo, vidro, luz indireta complexa | Path tracing (Cycles) | Tempo por frame muito maior; exige orçamento de samples e denoising |
| Pré-visualização/blocking | Viewport render ou engine rápido em baixa resolução | Não serve como evidência de qualidade final |

Confirme disponibilidade e comportamento de cada engine na versão instalada; não prometa tempo de render sem medir o frame mais pesado.

## Orçamentos numéricos de partida

### Geometria e texturas (por cena, ajustar ao hardware)

| Porte | Triângulos visíveis | Texturas | Uso típico |
| --- | --- | --- | --- |
| Leve | Até ~500 mil | Até 2048 px, só onde a câmera aproxima | Produto simples, logo 3D, cena estilizada |
| Médio | ~500 mil a 2 milhões | 2048 px nos heróis, 1024 px no fundo | Cena de produto com ambiente |
| Pesado | Acima de 2 milhões | 4096 px só com justificativa | Exige instancing, culling e test render cronometrado |

Regras que valem em qualquer porte: repetir objeto por instancing/coleção em vez de duplicar geometria; detalhe que a câmera não vê não entra; subdivisão só onde a silhueta aparece.

### Resolução, FPS e samples

| Entrega | Resolução de render | FPS | Observação |
| --- | --- | --- | --- |
| Vertical social | 1080x1920 | 30 | Renderizar já em 9:16; não recortar 16:9 depois |
| Horizontal | 1920x1080 | 24, 25 ou 30 | 4K (3840x2160) só se o destino pedir: são 4x os pixels de 1080p |
| Preview/blocking | 50% da resolução final ou menos | Igual ao final | Timing se valida em FPS final, qualidade não |

Samples (path tracing): começar o test render com valor baixo (ex.: 64–128 com denoising) e subir só até o ruído sumir no frame mais escuro/complexo; sample além disso é tempo jogado fora. Registrar o valor final adotado: `[PREENCHER: samples e denoiser]`.

### Tempo de render: estimar antes de prometer

```text
tempo total ≈ tempo médio por frame × nº de frames
nº de frames = duração (s) × FPS        (ex.: 30 s × 30 FPS = 900 frames)
```

Exemplo ilustrativo: se o frame mais pesado leva 20 s e a média estimada é 12 s/frame, 900 frames ≈ 10.800 s ≈ 3 h — sem contar simulação, composição e retrabalho. Se a conta não cabe no prazo, reduza nesta ordem: resolução de preview para aprovação, samples com denoising, complexidade fora de quadro, e só então escopo da cena. Nunca prometa prazo sem essa conta com frame medido.

## Organização e robustez

- Salvar versões incrementais (`cena_v001.blend`, `cena_v002.blend`…) e nunca sobrescrever a única cópia antes de um render longo.
- Nomes claros em objetos, materiais, câmeras e coleções; cena que só o autor entende não é entregável.
- Registrar versão do Blender, engine, resolução, FPS, samples e color management junto do projeto: `[PREENCHER: versão]`, `[PREENCHER: engine/samples]`.
- Color management consistente do render à montagem; validar cor no arquivo exportado, não só no viewport (ver `VIDEO/MOTION-DESIGN-PRINCIPLES.md`).
- Preservar arquivos de origem, texturas e licenças junto do `.blend`; caminho de textura quebrado em outra máquina é defeito de entrega.
- Sequência de frames numerada sem buracos: conferir contagem de arquivos = duração × FPS antes de montar.

Montagem da sequência (referência de texto; confirme flags e padrão de nome na versão instalada):

```bash
ffmpeg -framerate 30 -i frames/frame_%04d.png -i audio.wav \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest master.mp4
```

## Erros comuns

| Erro | Correção |
| --- | --- |
| Detalhar modelo antes de aprovar blocking/câmera | Portão do passo 2: câmera e timing aprovados com volumes simples. |
| Renderizar direto para MP4 e perder tudo numa falha | Sequência de frames numerada e retomável. |
| Prometer prazo sem medir frame | Test render cronometrado do plano mais pesado + conta de tempo acima. |
| Ruído no render final | Subir samples/denoising no frame mais escuro e retestar só ele. |
| Textura gigante em objeto de fundo | Orçamento de textura por distância da câmera. |
| Cor diferente entre viewport e arquivo | Color management consistente e validação no exportado. |
| Asset importado sem licença registrada | Registrar origem/licença ou substituir o asset. |
| Simulação refeita a cada render | Cache salvo e aprovado antes do render completo. |

## Checklist passa/reprova

- [ ] Storyboard e blocking aprovados antes do detalhamento.
- [ ] Escala consistente; câmera e elementos essenciais dentro das safe areas.
- [ ] Assets com licença registrada; texturas dentro do orçamento e caminhos íntegros.
- [ ] Test render nas settings finais aprovado (primeiro/meio/último/plano mais pesado), com tempo por frame medido.
- [ ] Conta de tempo total registrada e compatível com o prazo — ou escopo reduzido com aceite.
- [ ] Sequência de frames completa (contagem = duração × FPS), sem buracos.
- [ ] Versão do Blender, engine, samples e color management registrados no projeto.
- [ ] Master montado com áudio/legendas e aprovado nos critérios de `VIDEO/VIDEO-QA.md`.
