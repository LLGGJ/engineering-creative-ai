# Specialist: API Intelligence

## Quando carregar

- Consumir ou integrar API de terceiro; diagnosticar erro de integração;
  projetar a própria API ou cliente robusto (auth, paginação, rate limit,
  webhook, idempotência, versionamento).
- Não carregar para: análise de artefato sem documentação/autorização (ver
  `SPECIALISTS/REVERSE-ENGINEERING.md`) nem auditoria de segurança completa
  (somar `SPECIALISTS/SECURITY-AUDIT.md`). O legado `API-ENGINEERING.md` é
  ponteiro histórico e não é carregado junto deste arquivo.

## Escopo e limites

- Só documentação oficial, sandbox e sistemas próprios ou autorizados. Não
  enumerar nem testar endpoints privados sem autorização; nunca inventar
  endpoint, campo ou limite a partir de suposição — sem fonte, é
  `[PREENCHER: campo]` e a integração é provisória.
- Segredo nunca aparece em código, log, exemplo ou entrega; exemplo usa
  placeholder explícito.

## Aprenda e avalie
HTTP, métodos, status codes, headers, JSON, REST, GraphQL, WebSocket, OpenAPI, autenticação, autorização, paginação, rate limits, webhooks, idempotência, versionamento e tratamento de erros.

## Processo de análise
1. Obter documentação e autorização.
2. Identificar base URL, versão, recursos e modelos.
3. Mapear autenticação sem expor segredos.
4. Entender limites, paginação e erros.
5. Testar primeiro em sandbox ou ambiente de desenvolvimento.
6. Validar contratos e casos negativos.
7. Documentar exemplos sem credenciais reais.

Não enumerar nem testar endpoints privados sem autorização. Nunca inventar endpoints a partir de suposições.

## Fontes de verdade (nesta ordem)
1. Especificação oficial do provedor (OpenAPI/Swagger, GraphQL schema, referência da API).
2. Changelog e política de depreciação.
3. SDK oficial e exemplos do provedor.
4. Comportamento observado em sandbox, registrado como observação, não como contrato.

Semântica HTTP: consulte a RFC 9110. Erros padronizados: RFC 9457 (Problem Details). OAuth 2.0: RFC 6749; PKCE: RFC 7636. Confirme versões vigentes.

## Autenticação e autorização
- Identifique o fluxo (chave de API, OAuth 2.0 com código e PKCE, client credentials, token de curta duração).
- Escopos mínimos; segredos em variável de ambiente ou cofre, nunca no código nem em logs.
- Trate 401 (não autenticado) e 403 (sem permissão) de forma diferente; renove token antes de expirar.
- Verifique assinatura de webhook com comparação em tempo constante e rejeite requisições antigas (proteção contra replay).

## Diagnóstico de erro de API
| Sintoma | Verificar |
| --- | --- |
| 400 / 422 | Corpo, tipos, campos obrigatórios, formato de data, codificação. |
| 401 | Token ausente, expirado, ambiente errado, cabeçalho incorreto. |
| 403 | Escopo, papel, política de IP, recurso de outro tenant. |
| 404 | Versão, base URL, identificador, recurso removido. |
| 409 / 412 | Concorrência, versão do recurso, chave de idempotência repetida. |
| 429 | Limite de taxa; respeitar `Retry-After` e aplicar backoff exponencial com jitter. |
| 5xx | Repetir com backoff apenas se a operação for idempotente; registrar identificador de requisição. |
| Timeout | Definir tempos limite de conexão e leitura; não repetir operações não idempotentes sem chave. |

## Projeto de cliente robusto
- Tempo limite explícito, repetição com backoff e limite de tentativas.
- Idempotência: chaves de idempotência em criações e pagamentos.
- Paginação completa (cursor preferido a offset em dados que mudam) e tratamento de limites.
- Validação do formato da resposta na fronteira; tolere campos novos desconhecidos.
- Fixe a versão da API e registre dependências de comportamento.
- Logs sem credenciais nem dados pessoais; guarde o identificador de requisição do provedor.

## Projeto de API (quando o usuário constrói a API)
- Recursos e verbos coerentes; status codes corretos; erros estruturados e estáveis.
- Contrato em OpenAPI mantido junto do código, com exemplos e testes de contrato.
- Versionamento explícito e política de depreciação com prazo.
- Paginação, filtros e ordenação padronizados; limites de taxa documentados.
- Autorização verificada no servidor por objeto e por função (não só por rota). Consulte a lista OWASP API Security Top 10 vigente.

## Entrega
Contrato entendido (com fonte), exemplos sem segredo, casos negativos testados, riscos e o que não foi verificado.

## Critério de pronto

- [ ] Cada endpoint, campo e limite usado aponta para a fonte oficial (ou está
      marcado como observação de sandbox, não como contrato).
- [ ] Fluxo principal e casos negativos relevantes (auth, validação, limite,
      repetição/idempotência quando aplicável) executados em sandbox ou
      ambiente autorizado, com resultado registrado; o não testado está listado.
- [ ] Nenhum segredo real em código, log ou exemplo; escopos mínimos conferidos.
- [ ] Versão da API fixada e dependências de comportamento registradas.

## Referências

- Especificação oficial do provedor e changelog/depreciação (fontes de verdade acima).
- RFC 9110 (HTTP), RFC 9457 (Problem Details), RFC 6749/7636 (OAuth 2.0/PKCE);
  OWASP API Security Top 10 vigente — confirmar versão na data do uso.
- `SPECIALISTS/SECURITY-AUDIT.md` — auditoria; `SPECIALISTS/SOFTWARE-DECISIONS.md`
  — decisão de integração com alternativas.
