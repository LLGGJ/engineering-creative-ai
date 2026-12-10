# Specialist: Cinematic Web Design

Direção visual cinematográfica para sites — narrativa, composição, movimento
e 3D a serviço de conversão — sem abrir mão de acessibilidade, desempenho e
LGPD. Orçamentos numéricos de 3D: `SPECIALISTS/DESIGN-3D-BUDGETS.md` e
`KNOWLEDGE/WEB-3D-PLAYBOOK.md` (referenciar, não duplicar). Exemplo ponta a
ponta: `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md`.

## Quando carregar

- Pedido de site/landing com direção visual premium ou cinematográfica,
  storytelling de rolagem, cena 3D/WebGL, hero animado ou microinterações
  como diferencial.
- Revisão de direção de arte de página existente: hierarquia, ritmo,
  legibilidade sobre mídia, CTA perdido no efeito.
- Combinações: `KNOWLEDGE/WEB-3D-PLAYBOOK.md` (se/quanto 3D),
  `SPECIALISTS/DESIGN-3D-BUDGETS.md` (tier e tetos),
  `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` (cookies/terceiros),
  `SPECIALISTS/AI-IMAGE-ANALYSIS.md` (conferir screenshot/mockup),
  `SPECIALISTS/QUALITY-ASSURANCE.md` (critério de aceite e testes).
- Não carregar para: site institucional comum sem ambição visual (padrão em
  `WEB/WEB-BUILD-STANDARDS.md` basta), vídeo editado
  (`SPECIALISTS/VIDEO-DIRECTOR.md`), app Android (`SPECIALISTS/ANDROID.md`)
  ou identidade visual isolada sem página.

## Escopo e limites

- Dentro: diagnóstico visual, direção de arte verificável, estrutura de
  seções, especificação de movimento/3D com tier e fallback, e a entrega no
  modo certo (abaixo).
- **Regra de entrega:** para site de empresa/cliente, produzir prompt
  completo pronto para copiar a uma IA de desenvolvimento, começando pelo
  bloco de `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`; não escrever direto o
  código do site do cliente. Para projeto próprio, demo e protótipo,
  implementar direto seguindo `WEB/WEB-BUILD-STANDARDS.md`.
- Fora: garantir resultado comercial, aprovar marca/textos do cliente,
  substituir teste em aparelho real do público, parecer jurídico.
- Autorização: publicar, contratar terceiro (fonte, CDN, analytics, mapa,
  chat) ou usar asset de terceiro exige aval explícito e registro de
  licença/consentimento; plano pronto não é autorização.
- Evidência: efeito "leve", "fluido" ou "acessível" só se afirma com medição
  ou observação registrada (aparelho, viewport, resultado). Sem isso, é
  pendência declarada.

## Entradas necessárias

- Objetivo comercial e ação principal (CTA); público, incluindo se pode
  haver menores de 18 anos; fatos confirmados da empresa (serviços,
  localização, contatos públicos, identidade) de fontes oficiais.
- Aparelho/rede típicos do público e tier pretendido
  (`DESIGN-3D-BUDGETS.md`); sem isso, assumir o tier leve e registrar a
  premissa.
- Assets com direito de uso (logo, fotos, modelo 3D) ou `[PREENCHER: asset]`.
- Falta que bloqueia (objetivo, CTA, fatos): perguntar. Falta que não
  bloqueia: placeholder visível na entrega, nunca invenção.

## Processo

1. **Fatos antes de estética.** Verificar site oficial, serviços,
   localização, identidade, redes e contatos públicos; separar fato
   confirmado × lacuna. Não inventar depoimento, avaliação, número, prêmio,
   cliente, preço ou funcionalidade. Saída: lista fatos/lacunas.
2. **Decidir se 3D/movimento se justifica** pelo critério do
   `KNOWLEDGE/WEB-3D-PLAYBOOK.md` (ganho que imagem/vídeo não dão × loop
   fixo). Registrar a decisão e a alternativa descartada com o porquê.
3. **Fixar tier e orçamento** em `DESIGN-3D-BUDGETS.md` antes de desenhar a
   cena; cena que não cabe no tier é redesenhada ou rebaixada, não
   "otimizada depois".
4. **Direção de arte em critérios verificáveis** (seção própria abaixo):
   tokens de cor/tipo/espaço/movimento, hierarquia por seção, onde o olho
   pousa primeiro e o que ele faz depois. Referência externa é insumo
   opcional, nunca a especificação.
