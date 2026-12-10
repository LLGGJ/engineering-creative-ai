# Workflow — Authorized Reverse Engineering

> **Quando usar:** analisar artefato próprio ou autorizado (APK, web,
> binário, formato de arquivo, protocolo, extensão) para responder a uma
> pergunta concreta, com gate de autorização, tratamento de segredos e
> critério de parada.
> **Não usar quando:** não há propriedade/autorização comprovável sobre o
> artefato, ou o objetivo exige contornar autenticação, licença, DRM,
> pagamento ou controle de acesso — nesses casos o workflow para no
> Gate 0 e a entrega é a lista do que falta ou a alternativa legítima.
> **Módulos relacionados:** `SPECIALISTS/REVERSE-ENGINEERING.md`,
> `PROMPTS/REVERSE-ENGINEERING-PROMPT.md`.

Fundamentos e limites: `SPECIALISTS/REVERSE-ENGINEERING.md`. Template de
pedido: `PROMPTS/REVERSE-ENGINEERING-PROMPT.md`.

## Inputs

Obrigatórios (sem eles, o workflow para no Gate 0 e a entrega é a lista do
que falta — input faltando não é detalhe):

- Artefato identificado (nome, versão, origem) ou superfície pública a estudar.
- Objetivo concreto: a pergunta que a análise deve responder.
- Prova de propriedade/autorização (ver Gate 0) e contato responsável.
- Destino do resultado: quem recebe, o que pode ser publicado, prazo de retenção.

Opcionais (ausência é registrada no Gate 0 e pode restringir o método):

- ToS/EULA/licença que acompanham o artefato, se existirem.
- Ambiente disponível (máquina/VM isolada, rede controlada ou sem rede).

## Gate 0 — autorização (bloqueante)
1. Classifique a situação: artefato próprio, terceiro com autorização escrita,
   cliente/empregador, ou apenas superfície pública/documentada.
2. Confira a prova mínima da tabela em `SPECIALISTS/REVERSE-ENGINEERING.md`
   (Gate 0). Afirmação verbal sobre artefato de terceiro, artefato vazado ou
   autorização de quem não tem poder sobre o artefato **reprovam** o gate.
3. Leia ToS/EULA/licença quando existirem; registre cláusulas sobre
   descompilação, uso comercial e redistribuição e se a autorização as cobre.
4. Preencha o registro do gate (artefato + hash, titular, prova, objetivo,
   escopo permitido, fora de escopo, prazo/retenção, redistribuição).
5. Decida clean room: se o objetivo é reimplementar algo compatível de
   terceiro, defina papéis A/B, barreira e registro antes de abrir o artefato.

**Saída do gate:** `APROVADO` (registro preenchido), `APROVADO COM RESTRIÇÕES`
(restrições escritas no registro) ou `REPROVADO` (entregar o que falta e parar).
Nenhuma inspeção técnica — nem "só abrir para ver" — antes de `APROVADO`.

## Steps
1. **Preservar e inventariar.** Original intacto, trabalho em cópia.
   Registrar hash SHA-256, tamanho, formato, versão, origem e data de recebimento.
   *Evidência:* inventário do artefato. *Parada:* hash/origem divergem do registro do gate.
2. **Identificar.** Plataforma, arquitetura, empacotamento, dependências,
   assinatura e trilha aplicável (APK, web, binário próprio, formato,
   protocolo, extensão — ver especialista).
   *Evidência:* ficha de identificação com fonte de cada dado.
3. **Selecionar ferramentas.** Documentadas, com versão e licença verificadas;
   preferir ferramentas oficiais do ecossistema. Registrar o que cada uma
   não consegue mostrar (limitação conhecida).
   *Evidência:* lista ferramenta → finalidade → limitação.
4. **Inspecionar do menos ao mais invasivo.** Metadados e documentação →
   manifesto/recursos → estrutura e pontos de entrada → fluxo de dados e
   dependências. Cada achado marcado como observação, inferência ou hipótese.
   *Evidência:* notas com localização no artefato (arquivo, classe, offset, campo).
   *Parada:* segredo/dado pessoal encontrado → protocolo de parada (abaixo).
5. **Formular hipóteses com confiança.** Para cada pergunta do objetivo:
   hipótese, evidência a favor/contra, confiança (alta/média/baixa) e como validar.
   *Evidência:* tabela de hipóteses. Hipótese sem caminho de validação fica
   declarada como não validada, não vira conclusão.
