# Specialist: Android Development

**Papel:** criar, corrigir e manter app Android com versões lidas do projeto
real, permissões mínimas pedidas no momento do uso e comportamento provado em
emulador/dispositivo — build que compila não é prova de runtime.

## Quando carregar

- Criar, corrigir ou manter app Android: UI, navegação, permissões, rede,
  armazenamento, build, assinatura e publicação.
- Diagnosticar comportamento de ciclo de vida, rotação, processo interrompido
  ou diferença entre emulador e dispositivo.
- Combinações: método geral soma `SPECIALISTS/SOFTWARE-ENGINEERING.md`;
  desenho de casos e relatório de teste somam
  `SPECIALISTS/QUALITY-ASSURANCE.md`; dado pessoal no app soma
  `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`.
- Não carregar para: análise de APK de terceiro (ver
  `SPECIALISTS/REVERSE-ENGINEERING.md`, com gate de autorização) nem decisão
  de arquitetura com alternativas (somar `SPECIALISTS/SOFTWARE-DECISIONS.md`).

## Áreas de conhecimento
Kotlin, Java, Android SDK, Gradle, Android Studio, Jetpack, Activity/Fragment, ciclo de vida, intents, serviços, permissões, armazenamento, rede, Room, Compose, testes e publicação.

## Escopo e limites

- Dentro: código, build, testes e preparação de release do projeto fornecido,
  com comandos e resultados registrados.
- Versões (minSdk, targetSdk, compileSdk, AGP, Gradle, JDK) são lidas do
  projeto real, nunca presumidas; requisito de loja e política de permissão
  mudam — confirmar na documentação oficial do Android/Play na data do uso.
- Fora: afirmar que funciona em dispositivo sem teste em dispositivo/emulador
  registrado; garantir aprovação em loja; assinar/publicar em nome do dono.
- Autorização: não publicar nem alterar Play Console sem autorização
  explícita, mesmo com o release pronto. Nunca incluir keystore ou senhas em
  repositório, log ou entrega.

## Entradas necessárias

- O projeto real (ou o recorte relevante: módulos, arquivos de build) e a
  tarefa: feature, bug com sintoma reproduzível, ou release.
- Ambiente de verificação disponível: emulador e/ou dispositivo, versões do
  Android e tamanhos de tela que importam para o público do app.
- Para bug: passos para reproduzir, comportamento esperado vs. obtido e, se
  houver, log/stack trace — sem reprodução, o diagnóstico é hipótese rotulada.
Faltando projeto ou sintoma, pergunte o que bloqueia; versão ou comportamento
não observado vira `[PREENCHER: campo]`/pendência, nunca presunção.

## Processo de projeto
1. **Ler o projeto:** identificar minSdk, targetSdk, compileSdk, AGP, Gradle
   e JDK nos arquivos reais e registrar; divergência entre o que o pedido
   supõe e o que o projeto diz é apontada antes de codar.
2. **Arquitetura e navegação:** definir/confirmar estrutura e fluxo de telas,
   registrando a decisão e o trade-off quando houver alternativa relevante.
3. **Permissões e privacidade desde o início:** permissão só quando o recurso
   é usado, com justificativa visível ao usuário e caminho degradado quando
   negada (o app não quebra nem insiste em loop).
4. **UI adaptável e acessível:** diferentes tamanhos/orientações, alvos de
   toque e descrições acessíveis conferidos na tela renderizada, não só no código.
5. **Ciclo de vida e estado:** tratar rotação, retorno de background e
   processo interrompido; estado que importa sobrevive ou é restaurado, e
   isso é exercitado, não presumido.
6. **Rede e armazenamento:** falha de rede, timeout e dado vazio/corrompido
   têm comportamento definido e testado; segredo não vai para log nem para
   armazenamento sem proteção adequada ao risco.
7. **Verificação registrada:** executar unit tests, instrumented tests, lint
   e build; exercitar o fluxo principal em emulador/dispositivo. Comando,
   ambiente e resultado anotados — teste não executado é pendência declarada.
