# Specialist: Software Operations — CI/CD, observabilidade, SLO e incidente

## Quando carregar
- Colocar software em produção ou mudar como ele é entregue: pipeline, deploy, rollback, feature flag, migração de banco em produção.
- Saber se o sistema está saudável: logs, métricas, traces, alertas, SLI/SLO e orçamento de erro.
- Responder a incidente e aprender com ele: severidade, comunicação, postmortem, runbook.
- Não carregar para decisão de arquitetura sem entrega envolvida (ver `SPECIALISTS/SOFTWARE-DECISIONS.md`) nem para auditoria de segurança (ver `SPECIALISTS/SECURITY-AUDIT.md`).

## Escopo e limites
- Operação mexe com sistema real e dado real: deploy, migração e qualquer ação destrutiva ou externa exigem autorização explícita, mesmo com o plano pronto.
- Não afirmar que deploy, backup ou rollback "funciona" sem execução registrada. Backup nunca restaurado em teste é hipótese, não backup.
- Não inventar métrica, limite de fornecedor ou tempo de resposta. Sem medição, o valor é `[PREENCHER: campo]` e a meta é provisória.
- Exemplo fictício é marcado como fictício e demonstra o método; não descreve nenhum sistema real.

## CI/CD — pipeline mínimo verificável
Integração contínua: toda mudança passa pelas mesmas verificações automáticas, na mesma ordem, com resultado registrado. Entrega contínua: o artefato aprovado pode ir a produção por processo repetível, não por ritual manual.

| Etapa | O que verifica | Reprova se |
| --- | --- | --- |
| Build | O código compila/empacota do zero, com dependências fixadas | Build depende de arquivo só existente na máquina de alguém |
| Lint/typecheck | Padrão e tipos | Etapa desligada ou com erro ignorado para "passar" |
| Testes | Suíte relevante ao risco (`SOFTWARE-DECISIONS.md`) | Teste pulado sem registro; falha intermitente ignorada |
| Segurança | Segredo vazado, dependência vulnerável conhecida | Varredura ausente em projeto que recebe código de terceiros |
| Artefato | Um artefato único, versionado, promovido entre ambientes | Reconstruir para produção um artefato diferente do testado |
| Deploy | Processo repetível com registro de versão e horário | Deploy manual não documentado, sem saber qual versão está no ar |

Regras:
- Pipeline vermelho bloqueia merge/deploy; contornar exige registro do motivo e de quem autorizou.
- Segredo de pipeline fica no cofre do provedor de CI, nunca no repositório nem em log. Log de pipeline também vaza: mascarar saída sensível.
- Fixar versão de ações/imagens do pipeline; atualização é mudança revisada, não surpresa automática em produção.
- Ambiente de teste o mais parecido possível com produção no que importa (versão de banco, configuração), sem dado pessoal real.

## Estratégias de deploy e rollback
| Estratégia | Como funciona | Quando vale | Custo/risco |
| --- | --- | --- | --- |
| Direto com rollback | Publica tudo; volta à versão anterior se falhar | Sistema pequeno, janela tolerável | Falha atinge todos até detectar e voltar |
| Canário | Publica para fração pequena, mede, amplia | Tráfego suficiente para medir a fração | Exige métrica e critério de avanço/aborto definidos antes |
| Azul-verde | Dois ambientes; troca o tráfego | Rollback rápido por troca de rota | Custo de manter dois ambientes; banco compartilhado exige compatibilidade |
| Feature flag | Código no ar, comportamento ligado por chave | Lançar gradual, desligar sem deploy | Flag esquecida vira dívida; flag não substitui teste |

Critérios obrigatórios antes do deploy:
- [ ] Versão atual e versão nova identificáveis; sabe-se voltar (rollback testado ou procedimento ensaiado fora de produção).
- [ ] Migração de banco compatível com código antigo e novo ao mesmo tempo (expand/contract abaixo).
- [ ] Sinal de saúde definido: qual métrica/erro indica sucesso ou aborto, e em quanto tempo se decide.
- [ ] Quem pode autorizar aborto/rollback e como essa pessoa é acionada.