6. **Validar em ambiente isolado.** Execução dinâmica, captura do próprio
   tráfego ou testes black-box apenas dentro do escopo registrado, com dados
   sintéticos. Ampliar método (estático → dinâmico, local → rede) exige
   reabrir o Gate 0.
   *Evidência:* registro do teste (entrada, saída observada, ambiente).
   *Parada:* comportamento malicioso, acesso a sistema fora de escopo ou
   necessidade de contornar controle → parar e escalar.
7. **Consolidar.** Arquitetura/comportamento inferido, evidências, limitações
   da descompilação/análise, riscos contratuais e autorais observados (sem
   conclusão jurídica), e próximos passos.
   *Evidência:* relatório final referenciando o registro do Gate 0.
8. **Encerrar e limpar.** Destino das cópias, notas e extratos conforme o
   prazo/retenção registrado; confirmar ao responsável o que foi apagado ou
   retido e onde. Original nunca é alterado nem apagado por este workflow.

## Protocolo de parada — segredos e dados pessoais
Ao encontrar credencial, chave, token, certificado privado ou dado pessoal
de terceiros em qualquer step:
1. Parar a exploração do item; não testar nem usar a credencial.
2. Não copiar o valor para relatório, chat, log ou repositório; registrar só
   tipo, localização e, se necessário, identificador mascarado.
3. Isolar a cópia de trabalho e suspender compartilhamento/publicação previstos.
4. Reportar ao responsável do Gate 0 pelo canal combinado (credencial ativa
   de produção = imediato) e recomendar rotação/revogação pelo titular.
5. Retomar somente com instrução registrada do titular; registrar a decisão
   e o destino das cópias.

## Condições de parada (qualquer step)
| Condição | Ação |
| --- | --- |
| Prova de autorização insuficiente ou expirada | Parar; entregar lista do que falta |
| ToS/EULA/licença conflita com o método e a autorização não cobre | Parar; escalar para validação jurídica |
| Segredo ou dado pessoal encontrado | Protocolo de parada acima |
| Objetivo exige contornar autenticação, licença, DRM, pagamento ou acesso | Recusar essa parte; oferecer alternativa legítima |
| Artefato com comportamento malicioso ou origem incompatível com o registro | Isolar, não executar, escalar |
| Escopo precisa ampliar (novo artefato, rede, sistema, método) | Reabrir Gate 0 antes de continuar |
| Pergunta do objetivo já respondida com evidência suficiente | Encerrar; não explorar "por curiosidade" fora do objetivo |

## Deliverables (outputs)
- `AUTORIZACAO.md` — registro do Gate 0 e eventuais ampliações/restrições.
- `INVENTARIO.md` — artefato, hash, formato, versão, dependências, ferramentas e limitações.
- `ACHADOS.md` — observações, inferências e hipóteses com confiança e evidência.
- `RELATORIO.md` — resposta ao objetivo, limitações, riscos observados e próximos passos.
- `INCIDENTES.md` (se houver) — segredos/dados encontrados por tipo e
  localização, sem valores, com reporte e decisão do titular.
- Especificação funcional separada, quando houver clean room, sem código nem
  assets do artefato original.

Nomes são sugestão de organização; em projeto existente, seguir a convenção local.

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| Autorização | Gate 0 `APROVADO`/`APROVADO COM RESTRIÇÕES` com registro preenchido antes de qualquer inspeção | `AUTORIZACAO.md` × prova apresentada | Parar; status `BLOCKED-AUTHORIZATION` |
| Original preservado | Original intacto; trabalho só em cópia, com hash SHA-256 registrado | Inventário (passo 1) × artefato recebido | Parar e escalar a divergência |
| Achados rastreáveis | 100% dos achados marcados observação/inferência/hipótese, com localização e confiança | Reler `ACHADOS.md` achado a achado | Rebaixar para hipótese não validada |
| Nenhum segredo reproduzido | 0 valores de credencial/dado pessoal em relatório, chat, log ou repositório | Revisão dos deliverables | Aplicar o protocolo de parada e remover o valor |
| Escopo respeitado | 0 métodos/sistemas fora do registro do Gate 0 | Steps executados × escopo permitido | Reabrir o Gate 0 antes de continuar |
| Limitações explícitas | Não analisado declarado como `NOT-TESTED`, nunca presumido | `RELATORIO.md` × objetivo | Completar o relatório antes de concluir |

