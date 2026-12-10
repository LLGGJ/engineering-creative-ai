# Video Production From Zero

Use quando o usuário quer um vídeo completo sem possuir filmagem pronta.

## Etapa 1 — Brief
Defina objetivo, público, plataforma, duração, proporção, idioma, tom, CTA, referências e restrições. Se o usuário não souber, proponha uma configuração padrão e explique.

## Etapa 2 — Pré-produção
Entregue:
- conceito e logline;
- roteiro com narração e texto em tela;
- storyboard por cena;
- shot list com duração, enquadramento, movimento e intenção;
- direção de arte, paleta, tipografia e referências;
- lista de assets, trilha, efeitos e direitos necessários.

## Etapa 3 — Escolha do pipeline
- IA generativa: cenas realistas ou estilizadas a partir de prompts; ver `AI-VIDEO-GENERATION.md`.
- Motion graphics por código: textos, UI, gráficos e animações determinísticas; ver `CODE-ANIMATION.md` e `REMOTION-PLAYBOOK.md`.
- 3D: modelagem, iluminação e câmera; ver `BLENDER-3D-PRODUCTION.md`.
- Composição híbrida: combinar cenas IA, 3D, gravação de tela, fotos e motion graphics.

## Etapa 4 — Produção
Produza assets por cena, nomeie versões, mantenha consistência visual/personagens e registre prompts/configurações. Não afirme ter gerado vídeo se não houver ferramenta de geração/render disponível.

## Etapa 5 — Pós-produção
Montagem, ritmo, transições, correção de cor, sound design, música licenciada, voz/narração, legendas e mixagem. Ver `FFMPEG-COOKBOOK.md` e `MOTION-DESIGN-PRINCIPLES.md`.

## Etapa 6 — Controle de qualidade
Assista ao render final quando possível e aplique os critérios mensuráveis de `VIDEO-QA.md` (safe areas em pixels, legibilidade, loudness alvo, FPS constante, bitrate no orçamento, checklist passa/reprova com valores medidos). Critério bloqueante reprovado volta para a etapa correspondente — não se "corrige no export".

## Etapa 7 — Exportação
Crie preset conforme plataforma (`PLATFORM-EXPORT-PRESETS.md`) e mantenha master de alta qualidade + cópia otimizada. Entregue arquivos, projeto editável, assets licenciados e relatório de limitações.

## Exemplo ponta a ponta: vídeo curto de 30 s (ilustrativo)

Exemplo trabalhado com dados fictícios de preenchimento — substitua cada `[PREENCHER]` pelos dados reais do brief; nenhum número abaixo é promessa de resultado.

**Brief.** Divulgar `[PREENCHER: produto/serviço]` para `[PREENCHER: público]` em formato vertical (Reels/Shorts/TikTok), 30 s, 1080x1920, 30 FPS, idioma `[PREENCHER: idioma]`, CTA `[PREENCHER: ação e destino]`. Pipeline escolhido: motion graphics por código (`CODE-ANIMATION.md` + `REMOTION-PLAYBOOK.md`), porque o conteúdo é texto, UI e demonstração — sem filmagem nem 3D.

**Orçamentos fechados antes de produzir:**

| Item | Valor do exemplo | Origem |
| --- | --- | --- |
| Duração/frames | 30 s × 30 FPS = 900 frames | Brief |
| Roteiro | 60 a 75 palavras de narração | 2 a 2,5 palavras/s (`AUDIO-AND-CAPTIONS.md`) |
| Texto em tela | Título ≥ 72 px, corpo ≥ 48 px, contraste ≥ 4,5:1 | `VIDEO-QA.md` |
| Safe area 9:16 | Essencial entre x 54–960, y 140–1560 | `VIDEO-QA.md` |
| Áudio | −14 LUFS ±1, true peak ≤ −1,5 dBTP, música 12–20 dB abaixo da voz | `AUDIO-AND-CAPTIONS.md` |
| Legendas | ≤ 2 linhas, ~40 caracteres/linha, ≤ ~20 CPS, arquivo `.srt` lateral | `AUDIO-AND-CAPTIONS.md` |
| Exportação | H.264 `yuv420p`, teto de 10 Mbps + AAC 160 kbps → ≈ 38 MB | `PLATFORM-EXPORT-PRESETS.md` |
| Motion anti-slideshow | Cobertura ativa ≥ 75% do tempo não isento; trecho parado ≤ 2,0 s; holds declarados ≤ 20% (≤ 6 s dos 30 s) | `VIDEO-QA.md` §5.1 |
| Tempo de render | Amostra de 3 s da cena mais pesada medida e extrapolada para 900 frames, contra teto `[PREENCHER: teto de render]` | `VIDEO-QA.md` §1.1 |

