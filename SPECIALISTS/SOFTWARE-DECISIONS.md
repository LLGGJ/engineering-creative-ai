# Specialist: Software Decisions — matrizes de decisão e trade-offs

## Quando carregar
- Escolha de arquitetura, banco de dados, comunicação entre partes, cache, fila, dependência ou "construir × comprar/adotar".
- Estratégia de testes proporcional ao risco.
- Qualquer decisão cara de reverter: se desfazer leva mais de um dia de trabalho ou toca dados/contrato público, ela merece registro (ADR) antes da implementação.
- Não carregar para correção pontual sem alternativa relevante — aí vale o fluxo de bug em `SPECIALISTS/SOFTWARE-ENGINEERING.md`.

## Escopo e limites
- Matriz não decide sozinha: ela organiza critérios e evidências. Critério sem evidência é opinião e deve ser marcado como tal.
- Não inventar número (custo, latência, volume, preço de fornecedor) para preencher a tabela. Sem fonte ou medição, escreva `[PREENCHER: campo]` e trate a decisão como provisória.
- Exemplo fictício é marcado como fictício; ele demonstra o método e não prova nada sobre um sistema real.
- Preço, limite e capacidade de serviço de terceiro mudam: confirmar na fonte oficial na data da decisão e registrar a data.

## Método de decisão (5 passos)
1. **Problema e restrições:** o que precisa ser verdade, para quem, com que prazo/orçamento/equipe. Restrição não declarada vira surpresa depois.
2. **Alternativas reais:** pelo menos duas, incluindo "não fazer / manter o atual" quando ele existe. Alternativa de espantalho (feita para perder) invalida a comparação.
3. **Critérios com peso:** custo de construir, custo de operar, risco, reversibilidade, prazo, conhecimento da equipe. Peso definido antes de pontuar.
4. **Evidência por critério:** medição, protótipo, documentação oficial ou estimativa marcada como estimativa com sua base.
5. **Decisão registrada (ADR):** contexto, alternativas, escolha, consequências aceitas e o que faria a decisão ser revista.

## Registro de decisão (ADR) — template
```markdown
# ADR-[número]: [título curto da decisão]
- Data: [AAAA-MM-DD] · Status: proposta | aceita | substituída por ADR-[n]
- Contexto: [problema, restrições, o que muda se nada for feito]
- Alternativas consideradas: [A, B, manter atual — com o motivo de cada rejeição]
- Decisão: [o que foi escolhido]
- Consequências: [ganhos, custos aceitos, dívidas assumidas, o que fica mais difícil]
- Reversibilidade: [como desfazer e custo estimado; ou "irreversível porque..."]
- Revisar se: [condição observável que reabre a decisão]
```

## Matriz 1 — Monólito modular × microsserviços
| Critério | Monólito modular | Microsserviços |
| --- | --- | --- |
| Custo inicial | Menor: um deploy, uma transação, debug local | Maior: rede, contratos, observabilidade distribuída |
| Escala | Escala o todo; suficiente enquanto o gargalo não é isolado | Escala a parte quente, ao custo de operar N serviços |
| Consistência de dados | Transação local | Consistência eventual entre serviços; saga/idempotência obrigatórias |
| Equipe | Funciona com equipe pequena | Exige dono por serviço; sem dono, vira monólito distribuído |
| Falha | Falha derruba o todo | Falha parcial possível, mas modos de falha novos (timeout, cascata) |

Regra prática: começar monólito modular com fronteiras internas claras; extrair serviço quando houver evidência (gargalo medido, ritmo de deploy conflitante, dono de equipe distinto), não por antecipação. Reprova se: microsserviços sem observabilidade, sem idempotência e sem dono por serviço.

## Matriz 2 — Banco relacional (SQL) × documento/chave-valor (NoSQL)
| Critério | Relacional | Documento / chave-valor |
| --- | --- | --- |
| Forma dos dados | Estrutura estável, relações e junções | Documento autocontido, leitura por chave conhecida |
| Integridade | Constraints, chaves estrangeiras, transação multi-tabela | Integridade majoritariamente na aplicação |
| Consultas imprevistas | SQL ad hoc e relatório | Consulta nova pode exigir índice/modelo novo |
| Escala de escrita | Vertical e réplicas; particionamento é trabalho extra | Particionamento horizontal costuma ser nativo |
| Custo de errar | Migração de schema planejável (expand/contract) | Dado inconsistente espalhado é difícil de corrigir depois |

