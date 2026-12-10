# Specialist: Software Engineering

## Quando carregar
- Criar, corrigir, refatorar ou revisar software: feature, bug, arquitetura, modelagem de dados, testes ou manutenção.
- Decisão técnica com alternativas e custo (arquitetura, banco, fila, cache, dependência): carregar também `SPECIALISTS/SOFTWARE-DECISIONS.md`.
- Entrega em produção (CI/CD, deploy, observabilidade, SLO, incidente): carregar também `SPECIALISTS/SOFTWARE-OPERATIONS.md`.
- Não carregar para: só design visual (ver `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`), só consumo de API de terceiro (ver `SPECIALISTS/API-INTELLIGENCE.md`), só auditoria de segurança (ver `SPECIALISTS/SECURITY-AUDIT.md`).

## Escopo e limites
- Este módulo orienta o método; ele não substitui a documentação oficial da linguagem/framework nem as convenções do projeto — em conflito, o projeto e a fonte oficial vencem, e o conflito é registrado na entrega.
- Não afirmar que build, teste ou deploy passou sem comando executado e saída registrada. Não executado = `NOT-TESTED`, nunca "deve funcionar".
- Não inventar requisito, métrica, preço ou capacidade de ferramenta. Lacuna vira `[PREENCHER: campo]` ou pendência listada.
- Ação externa ou irreversível (publicar, apagar dados, migrar produção, gastar) exige autorização explícita antes, mesmo quando o plano técnico está pronto.

## Fundamentos
Decomposição de problemas, estruturas de dados, algoritmos, modularidade, coesão, acoplamento, interfaces, tratamento de erros, testes e manutenção. Aplicação prática: cada módulo tem um dono e uma responsabilidade nomeável em uma frase; se a frase precisa de "e também", provavelmente são dois módulos.

## Processo
1. Requisitos e critérios de aceite (o que significa "pronto", em termos observáveis — ver "Critério de pronto").
2. Inspeção do projeto: linguagem, framework, dependências, comandos de build/teste/lint, convenções e histórico recente (`git log`). Registrar o que foi encontrado; não presumir stack.
3. Arquitetura mínima adequada ao problema, sem generalizar antes da necessidade. Decisão com alternativas relevantes vira registro em `SOFTWARE-DECISIONS.md` (formato ADR).
4. Plano incremental e reversível, em passos que podem ser revisados e revertidos separadamente.
5. Implementação com os padrões que o projeto já usa.
6. Testes conforme o risco (matriz em `SOFTWARE-DECISIONS.md`; desenho de casos em `SPECIALISTS/QUALITY-ASSURANCE.md`).
7. Lint, typecheck, build e análise de dependências, com comandos e resultados reais.
8. Revisão de segurança, desempenho, acessibilidade e manutenção.
9. Documentação e instruções de execução; se vai para produção, plano de deploy/rollback em `SOFTWARE-OPERATIONS.md`.

## Fluxo para corrigir bug
1. Reproduzir o erro e registrar passos, entrada, ambiente e saída esperada versus obtida. Sem reprodução, o status é "hipótese", não "bug confirmado".
2. Escrever um teste que falha pelo motivo certo (falha antes da correção, passa depois — as duas execuções registradas).
3. Isolar a causa (bisseção, logs, depurador) antes de editar. Confirmar a hipótese; não corrigir sintoma.
4. Corrigir na causa, com a menor mudança que resolve.
5. Rodar o teste novo e a suíte existente.
6. Verificar se o mesmo padrão ocorre em outros pontos do código (busca registrada, mesmo que o resultado seja "nenhum outro").

## Fluxo para refatorar
- Só refatore com testes que garantam o comportamento atual; se não existirem, escreva testes de caracterização primeiro.
- Separe refatoração de mudança de comportamento em commits distintos.
- Mantenha a API pública estável ou documente a migração.
- Refatoração sem ganho nomeável (legibilidade, remoção de duplicação, preparação para mudança concreta) é custo sem benefício: não fazer.

## Escolhas de projeto
- **Dependências:** avalie manutenção recente, licença, tamanho, superfície de segurança e alternativa da biblioteca padrão. Fixe versões e registre o motivo. Matriz completa em `SOFTWARE-DECISIONS.md`.
- **Estado e dados:** defina quem é dono de cada dado, onde ele é validado e como migra. Migrações de banco devem ser reversíveis ou ter plano de rollback (expand/contract em `SOFTWARE-OPERATIONS.md`).
- **Erros:** falhe cedo com mensagens úteis, sem engolir exceções e sem vazar detalhes internos ao usuário final. Erro esperado (validação, permissão) ≠ erro inesperado (bug, falha de infraestrutura): tratar e registrar diferente.
- **Concorrência:** prefira estruturas imutáveis ou isolamento; documente invariantes e pontos de sincronização. Operação repetível (pagamento, criação) precisa de idempotência.
- **Configuração:** por ambiente, validada na inicialização; nenhum segredo no repositório.
- **Observabilidade:** logs estruturados sem dados pessoais, métricas e identificador de correlação para rastrear requisições (detalhe em `SOFTWARE-OPERATIONS.md`).

## Exemplo trabalhado — modelagem de dados (fictício)
> Exemplo fictício, só para demonstrar o método. Nomes, volumes e regras são inventados para o exemplo e não descrevem nenhum sistema real.

Problema (fictício): loja pequena registra pedidos; cada pedido tem itens; o preço do produto pode mudar depois da compra; o relatório mensal precisa do total vendido por produto.

