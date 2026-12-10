# Specialist: Design — exemplo ponta a ponta (walkthrough)

Exemplo trabalhado, **inteiramente fictício**, de como
`SPECIALISTS/CINEMATIC-WEB-DESIGN.md` + `SPECIALISTS/DESIGN-3D-BUDGETS.md`
+ `KNOWLEDGE/WEB-3D-PLAYBOOK.md` se aplicam do briefing à verificação.
Nomes, números de negócio e medições abaixo são ilustrativos: num projeto
real, fato vem de fonte oficial, lacuna vira placeholder e medição vem de
aparelho real. Pseudocódigo é ilustração de ciclo de vida, não código para
colar sem adaptar à biblioteca/versão em uso (confirmar na documentação
atual dela).

## Quando carregar

- Primeira aplicação do especialista cinematográfico, ou dúvida de "como
  isso fica na prática" (decisão de tier, tokens, fallback, aceite).
- Não substitui os arquivos acima: em divergência, valem eles.

## 1. Briefing fictício

> "Oficina fictícia de bicicletas urbanas quer landing para agendar revisão.
> Público chega pelo celular, de rede social. Querem 'visual de cinema',
> bicicleta girando no hero. CTA: agendar pelo WhatsApp `[PREENCHER: número
> confirmado]`." Fatos confirmados (fictícios aqui): serviços = revisão e
> manutenção; cidade `[PREENCHER]`; sem depoimentos, preços ou avaliações
> confirmados → placeholders, não invenção.

Leitura do briefing: objetivo = agendamento; aparelho dominante = celular
fraco/médio; ambição visual alta, orçamento de desempenho baixo. Essa
tensão decide o resto.

## 2. Decisão: 3D, vídeo ou imagem?

| Opção | Ganho | Custo/risco | Veredito |
|---|---|---|---|
| Bicicleta 3D girável no hero | Usuário gira e vê detalhes — ganho que imagem não dá | Asset, GPU, fallback obrigatórios | **Sim, tier médio** (ver §3) |
| Vídeo em loop do giro | Movimento idêntico para todos, previsível | Peso de vídeo, sem interação | Alternativa se o modelo não couber no tier |
| Foto tratada + parallax leve | Mais leve de todos | Sem "cinema" pedido | Fallback estático (poster) de qualquer forma |

Critério do playbook aplicado: há interação real (girar), logo 3D se
justifica — desde que caiba no orçamento do celular do público. Se o
modelo disponível estourar o tier e não puder ser simplificado, a decisão
muda para vídeo e isso se registra, não se força o 3D.

## 3. Tier e orçamento adotados

Tier **médio** (`DESIGN-3D-BUDGETS.md`), porque o público é celular
fraco/médio e a cena é um objeto herói, não um ambiente:

- Até ~300 mil triângulos visíveis, ~100 draw calls, GLB comprimido até
  ~5 MB, textura 1024² (2048² só no quadro/herói se medir bem), DPR ≤2,
  30 FPS estáveis no celular-alvo.
- Poster estático com a mesma composição carrega primeiro; GLB entra sob
  demanda sem bloquear título, texto nem CTA (LCP fora da cena).
- Variante de degradação: poster + sem giro automático em
  `prefers-reduced-motion`; imagem equivalente sem WebGL.

Registro no projeto: `[PREENCHER: tier médio; aparelho de medição; tetos
adotados]` — aqui, fictício; no real, preenchido antes de produzir a cena.

Conta trabalhada (valores fictícios, método real): modelo candidato da
bicicleta com 260 mil triângulos + chão/pedestal 55 mil = **315 mil >
300 mil do tier médio ⇒ reprova no papel**, antes de qualquer código.
Saídas avaliadas: simplificar rodas/cenário até o total ≤300 mil (ex.:
bicicleta 225 mil + pedestal 40 mil = 265 mil, margem para o resto da
cena), ou cair para vídeo do giro. Texturas: quadro 2048² + demais
1024² somam, descomprimidas em RGBA8, ≈16 MiB + 4 MiB por mapa 1024²
(+~1/3 com mipmaps) — estimativa para decidir, não medição de GPU; se o
aparelho-alvo sofrer, o primeiro corte é o mapa do quadro para 1024²
(≈4 MiB). FPS: alvo declarado de 30 no celular ⇒ orçamento de ~33,3 ms
por frame; é meta da ficha, só vira resultado com medição no aparelho.

