# Software Quality Checklist

**Escopo:** prontidão geral de uma mudança de software para entrega — requisitos,
escopo, revisabilidade, documentação e reprodutibilidade.
**Fora de escopo:** desenho e execução dos testes em si; isso é
[SOFTWARE-TESTING.md](SOFTWARE-TESTING.md), que deve ser preenchido junto quando
houver código alterado. Segurança aprofundada: [SECURITY.md](SECURITY.md).
Índice e regras de preenchimento (Passou/Falhou/N/A, evidência, bloqueadores):
[README.md](README.md).

- [ ] ⛔ Requisitos e critérios de aceite definidos antes da mudança.
  - Verificar: cada critério é observável (entrada → resultado esperado), sem
    termos vagos como "funciona bem"; critério sem forma de conferir = Falhou.
  - Evidência: lista de critérios com a fonte (pedido, issue, documento) de cada um.
  - N/A: nunca; se não houver critério formal, registre os critérios assumidos e
    quem os confirmou — sem confirmação, Pendente.
- [ ] Estado inicial e branch registrados.
  - Verificar: branch, commit/base e arquivos já modificados antes de começar.
  - Evidência: nome da branch + identificador da base + lista de alterações pré-existentes.
  - N/A: trabalho sem repositório/branch (ex.: arquivo avulso) — registre o estado
    inicial equivalente (cópia, hash ou descrição datada).
- [ ] Dependências e versões verificadas.
  - Verificar: dependências novas/alteradas têm versão fixada ou faixa declarada;
    compatibilidade com o ambiente-alvo demonstrada por instalação/build/teste
    nesse ambiente (não só pela faixa declarada) ou registrada como não
    demonstrada; nenhuma dependência nova sem justificativa escrita (o que ela
    substitui/evita escrever).
  - Evidência: diff do manifesto de dependências (nome + versão antes/depois) +
    onde a compatibilidade foi demonstrada (ambiente/comando) ou a lacuna.
  - N/A: diff não toca dependências — evidência é o próprio diff sem manifestos.
- [ ] Mudanças pequenas e revisáveis.
  - Verificar: o diff trata de um objetivo só; arquivos alterados fora do escopo
    declarado = 0, ou cada um justificado. Limiar de tamanho, se o projeto tiver:
    `[PREENCHER: limiar de linhas/arquivos por mudança]`.
  - Evidência: contagem de arquivos/linhas do diff + lista de arquivos fora do
    escopo com justificativa (ou "nenhum").
  - N/A: nunca; mudança grande inevitável é registrada como risco, não como N/A.
- [ ] ⛔ Testes relevantes executados (resultado vindo de SOFTWARE-TESTING.md).
  - Verificar: o checklist de testes correspondente está preenchido e sem item
    bloqueador Falhou/Pendente; este item não reexecuta nem redesenha testes.
  - Evidência: referência ao registro de SOFTWARE-TESTING.md (data, comandos,
    contagem Passou/Falhou) ou, para mudança só de documentação, a verificação
    feita no lugar (links, renderização).
  - N/A: mudança sem comportamento executável (só texto/comentário) — justifique e
    registre a verificação substituta.
- [ ] Lint/typecheck/build executados quando disponíveis.
  - Verificar: cada ferramenta existente no projeto roda até o fim; erros novos
    introduzidos pela mudança = 0 (erros pré-existentes listados à parte).
  - Evidência: comando + código de saída + contagem de erros/warnings antes/depois.
  - N/A: ferramenta inexistente no projeto — nomeie qual falta; não declare
    qualidade de lint/tipos sem ferramenta nem revisão manual registrada.
- [ ] ⛔ Segurança e segredos revisados.
  - Verificar: nenhum segredo/credencial no diff — busca automática por padrões
    de chave/token sobre o diff inteiro **e** leitura do diff (busca sozinha não
    pega segredo fora do padrão; leitura sozinha não escala); entradas novas
    validadas (nomeadas, com a validação de cada uma); se houver login, dados
    pessoais ou pagamento, SECURITY.md preenchido sem bloqueador aberto.
  - Evidência: ferramenta/padrões da busca + escopo varrido (arquivos do diff) +
    resultado (0 ocorrências ou lista tratada, sem valores) + quem leu o diff.
  - N/A: nunca para segredos; SECURITY.md completo é N/A só sem login/dados/
    pagamento e sem superfície nova exposta — justifique.
- [ ] Documentação atualizada.
  - Verificar: comportamento, configuração ou interface alterados estão refletidos
    nos documentos que os descrevem; exemplos/comandos citados nesses documentos
    foram conferidos contra o código entregue — cada exemplo alterado/afetado
    executado ou lido linha a linha, com a contagem (conferidos/total afetado);
    exemplo afetado não conferido = Pendente neste item.
  - Evidência: lista de documentos alterados (ou lidos e por que não precisaram
    mudar) + contagem de exemplos/comandos conferidos.
  - N/A: mudança interna sem efeito observável nem documento que a descreva —
    cite onde procurou.
- [ ] Resultados reproduzíveis.
  - Verificar: outra pessoa, seguindo só o registro da entrega (passos, versões,
    comandos), obtém o mesmo resultado; passo que depende de estado não registrado
    (arquivo local, variável de ambiente) = Falhou até ser registrado.
  - Evidência: passos de reprodução com versões e comandos exatos.
  - N/A: nunca; se a reprodução exigir acesso que o revisor não tem, registre a
    limitação e o que foi verificado em seu lugar.

## Fechamento

Registre contagem Passou/Falhou/N/A/Pendente, bloqueadores em aberto e a decisão
(entregar / não entregar / entregar com risco aceito por escrito por
`[PREENCHER: quem autorizou]`).
