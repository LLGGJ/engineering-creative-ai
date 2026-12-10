# Specialist: Design 3D — orçamentos por tier

Tetos numéricos para decidir **quanto** uma cena 3D pode custar antes de
desenhá-la. Direção de arte e entrega: `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`.
Decisão 3D × imagem/vídeo, pipeline de asset e erros comuns:
`KNOWLEDGE/WEB-3D-PLAYBOOK.md` — este arquivo só fixa os tiers e o fallback,
alinhados aos orçamentos de partida do playbook (celular fraco/médio até
~100–300 mil triângulos e ~2–5 MB; desktop até ~1 milhão e ~10 MB).

> **Natureza dos números:** alvos de partida justificados, não medição nem
> garantia. O valor que vale é o medido no aparelho mais fraco do
> público-alvo. Registre no projeto: `[PREENCHER: tier, tetos adotados,
> aparelho de medição]`. Estourar um teto exige justificativa com medição,
> não preferência estética.

## Quando carregar

- Página com cena/modelo 3D, hero WebGL, configurador ou visualizador.
- Asset GLB pesado, FPS baixo, celular esquentando, LCP refém da cena.
- Junto de `CINEMATIC-WEB-DESIGN.md` (direção) e
  `KNOWLEDGE/WEB-3D-PLAYBOOK.md` (pipeline/verificação).
- Não carregar para: página sem 3D (desempenho geral é de
  `WEB/WEB-BUILD-STANDARDS.md`) nem vídeo editado
  (`SPECIALISTS/VIDEO-DIRECTOR.md`).

## Escopo e limites

- Dentro: escolha de tier, tetos por item, regra de degradação
  mobile/reduced-motion/sem WebGL e como provar que coube.
- Fora: modelagem, escolha de biblioteca/versão (confirmar na documentação
  atual da biblioteca usada), promessa de FPS em aparelho não medido.
- Evidência: número sem medição registrada (aparelho, viewport, cena) é
  alvo, não resultado.

## Tiers

Escolha pelo público e pelo ganho do 3D, não pela ambição visual. Na
dúvida entre dois tiers, comece pelo menor: subir com medição é fácil,
cortar cena pronta não é.

| Item | Leve | Médio | Cinematográfico |
|---|---|---|---|
| Uso típico | Hero com objeto simples, ícone 3D, fundo sutil | Produto girável/configurável, cena de seção | Experiência desktop-first, cena-herói complexa |
| Triângulos visíveis | até ~100 mil | até ~300 mil no celular; variante desktop até ~600 mil | até ~1 milhão **só desktop**; celular recebe variante médio/leve |
| Draw calls/frame | até ~50 | até ~100 celular / ~150 desktop | até ~200–300 desktop; celular no teto do tier da variante |
| Peso total dos modelos (GLB comprimido) | até ~2 MB | até ~5 MB | até ~10 MB desktop; variante celular dentro de ~5 MB |
| Texturas | até 1024² | 1024² típico, 2048² só no herói | até 2048²; 4096² só herói desktop com justificativa |
| Pixel ratio renderizado (DPR) | até 1,5 celular / 2 desktop | até 2 | até 2 (acima disso, custo de pixel sem ganho proporcional) |
| FPS alvo sustentado | 30 estáveis celular / 60 desktop | 30 estáveis celular / 60 desktop | 60 desktop; celular na meta da variante |
| Carregamento | Sob demanda, fora do caminho do LCP | Sob demanda + poster | Progressivo por seção; nunca bloqueia conteúdo/CTA |

Por que esses tetos (mesma justificativa do playbook): draw call custa CPU
por chamada — muitos objetos pequenos pesam mais que um grande; textura
descomprimida ocupa memória de GPU proporcional à área (2048² ≈ 4× a de
1024²); DPR alto multiplica pixels renderizados sem ganho visível
proporcional; 30 FPS estáveis percebem-se melhor que 60 oscilando com
quedas. Peso de modelo é orçamento de rede e de parse: em conexão móvel
fraca, 5 MB de GLB competem com fonte, imagem e script pelo mesmo cano.

Regras que valem em qualquer tier:

- O teto é da **cena visível somada** (todos os modelos em tela), não por
  arquivo isolado.
- Asset pesado não entra no carregamento inicial se está abaixo da dobra
  ou fora da tela; poster/fallback aparece antes, sem pulo de layout.
- Loop de render pausa fora de viewport e com aba oculta; cena parada não
  consome bateria.