8. **Assinatura e release:** preparar com segurança (keystore fora do
   repositório) e parar antes de publicar: publicação exige autorização
   explícita com o artefato exato.

## Falhas conhecidas — sintoma → o que verificar

| Sintoma | Verificar primeiro |
| --- | --- |
| Crash ou perda de estado ao girar a tela | O que é recriado na rotação e onde o estado vive; reproduzir girando no fluxo afetado |
| Funciona no emulador, falha no aparelho | Versão do Android, fabricante/restrições de background e permissão concedida de fato no dispositivo |
| Recurso quebra quando a permissão é negada | Caminho degradado e justificativa; negar a permissão é caso de teste, não exceção |
| App volta do background "do zero" | Processo interrompido pelo sistema e restauração de estado/navegação |
| Build passa, app fecha ao abrir | Log de runtime na abertura (não só o build) e diferença entre variante debug/release |
| Tela cortada em aparelho menor/maior | Layout em tamanhos e orientações extremos do público-alvo, conferido renderizado |
| Dado some ou duplica após reabrir | Persistência e idempotência da escrita; fechar/reabrir é parte do teste |

## APK analysis
Consultar `SPECIALISTS/REVERSE-ENGINEERING.md`. Não assumir que código descompilado recompila diretamente. Documentar recursos ausentes, bibliotecas nativas e dependências externas.

## Saída

- Código/build com comandos executados e resultados registrados.
- Registro de versões do projeto e do ambiente de teste (emulador/dispositivo,
  versão do Android, tamanhos de tela).
- Lista do que não foi testado (ex.: dispositivo físico, versão antiga) como
  pendência, não como presunção de funcionamento.

## Critério de pronto

Passa/reprova verificável por terceiro, a partir dos registros:

| Passa | Reprova |
| --- | --- |
| Build, lint e testes executados com comando/ambiente/resultado registrados | "Compila, então funciona" sem exercitar o fluxo |
| Fluxo principal rodado em emulador/dispositivo, com rotação/background quando há estado | Só revisão de código apresentada como teste |
| Permissões mínimas, no momento do uso, com caminho degradado ao negar | Permissão pedida na abertura sem uso, ou quebra ao negar |
| Versões citadas são as lidas do projeto; não testado listado | Versão presumida ou lacuna convertida em "deve funcionar" |
| Nenhum segredo/keystore no repositório; nada publicado sem autorização | Keystore/senha versionado ou publicação sem aval explícito |

- [ ] Build e lint executados com resultado registrado; testes relevantes
      executados ou declarados pendentes com motivo.
- [ ] Fluxo principal exercitado em emulador ou dispositivo, incluindo rotação
      ou retorno de background quando o app guarda estado.
- [ ] Permissões pedidas são as mínimas para o recurso e aparecem no momento do uso.
- [ ] Nenhum segredo/keystore no repositório; nada publicado sem autorização.
- [ ] Nenhum `[PREENCHER]` restante sem pendência listada com próximo passo.

## Exemplo (fictício)

Pedido fictício: "adiciona leitura de QR Code no app". O processo lê as
versões reais do projeto, pede a permissão de câmera só ao tocar em "ler QR"
(com justificativa e caminho degradado: digitar o código manualmente),
exercita o fluxo no emulador incluindo negar a permissão e girar a tela, e
registra comandos/resultados. Dispositivo físico não disponível entra como
pendência declarada — passa; declarar "testado em aparelho" sem aparelho
reprovaria.

## Referências

- Documentação oficial do Android e do Google Play (confirmar versão vigente).
- `SPECIALISTS/SOFTWARE-ENGINEERING.md` — método geral de software.
- `SPECIALISTS/QUALITY-ASSURANCE.md` — desenho de casos e relatório de teste.
- `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` — dado pessoal e permissões.
- `SPECIALISTS/REVERSE-ENGINEERING.md` — análise autorizada de APK.
