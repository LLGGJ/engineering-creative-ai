# Workflow — Verificação de qualidade operacional

> **Quando usar:** conferir se algo já produzido (código, site, vídeo,
> documento, resposta, entrega de outro agente) realmente atende aos
> critérios combinados, antes de aprovar, publicar ou pagar.
> **Não usar quando:** ainda é preciso produzir/corrigir o item (use o
> workflow de produção correspondente, ex.: `AUTONOMOUS-DEVELOPMENT.md`,
> `WEBSITE-PRODUCTION.md`) ou auditar privacidade/cookies em profundidade
> (use `PRIVACY-AND-COOKIE-AUDIT.md`).
> **Módulos relacionados:** `SPECIALISTS/QUALITY-ASSURANCE.md`,
> `CHECKLISTS/SOFTWARE-QUALITY.md`, `CHECKLISTS/AI-AGENT-DELIVERY.md`,
> `EVALUATIONS/QUALITY-SCORE.md`.

Qualidade não é estilo; é verificação real de comportamento, risco e
evidência. Quem produziu não é a única testemunha: sempre que possível,
verifique de forma independente da alegação de quem entregou.

## Inputs

Obrigatórios (sem eles, pare e peça — não presuma):

- O item a verificar, acessível na forma em que será usado (arquivo, URL,
  build, texto final) — não uma descrição dele.
- Critérios de aceite: requisitos objetivos, restrições e o que conta como
  evidência para cada um. Sem critério prévio, o primeiro entregável é a
  lista de critérios proposta para aprovação, e a verificação espera.
- Escopo da verificação: o que está dentro, o que está fora, e até onde vai
  a autonomia para corrigir (só relatar × corrigir e reverificar).

Opcionais:

- Entrega/relatório de quem produziu, para confrontar alegação × fato.
- Ambiente/versões em que o item deve funcionar; casos extremos conhecidos.

## Steps

1. Separar os critérios em requisitos objetivos, restrições (o que não pode
   acontecer) e evidências exigidas; numerar cada critério para o relatório
   poder citá-lo.
   - Evidência: lista numerada de critérios com método de verificação de
     cada um (teste, medição, inspeção, comparação).
2. Validar o que foi realmente criado/editado/analisado: abrir, executar ou
   renderizar o item; conferir existência, integridade e versão — nunca
   aprovar a partir do relatório de quem produziu.
   - Evidência: registro do que foi aberto/executado, com ambiente e data
     quando o resultado pode mudar com o tempo.
3. Verificar critério a critério, incluindo comportamento (não só
   aparência): fluxo principal, caminhos de erro e casos extremos
   proporcionais ao risco. Critério sem método executável vira
   `NEEDS-REVIEW` ou `NOT-TESTED`, nunca `PASS` por impressão.
   - Evidência: resultado por critério com a prova (saída, medição, captura,
     trecho) que sustenta o status.
4. Checar consistência, clareza e completude: contradições internas,
   referências quebradas, números que não batem entre seções, promessa sem
   correspondente no item.
   - Evidência: lista de inconsistências encontradas (ou declaração de que
     a checagem foi feita e nada foi encontrado, com o método).
5. Verificar ausência de invenção, omissão e uso indevido: fato sem fonte,
   dado pessoal/segredo exposto, ferramenta/ação fora do autorizado,
   resultado de teste alegado sem execução.
   - Evidência: conferência registrada contra inputs/fontes originais.
6. Confirmar preservação: arquivos originais intactos, critério de
   segurança respeitado, nenhum efeito colateral fora do escopo (o que foi
   criado/alterado durante a própria verificação é listado).
   - Evidência: comparação antes/depois ou declaração fundamentada.
7. Registrar falhas, lacunas e próximos passos com severidade e
   responsável sugerido; corrigir somente se o escopo autorizar, e
   reverificar o critério corrigido (correção sem reverificação continua
   `FAIL`/`NOT-TESTED`).
   - Evidência: relatório final (ver Deliverables) com status por critério.

