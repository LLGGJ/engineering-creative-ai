# Princípios de motion design

Use este módulo para decidir **como** o vídeo se move e se lê, independentemente da ferramenta (Remotion, After Effects, FFmpeg ou geração por IA). Para implementação em Remotion, veja `VIDEO/REMOTION-PLAYBOOK.md`.

## Hierarquia e foco
1. Um ponto focal por cena. O olhar deve saber para onde ir em menos de um segundo.
2. Uma ideia por cena. Se a cena precisa de duas frases longas, divida.
3. Contraste de tamanho e peso entre título, apoio e rodapé. Evite mais de 3 níveis tipográficos.
4. Movimento serve à informação: o que muda é o que importa. Não anime tudo ao mesmo tempo.

## Ritmo e duração
- **Gancho nos primeiros 1 a 3 segundos** para formatos curtos: mostre o resultado, a pergunta ou a promessa antes do logo.
- Cena de texto: tempo de leitura suficiente (cerca de 3 palavras por segundo como ponto de partida; teste com alguém que não conhece o texto).
- Entradas rápidas (6 a 15 frames a 30 FPS) e saídas ainda mais rápidas. Mantenha o conteúdo parado o suficiente para ser lido.
- Alterne ritmo: cena densa, respiro, cena densa. Corte no tempo da música ou da fala.
- Escalonamento (stagger) de 2 a 6 frames entre itens de uma lista dá ordem sem arrastar.

## Easing
- **Entrada:** ease-out (começa rápido, assenta suave).
- **Saída:** ease-in (acelera ao sair).
- **Movimento entre dois pontos:** ease-in-out.
- Evite movimento linear em objetos físicos. Reserve overshoot e bounce para momentos de energia, com moderação.
- Use a mesma família de curvas em todo o vídeo para dar identidade.

## Tipografia em vídeo
- No máximo duas famílias. Uma para destaque, outra para texto corrido.
- Tamanho legível em tela de celular: teste o quadro reduzido a cerca de 360 px de largura.
- Contraste mínimo de 4,5:1 entre texto e fundo; use sombra, faixa ou escurecimento do fundo quando o plano é variável.
- Linha curta: 2 linhas por legenda, até cerca de 40 caracteres por linha como ponto de partida.
- Texto em movimento só pára de se mover antes de ser lido.

## Margens seguras
- Mantenha títulos, rostos e legendas dentro de uma margem interna (comece com cerca de 5% nas laterais).
- Em formato vertical 9:16, plataformas colocam interface sobre as bordas inferior e lateral. Deixe a faixa inferior e a lateral direita livres de informação essencial e **confirme as áreas seguras atuais de cada plataforma**, pois mudam.
- Teste o enquadramento recortando o vídeo para 1:1 e 4:5 quando for republicar.

## Cor e identidade
- Paleta curta: base, destaque, neutro claro, neutro escuro e uma cor de alerta, se precisar.
- Use a identidade da marca fornecida. Não invente logotipo ou cor oficial.
- Trabalhe a cor em um espaço consistente e valide no arquivo exportado, não só no editor.

## Som
- Narração limpa, música abaixo da voz (referência de partida: música 12 a 20 dB abaixo da fala) e efeitos sonoros pontuais para marcar transições.
- Normalize o volume final ao padrão da plataforma (ver `VIDEO/PLATFORM-EXPORT-PRESETS.md`).
- Música e voz sintética têm direitos e termos próprios: registre a origem e a licença.

## Acessibilidade
- **Legendas sempre** em conteúdo com fala, preferencialmente com arquivo lateral (`.srt` ou `.vtt`) além da versão queimada.
- Evite flashes: nada pisca mais de 3 vezes por segundo (WCAG 2.3.1).
- Não dependa só de cor ou só de som para transmitir informação.
- Descrição em texto ou áudio dos elementos visuais essenciais quando o vídeo for informativo.

## Integridade
- Não invente depoimentos, números, prêmios ou clientes em roteiro ou arte.
- Se houver conteúdo gerado por IA, siga as regras de rotulagem da plataforma e informe o usuário.
- Pessoas reais, vozes e marcas só com permissão.

## Checklist de revisão de movimento
- [ ] Cada cena tem um foco e uma ideia.
- [ ] O gancho aparece nos primeiros segundos.
- [ ] Entradas com ease-out, saídas com ease-in, curvas consistentes.
- [ ] Texto legível no celular e dentro das margens seguras.
- [ ] Áudio equilibrado e normalizado.
- [ ] Legendas conferidas contra a fala.
- [ ] Sem flashes, sem informação só por cor ou som.
- [ ] Direitos de uso registrados.
