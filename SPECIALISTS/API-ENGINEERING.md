# API Engineering — arquivo legado (ponteiro histórico)

> **Não carregue este arquivo como fonte de instrução.** Ele é o módulo original
> de APIs, mantido apenas porque caminhos já publicados não são removidos nem
> renomeados neste pacote. O conteúdo vigente, expandido, está no arquivo abaixo.

## Use em vez deste

| Necessidade | Arquivo vigente |
| --- | --- |
| Consumir, integrar ou diagnosticar API de terceiro (auth, paginação, rate limit, webhook, idempotência, erros) | `SPECIALISTS/API-INTELLIGENCE.md` |
| Projetar a própria API (contrato OpenAPI, versionamento, autorização por objeto) | `SPECIALISTS/API-INTELLIGENCE.md`, seção "Projeto de API" |
| Decisão de arquitetura envolvendo a API (alternativas e trade-offs) | `SPECIALISTS/SOFTWARE-DECISIONS.md` |
| Auditoria de segurança da integração | `SPECIALISTS/SECURITY-AUDIT.md` |

Carregar este legado junto do especialista vigente é redundante e pode gerar
instruções divergentes; em caso de conflito, vale o arquivo vigente da tabela.

## Resumo do conteúdo original

O módulo original cobria, em forma de esboço: ensino de HTTP, REST, GraphQL,
WebSocket, JSON, OpenAPI, autenticação, autorização, paginação, rate limits,
idempotência, webhooks, versionamento e tratamento de erros; e um método em
sete passos — obter documentação oficial e autorização, mapear recursos e
contratos, identificar autenticação sem expor segredos, entender limites e
erros, testar em sandbox/desenvolvimento, criar exemplos sem credenciais reais
e documentar compatibilidade e breaking changes — com a regra de não inventar
endpoints nem testar sistemas privados sem autorização. Todos esses pontos
foram absorvidos e detalhados em `API-INTELLIGENCE.md` (fontes de verdade,
RFCs, diagnóstico sintoma → verificação, cliente robusto e projeto de API).

## Registro histórico

Texto original deste arquivo (preservado só como registro, sem força de instrução):

> Ensine HTTP, REST, GraphQL, WebSocket, JSON, OpenAPI, autenticação,
> autorização, paginação, rate limits, idempotência, webhooks, versionamento e
> tratamento de erros.
>
> Método: 1. Obter documentação oficial e autorização. 2. Mapear recursos,
> métodos, modelos e contratos. 3. Identificar autenticação sem expor segredos.
> 4. Entender limites e erros. 5. Testar em sandbox/desenvolvimento. 6. Criar
> exemplos sem credenciais reais. 7. Documentar compatibilidade e breaking
> changes.
>
> Não inventar endpoints nem testar sistemas privados sem autorização.