Regra prática: padrão é relacional; escolher NoSQL por padrão de acesso conhecido e medido (chave, volume, latência), não por "ser moderno". Os dois podem coexistir com dono claro por dado — nunca o mesmo dado com dois donos.

## Matriz 3 — Síncrono (requisição/resposta) × assíncrono (fila/evento)
| Critério | Síncrono | Assíncrono |
| --- | --- | --- |
| Resposta ao usuário | Imediata, com sucesso/erro na hora | Aceito ≠ concluído; exige estado consultável |
| Acoplamento | Quem chama espera e falha junto | Desacopla tempo; produtor não espera consumidor |
| Pico de carga | Pico vira erro/timeout | Fila absorve pico e processa no ritmo do consumidor |
| Complexidade | Menor | Idempotência, reprocessamento, fila morta (DLQ), ordem de mensagens |
| Depuração | Pilha única | Rastreio por identificador de correlação obrigatório |

Regra prática: síncrono para leitura e para o que o usuário precisa confirmar na hora; assíncrono para trabalho demorado, pico ou efeito colateral (e-mail, relatório, integração). Consumidor assíncrono sem idempotência reprova: mensagem repetida é caso normal, não exceção.

## Matriz 4 — Cache: onde e quando
| Nível | Ganha | Custa / risco |
| --- | --- | --- |
| Sem cache | Simplicidade, dado sempre atual | Latência e carga no banco a cada leitura |
| Cache na aplicação (memória) | Latência mínima | Inconsistente entre instâncias; some no restart |
| Cache compartilhado | Consistente entre instâncias | Mais um serviço para operar; invalidação é o problema |
| CDN/borda | Conteúdo público perto do usuário | Só para o que pode ser público e tolera atraso |

Antes de cachear: medir que a leitura é o gargalo. Definir TTL ou invalidação explícita, o que acontece quando o cache cai (o sistema aguenta a carga direta?) e nunca cachear dado pessoal em camada compartilhada sem análise de privacidade.

## Matriz 5 — Construir × adotar biblioteca × serviço gerenciado
| Critério | Construir | Biblioteca | Serviço gerenciado |
| --- | --- | --- | --- |
| Custo inicial | Alto | Baixo | Baixo |
| Custo contínuo | Manutenção própria | Atualizações e compatibilidade | Mensalidade e limites do plano |
| Controle | Total | Alto, código auditável | Baixo; depende do fornecedor |
| Risco principal | Reinventar problema resolvido (ex.: autenticação) | Abandono, licença, vulnerabilidade | Lock-in, preço, dado fora do seu controle |
| Saída | — | Trocar a biblioteca | Exportação/migração precisa estar provada antes |

Regra prática: nunca construir do zero o que é crítico e padronizado (criptografia, autenticação) sem justificativa excepcional; nunca adotar serviço sem provar a saída (exportar os dados de verdade, não só ler a promessa). Dependência nova: manutenção recente, licença compatível, versão fixada, motivo registrado.

## Exemplo trabalhado — decisão de arquitetura com custo (fictício)
> Exemplo fictício: empresa, volumes e custos são inventados para demonstrar o método. Custos em "unidades" relativas, não em moeda real.

Contexto (fictício): sistema interno de pedidos, 1 desenvolvedor, uso em horário comercial, pico de ~50 pedidos/dia. Dor atual: relatório mensal manual em planilha. Restrição: ninguém para operar infraestrutura de madrugada.

Alternativas:
- **A. Monólito + banco relacional + deploy único.** Construir: 1 unidade de esforço. Operar: 1 serviço, backup do banco. Risco: escala limitada — irrelevante no volume fictício dado.
- **B. Microsserviços (pedidos, estoque, relatórios) + filas.** Construir: ~3 unidades (contratos, idempotência, observabilidade). Operar: 3+ serviços, plantão implícito. Ganho: escala independente — sem demanda que a exija.
- **C. Serviço gerenciado de planilha/automação (no-code).** Construir: 0,5 unidade. Operar: mensalidade. Risco: regra de preço e histórico podem não caber; saída dos dados não provada.

Decisão do exemplo: **A**, porque o critério com maior peso é custo de operar com equipe de uma pessoa, e nenhum critério medido pede B. C é rejeitada até a exportação dos dados ser provada. Revisar se: volume passar de um limiar registrado no ADR, ou surgir um segundo time dono de uma parte do sistema.

