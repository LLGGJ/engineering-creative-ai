# Android — fundamentos que mudam decisão

Conceitos para app Android não quebrar no aparelho real. Processo completo:
`SPECIALISTS/ANDROID.md`; esta ficha é o conhecimento que ele pressupõe.
Afirmações sobre a plataforma seguem a documentação oficial do Android
(developer.android.com); o resto é prática marcada como tal.

**Quando carregar:** app fecha sozinho, perde estado ao girar/minimizar,
permissão negada quebra o fluxo, APK/AAB, "funciona no emulador".

## Conceitos que mudam decisão

- **Ciclo de vida** — Activity/Fragment são criados, pausados, destruídos e
  recriados pelo sistema (rotação, memória baixa, voltar). Estado que mora
  só na tela some na recriação. Quando importa: guardar estado em
  ViewModel/`savedInstanceState`/persistência, conforme o que precisa
  sobreviver — fonte: documentação oficial, "Activity lifecycle".
- **Thread principal** — interface roda numa thread só; rede, disco e
  cálculo pesado nela travam a tela e podem gerar ANR (app não responde).
  Quando importa: trabalho longo vai para segundo plano (coroutines/
  executor) e o resultado volta para a UI — prática padrão da plataforma.
- **Permissão em tempo de execução** — permissões perigosas (câmera,
  localização, notificações conforme versão) são pedidas no uso e podem
  ser negadas ou revogadas. Quando importa: todo fluxo com permissão
  precisa do caminho "negado" funcionando, não só do "permitido".
- **Variedade de aparelho** — versão do Android, tamanho de tela, memória e
  fabricante mudam comportamento. Quando importa: `minSdk` é decisão de
  público × custo de compatibilidade; testar só no aparelho mais novo
  esconde quebra no público real.
- **APK × AAB** — AAB é o formato de publicação na Play (gera APKs por
  aparelho); APK é o pacote instalável direto. Quando importa: entregar
  APK para teste direto e AAB para loja; assinatura (keystore) perdida
  impede atualizar o app publicado — guardar com backup fora do repo.
- **Segundo plano é limitado** — sistema restringe trabalho em background
  para economizar bateria; serviço/tarefa agendada tem regras próprias.
  Quando importa: "rodar sempre" não é garantido; projetar para retomar,
  não para nunca parar (prática; detalhes variam por versão — conferir
  na documentação da versão alvo).
- **Armazenamento com escopo** — acesso a arquivos fora do espaço do app é
  restrito e mediado. Quando importa: salvar na pasta do app por padrão;
  pedir acesso amplo só com justificativa real.

## Passos

1. Defina `minSdk`/aparelhos-alvo a partir do público, não do seu celular.
2. Para cada tela: o que sobrevive a rotação, minimizar e processo morto?
3. Liste permissões e desenhe o caminho negado de cada uma.
4. Mova rede/disco/cálculo para fora da thread principal.
5. Teste em aparelho real fraco/antigo do público-alvo, não só emulador.
6. Gere o artefato certo (APK teste / AAB loja), confira assinatura e
   versão (`versionCode` crescente) antes de entregar.

## Erros comuns (armadilhas)

- Estado só na Activity: gira a tela e o formulário limpa.
- Pedir todas as permissões na abertura, sem contexto; usuário nega tudo.
- Chamada de rede na thread principal "porque é rápida" — até a rede cair.
- Keystore no repositório ou só num aparelho: vazamento ou perda definitiva.
- Testar só com internet boa e aparelho topo de linha.
- Ignorar o caminho de erro de instalação/atualização (assinatura, versão).

## Como verificar

- Girar, minimizar, matar o processo e voltar: estado esperado preservado.
- Negar cada permissão e revogá-la nas configurações: app não quebra,
  explica e oferece alternativa.
- Modo avião / rede lenta: tela responde, erro é tratado, nada trava.
- Instalar o artefato final (não o build de debug) num aparelho limpo e
  atualizar por cima da versão anterior.
- Sem aparelho real do público-alvo, declarar "não verificado em aparelho
  real: [modelo/versão]" em vez de afirmar compatibilidade.

## Referências internas

- Processo Android: `SPECIALISTS/ANDROID.md`.
- Contrato consumido pelo app: `KNOWLEDGE/API-FUNDAMENTALS.md`.
- Segredos e permissões: `KNOWLEDGE/SECURITY-BASICS.md`.
- Teste e evidência: `KNOWLEDGE/TESTING-AND-DEBUGGING.md`.