### Migração de banco em produção (expand/contract)
1. **Expand:** adicionar coluna/tabela nova sem remover nada; código antigo continua funcionando.
2. **Migrar:** código novo escreve nos dois formatos ou preenche o novo; dados antigos são convertidos em lotes, com progresso registrado.
3. **Contract:** só depois de o código novo estar estável, remover o formato antigo em deploy separado.
Renomear ou apagar coluna no mesmo deploy que muda o código reprova: rollback do código quebraria contra o banco já migrado.

## Observabilidade — logs, métricas, traces
| Pilar | Responde | Regras |
| --- | --- | --- |
| Logs estruturados | "O que aconteceu neste evento?" | Formato estruturado (chave-valor/JSON), nível correto, identificador de correlação, sem dado pessoal nem segredo |
| Métricas | "Quanto e com que frequência?" | Taxa, erro e duração das operações-chave; saturação de recurso (CPU, memória, fila, disco) |
| Traces | "Onde o tempo foi gasto entre serviços?" | Obrigatório quando há mais de um serviço; amostragem consciente do custo |

- Log sem correlação em sistema distribuído não depura incidente: propagar o identificador entre serviços e filas.
- Erro esperado (validação) não é alerta; erro inesperado repetido é. Separar os dois na origem evita alerta que todo mundo aprende a ignorar.
- Dashboard mínimo: saúde (erro/latência), tráfego, saturação e a métrica de negócio que o sistema existe para mover. Dashboard que ninguém olha em incidente é enfeite: ligar cada painel a uma decisão ou remover.

## SLI, SLO e orçamento de erro
- **SLI** (indicador): medida observável do que o usuário percebe — ex.: proporção de requisições bem-sucedidas, latência no percentil definido.
- **SLO** (objetivo): meta do SLI em janela definida — ex. fictício: "99,9% de sucesso em 30 dias".
- **Orçamento de erro:** o quanto pode falhar antes de violar o SLO. Orçamento sobrando permite lançar mais rápido; orçamento estourado congela feature e prioriza confiabilidade até recuperar.

### Exemplo trabalhado — cálculo (fictício)
> Exemplo fictício: números inventados para demonstrar a conta.
- SLO fictício: 99,9% de sucesso em 30 dias → orçamento de erro = 0,1% das requisições da janela.
- Se a janela fictícia tem 1.000.000 de requisições, o orçamento é 1.000 requisições falhas. Um incidente fictício com 400 falhas consome 40% do orçamento do mês.
- Decisão derivada: com 60% restantes, lançamentos seguem; se um segundo incidente consumir o resto, o próximo ciclo é de confiabilidade, não de feature — regra combinada antes do incidente, não negociada durante.

Regras:
- SLO sem SLI medido é desejo, não objetivo. Medir primeiro, prometer depois.
- 100% não é SLO: custo de perseguir o último dígito cresce sem benefício proporcional; a meta vem do que o usuário percebe e do que a equipe consegue operar.
- Alerta sobre sintoma que o usuário sente (erro, latência) antes de alerta sobre causa interna (CPU alta sem impacto pode esperar o horário comercial).

## Alertas
- Todo alerta tem: sintoma, severidade, runbook ligado e dono. Alerta sem ação possível é ruído — vira ticket ou é removido.
- Alerta que dispara e ninguém age treina a equipe a ignorar o próximo. Revisar alertas que dispararam sem ação e os que nunca dispararam.
- Teste do caminho de alerta (disparar de propósito em ambiente controlado) registrado; alerta nunca testado é hipótese.

## Incidente — resposta
| Severidade | Critério (adaptar ao projeto e registrar) | Resposta esperada |
| --- | --- | --- |
| SEV1 | Serviço fora ou dado em risco para todos | Acionar responsável imediatamente, comunicação ativa, mitigar antes de diagnosticar a fundo |
| SEV2 | Degradação relevante ou função crítica quebrada para parte dos usuários | Resposta prioritária no mesmo período de trabalho |
| SEV3 | Problema menor, contorno existe | Fila normal, com registro e prazo |

