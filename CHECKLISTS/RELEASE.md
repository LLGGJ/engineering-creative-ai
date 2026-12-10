# Checklist — Release

**Escopo:** publicar uma versão de produto/serviço (deploy, loja, plataforma).
**Fora de escopo:** release aditiva deste pacote de skill
([ADDITIVE-RELEASE.md](ADDITIVE-RELEASE.md)) e publicação de skill
([SKILL-PUBLISHING.md](SKILL-PUBLISHING.md)). Qualidade/testes da mudança:
[SOFTWARE-QUALITY.md](SOFTWARE-QUALITY.md) + [SOFTWARE-TESTING.md](SOFTWARE-TESTING.md).
Índice e regras de preenchimento: [README.md](README.md).

- [ ] Versão e changelog atualizados.
  - Verificar: número de versão é o mesmo em todos os lugares que o declaram
    (código, manifesto, changelog, notas); divergência entre fontes = Falhou.
  - Evidência: lista de lugares conferidos com a versão encontrada em cada um.
  - N/A: publicação sem versionamento formal — registre o identificador usado
    (data, commit, build) no lugar.
- [ ] ⛔ Testes e build executados.
  - Verificar: build final é gerado a partir do código que será publicado e a
    suíte relevante roda sobre ele; falhas = 0 ou registradas como conhecidas
    com impacto avaliado. Build antigo reaproveitado sem conferência = Pendente.
  - Evidência: comandos + código de saída + identificador do artefato (hash/build).
  - N/A: publicação só de conteúdo/documentação sem build — registre a verificação
    substituta (links, renderização).
- [ ] Configuração de produção revisada.
  - Verificar: variáveis/flags de produção conferidas item a item contra o
    esperado (ambiente, endpoints, modo debug desligado), lidas do ambiente de
    produção real — não do arquivo de exemplo nem do staging; configuração
    presente em produção e ausente da lista conferida = item Pendente; valor de
    teste/staging em produção = Falhou.
  - Evidência: lista de configurações conferidas (nome e estado, sem valores
    secretos) + de onde foram lidas e quando.
  - N/A: publicação sem ambiente de produção configurável — declare onde ela roda.
- [ ] ⛔ Segredos e certificados protegidos.
  - Verificar: nenhum segredo no artefato publicado (busca no pacote/build);
    certificados/credenciais válidos e fora do repositório/artefato; validade
    cobre o período até a próxima revisão planejada.
  - Evidência: método de busca + contagem de ocorrências + datas de validade
    (sem expor valores).
  - N/A: nunca para segredos no artefato; certificados são N/A só se a plataforma
    os gerencia integralmente — nomeie a plataforma.
- [ ] ⛔ Backup/rollback planejado.
  - Verificar: existe forma conhecida de voltar à versão anterior (artefato
    anterior guardado e localizado, migração reversível ou restauração
    testada/registrada) e quem executa está definido, com o gatilho de decisão
    (qual falha do smoke test dispara rollback × correção); plano nunca
    exercitado é declarado como não testado, com o risco registrado; migração
    de dados sem volta = risco aceito por escrito antes de publicar.
  - Evidência: plano de rollback em passos + onde está o artefato/backup anterior.
  - N/A: primeira publicação sem versão anterior — registre o plano de retirada
    (despublicar) no lugar.
- [ ] Notas de release preparadas.
  - Verificar: notas descrevem o que mudou para o usuário, quebras/incompatibilidades
    e limitações conhecidas, sem prometer o que não foi entregue.
  - Evidência: local/URL das notas + conferência contra o changelog.
  - N/A: release interna sem usuários externos — registre onde a mudança ficou
    comunicada à equipe.
- [ ] ⛔ Autorização explícita para publicar.
  - Verificar: quem responde pelo produto autorizou **esta** versão, neste canal;
    autorização genérica antiga não cobre mudança de escopo/risco.
  - Evidência: quem autorizou, quando e para qual versão/canal.
  - N/A: nunca em publicação externa; automação contínua registra a regra de
    autorização vigente e quem a aprovou.
- [ ] Publicação confirmada pela plataforma.
  - Verificar: a plataforma/canal mostra a nova versão como ativa (não só "enviado");
    versão exibida confere com a autorizada.
  - Evidência: captura/URL/status da plataforma com versão e horário.
  - N/A: nunca; sem confirmação, o estado é Pendente, não publicado.
- [ ] ⛔ Smoke test pós-release.
  - Verificar: fluxos críticos definidos antes da publicação são exercitados no
    ambiente real logo após publicar, dentro da janela combinada
    (`[PREENCHER: janela máxima após publicar]`; sem janela definida, registre
    o horário e não declare Passou por pontualidade); cada um passa ou dispara
    o plano de rollback/correção. Lista mínima:
    `[PREENCHER: fluxos críticos do produto]` — sem lista prévia, fluxo
    escolhido depois de ver o resultado não conta como smoke test.
  - Evidência: fluxo → resultado e horário da verificação.
  - N/A: nunca em serviço acessível; se o ambiente real for inacessível a quem
    publica, registre quem fará o smoke test e até quando — item fica Pendente até lá.

## Fechamento

Registre versão, canal, contagem Passou/Falhou/N/A/Pendente, resultado do smoke
test e qualquer rollback/correção acionado.
