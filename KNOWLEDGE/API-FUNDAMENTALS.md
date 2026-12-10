# APIs — fundamentos de contrato e integração

Conceitos para consumir ou projetar API sem surpresa. O processo de análise
(fontes de verdade, diagnóstico passo a passo, entrega) é
`SPECIALISTS/API-INTELLIGENCE.md` — esta ficha é o conhecimento que ele usa.

**Quando carregar:** integrar serviço de terceiro, erro HTTP recorrente,
webhook, paginação, limite de requisições, decidir retry, versionar API
própria.

## Conceitos que mudam decisão

- **Contrato** — operações, entradas, saídas, autenticação, erros e limites,
  idealmente em especificação legível por máquina (ex.: OpenAPI). Quando
  importa: documentação em prosa diverge do comportamento real; valide no
  ambiente autorizado, não só no texto.
- **Status HTTP como semântica** — 2xx sucesso; 4xx erro de quem chama
  (400 entrada inválida, 401 não autenticado, 403 autenticado sem permissão,
  404 não existe, 409 conflito, 422 válido na forma e inválido na regra,
  429 limite excedido); 5xx erro do servidor. Quando importa: retry só faz
  sentido em falha transitória (rede, 429, 5xx), nunca em 4xx de regra.
- **Idempotência** — repetir a mesma chamada não duplica efeito (chave de
  idempotência em criação/pagamento). Quando importa: qualquer POST com
  efeito financeiro ou criação — sem isso, timeout vira cobrança dupla.
- **Paginação** — cursor é estável sob inserção; offset/página pula ou
  repete itens quando a coleção muda durante a leitura. Quando importa:
  sincronizar lista grande ou que muda com frequência.
- **Limites e backoff** — rate limit é contrato, não obstáculo: respeitar
  `Retry-After`/headers de limite e esperar com backoff exponencial +
  jitter. Quando importa: rajada de retry transforma limite temporário em
  bloqueio.
- **Timeout e falha parcial** — toda chamada externa precisa de prazo; sem
  ele, um serviço lento trava o seu. Quando importa: definir o que o
  usuário vê quando a integração falha (degradar, enfileirar, avisar).
- **Webhook** — o servidor avisa você; trate como entrega *pelo menos uma
  vez*: verificar assinatura, responder rápido e processar de forma
  idempotente. Quando importa: confiar no payload sem verificar origem é
  aceitar ordem de qualquer um.
- **Versionamento** — mudança que quebra consumidor é versão nova ou campo
  novo opcional; remover/renomear campo em uso quebra quem integrou.
  Quando importa: API pública ou consumida por outro time/app já publicado.

## Erros comuns

- Retry infinito ou imediato em erro 4xx; retry de POST não idempotente.
- Guardar segredo/chave de API no código do navegador ou em repositório
  (ver `KNOWLEDGE/SECURITY-BASICS.md`).
- Assumir ordem/formato de lista sem paginação definida; ler "a primeira
  página" achando que é tudo.
- Tratar 200 com corpo de erro como sucesso sem checar o payload.
- Integrar direto em produção sem ambiente de teste/sandbox quando ele
  existe; inventar campo que a documentação não garante.

## Como verificar

- Chamada real em ambiente autorizado registrando status, headers
  relevantes e corpo (sem segredo no log).
- Casos de erro exercitados de propósito: entrada inválida, sem permissão,
  recurso inexistente, limite excedido, serviço fora/timeout.
- Repetir a chamada de criação e confirmar que não duplicou (idempotência).
- Webhook testado com evento repetido e assinatura inválida (deve recusar).

## Referências internas

- Processo de análise e diagnóstico: `SPECIALISTS/API-INTELLIGENCE.md`.
- Segredos e entrada não confiável: `KNOWLEDGE/SECURITY-BASICS.md`.
- Dados atrás da API: `KNOWLEDGE/DATA-FUNDAMENTALS.md`.