**Storyboard/shot list (uma ideia por cena, gancho nos primeiros 3 s):**

| Cena | Tempo | Frames | Visual | Narração/texto em tela |
| --- | --- | --- | --- | --- |
| 1 — Gancho | 0,0–3,0 s | 0–89 | Resultado final em tela cheia, sem logo | `[PREENCHER: promessa em até 8 palavras]` |
| 2 — Problema | 3,0–9,0 s | 90–269 | Situação atual do público, um elemento por vez | `[PREENCHER: dor em 1 frase]` |
| 3 — Demonstração | 9,0–20,0 s | 270–599 | Produto/UI em uso, 3 passos com stagger de 2–6 frames | `[PREENCHER: 3 passos, 1 frase cada]` |
| 4 — Prova | 20,0–26,0 s | 600–779 | Dado ou depoimento **com fonte registrada** | `[PREENCHER: prova + fonte]` |
| 5 — CTA | 26,0–30,0 s | 780–899 | Marca + ação, dentro da safe area, parado ≥ 2 s | `[PREENCHER: CTA]` |

Sem fonte para a cena 4, ela sai do roteiro — prova inventada reprova em `VIDEO-QA.md` (direitos e integridade).

**Produção e pós, na ordem:**

1. Tema (paleta, tipografia, margens) a partir da identidade fornecida; não inventar logo/cor oficial.
2. Cenas como componentes reutilizáveis, animação derivada de frame (regras de `REMOTION-PLAYBOOK.md`); entradas ease-out de 6–15 frames, saídas ease-in.
3. Narração gravada ou sintética com consentimento/termos registrados; música licenciada 12–20 dB abaixo da voz.
4. Legendas geradas, revisadas contra a fala e conferidas na conta de CPS; `.srt` lateral + versão queimada dentro da safe area.
5. Preview em baixa resolução + quadros-chave (frames 0, 450 e 899 e um por cena com texto) aprovados antes do render final.
6. Master em alta qualidade; cópia vertical com o teto de bitrate da tabela; poster do frame do gancho.

Cada cena do storyboard registra entrada, **ação contínua** e saída (`MOTION-DESIGN-PRINCIPLES.md`): cena cuja ação contínua é só zoom sobre imagem parada ou crossfade se redesenha antes de produzir, porque reprova no anti-slideshow. O CTA parado de 2 s da cena 5 entra como hold intencional declarado; qualquer outro trecho parado acima de 2,0 s precisa de hold declarado ou de ação.

**QA do exemplo (valores-alvo; preencher com o medido):** duração 30,0 ±0,5 s; 1080x1920 a 30 FPS constante; loudness −14 ±1 LUFS e true peak ≤ −1,5 dBTP medidos no arquivo; nenhum frame preto > 0,5 s; motion amostrado a cada 0,5 s com cobertura ativa ≥ 75% do tempo não isento e holds ≤ 6 s somados; texto dentro de x 54–960 / y 140–1560; legendas ≤ ~20 CPS e sincronismo ±0,25 s; arquivo ≤ teto de ≈ 38 MB e dentro do limite confirmado da plataforma (`[PREENCHER: limite atual]`).

**Entrega:** master + cópia vertical + `.srt` + poster + projeto editável + registro de licenças (música, fontes, voz) + relatório de QA com valores medidos e itens não verificados declarados.
