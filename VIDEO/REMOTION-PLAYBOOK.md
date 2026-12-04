# Remotion: playbook para vídeo programático

Use este módulo quando o vídeo for feito por código com [Remotion](https://www.remotion.dev) (React/TypeScript que renderiza MP4/WebM). Complementa `VIDEO/CODE-ANIMATION.md` e `VIDEO/MOTION-DESIGN-PRINCIPLES.md`.

A API do Remotion evolui. **Antes de escrever código, consulte a documentação atual** (https://www.remotion.dev/docs) e, se a sessão permitir, as skills oficiais do projeto (https://github.com/remotion-dev/skills). Não presuma que um componente ou propriedade existe na versão instalada.

## Regras de ouro

1. **Toda animação deriva de `useCurrentFrame()`.** Anime com `interpolate()` e, quando precisar de física, `spring()`. Prefira `interpolate()` para movimento controlado.
2. **Nunca use CSS transitions, CSS animations ou bibliotecas baseadas em tempo real** para o que aparece no vídeo. O render é por frame e precisa ser determinístico.
3. **Limite as interpolações** (`extrapolateLeft` e `extrapolateRight` como `"clamp"`) para os valores não passarem do alvo.
4. **Use os componentes do Remotion para mídia:** `<Img>` em vez de `<img>`, e os componentes de vídeo e áudio do Remotion, para o render esperar o carregamento.
5. **Tempo em segundos, convertido por `fps`:** escreva `2 * fps`, não `60`. Assim a composição funciona em outro FPS.
6. **Efeitos colaterais fora do caminho de render.** Dados externos entram por props ou por `calculateMetadata` / helpers de carregamento do Remotion, não por `fetch` solto no componente.

## Estrutura recomendada

```text
src/
  Root.tsx            // registro das <Composition>
  compositions/       // uma pasta por vídeo ou formato
  scenes/             // cenas reutilizáveis (Intro, Feature, Outro)
  components/         // Title, LowerThird, Caption, Logo, AnimatedNumber
  theme.ts            // cores, tipografia, espaçamentos e durações
public/               // fontes, imagens, áudio licenciados
```

Defina `theme.ts` com paleta, escala tipográfica e margens seguras. Cena nova usa o tema, nunca valores soltos.

## Padrões essenciais

Fade com interpolação limitada:

```tsx
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <div style={{ opacity }}>{children}</div>;
};
```

Entrada com `spring` (sem quicar, para texto e UI sóbrios):

```tsx
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const progress = spring({ frame, fps, config: { damping: 200 } });
```

Valores menores de `damping` com `stiffness` e `mass` ajustados dão mais elasticidade. Use pouco e com intenção.

Cenas em sequência, com pré-carregamento:

```tsx
import { Sequence } from "remotion";

<Sequence from={0} durationInFrames={90} premountFor={30}><Intro /></Sequence>
<Sequence from={90} durationInFrames={150} premountFor={30}><Feature /></Sequence>
```

Dentro de uma `<Sequence>`, `useCurrentFrame()` passa a ser relativo ao início da cena. Calcule os tempos da cena a partir de zero.

Transições entre cenas: use o pacote oficial `@remotion/transitions` (`TransitionSeries`). Lembre que a transição sobrepõe cenas e reduz a duração total.

## Composição, props e duração

- Declare props tipadas e, quando houver dados editáveis, valide com **Zod** (`schema` na `<Composition>`). Isso permite editar no Studio e renderizar variações.
- Para duração, dimensões ou dados dinâmicos, use `calculateMetadata` na composição, em vez de números fixos.
- Defina `fps`, `width`, `height` e `durationInFrames` no registro. Para vários formatos (16:9, 9:16, 1:1), crie composições separadas que reutilizam as mesmas cenas e ajustam layout por `useVideoConfig()`.

## Texto, fontes e legendas

- Carregue fontes pelo método recomendado do Remotion (pacote de Google Fonts ou fontes locais em `public/`) e aguarde o carregamento antes do render. Prefira fontes com licença verificada.
- Meça texto antes de encaixar em caixa (há utilitários de medição no ecossistema do Remotion) para evitar estouro.
- Legendas: gere o arquivo de legendas (SRT/VTT ou JSON com tempos), renderize como componente sincronizado por frame e mantenha um arquivo lateral (`.srt`) para plataformas que aceitam.
- Animação de texto: revele por palavra ou linha com atraso por índice (`delay = index * 3` frames, por exemplo), sem passar de 2 a 3 efeitos diferentes no vídeo.

## Áudio

- Sincronize cortes e entradas visuais com a batida ou com a narração, usando marcações de tempo em segundos.
- Normalize volume antes de montar. Narração por IA ou música exigem verificação de direitos e de termos de uso do serviço.
- Verifique o sincronismo no render final, não só no preview.

## Comandos principais

Confirme os nomes e flags na versão instalada (`npx remotion --help`).

```bash
npx create-video@latest            # criar projeto (confirmar comando atual)
npx remotion studio                # pré-visualizar
npx remotion compositions          # listar composições
npx remotion still <id> out.png --frame=60     # quadro de verificação
npx remotion render <id> out/video.mp4         # render
npx remotion render <id> out/video.mp4 --codec=h264 --concurrency=4
```

- Rode `still` em quadros-chave (primeiro, meio, último) e compare entre mudanças como teste visual de regressão.
- Para escala ou renderização em nuvem, avalie o Remotion Lambda e seus custos antes de propor.
- O render depende de Node, Chrome/Chromium (baixado pelo Remotion) e FFmpeg. Em ambientes sem rede, relate a limitação em vez de simular o render.

## Erros comuns

| Erro | Correção |
| --- | --- |
| Animação com CSS transition que não aparece no render | Reescrever com `interpolate` ou `spring`. |
| Elementos que "voam" além do alvo | Fixar `extrapolate` como `clamp`. |
| Frame preto no início de cena | Usar `premountFor` e carregar mídia pelos componentes do Remotion. |
| Imagem que não carrega no render | Usar `<Img>` e caminhos servidos por `staticFile`. |
| Tempo da cena errado dentro de `<Sequence>` | Lembrar que o frame é relativo à cena. |
| Vídeo longo que demora a iterar | Trabalhar com composições curtas e renderizar em baixa resolução no preview. |
| Cores diferentes entre Studio e MP4 | Conferir espaço de cor e codec; validar com `ffprobe`. |

## Verificação antes de entregar

- [ ] Nenhum CSS transition ou animation no que vai para o vídeo.
- [ ] `fps`, resolução e duração conferidos com `ffprobe` no arquivo final.
- [ ] Legendas legíveis e dentro das margens seguras (`VIDEO/MOTION-DESIGN-PRINCIPLES.md`).
- [ ] Fontes, imagens, música e voz com direito de uso registrado.
- [ ] Render assistido do início ao fim, ou limitação informada.
- [ ] Projeto editável, arquivo final e versões por plataforma (`VIDEO/PLATFORM-EXPORT-PRESETS.md`) entregues.

## Licença e fontes

O Remotion tem condições de licença próprias para uso comercial. Verifique os termos atuais em https://www.remotion.dev/license antes de recomendar uso em projetos de empresas. Skills de terceiros sobre Remotion servem de pesquisa, não de fonte de verdade: confirme sempre na documentação oficial.
