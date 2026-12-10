# Testes e depuração — fundamentos acionáveis

Conceitos para provar que algo funciona e achar a causa quando não funciona.
Processo completo de QA: `SPECIALISTS/QUALITY-ASSURANCE.md` e
`CHECKLISTS/SOFTWARE-TESTING.md`; esta ficha é o raciocínio por trás.

**Quando carregar:** bug intermitente, "funciona aqui", regressão após
mudança, dúvida sobre o que testar, teste que passa mas o usuário reclama.

## Conceitos que mudam decisão (prática)

- **Reproduzir antes de corrigir** — sem passos que disparam o defeito de
  forma repetível, qualquer "correção" é chute. Quando importa: bug que
  "às vezes acontece" — primeiro transforme em caso concreto (entrada,
  estado, ambiente), depois mexa no código.
- **Hipótese × evidência** — depurar é eliminar hipóteses com observação
  (log, valor intermediário, teste mínimo), não trocar peças até parar de
  falhar. Quando importa: correção que "funcionou" sem explicação costuma
  só esconder o sintoma.
- **Menor caso que falha** — reduzir entrada/cenário até o mínimo que ainda
  quebra. Quando importa: isola a causa e vira o teste de regressão.
- **Pirâmide de testes** — muitos testes pequenos e rápidos (unidade),
  menos de integração, poucos de ponta a ponta. Quando importa: suíte só
  de ponta a ponta é lenta e frágil; só de unidade não prova que as peças
  conversam. Proporção exata é decisão do projeto, não regra universal.
- **Teste prova o cenário, não o sistema** — cobertura mede linhas
  executadas, não a correção das asserções. Quando importa: 100% de
  cobertura com asserção fraca ("não lançou exceção") não prova resultado.
- **Flaky é defeito** — teste que passa e falha sem mudança de código
  (tempo, ordem, rede, estado compartilhado) destrói a confiança na suíte.
  Quando importa: tratar como bug a corrigir ou isolar, nunca "rodar de
  novo até passar" como rotina.
- **Ambiente faz parte do resultado** — versão, dados, fuso, rede e aparelho
  mudam comportamento. Quando importa: registrar ambiente junto da
  evidência; "no meu aparelho" sem versão não é reproduzível.

## Passos

1. Escreva o critério observável: entrada/ação → resultado esperado.
2. Reproduza a falha; reduza ao menor caso que ainda falha.
3. Forme uma hipótese por vez e teste-a com observação direta (log/valor),
   não com mudança de código.
4. Corrija a causa, não o sintoma; rode o caso que falhava.
5. Adicione teste de regressão desse caso e rode a suíte vizinha
   (feliz, erro, limite — ver `KNOWLEDGE/FUNDAMENTALS.md`).
6. Registre evidência: comando/cenário, ambiente, resultado. Sem isso,
   declare "não verificado: [o quê]".

## Erros comuns (armadilhas)

- Corrigir sem reproduzir e declarar resolvido porque "parou de acontecer".
- Testar só o caminho feliz; erro, vazio, limite e repetição ficam de fora.
- Mock de tudo: o teste prova o mock, não a integração real.
- Asserção que espelha a implementação (recalcula do mesmo jeito errado).
- Apagar/desativar teste que falha sem entender se ele achou um defeito.
- Depurar em produção com dado real quando dá para reproduzir em cópia.

## Como verificar

- O caso original falha antes da correção e passa depois (os dois lados).
- Suíte relevante roda inteira, sem teste desativado sem justificativa.
- Repetir o cenário algumas vezes seguidas: resultado estável (sem flaky).
- Evidência nomeável registrada: o que rodou, em qual ambiente, saída.

## Referências internas

- QA e processo: `SPECIALISTS/QUALITY-ASSURANCE.md`,
  `WORKFLOWS/QUALITY-VERIFICATION.md`, `CHECKLISTS/SOFTWARE-TESTING.md`.
- Evidência × impressão: `KNOWLEDGE/FUNDAMENTALS.md`.
