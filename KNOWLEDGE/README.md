# KNOWLEDGE — fichas de conhecimento acionável

Fichas curtas de conceitos que mudam decisão, para carregar **sob demanda** —
não são glossário nem substituem especialistas, workflows ou padrões
obrigatórios. Cada ficha responde: quando o conceito importa, qual erro
comum ele evita e como verificar na prática.

## Regra de carga

- Carregue **1 ficha por vez** (no máximo 2, se a tarefa cruzar dois temas).
- Se a tarefa já tem especialista/padrão próprio (ex.: `WEB/WEB-BUILD-STANDARDS.md`,
  `SPECIALISTS/API-INTELLIGENCE.md`), a ficha entra como apoio de conceito,
  nunca como substituta — em conflito, vale o padrão/especialista.
- Não carregue a pasta inteira "por precaução": o índice abaixo existe para
  escolher sem ler tudo.

## Índice: sinal na tarefa → ficha

| Sinal / dúvida | Ficha |
|---|---|
| "Por onde começo?", escopo confuso, decisão difícil de desfazer, teste que não prova nada | `FUNDAMENTALS.md` |
| Site lento, imagem pesada, cache, fonte travando render, Core Web Vitals | `WEB-FUNDAMENTALS.md` |
| Cena 3D no site, modelo GLB, FPS, "3D ou imagem/vídeo?" | `WEB-3D-PLAYBOOK.md` |
| Integrar API, erro HTTP, webhook, paginação, limite de requisições, retry | `API-FUNDAMENTALS.md` |
| Modelar tabelas, consulta lenta, SQL ou NoSQL, migração, backup | `DATA-FUNDAMENTALS.md` |
| Login, permissão, segredo vazado, entrada do usuário, header de segurança | `SECURITY-BASICS.md` |
| Vídeo pesado/borrado, codec, bitrate, áudio baixo, legenda, exportação | `MEDIA-VIDEO-FUNDAMENTALS.md` |
| Bug intermitente, "funciona aqui", regressão, o que testar, teste flaky | `TESTING-AND-DEBUGGING.md` |
| App Android fecha/perde estado, permissão negada, APK/AAB, emulador × aparelho | `ANDROID-FUNDAMENTALS.md` |
| Contraste, teclado/foco, leitor de tela, texto alternativo, erro de formulário | `ACCESSIBILITY-AND-UX.md` |
| Preço/lei/versão/estatística, comparar opções, fonte confiável, número na entrega | `RESEARCH-AND-SOURCES.md` |

## Formato de cada ficha

1. **Quando carregar** — gatilhos concretos.
2. **Conceitos que mudam decisão** — conceito + "quando isso importa".
   Afirmação externa cita a fonte; o resto é marcado como prática.
3. **Passos** — sequência curta de aplicação (quando a ficha pede ação).
4. **Erros comuns (armadilhas)** — sintoma reconhecível, não teoria.
5. **Como verificar** — medição ou teste executável; sem verificar, declarar
   "não verificado" em vez de afirmar.
6. **Referências internas** — onde está o processo/padrão completo.

Números citados são **orçamentos de partida** (heurísticas amplamente usadas),
não garantias: ajuste com medição no projeto real e registre o valor adotado.
Dado específico do projeto que não existe ainda entra como `[PREENCHER: campo]`.

## Manutenção

- Ficha nova só se houver sinal de tarefa recorrente que nenhuma ficha cobre;
  nome em inglês maiúsculo com hífens, como as existentes.
- Ao criar/editar ficha, atualize a tabela acima na mesma mudança.
- Conceito que virou processo passo a passo migra para `WORKFLOWS/` ou
  `SPECIALISTS/`; aqui fica só o conhecimento reutilizável.
