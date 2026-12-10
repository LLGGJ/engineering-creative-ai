# Política de estrutura aditiva

Esta política protege quem baixa a Skill e mantém cópia local: caminho
publicado é contrato público. Ela é o documento dono das regras de
preservação, descontinuação e atualização segura; o README resume e linka
para cá, e o [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md) registra
os pares que esta política obriga a manter.

## Contrato de compatibilidade

- Caminhos publicados são estáveis: não remover, renomear ou reutilizar
  para outro propósito.
- Novas capacidades entram em novos arquivos ou subpastas, ou como
  evolução de conteúdo no módulo canônico do tema (ver mapa de migração).
- Uma melhoria de conteúdo pode atualizar o arquivo no mesmo caminho
  quando o assunto permanecer compatível — quem tinha o caminho continua
  encontrando o mesmo tema, melhor.
- Quando a substituição mudar significativamente o propósito, preservar o
  documento anterior em `ARCHIVE/`, criar o novo caminho e registrar o
  par legado → canônico no mapa de migração.
- Não sobrescrever dados locais do usuário durante atualizações.
- O pacote não executa atualização automática nem altera repositórios
  remotos.

## Árvore de decisão para uma mudança estrutural

1. **Só melhora o conteúdo do mesmo tema?** Edite o arquivo no mesmo
   caminho. Se o tema tem par legado × canônico, edite o canônico.
2. **É capacidade/tema novo?** Arquivo novo na pasta da camada certa (ver
   "Onde entra um conteúdo novo" em [`ARCHITECTURE.md`](ARCHITECTURE.md))
   + rota a partir de `SKILL.md`/`CORE/ROUTER.md` ou índice da pasta.
   Módulo novo sem rota é órfão e não deve ser publicado assim.
3. **Substitui um módulo existente com propósito diferente?** Crie o novo,
   preserve o anterior em `ARCHIVE/`, marque o antigo como descontinuado
   (processo abaixo) e registre o par no mapa de migração.
4. **Quer remover ou renomear caminho publicado?** Isso é breaking
   change: só com decisão explícita registrada, bump de versão MAJOR e
   caminho de migração documentado (ver
   [`RELEASE-AND-VERSIONING.md`](RELEASE-AND-VERSIONING.md)). Nunca como
   efeito colateral de uma "limpeza" e nunca em atualização automática.
5. **É artefato transitório** (patch de uma versão, relatório de uma
   auditoria, baseline antiga)? Não mora na árvore ativa: vai para
   `ARCHIVE/` ou para a release correspondente. A árvore ativa só contém
   o que um usuário novo deve encontrar.

## Ciclo de vida de um módulo

| Estado | Significado | O que o arquivo contém | Roteamento |
|---|---|---|---|
| **Ativo canônico** | É a fonte vigente do tema | Conteúdo completo e evoluído | Citado por `SKILL.md`/`ROUTER.md`/índice da pasta |
| **Ativo complementar** | Papel distinto dentro de um agrupamento (ex.: especificação × implementação) | Só o seu papel; linka os demais | Citado junto do agrupamento |
| **Legado mantido** | Substituído, mas o caminho continua válido | Conteúdo congelado ou ponteiro para o sucessor | Não é citado como leitura obrigatória; só o canônico é |
| **Descontinuado** | Legado com aviso formal e data | Aviso `DEPRECATED`, motivo, data e sucessor no topo | Fora do roteamento |
| **Histórico** | Cópia preservada em `ARCHIVE/` | Original como era | Proibido como fonte primária |

Transições são sempre para a frente e registradas: ativo → legado mantido
→ descontinuado → (só em breaking change) remoção. Pular direto de ativo
para removido viola esta política.

## Como descontinuar

1. Garantir que o sucessor existe, está roteado e cobre o conteúdo que só
   existia no arquivo antigo (ou registrar o descarte consciente).
2. Adicionar aviso `DEPRECATED` no topo do arquivo antigo, com motivo,
   data e caminho do sucessor.
3. Manter o conteúdo legado acessível no mesmo caminho.
4. Registrar/atualizar o par no
   [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md) e remover o legado
   de qualquer lista de leitura obrigatória.
5. Adicionar ou manter verificação de que o caminho antigo continua
   existindo (teste/manifesto).
6. Só considerar remoção em decisão explícita de breaking change — e
   nunca em atualizações automáticas.

## Atualização segura (lado de quem mantém cópia local)

1. Fazer backup ou branch da cópia atual.
2. Extrair a nova versão em diretório separado — nunca por cima, sem
   comparar.
3. Comparar manifestos (`PACKAGE-MANIFEST.json`): o que entrou, o que
   mudou, e confirmar que nenhum caminho publicado sumiu sem aviso de
   breaking change.
4. Copiar apenas novos arquivos e alterações aprovadas, preservando
   arquivos locais próprios.
5. Rodar a validação do pacote e os testes (comandos no README).
6. Revisar o diff antes de considerar a atualização concluída; se algo
   regredir, o rollback é voltar à cópia anterior.

Procedimento de instalação/atualização do ponto de vista do usuário:
[`INSTALLATION.md`](INSTALLATION.md).

## Exceções

- **Segurança/privacidade:** conteúdo que vaze segredo, dado pessoal ou
  instrução perigosa é removido/corrigido imediatamente, mesmo quebrando
  caminho — registrando o ocorrido no `CHANGELOG.md` sem republicar o
  conteúdo removido.
- **Correção de erro factual grave** (ex.: orientação jurídica errada):
  corrigir no mesmo caminho com urgência; a compatibilidade protege
  caminhos, não erros.
- Nenhuma outra exceção é automática: dúvida entre "limpar" e preservar
  se resolve preservando e registrando a decisão pendente.
