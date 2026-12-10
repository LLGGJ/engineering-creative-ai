# Web 3D — playbook de orçamentos e critérios

Conhecimento técnico para decidir **se** usar 3D, **quanto** ele pode custar
e **como provar** que ficou leve. Direção de arte, narrativa e padrões de
entrega cinematográfica são do especialista — não duplicar aqui:
`SPECIALISTS/CINEMATIC-WEB-DESIGN.md`. Padrão obrigatório de site (WCAG,
LGPD, ícones, evidências): `WEB/WEB-BUILD-STANDARDS.md`.

**Quando carregar:** página com cena/modelo 3D, escolha entre 3D × imagem ×
vídeo, asset GLB pesado, FPS baixo ou celular esquentando.

## Critério de decisão: 3D se justifica quando…

- O usuário ganha algo que imagem/vídeo não dão: girar o produto, configurar
  variante, explorar espaço, reagir ao cursor/scroll com profundidade real.
- Se o movimento é sempre o mesmo (loop fixo), **vídeo ou imagem animada
  costuma ser mais leve e previsível** que renderizar em tempo real.
- Sem fallback pensado (imagem estática equivalente), não entra: aparelho
  fraco, WebGL indisponível e `prefers-reduced-motion` são casos reais, não
  exceção.

### Exemplos de decisão (fictícios)

| Pedido fictício | Análise | Decisão |
|---|---|---|
| "Produto girável e trocável de cor" | Interação que imagem/vídeo não dão | 3D, tier pela ficha de `DESIGN-3D-BUDGETS.md` |
| "Fundo 3D girando em loop no hero" | Movimento sempre igual, sem interação | Vídeo/imagem animada; 3D reprova no critério de ganho |
| "Tour 3D do espaço, público no celular fraco" | Ganho real, aparelho fraco | 3D só se couber no tier baixo/médio com poster; senão, fotos + vídeo curto |
| "Cena cinematográfica desktop, celular também acessa" | Ganho desktop, risco mobile | Tier alto + variante médio/leve ou poster; sem variante, reprova |

## Orçamentos de partida (ajustar com medição)

Heurísticas para começar; o valor que vale é o medido no aparelho-alvo.
Registre o orçamento adotado no projeto: `[PREENCHER: tier e números]`.

| Item | Celular fraco/médio | Desktop |
|---|---|---|
| Triângulos visíveis na cena | até ~100–300 mil | até ~1 milhão |
| Draw calls por frame | até ~50–100 | até ~200–300 |
| Peso total dos modelos (GLB comprimido) | até ~2–5 MB | até ~10 MB |
| Texturas | 1024² típico, 2048² só no herói | até 2048², 4096² com justificativa |
| Pixel ratio (DPR) renderizado | limitar a 1,5–2 | limitar a 2 |
| FPS alvo sustentado | 30 estáveis > 60 oscilando | 60 |

Por que esses tetos: draw call custa CPU por chamada (muitos objetos
pequenos pesam mais que um objeto grande); textura descomprimida ocupa
memória de GPU proporcional à área (2048² ≈ 4× a de 1024²); DPR 3 num
celular quadruplica pixels sem ganho visível proporcional.

Estes números são **orçamento declarado de partida**, não fato de mercado
nem garantia: FPS alvo é meta a medir no aparelho mais fraco do público
(30 FPS ⇒ ~33,3 ms/frame; 60 ⇒ ~16,7 ms), e polígono/textura só contam
como cumpridos com valor reportado pela cena/ferramenta. A fonte dos
tiers nomeados — **baixo/leve, médio, alto/cinematográfico** —, da ficha
de orçamento, das contas de textura/polígonos, da escada de degradação
mobile e do gate passa/reprova é `SPECIALISTS/DESIGN-3D-BUDGETS.md`;
aqui fica o resumo para decidir, lá fica o teto que vale. Em divergência
entre resumo e ficha do projeto, vale a ficha registrada.

