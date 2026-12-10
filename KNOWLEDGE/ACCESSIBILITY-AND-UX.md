# Acessibilidade e UX — fundamentos acionáveis

Conceitos para interface utilizável por gente de verdade, não só bonita na
captura. Padrão obrigatório de site (inclui WCAG): `WEB/WEB-BUILD-STANDARDS.md`;
esta ficha explica o porquê e serve também para app/documento/vídeo.

**Quando carregar:** tela nova, formulário, contraste duvidoso, navegação por
teclado/leitor de tela, texto alternativo, erro que o usuário não entende.

## Conceitos que mudam decisão

- **Perceber, operar, entender, robusto** — os quatro princípios das WCAG
  (W3C): conteúdo percebível, interface operável, informação compreensível,
  compatível com tecnologias assistivas. Quando importa: é o mapa para
  achar o que falta sem decorar critério por critério.
- **Contraste** — WCAG 2.2 nível AA pede razão mínima de 4,5:1 para texto
  comum e 3:1 para texto grande (fonte: W3C, WCAG 2.2, critério 1.4.3).
  Quando importa: texto cinza claro sobre branco e texto sobre foto/vídeo
  são os reprovações mais comuns; medir, não estimar no olho.
- **Não depender só de cor** — erro, sucesso e estado precisam de texto/
  ícone/posição além da cor. Quando importa: daltonismo e tela no sol
  apagam a diferença vermelho × verde (prática derivada das WCAG 1.4.1).
- **Teclado e foco** — tudo que o mouse/toque faz, o teclado faz, com foco
  visível e ordem lógica. Quando importa: modal que prende ou perde o
  foco, elemento clicável que não é botão/link de verdade.
- **Semântica antes de estilo** — botão é `<button>`, título é título,
  rótulo está ligado ao campo. Quando importa: leitor de tela e busca leem
  a semântica, não a aparência; `div` clicável é invisível para eles.
- **Texto alternativo com função** — alt descreve a informação da imagem,
  não "imagem de..."; imagem decorativa leva alt vazio. Quando importa:
  gráfico/logo sem alt some para quem não vê; alt repetido polui.
- **Alvo de toque e movimento** — alvos pequenos e animação sem pausa
  excluem quem tem limitação motora/vestibular; respeitar
  `prefers-reduced-motion`. Quando importa: ícone-botão minúsculo,
  carrossel automático, parallax sem alternativa (prática/WCAG 2.2).
- **Erro compreensível** — mensagem diz o que houve e como corrigir, perto
  do campo, sem apagar o que foi digitado. Quando importa: "erro 422" e
  formulário limpo após falhar são abandono garantido (prática).

## Passos

1. Estruture com semântica (títulos, botões, rótulos) antes do visual.
2. Meça contraste de texto/ícone essencial; ajuste até AA ou registre a
   exceção consciente.
3. Percorra só com teclado: ordem, foco visível, escapar de modal.
4. Confira alt de imagens informativas e alt vazio nas decorativas.
5. Teste zoom 200% e tela estreita: nada some, nada exige rolagem lateral
   para ler (prática de verificação).
6. Provoque os erros do formulário: mensagem clara, dado preservado.

## Erros comuns (armadilhas)

- Placeholder como único rótulo: some ao digitar e falha contraste.
- Foco removido (`outline: none`) sem substituto visível.
- Link "clique aqui" e botão só com ícone sem nome acessível.
- Vídeo/animação essencial sem legenda, pausa ou alternativa em texto.
- Declarar "acessível" por ter rodado uma ferramenta automática: ela pega
  parte dos problemas; teclado e leitura real pegam o resto (prática).

## Como verificar

- Navegação completa só por teclado, sem mouse, até concluir a ação principal.
- Contraste medido com ferramenta e valores registrados, não "parece ok".
- Leitor de tela (ou árvore de acessibilidade do navegador) lê títulos,
  botões e erros em ordem que faz sentido.
- Zoom 200%, `prefers-reduced-motion` ligado e tela de celular real.
- Sem essa verificação, escrever "acessibilidade não verificada: [o quê]".

## Referências internas

- Padrão de site e evidências: `WEB/WEB-BUILD-STANDARDS.md`.
- Performance que também é UX: `KNOWLEDGE/WEB-FUNDAMENTALS.md`.
- Legenda e áudio: `KNOWLEDGE/MEDIA-VIDEO-FUNDAMENTALS.md`.
