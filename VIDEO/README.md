# Video production modules

Índice roteável: encontre a intenção na primeira tabela, carregue **só** os módulos daquela linha (primeiro → depois) e ignore o resto. Carregar a pasta inteira desperdiça contexto e mistura pipelines incompatíveis.

## Roteamento por intenção

| Intenção | Carregar primeiro | Carregar depois, se precisar | Não carregar |
| --- | --- | --- | --- |
| Vídeo completo sem filmagem, do brief à entrega | `VIDEO-FROM-ZERO.md` | O pipeline escolhido na Etapa 3 + `VIDEO-QA.md` | Os outros pipelines |
| Template repetível com dados/props (Remotion) | `REMOTION-PLAYBOOK.md` | `MOTION-DESIGN-PRINCIPLES.md`, `PLATFORM-EXPORT-PRESETS.md` | `BLENDER-3D-PRODUCTION.md`, `AI-VIDEO-GENERATION.md` |
| Escolher ferramenta de motion/código | `CODE-ANIMATION.md` | O playbook da ferramenta escolhida | Playbooks das não escolhidas |
| Cena 3D (produto, câmera, personagem) | `BLENDER-3D-PRODUCTION.md` | `AUDIO-AND-CAPTIONS.md`, `VIDEO-QA.md` | `REMOTION-PLAYBOOK.md` (salvo composição híbrida) |
| Cenas geradas por modelo de IA | `AI-VIDEO-GENERATION.md` | `FOOTAGE-EDITING.md` (montagem), `VIDEO-QA.md` | `BLENDER-3D-PRODUCTION.md` |
| Editar filmagem/entrevista/tela existente | `FOOTAGE-EDITING.md` | `FFMPEG-COOKBOOK.md`, `AUDIO-AND-CAPTIONS.md` | `VIDEO-FROM-ZERO.md`, `AI-VIDEO-GENERATION.md` |
| Cortar, converter, extrair áudio, proxy | `FFMPEG-COOKBOOK.md` | `PLATFORM-EXPORT-PRESETS.md` | Módulos de produção |
| Voz, mixagem, loudness, legendas | `AUDIO-AND-CAPTIONS.md` | `VIDEO-QA.md` (limiares de aprovação) | Módulos de imagem |
| Movimento legível/profissional (ritmo, easing, tipografia) | `MOTION-DESIGN-PRINCIPLES.md` | O playbook da ferramenta em uso | — |
| Exportar para plataforma ou web (bitrate/tamanho) | `PLATFORM-EXPORT-PRESETS.md` | `FFMPEG-COOKBOOK.md`, `VIDEO-QA.md` | Módulos de produção |
| Revisar/aprovar vídeo pronto | `VIDEO-QA.md` | `PLATFORM-EXPORT-PRESETS.md` (orçamento), `AUDIO-AND-CAPTIONS.md` (áudio/legendas) | Módulos de produção |

## Ordem do pipeline (quando o trabalho atravessa etapas)

```text
VIDEO-FROM-ZERO (brief → pré-produção)
  → pipeline: AI-VIDEO-GENERATION | CODE-ANIMATION/REMOTION-PLAYBOOK
              | BLENDER-3D-PRODUCTION | FOOTAGE-EDITING
  → MOTION-DESIGN-PRINCIPLES (linguagem, em paralelo à produção)
  → AUDIO-AND-CAPTIONS (mixagem e legendas)
  → FFMPEG-COOKBOOK + PLATFORM-EXPORT-PRESETS (master e cópias)
  → VIDEO-QA (passa/reprova mensurável; bloqueante volta à etapa de origem)
```

## Catálogo de módulos

| Módulo | Papel | Entrega típica |
| --- | --- | --- |
| `VIDEO-FROM-ZERO.md` | Pipeline completo + exemplo ponta a ponta de 30 s | Brief, storyboard, orçamentos, entrega |
| `AI-VIDEO-GENERATION.md` | Geração com modelos de vídeo, prompt por plano | Clipes selecionados com critérios |
| `BLENDER-3D-PRODUCTION.md` | Produção 3D com portões, orçamentos e conta de tempo de render | `.blend` versionado + sequência de frames |
| `CODE-ANIMATION.md` | Motion por código e escolha de ferramenta | Composição determinística por frame |
| `REMOTION-PLAYBOOK.md` | Vídeo programático com Remotion (regras, padrões, comandos, erros) | Projeto React + MP4/WebM |
| `FOOTAGE-EDITING.md` | Edição de filmagem real com EDL | Montagem sem destruir originais |
| `MOTION-DESIGN-PRINCIPLES.md` | Hierarquia, ritmo, easing, tipografia, margens seguras, acessibilidade | Decisões de linguagem visual |
| `AUDIO-AND-CAPTIONS.md` | Mixagem, loudness alvo, voz e orçamento de leitura de legendas | Mix normalizado + `.srt`/`.vtt` revisado |
| `FFMPEG-COOKBOOK.md` | Operações de mídia com FFmpeg/ffprobe | Conversões, cortes, proxies |
| `PLATFORM-EXPORT-PRESETS.md` | Presets e orçamento numérico (bitrate/tamanho) por formato/plataforma e web | Master + cópias por destino |
| `VIDEO-QA.md` | QA mensurável: safe areas, legibilidade, loudness, FPS, bitrate, orçamento tempo/tamanho, motion contínuo anti-slideshow, passa/reprova | Relatório com valores medidos |

## Regras que valem para todos os módulos

- Nunca declare que renderizou ou gerou vídeo sem evidência (arquivo, `ffprobe`, quadros). Se não pôde assistir/ouvir, declare validação só técnica.
- Números dos módulos são orçamentos de partida: confirme limites e safe areas atuais da plataforma de destino antes de entregar; dado que falta vira `[PREENCHER: campo]`, nunca invenção.
- Música, footage, fontes, voz e marca só com licença/consentimento registrados; conteúdo gerado por IA segue a rotulagem da plataforma.
- Cada fluxo depende das ferramentas e licenças disponíveis no ambiente; relate a limitação em vez de simular a etapa.