- Conteúdo, CTA e LCP não esperam a cena: se o 3D atrasa, a página já
  funciona sem ele.

## Fallback obrigatório (mobile, reduced-motion, sem WebGL)

Fallback não é versão pobre: é a mesma mensagem, composição equivalente e
CTA idêntico, sem o custo do tempo real.

| Condição | Comportamento |
|---|---|
| Celular fraco / GPU limitada / tier cinematográfico | Variante médio/leve (LOD/modelo simplificado, textura menor, DPR menor) ou imagem/vídeo equivalente |
| `prefers-reduced-motion` | Sem rotação automática, parallax ou câmera animada; frame estático (poster) ou interação só sob ação explícita do usuário, com conteúdo completo |
| WebGL indisponível ou contexto perdido | Imagem estática equivalente + texto/CTA intactos; nunca tela branca ou buraco no layout |
| Asset falha (404, rede) | Mesmo fallback estático; erro registrado, página utilizável |
| Rede lenta / economia de dados | Não baixar o GLB pesado automaticamente; poster + opção explícita de carregar o 3D quando fizer sentido |
| Teclado/leitor de tela | Cena é decorativa ou tem alternativa textual equivalente; nenhuma informação/ação existe só dentro do canvas |

## Processo

1. Classificar o ganho do 3D (playbook) e escolher o tier pelo aparelho
   mais fraco do público; registrar `[PREENCHER: tier e tetos]`.
2. Orçar antes de produzir: estimar triângulos/draw calls/peso do asset
   pretendido contra o teto; se não cabe, simplificar modelo, fundir
   objetos/materiais, reduzir textura ou rebaixar o tier.
3. Preparar variante de degradação (LOD, textura menor ou poster) junto da
   cena principal, não como remendo posterior.
4. Implementar ciclo de vida: carregar sob demanda, pausar fora de tela,
   limitar DPR, tratar falha de contexto/asset (pseudocódigo em
   `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md`).
5. Medir e comparar com o teto; estouro vira corte ou justificativa
   registrada com a medição.

## Como verificar

- FPS/tempo de frame na cena real (overlay de stats ou painel de
  performance do navegador), no aparelho mais fraco do público ou
  justificativa registrada da impossibilidade; emulador não prova GPU nem
  térmica.
- Peso transferido com e sem a cena (aba de rede) × teto do tier;
  triângulos e draw calls reportados pela biblioteca/cena, não estimados
  de memória.
- Degradação testada: WebGL desligado, `prefers-reduced-motion`, rede
  lenta simulada, cena fora da tela (loop pausado), asset removido.
- LCP/CLS dentro das metas de `WEB/WEB-BUILD-STANDARDS.md` com a cena
  presente; poster reserva o espaço final.

## Limites e regras obrigatórias

- Nunca declarar "leve/fluido" sem medição registrada; alvo ≠ resultado.
- Nunca entregar tier cinematográfico ao celular sem variante que caiba
  nos tetos de médio/leve.
- Nunca esconder informação ou ação só no canvas 3D.
- Número novo fora desta tabela entra como `[PREENCHER: alvo e
  justificativa]`, nunca como fato de mercado.

## Saída

- Tier escolhido com justificativa (público, aparelho, ganho do 3D).
- Tabela de tetos adotados × medidos, com aparelho/ambiente da medição.
- Descrição do fallback por condição e resultado dos testes de degradação.
- Pendências: o que não foi medido e em qual aparelho falta medir.

## Critério de pronto

- [ ] Tier e tetos registrados antes da produção da cena.
- [ ] Triângulos, draw calls e peso medidos dentro do teto, ou desvio com
  justificativa e medição anexadas.
- [ ] FPS sustentado medido no aparelho-alvo (ou impossibilidade
  justificada) e loop pausado fora de tela comprovado.
- [ ] Fallback mobile/reduced-motion/sem WebGL testado com conteúdo e CTA
  intactos.
- [ ] LCP/CLS com a cena dentro das metas de
  `WEB/WEB-BUILD-STANDARDS.md`, ou desvio declarado.

## Referências

- `KNOWLEDGE/WEB-3D-PLAYBOOK.md` — decisão, pipeline e verificação.
- `SPECIALISTS/CINEMATIC-WEB-DESIGN.md` — direção de arte e entrega.
- `SPECIALISTS/DESIGN-EXAMPLE-WALKTHROUGH.md` — exemplo com tier aplicado.
- `WEB/WEB-BUILD-STANDARDS.md` — metas de desempenho e acessibilidade.