## 4. Direção de arte em tokens verificáveis

Sem depender de referência externa (nenhuma foi necessária; se uma fosse
usada, entraria com URL, data e teardown, conforme
`CINEMATIC-WEB-DESIGN.md`):

- **Cor:** fundo grafite, superfície um tom acima, texto quase-branco,
  acento único (ex.: âmbar) reservado a CTA e detalhes — contraste medido
  ≥4,5:1 texto / ≥3:1 componentes, inclusive sobre o poster/cena com véu
  escuro atrás do título.
- **Tipo:** display condensada para títulos, sans legível para texto;
  corpo ≥16px, escala ~1,25, linha ~45–75 caracteres.
- **Espaço:** escala 4/8px; hero com título, subtítulo de uma frase e CTA
  primário único na primeira viewport de 360px; bicicleta como elemento
  dominante sem empurrar o CTA para fora.
- **Movimento:** entrada do hero 400–600ms com easing suave, giro lento
  opcional que para ao primeiro toque/arrasto, microinterações 120–250ms;
  reduced-motion: tudo estático, conteúdo completo.
- **Ícones:** Lucide, um traço/tamanho por contexto, sempre com rótulo
  textual nas ações.

Teste rápido de hierarquia: screenshot do hero reduzida a ~25% — título e
CTA continuam identificáveis como blocos; se a bicicleta "grita" mais que
o CTA, a composição reprova e se ajusta escala/véu, não o gosto.

## 5. Estrutura e estados

1. Hero: título, proposta de valor (fato confirmado), CTA agendar, cena 3D
   com poster, indicação discreta de "arraste para girar".
2. Serviços (só os confirmados; resto placeholder), como funciona em 3
   passos, prova social **somente** se houver fonte — aqui, placeholder.
3. FAQ curta, localização/horário `[PREENCHER]`, CTA final repetido.
4. Páginas legais e banner de cookies conforme
   `WEB/WEB-BUILD-STANDARDS.md`, posicionados sem tapar CTA nem foco;
   terceiro (mapa, chat, analytics) só após consentimento quando exigido.

Estados desenhados desde o início: carregando (poster no espaço final, sem
pulo), erro/sem WebGL (poster + conteúdo intacto), reduced-motion
(estático), rede lenta (texto/CTA primeiro, GLB depois ou sob toque).

## 6. Pseudocódigo do ciclo de vida da cena

Ilustra as obrigações do tier; nomes de API variam por biblioteca:

```text
poster visível desde o HTML (mesma caixa da cena, sem CLS)
se reduced-motion ou sem WebGL ou economia de dados:
    manter poster; não baixar GLB; fim
senão, quando hero perto da viewport e página ociosa:
    baixar GLB (comprimido) -> montar cena com DPR = min(dpr, 2)
    trocar poster pela cena sem mudar layout
loop de render:
    renderizar só se cena visível E aba ativa E (girando ou interagindo)
    pausar fora de viewport / visibilitychange
interação:
    arrastar gira; rolagem da página nunca é sequestrada
    teclado/leitor de tela: canvas decorativo + texto equivalente fora dele
falha (asset 404, contexto perdido):
    voltar ao poster, registrar erro, CTA intacto
saída da página / troca de rota:
    liberar geometrias, texturas e contexto (dispose)
```

## 7. Verificação (com "reprova se")

| Conferência | Como | Reprova se |
|---|---|---|
| Orçamento | Peso na aba de rede; triângulos/draw calls reportados pela cena | Acima do teto do tier médio sem justificativa medida |
| FPS | Overlay de stats no celular-alvo, cena interagindo | Abaixo de ~30 sustentados ou oscilando com quedas |
| Hierarquia | Screenshots 360/768/1440px + teste dos 25% | CTA fora da 1ª viewport mobile ou ilegível como bloco |
| Contraste | Medição sobre fundo real e frames extremos da cena | <4,5:1 texto ou <3:1 componente/CTA |
| Teclado/foco | Tab pela página inteira, banner incluso | Foco invisível, preso ou tapado pelo banner |
| Reduced-motion | Emular a preferência e recarregar | Giro/parallax automáticos ou conteúdo faltando |
| Sem WebGL / asset quebrado | Desligar WebGL; bloquear o GLB | Tela branca, buraco no layout ou CTA morto |
| LCP/CLS | Medição com a cena presente (metas em `WEB/WEB-BUILD-STANDARDS.md`) | LCP esperando o GLB ou layout pulando na troca do poster |
| Fatos | Confrontar textos com a lista fato × lacuna | Preço/depoimento/número sem fonte nem placeholder |

