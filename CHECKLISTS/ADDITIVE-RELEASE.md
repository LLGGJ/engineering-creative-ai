# Checklist de release aditiva

**Escopo:** nova versão deste pacote sob a política aditiva (nada publicado é
removido/renomeado). Publicação da skill em si: [SKILL-PUBLISHING.md](SKILL-PUBLISHING.md);
release de produto/serviço genérico: [RELEASE.md](RELEASE.md).
Índice e regras de preenchimento: [README.md](README.md).

- [ ] ⛔ Nenhum arquivo/pasta publicado foi removido ou renomeado.
  - Verificar: comparar a lista de caminhos da versão anterior (manifesto/baseline)
    com a atual; caminhos ausentes = 0. Conteúdo alterado em caminho existente é
    permitido e deve aparecer no changelog.
  - Evidência: baseline usado (arquivo/versão) + contagem de caminhos antes/depois
    + lista de ausentes (esperado: vazia) e de adicionados.
  - N/A: nunca numa release aditiva; remoção intencional exige decisão registrada
    de quebra de política e sai deste checklist.
- [ ] Novos caminhos têm nomes estáveis e propósito claro.
  - Verificar: cada caminho novo segue a convenção da pasta onde entrou e é citado
    por algum índice/roteador (arquivo novo órfão, sem nenhuma referência = Falhou).
  - Evidência: lista de caminhos novos → onde cada um é referenciado.
  - N/A: release sem caminho novo — evidência é a comparação de caminhos acima.
- [ ] Arquivos substituídos mantêm histórico/migração quando necessário.
  - Verificar: arquivo cujo conteúdo foi substituído por outro mantém ponteiro para
    o sucessor ou nota de migração; nenhum link antigo cai em conteúdo vazio/contraditório.
  - Evidência: lista de substituídos → ponteiro/migração presente em cada um.
  - N/A: nenhum arquivo substituído nesta versão — declare.
- [ ] `CHANGELOG.md` atualizado.
  - Verificar: entrada da versão lista adições, alterações e limitações conhecidas;
    toda mudança de conteúdo publicado aparece nela (conferir contra o diff).
  - Evidência: seção/versão do changelog + conferência diff × entrada.
  - N/A: nunca em release publicada.
- [ ] `PACKAGE-MANIFEST.json` regenerado.
  - Verificar: manifesto corresponde à árvore atual — contagem de arquivos e hashes
    conferem com os arquivos presentes; arquivo alterado com hash antigo = Falhou.
  - Evidência: comando/método de regeneração + contagem de arquivos do manifesto ×
    contagem na árvore.
  - N/A: nunca enquanto o manifesto fizer parte do pacote.
- [ ] ⛔ Testes e validador executados.
  - Verificar: suíte e validador do pacote rodam até o fim sobre a árvore final
    (depois da última edição); falhas = 0 ou cada uma registrada como conhecida
    com impacto avaliado.
  - Evidência: comandos + código de saída + contagem passou/falhou.
  - N/A: nunca; impossibilidade de executar vira limitação declarada na entrega,
    não Passou.
- [ ] Links internos revisados.
  - Verificar: todo link/caminho citado nos arquivos alterados aponta para arquivo
    existente; links quebrados = 0.
  - Evidência: método de conferência (validador/script/leitura) + contagem de
    links conferidos e de quebrados.
  - N/A: nenhum arquivo com links foi alterado — declare quais conferiu.
- [ ] Limitações e mudanças documentadas.
  - Verificar: o que a versão **não** faz/resolve está escrito onde o usuário lê
    (changelog/README), sem promessa maior que o conteúdo entregue.
  - Evidência: trecho/local da documentação de limitações.
  - N/A: nunca; "sem limitações conhecidas" também é uma declaração a registrar.
- [ ] ⛔ ZIP extraído em pasta limpa e validado.
  - Verificar: extrair o artefato final (o mesmo que será distribuído, conferido
    por hash) numa pasta vazia; estrutura, contagem de arquivos e validador
    conferem ali, sem depender de arquivos da árvore de trabalho.
  - Evidência: nome + hash do ZIP, contagem de arquivos extraídos × manifesto,
    resultado da validação na pasta limpa.
  - N/A: distribuição sem ZIP (ex.: só repositório) — registre o artefato real e
    a validação equivalente feita nele.

## Fechamento

Registre versão, contagem Passou/Falhou/N/A/Pendente, caminhos adicionados e
bloqueadores em aberto. Não declare a release pronta com bloqueador Pendente.