O que o exemplo demonstra: a alternativa "mais avançada" perdeu por critério declarado antes da pontuação, e a condição de revisão é observável — não "quando crescer".

## Estratégia de testes por risco
Teste é orçamento: gastar onde a falha custa mais. Avaliar cada área por **probabilidade de falhar × impacto se falhar** (dinheiro, dado pessoal, autenticação, perda de dados, fluxo mais usado).

| Risco | Exemplos (genéricos) | Estratégia |
| --- | --- | --- |
| Alto | Cobrança, login/permissão, exclusão, migração de dados | Unitário das regras + integração com banco/serviço real de teste + E2E do caminho crítico + caso negativo e de repetição (idempotência) |
| Médio | Formulário com validação, relatório, integração externa | Unitário + integração com dublê fiel do contrato; E2E só do fluxo principal |
| Baixo | Texto estático, layout sem lógica, script descartável | Revisão visual/manual registrada; teste automatizado só se já existir o harness |

Regras:
- Pirâmide como tendência, não dogma: muitos testes baratos e rápidos, poucos caros de ponta a ponta nos caminhos críticos. E2E para tudo reprova por custo e instabilidade.
- Cobertura percentual sozinha não é critério de pronto: 100% de linhas sem asserção de comportamento não prova nada. Critério é comportamento crítico coberto, incluindo o caso de erro.
- Todo bug corrigido ganha teste de regressão; todo contrato externo ganha teste de contrato ou validação na fronteira.
- Teste instável (flaky) é bug: corrigir a causa ou remover com registro — nunca ignorar falha intermitente.
- Desenho de casos (limites, negativos, estados, concorrência) em `SPECIALISTS/QUALITY-ASSURANCE.md`.

### Exemplo trabalhado — testes por risco (fictício)
> Exemplo fictício, continuação do sistema de pedidos acima.
- Cobrança (alto): unitário do cálculo de total (inclui desconto e arredondamento), integração com o provedor em sandbox, teste de pagamento repetido com a mesma chave, E2E "comprar → pagar → status pago".
- Relatório mensal (médio): integração sobre dados de teste com total conferido à mão; sem E2E.
- Página institucional (baixo): revisão visual registrada; nenhum teste novo.

## Anti-padrões de decisão
| Anti-padrão | Sintoma | Correção |
| --- | --- | --- |
| Decisão por moda | "Todo mundo usa X" sem critério do projeto | Critérios e restrições do projeto primeiro |
| Número inventado | Custo/latência sem fonte na tabela | `[PREENCHER]` + decisão provisória, ou medir |
| Alternativa espantalho | Comparação feita para um lado vencer | Alternativas reais, incluindo manter o atual |
| Custo só de construir | Ignora operar, migrar e sair | Custo total: construir + operar + sair |
| Decisão sem dono nem revisão | Ninguém sabe por que foi assim | ADR com condição de revisão observável |
| Otimização sem medição | Cache/índice/fila "por garantia" | Medir o gargalo antes; complexidade também custa |

## Critério de pronto (verificável)
- [ ] Problema, restrições e critérios com peso registrados antes da escolha.
- [ ] Pelo menos duas alternativas reais comparadas, incluindo manter o atual quando aplicável.
- [ ] Cada número da comparação tem fonte, medição ou marca de estimativa/`[PREENCHER]`.
- [ ] ADR escrito com consequências aceitas, reversibilidade e condição de revisão.
- [ ] Estratégia de testes definida por risco, com o caminho crítico nomeado.
- [ ] Pendências que tornam a decisão provisória estão listadas, não escondidas.

Reprova se: decisão irreversível sem ADR; comparação com número inventado; alternativa única apresentada como escolha; teste definido por percentual de cobertura sem comportamento crítico nomeado.

## Saída / entrega
ADR (ou lista de ADRs), matriz preenchida com evidências, estratégia de testes por risco e pendências. Separar fato medido, estimativa e opinião.

## Referências
- `SPECIALISTS/SOFTWARE-ENGINEERING.md` — processo, bug, refatoração, modelagem.
- `SPECIALISTS/SOFTWARE-OPERATIONS.md` — custo de operar: CI/CD, observabilidade, SLO, incidente.
- `SPECIALISTS/QUALITY-ASSURANCE.md` — desenho de casos e relatório de teste.
- `SPECIALISTS/API-INTELLIGENCE.md` — estilo de API e contratos (REST/GraphQL/eventos).
- Documentação oficial e página de preços/limites do fornecedor avaliado, consultadas na data da decisão.