Processo:
1. **Detectar e declarar:** quem percebe registra horário, sintoma e severidade inicial. Incidente não declarado não tem dono.
2. **Mitigar primeiro:** rollback, desligar flag, escalar recurso — restaurar o serviço vem antes de achar a causa raiz.
3. **Comunicar:** atualizações curtas em intervalo combinado (o que se sabe, o que está sendo feito, próxima atualização). Não especular causa para fora antes de confirmar.
4. **Resolver e confirmar:** métrica de saúde de volta ao normal por período definido, não só "parece que voltou".
5. **Postmortem sem culpa:** linha do tempo com evidências, causa raiz, o que ajudou/atrapalhou, ações corretivas com dono e prazo. Ação corretiva sem dono não existe.
6. **Fechar o ciclo:** cada ação vira tarefa rastreável; incidente repetido pela mesma causa indica ação anterior não executada ou ineficaz — registrar isso.

## Runbook — template
```markdown
# Runbook: [sintoma/alertas que levam aqui]
- Impacto: [quem é afetado e como]
- Verificar primeiro: [métricas/logs exatos, na ordem]
- Mitigações seguras: [passos reversíveis, na ordem]
- Não fazer: [ações tentadoras e perigosas neste cenário]
- Escalar para: [papel/pessoa e quando]
- Confirmar recuperação: [métrica e período de observação]
```

## Backup e recuperação
- Backup automático com retenção definida e cópia fora do mesmo domínio de falha.
- Restauração testada em ambiente separado, com tempo medido e resultado registrado — em cadência definida, não uma vez na vida.
- Definir e registrar: quanto dado pode se perder (janela do último backup) e em quanto tempo o serviço volta. Sem esses dois números, "temos backup" não é plano.
- Exclusão de dado pessoal e retenção seguem a política aplicável (`SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`); backup não é desculpa para reter o que devia ser apagado sem análise.

## Anti-padrões de operação
| Anti-padrão | Sintoma | Correção |
| --- | --- | --- |
| Deploy artesanal | Só uma pessoa sabe publicar; passo manual não documentado | Pipeline repetível, artefato versionado |
| Sexta-feira à noite sem plantão | Mudança arriscada sem quem responda | Janela de deploy combinada com cobertura real |
| Alerta para tudo | Equipe ignora notificação | Alerta só com ação, dono e runbook |
| Log com segredo/dado pessoal | Token ou CPF em texto puro no log | Mascarar na origem; log também é superfície de vazamento |
| Backup nunca restaurado | "Temos backup" sem teste | Restauração testada e cronometrada |
| Flag eterna | Chave de lançamento ligada há meses | Prazo de remoção ao criar a flag |
| Postmortem com culpado | Medo de declarar incidente | Sem culpa; foco em sistema e processo |
| Métrica de vaidade | Painel bonito que não muda decisão | Ligar métrica a decisão ou remover |

## Critério de pronto (verificável)
Para uma entrega em produção, cada item é `PASS`, `FAIL` ou `NOT-TESTED` com motivo:
- [ ] Pipeline verde com etapas registradas; artefato promovido é o mesmo que foi testado.
- [ ] Rollback possível e ensaiado; migração em expand/contract quando há banco.
- [ ] Sinal de saúde e critério de aborto definidos antes do deploy.
- [ ] Logs/métricas do fluxo novo visíveis; erro inesperado distinguível de erro esperado.
- [ ] Alerta novo (se houver) com runbook, dono e caminho testado.
- [ ] Backup vigente e restauração testada dentro da cadência definida.
- [ ] Versão no ar identificável depois do deploy; registro de quem autorizou.

Reprova se: deploy sem volta conhecida; migração destrutiva em um passo; declarar saúde sem métrica; alerta sem dono; backup afirmado sem restauração testada.

## Saída / entrega
Plano de deploy/rollback, evidências do pipeline, sinais de saúde observados, SLO/orçamento quando existirem, incidentes e postmortems, e itens `NOT-TESTED` explícitos. Separar executado de recomendado.

## Referências
- `SPECIALISTS/SOFTWARE-ENGINEERING.md` — processo de desenvolvimento e critério de pronto.
- `SPECIALISTS/SOFTWARE-DECISIONS.md` — custo de operar nas decisões de arquitetura.
- `SPECIALISTS/SECURITY-AUDIT.md` — segredos, dependências e superfície de ataque.
- `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` — dado pessoal em log, backup e retenção.
- Documentação oficial do provedor de CI/hospedagem em uso, na versão adotada pelo projeto.
