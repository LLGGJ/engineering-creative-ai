# Checklist de entrega de agente/IA

**Escopo:** entregar um agente/automação com IA a um usuário/cliente — objetivo,
ferramentas, permissões, comportamento em erro e evidências.
**Fora de escopo:** qualidade/testes do código subjacente
([SOFTWARE-QUALITY.md](SOFTWARE-QUALITY.md), [SOFTWARE-TESTING.md](SOFTWARE-TESTING.md))
e revisão de segurança aprofundada ([SECURITY.md](SECURITY.md)).
Índice e regras de preenchimento: [README.md](README.md).

- [ ] ⛔ Objetivo e limites explícitos.
  - Verificar: está escrito o que o agente faz, o que **não** faz e em que situações
    deve parar e pedir decisão humana; ação fora desses limites em teste = Falhou.
  - Evidência: documento/prompt de escopo com as três listas (faz / não faz / para e pergunta).
  - N/A: nunca.
- [ ] Ferramentas realmente disponíveis identificadas.
  - Verificar: cada ferramenta que o agente afirma usar foi exercitada ao menos uma
    vez no ambiente de entrega, com a operação que o escopo promete (leitura não
    prova escrita); ferramenta citada e não testada = Pendente, não Passou.
  - Evidência: lista ferramenta → teste feito e resultado (ou "não testada" + motivo).
  - N/A: agente sem ferramentas externas (só texto) — declare.
- [ ] ⛔ Permissões mínimas e autorização confirmadas.
  - Verificar: acessos concedidos são os mínimos para o objetivo — cada permissão
    concedida é ligada a uma ação do escopo que a exige (leitura × escrita,
    escopo de contas/pastas); permissão sem ação correspondente é excedente e
    deve ser removida ou justificada por escrito; ações externas/irreversíveis
    (enviar, publicar, pagar, apagar) exigem autorização de quem responde pelo
    agente, registrada antes do uso, nomeando ação e destino.
  - Evidência: tabela permissão → ação que a exige (excedentes nomeados) + quem
    autorizou o quê e quando.
  - N/A: nunca; agente só de leitura local registra isso como a permissão concedida.
- [ ] Plano e critérios de aceite definidos.
  - Verificar: cada critério é observável numa execução (entrada de exemplo →
    comportamento/saída esperados), incluindo ≥1 caso de recusa/parada correta.
  - Evidência: lista de critérios com o caso de exemplo de cada um.
  - N/A: nunca; sem critério formal, registre os assumidos e quem confirmou.
- [ ] ⛔ Erros tratados sem inventar sucesso.
  - Verificar: em falha induzida ou observada (ferramenta indisponível, entrada
    inválida, dado ausente), o agente reporta a falha e o que não foi feito;
    afirmar conclusão sem evidência da ferramenta = Falhou.
  - Evidência: caso(s) de erro executados + resposta do agente em cada um.
  - N/A: nunca; se nenhum erro pôde ser induzido, registre como limitação e o
    comportamento esperado documentado.
- [ ] Casos de teste por categoria executados no ambiente de entrega.
  - Verificar: ≥1 caso executado em cada categoria — caminho feliz, borda/entrada
    inválida, parada/recusa e falha de ferramenta — ou a categoria sem caso é
    lacuna declarada e o item fica Pendente; resultado por caso registrado, sem
    escolher só os que passaram (caso refeito após correção mantém o resultado
    anterior e o reteste). Quantidade mínima maior, se o projeto definir:
    `[PREENCHER: nº mínimo de casos por categoria]`.
  - Evidência: tabela caso → resultado (passou/falhou) + onde estão as saídas.
  - N/A: nunca; entrega sem nenhum teste executável é limitação declarada, não N/A.
- [ ] Evidências e lacunas reportadas.
  - Verificar: a entrega separa o verificado (com evidência) do não verificado
    (lacunas, ambientes não testados, dependências de terceiros).
  - Evidência: seção de lacunas na entrega, item a item.
  - N/A: nunca; "sem lacunas conhecidas" também é declaração a registrar.
- [ ] ⛔ Segredos removidos de arquivos e logs.
  - Verificar: busca por padrões de chave/token/senha nos arquivos entregues,
    prompts e logs de exemplo; ocorrências = 0 (placeholders como `[PREENCHER]`
    não contam). Credencial real encontrada = Falhou e exige rotação, não só remoção.
  - Evidência: método de busca + arquivos varridos + contagem de ocorrências.
  - N/A: nunca.

## Fechamento

Registre contagem Passou/Falhou/N/A/Pendente, permissões concedidas, lacunas e
quem aceitou a entrega com essas lacunas (`[PREENCHER: quem aceitou]`).