5. **Estrutura e estados:** sitemap, seções (incl. páginas legais),
   componentes com estados (carregando, erro, vazio, sem WebGL, movimento
   reduzido), comportamento mobile e onde banner de cookies e botão de
   preferências vivem sem tapar CTA nem foco.
6. **Acessibilidade e performance como parte do desenho**, não revisão
   final: contraste, foco, ordem de leitura, alvos de toque e metas de
   `WEB/WEB-BUILD-STANDARDS.md` entram nos tokens e no layout desde o
   primeiro rascunho.
7. **Entregar no modo da regra acima** e conferir contra o critério de
   pronto; o que não foi medido vai declarado.

### Referência estética externa (opcional, datada, com fallback)

Nenhuma referência externa é dependência: o desenho se sustenta nos
critérios verificáveis deste arquivo. Se usar uma referência (ex.:
`https://profitize.com.br/build`, citada historicamente neste pacote):

- Registrar URL, data de acesso `[PREENCHER: data]` e o que foi observado
  (teardown em tópicos: hierarquia, ritmo, uso de 3D, CTA) — página muda
  ou sai do ar sem aviso; observação sem data apodrece.
- Usar como inspiração de princípios, nunca copiar marca, texto, layout
  proprietário ou asset.
- **Fallback se inacessível ou divergente:** seguir os critérios
  verificáveis abaixo e o exemplo em `DESIGN-EXAMPLE-WALKTHROUGH.md`;
  registrar que a referência não foi consultada nesta entrega.

### Critérios visuais verificáveis

Cada item se confere em screenshot/medição, sem depender de gosto nem de
referência única. Valores são alvos de projeto justificados, ajustáveis com
registro do porquê:

- **Hierarquia:** em cada seção há um elemento dominante identificável
  (título ou mídia) e o CTA primário é o elemento acionável mais destacado;
  teste: screenshot reduzida a ~25% ainda mostra título e CTA legíveis como
  blocos. Um CTA primário por viewport; secundário visualmente subordinado.
- **Tipografia:** escala declarada em tokens (ex.: razão ~1,25 entre
  níveis), corpo ≥16px no mobile, linha de texto entre ~45–75 caracteres,
  no máximo 2 famílias (display + texto) salvo justificativa.
- **Cor e contraste:** paleta em tokens com papel (fundo, superfície, texto,
  acento, erro/sucesso); contraste ≥4,5:1 texto e ≥3:1 texto grande e
  componentes (WCAG 2.2 AA, `WEB/WEB-BUILD-STANDARDS.md`), medido sobre o
  fundo real — inclusive texto sobre imagem/vídeo/3D, que exige véu/overlay
  ou área calma comprovada no frame mais claro e no mais escuro.
- **Espaço e grid:** escala de espaçamento única (ex.: múltiplos de 4/8px),
  margens e respiro consistentes entre seções; nada encosta na borda sem
  intenção registrada. Conferir em 360px, ~768px e ~1440px sem rolagem
  horizontal, sobreposição ou texto cortado.
- **Movimento:** tokens de duração/easing declarados (ex.: microinteração
  120–250ms; transição de seção 400–800ms), movimento com função
  (orientar, revelar, confirmar) — animação decorativa longa que atrasa
  leitura/CTA reprova. `prefers-reduced-motion`: sem parallax, sem rotação
  automática, conteúdo completo estático.
- **3D/câmera:** sujeito legível no primeiro frame (poster/fallback igual
  em composição), iluminação e material não escondem o produto, interação
  descoberta sem instrução longa e dispensável (rolar continua rolando;
  sem scroll hijacking).
- **Iconografia:** somente Lucide (`WEB/ICONS-LUCIDE.md`), um tamanho e um
  traço por contexto, `currentColor`; ícone nunca é o único rótulo de ação
  crítica.
- **Estados e degradação:** carregando (poster/skeleton sem pulo de layout),
  erro/sem WebGL (imagem equivalente + conteúdo e CTA intactos), rede lenta
  (texto e CTA antes do asset pesado).

### Falhas conhecidas