## Pipeline de asset (onde o peso nasce)

1. Modelar/preparar (ex.: Blender): escala e origem corretas, geometria só
   onde aparece, materiais compartilhados.
2. Exportar glTF/GLB; comprimir geometria (Draco/meshopt) e texturas
   (KTX2/Basis quando o pipeline suportar) — conferir suporte na
   documentação atual da biblioteca usada, sem assumir versão.
3. Níveis de detalhe (LOD) ou versão simplificada para celular quando o
   modelo herói estoura o orçamento.
4. Carregar sob demanda: cena fora da tela ou abaixo da dobra não baixa
   asset pesado antes do conteúdo principal; mostrar poster/fallback
   enquanto carrega, sem travar leitura nem CTA.

## Erros comuns

- Modelo "de vitrine" (milhões de triângulos, textura 4096² em tudo)
  publicado sem redução — bonito no desktop do autor, inutilizável no
  celular do cliente.
- Renderizar em loop contínuo mesmo com a cena fora da tela ou aba oculta:
  bateria e calor sem benefício. Pausar fora de viewport e em
  `visibilitychange`.
- Scroll hijacking e animação que bloqueia leitura/conversão; CTA esperando
  a cena carregar para existir.
- Sem tratamento de falha: contexto WebGL perdido, asset 404 ou GPU fraca
  viram tela branca em vez de fallback estático.
- Medir só no emulador/desktop e declarar "leve": emulador não reproduz GPU
  nem térmica de celular real.

## Passa/reprova técnico (resumo; gate completo em DESIGN-3D-BUDGETS.md)

- **Passa:** ganho do 3D registrado; tier e ficha declarados antes da
  cena; soma visível de triângulos/draw calls, maior textura e peso do
  GLB dentro do teto; FPS sustentado ≥ alvo declarado no aparelho-alvo;
  fallback mobile/reduced-motion/sem WebGL testado com CTA intacto; loop
  pausado fora de tela; evidência com aparelho/viewport/ferramenta.
- **Reprova (qualquer um):** loop fixo vendido como 3D necessário; cena
  alta entregue ao celular sem variante; teto ajustado depois de medir;
  "leve/fluido" sem medição ou só em emulador; asset alto e variante
  mobile baixados juntos; informação/ação só dentro do canvas; tela
  branca em falha de WebGL/asset.

Exemplo trabalhado de pipeline (fictício): modelo herói de 800 mil
triângulos e texturas 4096² chega para página de público celular médio.
Contra o tier médio (≤300 mil, ≤5 MB, 1024² típico) ele reprova em três
itens antes de abrir o editor. Pipeline correto: simplificar/LOD para
≤300 mil visíveis somados, reexportar texturas em 1024² (2048² só no
herói se medir bem), comprimir geometria/textura com suporte confirmado,
gerar poster da mesma composição e só então medir FPS/peso no aparelho.
Se a simplificação destruir o que o 3D tinha de ganho, a decisão volta
para vídeo/imagem — registrada, não forçada.

## Como verificar

- FPS e tempo de frame medidos na cena real (overlay de stats da biblioteca
  ou painel de performance do navegador), no aparelho mais fraco do
  público-alvo ou justificativa registrada de por que não foi possível.
- Peso transferido da página com e sem a cena (aba de rede), comparado ao
  orçamento adotado.
- Testes de degradação: WebGL desligado, rede lenta simulada,
  `prefers-reduced-motion` ativo, cena fora da tela (loop pausado).
- Conteúdo e CTA utilizáveis antes e sem a cena; LCP não pode ser refém do
  asset 3D (ver `KNOWLEDGE/WEB-FUNDAMENTALS.md`).

## Referências internas

- Direção cinematográfica e entrega: `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`,
  `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md`.
- Padrão de site e evidências: `WEB/WEB-BUILD-STANDARDS.md`.
- Vídeo como alternativa ao 3D: `VIDEO/README.md`.