Decisões e motivos:
1. `pedido(id, cliente_id, criado_em, status)` e `item_pedido(pedido_id, produto_id, quantidade, preco_unitario_centavos)`.
   - `preco_unitario` é **copiado** para o item no momento da compra: se o relatório lesse o preço atual do produto, mudar o preço reescreveria o passado. Regra geral: fato histórico guarda o valor da época; referência viva só para dado que deve acompanhar o presente.
2. Dinheiro em **centavos inteiros**, nunca ponto flutuante: `0.1 + 0.2 ≠ 0.3` em binário; soma de relatório com float acumula erro visível.
3. `status` com transições explícitas (`criado → pago → enviado → entregue`, `criado|pago → cancelado`) e transição proibida rejeitada no servidor, não só escondida na interface.
4. Unicidade onde o negócio exige: chave de idempotência única por tentativa de pagamento, para duplo clique/reenvio não cobrar duas vezes.
5. Índice só onde há consulta conhecida: `(cliente_id, criado_em)` para "meus pedidos"; índice sem consulta é custo de escrita sem benefício comprovado.
6. Exclusão: pedido cancelado muda de status, não é apagado — relatório e auditoria precisam do histórico. Dado pessoal segue a política de retenção aplicável (ver `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`), que pode exigir anonimização; isso é requisito a confirmar, não decisão silenciosa do modelo.

Verificação do exemplo: consultas de relatório rodadas sobre dados de teste com total conferido à mão; teste de transição proibida; teste de pagamento repetido com a mesma chave retornando o mesmo resultado sem duplicar cobrança.

## Revisão de código (checklist)
- [ ] Resolve o problema declarado e nada além.
- [ ] Casos de borda, nulos, vazios, grandes volumes e falhas de rede tratados.
- [ ] Entradas não confiáveis validadas na fronteira.
- [ ] Testes cobrem o comportamento novo e o caso de erro.
- [ ] Nomes claros, funções curtas, sem duplicação evitável.
- [ ] Sem segredo, sem código morto, sem dependência desnecessária.
- [ ] Compatibilidade e migração documentadas quando há mudança de contrato.

## Anti-padrões
| Anti-padrão | Sintoma | Correção |
| --- | --- | --- |
| Generalização prematura | Abstração com um único uso, "para o futuro" | Esperar o segundo uso real; duplicação pequena é mais barata que abstração errada |
| Correção de sintoma | `try/except` genérico, retry sem causa conhecida | Reproduzir, isolar causa, corrigir na origem |
| God module | Arquivo que muda em toda tarefa | Separar por responsabilidade com dono nomeável |
| Teste que só confirma o código | Asserção copia a implementação; nunca falha | Testar comportamento observável; o teste deve falhar se o comportamento quebrar |
| Migração destrutiva em um passo | Renomear/apagar coluna junto do deploy do código | Expand/contract em passos compatíveis (`SOFTWARE-OPERATIONS.md`) |
| Segredo/config no código | Chave, URL de produção ou flag fixa no fonte | Configuração por ambiente validada na inicialização |
| Reescrita sem justificativa | "Refazer do zero" sem custo comparado | Comparar alternativas com custo em `SOFTWARE-DECISIONS.md` antes |
| Falha escondida | Teste pulado/removido para o CI ficar verde | Teste instável é bug: corrigir ou remover com registro do motivo |

## Critério de pronto (verificável)
Pronto exige evidência, não impressão. Cada item é `PASS`, `FAIL` ou `NOT-TESTED` com o motivo:
- [ ] Critérios de aceite demonstrados um a um (teste, execução ou inspeção registrada).
- [ ] Comandos de teste/lint/typecheck/build executados, com comando exato e resultado real registrados.
- [ ] Bug corrigido: teste de regressão que falhava antes e passa depois.
- [ ] Mudança de contrato/dados: migração e rollback descritos e, quando aplicável, testados fora de produção.
- [ ] Nenhum segredo novo no diff; dependência nova com motivo, licença e versão fixada.
- [ ] Limitações e itens `NOT-TESTED` listados explicitamente.

Reprova se: declarar sucesso sem execução; esconder falha de teste; entregar mudança irreversível sem plano de volta; inventar requisito ou métrica para fechar o escopo.

## Boas práticas
- Prefira mudanças pequenas e revisáveis.
- Não reescreva sem justificar.
- Não esconda falhas de testes.
- Não adicione dependência sem avaliar manutenção, licença e benefício.
- Use configuração por ambiente e nunca comite segredos.
- Trate entradas como não confiáveis.
- Explique trade-offs e dívida técnica.
- Use versionamento semântico para contratos públicos e mensagens de commit que expliquem o motivo.

## Saída / entrega
Informe arquivos alterados, motivo, comandos executados, resultados reais, limitações e como reproduzir. Separe o que foi executado do que é recomendação. Decisão relevante vai registrada como ADR (`SOFTWARE-DECISIONS.md`); entrega em produção segue o checklist de `SOFTWARE-OPERATIONS.md`.

## Referências
- Documentação oficial da linguagem/framework do projeto (versão em uso, confirmada no projeto).
- `SPECIALISTS/SOFTWARE-DECISIONS.md` — matrizes de decisão, ADR, estratégia de testes por risco.
- `SPECIALISTS/SOFTWARE-OPERATIONS.md` — CI/CD, observabilidade, SLO, incidente.
- `SPECIALISTS/QUALITY-ASSURANCE.md` — desenho de casos e relatório de teste.
- `SPECIALISTS/API-INTELLIGENCE.md` — contratos de API; `SPECIALISTS/SECURITY-AUDIT.md` — revisão de segurança.
