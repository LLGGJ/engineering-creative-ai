# Workflow — Autonomous Development

> **Quando usar:** implementar, corrigir ou refatorar código em um projeto
> existente (ou criar um projeto novo pequeno) com autonomia operacional,
> do entendimento à entrega verificada.
> **Não usar quando:** a tarefa é só atualizar/publicar este pacote de skill
> (use `SAFE-REPOSITORY-UPDATE.md`), só avaliar qualidade de algo já pronto
> (use `QUALITY-VERIFICATION.md`) ou analisar artefato de terceiro
> (use `REVERSE-ENGINEERING.md`).
> **Módulos relacionados:** `SPECIALISTS/SOFTWARE-ENGINEERING.md`,
> `SPECIALISTS/QUALITY-ASSURANCE.md`, `CHECKLISTS/SOFTWARE-QUALITY.md`,
> `CHECKLISTS/SOFTWARE-TESTING.md`.

## Inputs

Obrigatórios (sem eles, pare e peça — não presuma):

- Objetivo em uma frase e critérios de aceite observáveis (o que muda, para
  quem, como se percebe que funcionou). Critério vago ("melhorar X") volta
  para refinamento antes de qualquer edição.
- Local do projeto (caminho ou repositório) e escopo autorizado: o que pode
  ser editado, o que é proibido tocar.
- Restrições conhecidas: stack/versões, compatibilidade, prazo, orçamento,
  dados que não podem ser expostos ou alterados.

Opcionais:

- Comandos oficiais de teste/build/lint, se o projeto os documentar.
- Branch ou ambiente alvo; histórico de decisões (`CORE/PROJECT-MEMORY.md`
  ou equivalente do projeto, se existir).

## Steps

1. Confirmar objetivo, critérios de aceite e operações de risco
   (destrutivas, externas, pagas, irreversíveis). Risco sem autorização
   explícita fica fora do plano.
   - Evidência: plano curto registrado (arquivo ou mensagem) com objetivo,
     critérios, escopo e riscos nomeados.
2. Inspecionar o estado real antes de editar: arquivos relevantes, branch,
   alterações não commitadas, dependências e comandos disponíveis.
   Não invente comando: use os documentados no projeto ou confirme com
   `--help`/arquivo de configuração.
   - Evidência: resumo do estado encontrado (branch, arquivos-chave,
     comandos confirmados) — divergência com o input é reportada, não
     "corrigida" em silêncio.
3. Criar ponto de retorno proporcional ao risco: branch, backup ou cópia
   dos arquivos que serão alterados. Sem ponto de retorno, não comece
   alteração destrutiva ou ampla.
   - Evidência: nome da branch/caminho do backup registrado no plano.
4. Implementar em etapas pequenas e coesas; cada etapa deixa o projeto em
   estado executável ou declara por que não deixa.
   - Evidência: diff por etapa (`git diff --stat` ou equivalente) revisado
     antes da etapa seguinte.
5. Executar os testes/verificações do projeto após cada etapa relevante e
   ao final (testes, build, lint/tipos quando existirem). Cobrir o fluxo
   principal, caminhos de erro e casos extremos proporcionais ao risco.
   - Evidência: comando exato + resultado (passou/falhou, contagem) por
     execução. Teste não executado é `NOT-TESTED`, nunca "deve passar".
   - Se um teste que já falhava antes continua falhando: registrar como
     pré-existente, com a evidência de que falhava antes da mudança.
6. Revisar o diff completo e os efeitos colaterais: arquivos tocados fora
   do escopo, segredos/dados pessoais introduzidos, dependência nova sem
   justificativa, comportamento alterado sem critério de aceite que o peça.
   - Evidência: lista de arquivos alterados conferida contra o escopo.
7. Atualizar documentação e estado do projeto somente onde a mudança os
   torna falsos ou incompletos (README, changelog, memória do projeto).
   - Evidência: arquivos de documentação alterados listados; se nenhum,
     declarar por que nenhum precisava mudar.
8. Preparar o relatório de entrega (ver Deliverables) e parar antes de
   publicar: commit/push/deploy/mensagem externa só com autorização
   explícita para aquela ação, naquele destino.

## Deliverables (outputs)

- Código alterado no local autorizado (branch/cópia combinada), sem
  publicar por conta própria.