## Deliverables (outputs)

- `VERIFICATION-REPORT.md` (ou equivalente no formato combinado) contendo:
  item e versão verificados, critérios numerados com status e evidência,
  falhas por severidade, o que **não** foi verificado e por quê,
  recomendação (aprovar / aprovar com ressalvas / reprovar) e próximos
  passos.
- Lista de pendências `[PREENCHER]` quando critério depender de informação
  que não foi fornecida.

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| Cobertura | 100% dos critérios numerados com status | Relatório × lista do passo 1 | Completar antes de concluir |
| Evidência | 0 `PASS` sem prova nomeável | Reler o relatório critério a critério | Rebaixar para `NOT-TESTED` |
| Independência | Item aberto/executado pelo verificador, não só relatado | Registro do passo 2 | Verificar de verdade ou declarar a limitação |
| Honestidade de escopo | 0 alegação sobre o que ficou fora do escopo | Confrontar conclusão × escopo dos inputs | Restringir a conclusão |
| Reproduzibilidade | Outra pessoa repete cada verificação com o relatório | Métodos/comandos/ambientes registrados | Completar o método no relatório |

## Critério de parada

- **Sucesso:** todos os critérios com status e evidência, recomendação
  emitida — inclusive quando a recomendação é reprovar. Reprovar com
  evidência é conclusão válida, não falha do workflow.
- **Bloqueio:** item inacessível, critério indecidível sem o solicitante,
  ambiente necessário indisponível. Entregar relatório parcial nomeando o
  que não pôde ser verificado.
- **Escalada ao usuário:** antes de aprovar/publicar/pagar com base na
  verificação, e sempre que houver `FAIL` em critério crítico ou divergência
  entre alegação de quem produziu e fato observado.

## Rollback

- Verificação é somente leitura por padrão: nenhum artefato de origem é
  alterado; o único efeito é o relatório, removível sem impacto.
- Se o escopo autorizou correções: cada correção segue o rollback do
  workflow de produção correspondente (branch/backup/cópia) e só é mantida
  após reverificação do critério afetado.

## Riscos

| Risco | Como é detectado | Mitigação / escalada |
|---|---|---|
| Aprovar pela alegação de quem produziu, sem abrir o item | Ausência do registro de abertura/execução do passo 2 | Verificar de forma independente ou declarar a limitação |
| `PASS` por impressão, sem método executável | Critério sem prova nomeável no relatório | Rebaixar para `NEEDS-REVIEW`/`NOT-TESTED` |
| Correção aplicada sem reverificação | Critério corrigido sem nova evidência | Manter `FAIL`/`NOT-TESTED` até reverificar |
| Conclusão além do escopo verificado | Conclusão × escopo dos inputs | Restringir a conclusão ao que foi verificado |
| Efeito colateral da própria verificação no item | Comparação antes/depois do passo 6 | Listar o que foi criado/alterado e desfazer o não autorizado |

## Evidência de conclusão

- [ ] `VERIFICATION-REPORT.md` (ou equivalente combinado) com item e
      versão verificados.
- [ ] 100% dos critérios numerados com status e evidência; 0 `PASS` sem
      prova nomeável.
- [ ] Falhas por severidade, o que não foi verificado e por quê, e
      pendências `[PREENCHER]`.
- [ ] Recomendação explícita (aprovar / aprovar com ressalvas / reprovar)
      e próximos passos — reprovar com evidência também conclui.
- [ ] Preservação confirmada: originais intactos ou correções autorizadas
      listadas com reverificação.

## Statuses

- `PASS`: evidência observada e requisito atendido.
- `FAIL`: evidência de falha.
- `NEEDS-REVIEW`: depende de decisão humana/jurídica/negocial.
- `NOT-APPLICABLE`: justificativa documentada.
- `NOT-TESTED`: não afirmar que passou.
