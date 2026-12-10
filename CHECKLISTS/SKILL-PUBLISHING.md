# Skill Publishing Checklist

**Escopo:** publicar/distribuir uma skill (pacote com `SKILL.md` e módulos).
Neste pacote, combine com [ADDITIVE-RELEASE.md](ADDITIVE-RELEASE.md) quando a
política aditiva se aplicar. Release de software comum: [RELEASE.md](RELEASE.md).
Índice e regras de preenchimento: [README.md](README.md).

- [ ] ⛔ `SKILL.md` possui frontmatter YAML válido.
  - Verificar: frontmatter abre/fecha corretamente e os campos obrigatórios do
    formato-alvo estão presentes e parseáveis; campo obrigatório ausente ou YAML
    quebrado = Falhou.
  - Evidência: campos encontrados + método de conferência (parser/validador/leitura).
  - N/A: nunca numa skill publicada.
- [ ] Nome e descrição explicam gatilhos de uso.
  - Verificar: a descrição diz quando usar **e** quando não usar (ou o que outra
    skill cobre melhor); descrição que casaria com qualquer tarefa técnica sem
    recorte = Falhou até delimitar.
  - Evidência: texto da descrição conferido + ≥2 exemplos de tarefa que deve
    disparar e ≥1 que não deve.
  - N/A: nunca.
- [ ] Instruções centrais concisas e modulares.
  - Verificar: o arquivo central roteia para módulos em vez de repetir o conteúdo
    deles; duplicação de regra em dois lugares com risco de divergência = item
    listado para corrigir ou declarar qual é a fonte canônica.
  - Evidência: contagem de linhas/tamanho do `SKILL.md` + duplicações encontradas
    (ou "nenhuma" com método de busca).
  - N/A: skill de arquivo único sem módulos — declare; o critério vira só concisão.
- [ ] ⛔ Todos os links internos apontam para arquivos existentes.
  - Verificar: todo caminho citado nos arquivos publicados existe na árvore/ZIP;
    links quebrados = 0 e arquivos publicados sem nenhuma referência (órfãos) são
    listados e justificados ou referenciados.
  - Evidência: método de conferência + contagem de links conferidos, quebrados e órfãos.
  - N/A: nunca.
- [ ] Referências externas identificam projeto e licença.
  - Verificar: cada projeto/fonte externa citada tem nome, origem e licença
    identificadas; referência sem licença conhecida é marcada como tal, não
    presumida livre.
  - Evidência: lista referência → projeto/licença (ou "licença não identificada").
  - N/A: nenhuma referência externa no pacote — declare onde procurou.
- [ ] ⛔ Nenhum conteúdo de terceiros foi copiado sem permissão/licença compatível.
  - Verificar: trechos, imagens e código de terceiros têm permissão ou licença
    compatível registrada; origem desconhecida = tratar como não autorizado até provar.
  - Evidência: inventário de conteúdo de terceiros → permissão/licença de cada item.
  - N/A: pacote 100% autoral — declare a base dessa afirmação (autoria dos arquivos).
- [ ] Scripts documentam dependências e riscos.
  - Verificar: cada script publicado diz o que faz, do que depende (versões),
    o que escreve/apaga e como desfazer quando aplicável; script que escreve sem
    aviso documentado = Falhou.
  - Evidência: lista script → onde dependências/riscos estão documentados.
  - N/A: pacote sem scripts — declare.
- [ ] Testes/evals cobrem tarefas reais.
  - Verificar: há casos que exercitam as tarefas prometidas na descrição (não só
    presença de palavras-chave); resultado registrado com data e, quando houver
    modelo envolvido, qual modelo/versão. Cobertura mínima, se definida:
    `[PREENCHER: nº de casos por tarefa prometida]`.
  - Evidência: lista de casos → tarefa coberta e resultado da última execução.
  - N/A: nunca por completo; skill sem nenhum eval declara isso como limitação
    visível ao usuário, não como Passou.
- [ ] ⛔ ZIP abre e estrutura está correta.
  - Verificar: extrair o ZIP final (conferido por hash) em pasta limpa; estrutura
    extraída confere com a esperada (contagem de arquivos, `SKILL.md` no nível
    certo) e nenhum arquivo estranho (cache, segredo, rascunho) entrou no pacote.
  - Evidência: nome + hash do ZIP, contagem de arquivos e resultado da extração limpa.
  - N/A: distribuição sem ZIP — registre o artefato/canal real e a conferência equivalente.
- [ ] README explica instalação e limitações.
  - Verificar: seguindo só o README, um usuário novo instala e confirma que
    funcionou (critério de sucesso pós-instalação descrito); limitações e o que a
    skill **não** é/faz estão escritos.
  - Evidência: seção de instalação conferida passo a passo ou limitação registrada
    de não ter sido testada num cliente real.
  - N/A: nunca em publicação pública.
- [ ] Versão e changelog atualizados.
  - Verificar: versão é a mesma em todos os lugares que a declaram (frontmatter,
    README, manifesto, changelog); conteúdo novo sob número de versão antigo = Falhou.
  - Evidência: lista de lugares conferidos com a versão encontrada em cada um.
  - N/A: primeira publicação — registre a versão inicial e onde ela é declarada.

## Fechamento

Registre versão, canal/artefato (com hash), contagem Passou/Falhou/N/A/Pendente e
limitações declaradas ao usuário.
