# Code-Generated Video & Motion Graphics

## Quando usar
Vídeos explicativos, anúncios, demonstrações de produto, gráficos, títulos, UI animada, visualizações de dados e conteúdo repetível (mesmo template, dados diferentes).

## Stack possível
- **Remotion:** vídeo programático em React. Detalhes em `VIDEO/REMOTION-PLAYBOOK.md`.
- FFmpeg: montagem, conversão, filtros, áudio e render (`VIDEO/FFMPEG-COOKBOOK.md`).
- Canvas/SVG: motion 2D.
- Three.js: cenas 3D em navegador.
- HyperFrames: composição HTML/motion para vídeo, se compatível com o ambiente.

## Como escolher
| Necessidade | Ferramenta |
| --- | --- |
| Template repetível com dados e props | Remotion |
| Cena 3D com câmera e iluminação | Blender (`VIDEO/BLENDER-3D-PRODUCTION.md`) ou Three.js |
| Corte, conversão, legenda, mixagem | FFmpeg |
| Cenas realistas geradas | IA generativa (`VIDEO/AI-VIDEO-GENERATION.md`) |
| Gráfico animado simples | SVG/Canvas ou Remotion |

## Processo
1. Escrever roteiro e timeline em frames (e em segundos).
2. Definir FPS, resolução, duração e aspect ratio.
3. Definir o tema (paleta, tipografia, margens seguras) e aplicar `VIDEO/MOTION-DESIGN-PRINCIPLES.md`.
4. Criar composição com componentes reutilizáveis.
5. Usar fontes/assets locais com licença.
6. Sincronizar animação com narração/música.
7. Renderizar preview de baixa resolução e quadros-chave (`still`).
8. Validar timing, safe areas e legibilidade.
9. Renderizar master e versões por plataforma (`VIDEO/PLATFORM-EXPORT-PRESETS.md`).
10. Inspecionar arquivo com ffprobe e assistir ao resultado.

Não usar tempo de parede nem CSS transitions para animações; use frame/tempo determinístico. Verifique APIs, licenças e versões oficiais antes de codificar.
