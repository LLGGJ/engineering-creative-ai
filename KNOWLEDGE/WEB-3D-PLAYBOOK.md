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