Resultado fictício deste exemplo: nada foi executado nem medido — num
projeto real, cada linha vira evidência registrada (aparelho, viewport,
valor) ou pendência declarada. Declarar "leve e acessível" sem essa tabela
preenchida viola `CINEMATIC-WEB-DESIGN.md`.

## 8. Entrega

- **Se fosse cliente:** prompt completo começando por
  `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`, com briefing, fatos ×
  placeholders, tokens, tier/orçamento, estrutura, estados, fallback e a
  tabela de verificação como critérios de aceite — sem escrever o código do
  site do cliente.
- **Se fosse demo própria:** implementação direta seguindo
  `WEB/WEB-BUILD-STANDARDS.md`, com a mesma tabela como critério de pronto.
- Sempre: diagnóstico, decisão 3D com alternativa descartada, o que foi e
  o que não foi verificado, pendências com próximo passo.

## 9. Segundo exemplo: tier alto com variante mobile (fictício)

Portfólio fictício de estúdio, público desktop, cena-herói complexa.
Ficha declarada: **alto/cinematográfico** no desktop (≤1 milhão de
triângulos, ≤10 MB de GLB, textura até 2048², DPR ≤2, 60 FPS alvo
declarados ⇒ ~16,7 ms/frame) e **variante médio obrigatória** no celular
(≤300 mil, ≤5 MB, ≤1024² típico, 30 FPS alvo declarados), poster como
degrau final da escada de degradação (`DESIGN-3D-BUDGETS.md`).

Decisões que o exemplo ensina:

- A variante mobile é asset próprio (LOD + texturas menores), baixado
  **no lugar** do asset alto — baixar os dois reprova por peso dobrado.
- Composição e CTA idênticos nas duas variantes; o que muda é detalhe da
  cena, não a mensagem.
- Se o prazo cortar a variante mobile, o tier cai para médio em tudo ou
  a cena vira vídeo/poster no celular. Entregar a cena alta ao celular
  "por enquanto" é reprovação registrada, não etapa do plano.

Contraste com o exemplo da bicicleta: lá o celular mandava e o tier era
médio único; aqui o desktop manda, mas o orçamento mobile continua sendo
gate — tier alto nunca é licença para ignorar o aparelho fraco.

## 10. Folha passa/reprova preenchida (modelo fictício)

Como a tabela do §7 fica quando preenchida — valores inventados só para
mostrar o formato; num projeto real, cada "medido" aponta para evidência
(aparelho, viewport, ferramenta, data):

| Item | Orçamento declarado | Medido (fictício) | Veredito |
|---|---|---|---|
| Triângulos visíveis | ≤300 mil (médio) | 265 mil reportados pela cena | Passa |
| GLB total | ≤5 MB | 4,2 MB na aba de rede | Passa |
| Textura maior | 1024² (2048² só herói) | 1024² | Passa |
| FPS celular-alvo | 30 sustentados declarados | 30 na janela declarada, sem quedas | Passa |
| Reduced-motion | Estático completo | Poster, sem giro, CTA ok | Passa |
| Sem WebGL | Poster equivalente | Poster, layout sem buraco | Passa |
| Contraste sobre cena | ≥4,5:1 texto | 3,9:1 no frame mais claro | **Reprova** → véu mais forte e remediar |

Leitura: seis "passa" não compensam um "reprova" — a entrega só fecha
quando a linha do contraste passar com medição nova. É esse o uso da
folha: impedir que média boa esconda falha bloqueante.

## Critério de pronto (deste exemplo como modelo)

- [ ] Decisão 3D × vídeo/imagem registrada com critério, não preferência.
- [ ] Tier e tetos registrados antes da cena; fallback desenhado junto.
- [ ] Tokens e critérios visuais conferíveis em screenshot/medição.
- [ ] Tabela de verificação preenchida com evidência ou pendência honesta.
- [ ] Nenhum fato fictício do exemplo vazou para entrega real.

## Referências

- `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`, `SPECIALISTS/DESIGN-3D-BUDGETS.md`,
  `KNOWLEDGE/WEB-3D-PLAYBOOK.md`, `WEB/WEB-BUILD-STANDARDS.md`,
  `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`.