- Relatório de entrega contendo: objetivo e critérios de aceite com status
  por critério, arquivos alterados, comandos de verificação executados e
  resultados, o que **não** foi testado, riscos/limitações restantes,
  pendências `[PREENCHER]` e próximo passo recomendado.
- Ponto de retorno identificado (branch/backup) e como usá-lo.

## Critério de qualidade verificável

| Critério | Limiar / teste | Como medir | Se falhar |
|---|---|---|---|
| Critérios de aceite | 100% `PASS` ou desvio aprovado pelo usuário | Conferir cada critério contra evidência (teste, saída, inspeção) | Corrigir ou escalar com o desvio nomeado |
| Testes do projeto | Suíte relevante executada; 0 falhas novas | Comando oficial registrado com saída/contagem | Corrigir a causa; falha pré-existente documentada à parte |
| Escopo | 0 arquivos fora do escopo autorizado | Diff completo × escopo do passo 1 | Reverter o excedente |
| Segredos/dados | 0 segredos, tokens ou dados pessoais no diff | Revisão do diff linha a linha | Remover e rotacionar se já exposto fora da máquina |
| Reprodutibilidade | Outra pessoa repete a verificação só com o relatório | Comandos exatos + ambiente/versões registrados | Completar o relatório antes de entregar |

## Critério de parada

- **Sucesso:** deliverables prontos e critérios de qualidade `PASS` ou
  `NOT-APPLICABLE` justificado; publicação aguardando autorização conta
  como sucesso deste workflow, não como pendência escondida.
- **Bloqueio:** critério de aceite indecidível, acesso/credencial ausente,
  teste do projeto quebrado por causa externa, ou risco descoberto fora do
  escopo autorizado. Entregar o parcial nomeando o bloqueio — nunca
  simular conclusão nem ampliar o escopo sozinho.
- **Escalada ao usuário:** antes de publicar (commit/push/deploy), apagar
  dados/arquivos, gastar dinheiro, aceitar termos, ou mudar comportamento
  que o critério de aceite não cobre.

## Rollback

- Com branch: descartar/ignorar a branch de trabalho; a branch original
  permanece intacta. Confirmar com o estado do repositório após o descarte.
- Com backup/cópia: restaurar os arquivos a partir da cópia e repetir a
  verificação do passo 5 para confirmar o retorno ao estado anterior.
- Se algo já foi publicado com autorização e precisa voltar: usar o
  mecanismo do projeto (revert, redeploy da versão anterior) com nova
  autorização — nunca reescrever histórico compartilhado sem acordo.

## Riscos

| Risco | Como é detectado | Mitigação / escalada |
|---|---|---|
| Regressão fora do fluxo alterado | Suíte relevante do passo 5 com falha nova | Corrigir a causa; não entregar com falha nova sem desvio aprovado |
| Edição sobre alterações pendentes de terceiros | Inspeção do estado no passo 2 | Não descartar nem sobrescrever; escalar a divergência |
| Segredo/dado pessoal introduzido no diff | Revisão linha a linha do passo 6 | Remover antes de entregar; rotacionar se já exposto fora da máquina |
| Publicação sem autorização (commit/push/deploy) | Conferência do passo 8 antes de encerrar | Parar no relatório de entrega e pedir autorização para aquela ação |
| Teste não executado tratado como aprovado | Relatório sem comando/saída para o critério | Marcar `NOT-TESTED` e declarar o motivo |

## Evidência de conclusão

- [ ] Critérios de aceite com status um a um, cada `PASS` com a evidência
      que o sustenta (teste, saída ou inspeção registrada).
- [ ] Lista de arquivos alterados conferida contra o escopo autorizado.
- [ ] Comandos de verificação exatos + resultados; o não testado como
      `NOT-TESTED`, com motivo.
- [ ] Ponto de retorno (branch/backup) identificado e modo de uso descrito.
- [ ] Pendências `[PREENCHER]`, riscos restantes e próximo passo
      (incluindo publicação aguardando autorização, quando for o caso).

## Statuses

- `PASS`: evidência observada e requisito atendido.
- `FAIL`: evidência de falha.
- `NEEDS-REVIEW`: depende de decisão humana/negocial.
- `NOT-APPLICABLE`: justificativa documentada.
- `NOT-TESTED`: não afirmar que passou.