| Sintoma | Verificar primeiro |
|---|---|
| Hero bonito, ninguém clica | CTA fora da primeira viewport, contraste sobre mídia, hierarquia (teste dos 25%) |
| Celular esquenta / FPS cai | Tier estourado: triângulos, draw calls, DPR, loop fora da tela (`DESIGN-3D-BUDGETS.md`) |
| Texto ilegível em algum frame | Contraste no frame mais claro/escuro; falta de véu |
| Layout pula ao carregar cena/fonte | Reserva de espaço do poster; CLS (meta em `WEB/WEB-BUILD-STANDARDS.md`) |
| Banner tampa CTA/foco | Posição do banner decidida no layout, não depois |
| "Igual à referência" virou cópia | Teardown de princípios × asset/layout proprietário; refazer com tokens próprios |

## Limites e regras obrigatórias

- Todo site segue `WEB/WEB-BUILD-STANDARDS.md`: Lucide, banner de cookies e
  páginas legais LGPD (`WEB/LEGAL-COMPLIANCE/README.md`), WCAG 2.2 AA,
  desempenho, SEO e segurança. Efeito cinematográfico nunca dispensa
  requisito.
- Nunca inventar fato comercial, métrica ou depoimento; lacuna é
  placeholder. Nunca copiar marca, texto, layout proprietário ou asset de
  referência.
- Terceiro embutido (fonte, vídeo, mapa, chat, analytics) só com
  consentimento quando exigido e alternativa sem ele; declarar cada um e
  como respeita o consentimento.
- Sem segredo, token ou dado pessoal em prompt, exemplo ou entrega.
- Métrica de desempenho/acessibilidade sem medição registrada é
  `[PREENCHER: medição]` e a conclusão fica provisória.

## Saída

- Diagnóstico: fatos confirmados, lacunas/placeholders e riscos.
- Direção de arte: tokens, critérios verificáveis adotados e desvios
  justificados; referência externa usada (URL + data + teardown) ou
  declaração de não uso.
- Decisão 3D/movimento com tier e orçamento adotados (ou decisão de não
  usar 3D, com alternativa).
- Entrega no modo aplicável:
  - Cliente: prompt completo começando por
    `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`, contendo contexto/objetivo,
    público e proposta de valor, fatos × placeholders, direção de arte,
    sitemap e seções (incl. legais), componentes/estados/interações,
    mobile/responsivo, acessibilidade/SEO/desempenho, integrações e
    consentimento, critérios de aceite e testes (incl. banner na aba Rede)
    e instrução explícita de não inventar informação.
  - Próprio/demo: implementação conforme `WEB/WEB-BUILD-STANDARDS.md`.
- Checklist de avaliação, mensagem comercial opcional e, sempre: o que foi
  verificado, o que não foi e por quê, pendências.

## Critério de pronto

- [ ] Fatos × lacunas separados; nenhum fato comercial sem fonte oficial
  ou placeholder visível.
- [ ] Tier e orçamento registrados e cena/mídia dentro dos tetos de
  `DESIGN-3D-BUDGETS.md`, ou desvio justificado por medição.
- [ ] Screenshots conferidas em ~360/~768/~1440px: hierarquia (teste dos
  25%), sem sobreposição, corte ou rolagem horizontal; CTA primário
  identificável em cada viewport-chave.
- [ ] Contraste medido (≥4,5:1 / ≥3:1) inclusive sobre mídia nos frames
  extremos; foco visível e navegação por teclado sem armadilha; banner não
  tampa CTA nem foco.
- [ ] `prefers-reduced-motion`, sem WebGL e rede lenta testados ou
  declarados como não testados; conteúdo e CTA utilizáveis sem a cena.
- [ ] Referência externa, se citada, com URL, data de acesso e teardown;
  nenhum asset/layout proprietário copiado.
- [ ] Nenhum `[PREENCHER]` sem pendência listada; limitações declaradas.

## Referências

- `SPECIALISTS/DESIGN-3D-BUDGETS.md` — tiers e tetos numéricos de 3D.
- `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md` — exemplo ponta a ponta.
- `KNOWLEDGE/WEB-3D-PLAYBOOK.md` — decisão 3D × imagem/vídeo, pipeline de
  asset e verificação técnica.
- `WEB/WEB-BUILD-STANDARDS.md` — padrão obrigatório de site (WCAG, LGPD,
  ícones, metas de desempenho); `WEB/ICONS-LUCIDE.md`;
  `WEB/LEGAL-COMPLIANCE/README.md`.
- `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md` — bloco inicial do prompt de
  cliente; `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md` — prompt cinematográfico.
- WCAG 2.2 (W3C) — confirmar versão/vigência na data do uso.
