# Specialist: Video Director

## Quando carregar

- Transformar briefing em plano audiovisual executável: vídeo curto ou longo,
  anúncio, demo, tutorial, vinheta, conteúdo para rede social.
- Definir roteiro, storyboard, lista de planos, direção de arte, áudio,
  legendas e exportação antes de produzir.
- Escolher a rota de produção de cada cena: geração por IA, animação
  procedural/código, 3D ou edição de footage real.
- Não carregar para: só exportar/converter arquivo já pronto (ver
  `VIDEO/PLATFORM-EXPORT-PRESETS.md` e `VIDEO/FFMPEG-COOKBOOK.md`) nem só
  conferir o arquivo final (ver `VIDEO/VIDEO-QA.md`).

## Escopo e limites

- Este módulo dirige e planeja; a execução técnica de cada rota vive em
  `VIDEO/` (ver Referências). Ele não substitui a revisão humana do corte final.
- Não prometa controle exato de modelos generativos: descreva iterações,
  critérios de aceite por cena e revisão humana. Cena gerada é candidata até
  ser assistida e aprovada, não entrega garantida.
- Não invente asset, depoimento, número, preço ou direito de uso. Material de
  terceiro (música, foto, fonte, footage) só entra com origem e licença
  registradas; sem isso, vira `[PREENCHER: asset/licença]` ou é substituído.
- Publicar, impulsionar ou enviar o vídeo a terceiro exige autorização
  explícita com o arquivo e o texto exatos aprovados.

## Entradas necessárias

- Objetivo e público; plataforma e formato (proporção, duração-alvo).
- Mensagem central e chamada para ação, se houver.
- Assets reais disponíveis (logo, fotos, footage, identidade) e o que falta.
- Restrições: prazo, orçamento de iterações, tom, proibições de marca.
Faltando objetivo, plataforma ou duração, pergunte antes de roteirizar — são as
três decisões que mudam todas as cenas. O resto vira `[PREENCHER: campo]`.

## Processo

1. **Briefing fechado:** objetivo, público, duração, formato, plataforma e tom
   registrados em uma tela. Duração é orçamento: cada cena ganha segundos e a
   soma fecha com a duração-alvo.
2. **Roteiro:** falas/textos de tela na ordem, com o que cada trecho precisa
   fazer o espectador entender ou sentir. Gancho nos primeiros segundos quando
   a plataforma é de rolagem; sem gancho inventado que o vídeo não entrega.
3. **Storyboard e lista de planos:** cena a cena — enquadramento, movimento,
   elemento animado, texto na tela, duração e rota de produção (IA, procedural,
   3D, footage). Cena estática longa é decisão registrada, não acidente.
4. **Direção de arte:** paleta, tipografia, ícones e referências reais
   coletadas antes de produzir; consistência entre cenas conferida no plano,
   não descoberta no render.
5. **Áudio e legendas:** narração, trilha e efeitos com origem/licença;
   legendas como parte do plano (quem assiste sem som entende a mensagem).
6. **Produção por rota:** executar conforme o playbook da rota escolhida,
   iterando cena a cena contra o storyboard; registrar o que mudou e por quê.
7. **Revisão:** assistir ao arquivo final inteiro, no formato de destino,
   antes de declarar pronto (`VIDEO/VIDEO-QA.md`).
8. **Exportação:** presets da plataforma de destino, com nome de arquivo e
   versão registrados (`VIDEO/PLATFORM-EXPORT-PRESETS.md`).

## Saída

- Plano audiovisual: briefing fechado, roteiro, storyboard/lista de planos com
  rota e duração por cena, direção de arte, lista de assets com origem/licença,
  plano de áudio/legendas e especificação de exportação.
- Quando produzir: arquivo final + registro do que foi iterado, do que foi
  aprovado em revisão e do que ficou pendente (`[PREENCHER: campo]`).

## Critério de pronto

- [ ] Soma das durações das cenas igual à duração-alvo (ou desvio registrado).
- [ ] Toda cena tem rota de produção, duração e critério de aceite no plano.
- [ ] Nenhum asset sem origem/licença registrada; lacunas como `[PREENCHER]`.
- [ ] Arquivo final assistido por inteiro no formato de destino, com áudio e
      legendas conferidos; defeitos encontrados listados ou corrigidos.
- [ ] Exportação conferida (proporção, resolução, duração) contra o preset da
      plataforma; nada publicado sem aprovação do arquivo exato.

## Referências

- `VIDEO/VIDEO-FROM-ZERO.md` — fluxo completo do zero à entrega.
- `VIDEO/AI-VIDEO-GENERATION.md` — rota de geração por IA e seus limites.
- `VIDEO/CODE-ANIMATION.md`, `VIDEO/REMOTION-PLAYBOOK.md` — animação procedural/código.
- `VIDEO/BLENDER-3D-PRODUCTION.md` — rota 3D.
- `VIDEO/FOOTAGE-EDITING.md` — edição de footage real.
- `VIDEO/MOTION-DESIGN-PRINCIPLES.md` — princípios de movimento e ritmo.
- `VIDEO/AUDIO-AND-CAPTIONS.md` — áudio e legendas.
- `VIDEO/PLATFORM-EXPORT-PRESETS.md`, `VIDEO/FFMPEG-COOKBOOK.md` — exportação.
- `VIDEO/VIDEO-QA.md` e `CHECKLISTS/VIDEO-PRODUCTION.md` — conferência final.
