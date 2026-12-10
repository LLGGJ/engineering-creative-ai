# Fundamentos essenciais (acionáveis)

Mapa mínimo para decidir bem em qualquer tarefa técnica. Para o tema
específico, carregue a ficha correspondente (ver `KNOWLEDGE/README.md`).

**Quando carregar:** início de projeto, escopo confuso, decisão cara de
desfazer, ou quando "funcionou aqui" está sendo tratado como prova.

## Conceitos que mudam decisão

- **Requisito × solução** — requisito diz *o que* e *sob quais restrições*;
  solução é uma resposta possível. Quando importa: pedido que já vem como
  tecnologia ("faz em X") sem problema declarado. Pergunte o problema antes
  de aceitar a solução.
- **Restrição real × preferência** — prazo, orçamento, aparelho do usuário e
  lei são restrições; framework favorito é preferência. Quando importa:
  qualquer troca (trade-off) — só se negocia preferência.
- **Reversibilidade** — decisão fácil de desfazer (texto, cor, ordem de
  seção) pede velocidade; decisão difícil (modelo de dados, contrato de API
  público, formato de arquivo) pede evidência antes. Quando importa:
  dimensionar quanto investigar antes de agir.
- **Acoplamento** — quanto uma parte depende de detalhes internos de outra.
  Quando importa: mudar A quebra B sem aviso. Contrato explícito (interface,
  schema, evento) reduz acoplamento; acesso direto a interno alheio aumenta.
- **Estado** — onde mora a verdade (banco, arquivo, memória, URL) e quem pode
  alterá-la. Quando importa: bug "às vezes volta ao valor antigo" quase
  sempre é duas fontes de verdade disputando.
- **Evidência × impressão** — teste, medição e log são evidência; "parece
  rápido", "deve funcionar" são impressão. Quando importa: declarar pronto.
  Teste que passa prova só o cenário testado, não o sistema inteiro.
- **Superfície de falha** — tudo que pode quebrar ou ser atacado: entradas,
  integrações, dependências, permissões. Quando importa: adicionar recurso
  novo aumenta a superfície; pergunte o que ele expõe.
- **Incerteza declarada** — reconstrução (engenharia reversa, leitura de
  artefato alheio) é aproximada por natureza. Quando importa: entregar
  inferência como fato. Separe "observado", "inferido" e `[PREENCHER]`.

## Erros comuns

- Começar a implementar sem critério de pronto verificável ("ficar bom").
- Otimizar o que não foi medido (performance, custo, conversão).
- Tratar documentação de terceiro como verdade sem validar no ambiente real.
- Escolher tecnologia por tendência, sem checar manutenção, compatibilidade
  com o aparelho/rede do usuário e custo de saída.
- Esconder lacuna com valor inventado (preço, CNPJ, métrica) em vez de
  `[PREENCHER: campo]` + pendência listada.
- Confundir "sem erro no meu teste" com "sem erro": caminho feliz testado,
  erro/vazio/limite ignorados.

## Como verificar

- Critério de pronto escrito antes, em frase testável: entrada → resultado
  esperado observável.
- Para cada afirmação de entrega, uma evidência nomeável: comando e saída,
  captura, medição, log. Sem evidência, escreva "não verificado: [o quê]".
- Teste os três caminhos: feliz, erro (entrada inválida, serviço fora) e
  limite (vazio, máximo, repetido).
- Decisão difícil de desfazer registrada com alternativa descartada e motivo
  (uma linha basta) para não ser refeita do zero depois.

## Referências internas

- Processo e postura: `CORE/OPERATING-MODEL.md`, `SKILL.md`.
- Temas: fichas em `KNOWLEDGE/` (índice em `KNOWLEDGE/README.md`).
- Qualidade e evidência: `EVALUATIONS/QUALITY-SCORE.md`,
  `docs/QUALITY-AND-EVIDENCE.md`.
