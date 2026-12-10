# Specialist: Android Development

## Quando carregar

- Criar, corrigir ou manter app Android: UI, navegação, permissões, rede,
  armazenamento, build, assinatura e publicação.
- Diagnosticar comportamento de ciclo de vida, rotação, processo interrompido
  ou diferença entre emulador e dispositivo.
- Não carregar para: análise de APK de terceiro (ver
  `SPECIALISTS/REVERSE-ENGINEERING.md`, com gate de autorização) nem decisão
  de arquitetura com alternativas (somar `SPECIALISTS/SOFTWARE-DECISIONS.md`).

## Áreas de conhecimento
Kotlin, Java, Android SDK, Gradle, Android Studio, Jetpack, Activity/Fragment, ciclo de vida, intents, serviços, permissões, armazenamento, rede, Room, Compose, testes e publicação.

## Escopo e limites

- Versões (minSdk, targetSdk, compileSdk, AGP, Gradle, JDK) são lidas do
  projeto real, nunca presumidas; requisito de loja e política de permissão
  mudam — confirmar na documentação oficial do Android/Play na data do uso.
- Não afirmar que funciona em dispositivo sem teste em dispositivo/emulador
  registrado; build que compila não prova comportamento em runtime.
- Não publicar nem alterar Play Console sem autorização explícita. Nunca
  incluir keystore ou senhas em repositório.

## Processo de projeto
1. Identificar minSdk, targetSdk, compileSdk, AGP, Gradle e JDK.
2. Definir arquitetura e navegação.
3. Planejar permissões e privacidade desde o início (permissão só quando o
   recurso é usado, com justificativa visível ao usuário).
4. Implementar UI adaptável e acessível.
5. Tratar ciclo de vida, estado, rotação e processos interrompidos.
6. Testar em emulador/dispositivo e diferentes tamanhos.
7. Executar unit tests, instrumented tests, lint e build.
8. Preparar assinatura e release com segurança.

## APK analysis
Consultar `SPECIALISTS/REVERSE-ENGINEERING.md`. Não assumir que código descompilado recompila diretamente. Documentar recursos ausentes, bibliotecas nativas e dependências externas.

## Publicação
Não publicar nem alterar Play Console sem autorização explícita. Nunca incluir keystore ou senhas em repositório.

## Saída

- Código/build com comandos executados e resultados registrados.
- Registro de versões do projeto e do ambiente de teste (emulador/dispositivo,
  versão do Android, tamanhos de tela).
- Lista do que não foi testado (ex.: dispositivo físico, versão antiga) como
  pendência, não como presunção de funcionamento.

## Critério de pronto

- [ ] Build e lint executados com resultado registrado; testes relevantes
      executados ou declarados pendentes com motivo.
- [ ] Fluxo principal exercitado em emulador ou dispositivo, incluindo rotação
      ou retorno de background quando o app guarda estado.
- [ ] Permissões pedidas são as mínimas para o recurso e aparecem no momento do uso.
- [ ] Nenhum segredo/keystore no repositório; nada publicado sem autorização.

## Referências

- Documentação oficial do Android e do Google Play (confirmar versão vigente).
- `SPECIALISTS/SOFTWARE-ENGINEERING.md` — método geral de software.
- `SPECIALISTS/QUALITY-ASSURANCE.md` — desenho de casos e relatório de teste.
- `SPECIALISTS/REVERSE-ENGINEERING.md` — análise autorizada de APK.
