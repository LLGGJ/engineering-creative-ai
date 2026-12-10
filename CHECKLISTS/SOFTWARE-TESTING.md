# Checklist — Software Testing (testes de software)

**Escopo:** estratégia e execução de testes de uma mudança — o que testar, em que
nível, com quais casos e ambiente, e o resultado obtido.
**Fora de escopo:** julgar a prontidão geral da entrega (requisitos, escopo,
documentação, decisão de entregar); isso é
[SOFTWARE-QUALITY.md](SOFTWARE-QUALITY.md), que consome o resultado daqui.
Índice e regras de preenchimento (Passou/Falhou/N/A, evidência, bloqueadores):
[README.md](README.md).

- [ ] Critérios de aceite traduzidos em casos de teste.
  - Verificar: cada critério de aceite tem ≥1 caso que o exercita; critério sem
    caso = lacuna listada, não Passou. (Definir os critérios é do QUALITY; aqui
    confere-se a cobertura deles.)
  - Evidência: tabela critério → caso(s) que o cobrem.
  - N/A: nunca; sem critérios formais, derive casos do comportamento descrito no
    pedido e registre essa origem.
- [ ] Estado inicial, branch e ambiente de teste registrados.
  - Verificar: branch/base testados são os mesmos da entrega; ambiente (versões de
    runtime/dependências, dados de teste) descrito o bastante para repetir.
  - Evidência: branch + base + versões relevantes + origem dos dados de teste.
  - N/A: nunca; teste só manual em ambiente único registra esse ambiente.
- [ ] Dependências e versões do ambiente de teste identificadas.
  - Verificar: versões instaladas conferem com as declaradas no projeto; divergência
    conhecida está registrada como limitação do resultado.
  - Evidência: comando de listagem de versões ou referência ao lockfile usado.
  - N/A: projeto sem dependências externas — declare isso.
- [ ] Alterações pequenas o bastante para isolar falhas.
  - Verificar: se um teste falhar, é possível atribuir a falha a uma parte da
    mudança; mudança que mistura objetivos sem testes por parte = risco registrado.
  - Evidência: agrupamento dos testes por parte/objetivo da mudança.
  - N/A: nunca; é critério de risco, não de tamanho absoluto.
- [ ] ⛔ Testes unitários relevantes executados e passando.
  - Verificar: suíte unitária da área alterada roda até o fim; falhas = 0 ou cada
    falha demonstrada como pré-existente (mesma falha sem a mudança).
  - Evidência: comando + contagem passou/falhou/pulado + lista de falhas tratadas.
  - N/A: projeto sem testes unitários ou mudança sem lógica testável unitariamente
    — justifique e indique o nível que cobre o risco no lugar.
- [ ] Testes de integração/E2E por fluxo que cruza fronteira.
  - Verificar: inventarie os fluxos tocados que cruzam fronteiras (API, banco,
    arquivos, terceiros, interface); cada um tem ≥1 caso de integração/E2E ou
    justificativa de risco aceito por escrito (quem aceitou); fluxo é "crítico"
    se a falha dele impede o uso principal, perde/corrompe dado ou cobra/paga
    errado — crítico exige caminho feliz e ≥1 erro esperado; fluxo tocado fora
    do inventário não conta como coberto.
  - Evidência: lista de fluxos tocados → caso(s) executados e resultado.
  - N/A: mudança confinada a uma unidade sem fronteira externa — nomeie a unidade.
- [ ] Casos de borda e negativos cobertos onde há entrada externa.
  - Verificar: para cada entrada nova/alterada (usuário, API, arquivo), há caso
    executado de cada categoria aplicável — vazio/ausente, tipo/formato inválido,
    limite inferior e superior (ou acima do máximo) e, se houver coleção/texto,
    tamanho zero e tamanho excessivo; categoria sem caso é lacuna nomeada, não
    cobertura presumida.
  - Evidência: entrada → categoria → caso executado e resultado esperado/obtido.
  - N/A: nenhuma entrada externa nova/alterada — declare.
- [ ] Lint/typecheck/build executados quando disponíveis.
  - Verificar: rodam até o fim no código testado; erros novos = 0. (O julgamento
    disso na entrega é do QUALITY; aqui registra-se a execução.)
  - Evidência: comando + código de saída + contagem de erros/warnings.
  - N/A: ferramenta inexistente no projeto — nomeie qual falta.
- [ ] Erros e warnings avaliados.
  - Verificar: nenhum erro/warning da execução ficou sem classificação
    (novo/pré-existente/aceito com motivo); teste instável (flaky) identificado é
    registrado com frequência observada, não reexecutado até passar em silêncio.
  - Evidência: lista de erros/warnings/flakies com classificação de cada um.
  - N/A: execução sem nenhum erro/warning — evidência é a saída limpa registrada.
- [ ] Cobertura medida quando houver ferramenta (sem inventar limiar).
  - Verificar: percentual da área alterada registrado; limiar de aprovação é o do
    projeto: `[PREENCHER: limiar de cobertura do projeto]` — sem limiar definido,
    reporte o número sem declarar Passou por cobertura.
  - Evidência: relatório/comando de cobertura + percentual (total e área alterada).
  - N/A: sem ferramenta de cobertura no projeto — declare; não estime percentual.
- [ ] ⛔ Segurança e segredos nos testes revisados.
  - Verificar: dados/fixtures de teste sem credenciais ou dados pessoais reais;
    nenhum segredo impresso em log de teste.
  - Evidência: busca feita nos arquivos de teste/logs + resultado (0 ocorrências
    ou lista tratada).
  - N/A: nunca.
- [ ] Documentação de teste atualizada.
  - Verificar: como rodar os testes (comando, pré-requisitos) está documentado e
    confere com o executado; teste novo está no lugar que a suíte descobre sozinha.
  - Evidência: documento/comando conferido ou alteração feita.
  - N/A: nenhum teste novo e instruções existentes já conferem — cite onde leu.
- [ ] Resultado reproduzível.
  - Verificar: repetir os comandos registrados, no ambiente registrado, produz a
    mesma contagem passou/falhou; dependência de ordem, relógio ou rede não
    registrada = Falhou até registrar ou corrigir. Teste que passou e falhou em
    execuções do mesmo código é instável: registre as duas contagens, não só a
    última.
  - Evidência: comandos exatos + contagens de cada execução completa feita
    (≥1; se houve reexecução, todas, com o motivo de cada uma).
  - N/A: nunca; limitação de ambiente vira limitação declarada, não N/A.

## Fechamento

Registre contagem Passou/Falhou/N/A/Pendente, falhas pré-existentes separadas das
novas, lacunas de cobertura conhecidas e o que **não** foi testado. Esse registro
é a evidência consumida pelo item de testes de SOFTWARE-QUALITY.md.