## Critério de parada

- **Sucesso:** objetivo respondido com evidência dentro do escopo
  autorizado, ou bloqueio declarado com motivo — ambos concluem o
  workflow; explorar além da pergunta "por curiosidade" não conclui,
  amplia escopo sem Gate 0.
- **Bloqueio:** qualquer condição da tabela "Condições de parada"
  (autorização insuficiente/expirada, conflito com ToS/EULA/licença,
  segredo/dado pessoal, comportamento malicioso, necessidade de ampliar
  escopo). Entregar o parcial com o bloqueio nomeado.
- **Escalada ao usuário/responsável:** antes de ampliar método ou escopo
  (reabrir Gate 0), publicar/redistribuir resultado, ou retomar após o
  protocolo de segredos — retomada só com instrução registrada do titular.

## Rollback

- O original nunca é alterado nem apagado por este workflow (passos 1 e 8):
  rollback é descartar cópias de trabalho, notas e extratos conforme o
  prazo/retenção do Gate 0, confirmando ao responsável o que foi apagado
  ou retido e onde.
- Se resultado já compartilhado contiver erro ou material fora do
  combinado: recolher/corrigir com versão identificada como correção e
  registrar o incidente; segredo exposto segue o protocolo de parada
  (rotação/revogação pelo titular), não apenas a remoção do texto.

## Riscos

| Risco | Como é detectado | Mitigação / escalada |
|---|---|---|
| Análise sem autorização válida ou além do escopo | Gate 0 e conferência steps × registro | Parar; `BLOCKED-AUTHORIZATION`; reabrir o Gate 0 para ampliar |
| Segredo/dado pessoal de terceiros exposto no relatório | Revisão dos deliverables | Protocolo de parada: isolar, não copiar o valor, reportar ao titular |
| Artefato malicioso executado fora de isolamento | Identificação (passo 2) e ambiente do passo 6 | Isolar, não executar, escalar; dados sintéticos e rede controlada |
| Hipótese de descompilação apresentada como fato | Achado sem localização/confiança/validação | Marcar hipótese não validada; validar em ambiente isolado |
| Redistribuição de código/assets além do combinado (incl. clean room) | Deliverables × destino registrado no Gate 0 | Especificação funcional separada, sem código/assets do original |
| Conclusão jurídica/contratual a partir da análise técnica | Texto do relatório | Registrar risco observado sem concluir; `NEEDS-REVIEW` |

## Evidência de conclusão

Critério de pronto — a entrega só está concluída quando todos os itens
abaixo são conferíveis:

- [ ] Objetivo respondido ou bloqueio declarado com motivo.
- [ ] Registro do Gate 0 arquivado (`AUTORIZACAO.md`), incluindo
      restrições e ampliações.
- [ ] Achados separados por tipo e confiança, com evidência e localização
      (`ACHADOS.md`/`RELATORIO.md`); não analisado como `NOT-TESTED`.
- [ ] Nenhum segredo ou dado pessoal reproduzido; incidentes, se houver,
      em `INCIDENTES.md` sem valores, com reporte e decisão do titular.
- [ ] Redistribuição dentro do combinado e cópias com destino registrado
      (apagadas ou retidas, onde e até quando).
- [ ] Limitações da análise e próximos passos explícitos no relatório.

## Statuses
- `PASS`: objetivo respondido com evidência dentro do escopo autorizado.
- `FAIL`: evidência mostra que a hipótese/objetivo não se sustenta.
- `BLOCKED-AUTHORIZATION`: Gate 0 reprovado ou escopo insuficiente; nada analisado.
- `BLOCKED-SECRET`: parado pelo protocolo de segredos/dados; aguardando titular.
- `NEEDS-REVIEW`: depende de decisão jurídica/contratual do responsável.
- `NOT-TESTED`: parte não analisada — declarar, nunca presumir.

`BLOCKED-AUTHORIZATION` e `BLOCKED-SECRET` são statuses específicos deste
workflow; no vocabulário comum dos workflows equivalem a `NEEDS-REVIEW`
(aguardando decisão/instrução do responsável), mantendo o motivo nomeado.
