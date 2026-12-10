# Release e versionamento

Este documento é o dono das regras de versão do pacote: o que é PATCH,
MINOR e MAJOR aqui, quais lugares carregam o número da versão e o gate
que um release precisa passar. Ele não altera a versão atual — apenas
governa como ela muda.

## Esquema

Semantic Versioning (`MAJOR.MINOR.PATCH`) aplicado a um pacote de
instruções, onde "API pública" = caminhos publicados, gatilhos do
`SKILL.md` e comportamento esperado dos módulos:

| Bump | Quando | Exemplos neste pacote |
|---|---|---|
| **PATCH** | Correção compatível: nada que um usuário/cópia local dependa muda de significado | Corrigir erro factual, link quebrado, texto confuso; melhorar um módulo no mesmo caminho e tema |
| **MINOR** | Capacidade nova compatível: entra conteúdo sem quebrar caminho nem comportamento existente | Módulo/workflow/checklist novo e roteado; nova seção em módulo canônico; nova referência governada |
| **MAJOR** | Quebra de contrato que exige migração explícita | Remover/renomear caminho publicado; mudar gatilho de forma incompatível; consolidar pares legados removendo os antigos; mudar regra obrigatória de forma que entregas anteriores passem a estar erradas |

Na dúvida entre dois bumps, escolha o maior e registre o motivo no
`CHANGELOG.md`. Subestimar bump é o que faz duas cópias diferentes
circularem com o mesmo número.

## Regra do conteúdo não lançado

- Conteúdo novo ou alterado que ainda não virou release fica registrado
  em `CHANGELOG.md` sob **Unreleased** — e a árvore com Unreleased **não
  é** a versão anterior: não distribuir, citar ou empacotar a árvore como
  se fosse a última versão lançada.
- Ao lançar, Unreleased vira a nova versão com data, e uma seção
  Unreleased vazia recomeça.
- Se a árvore já divergiu da última versão lançada (módulos novos no
  manifesto, por exemplo), o próximo passo é cortar o release — não
  continuar acumulando divergência sob o número antigo.

## Onde a versão vive (fonte única, espelhos conferidos)

A versão declarada tem **uma fonte** e vários espelhos. Em todo release,
todos são conferidos e precisam concordar; divergência entre espelhos é
defeito de release, não detalhe cosmético:

| Lugar | Papel |
|---|---|
| `SKILL.md` (título/frontmatter conforme o formato vigente) | Fonte declarada da versão da Skill |
| `CHANGELOG.md` | Histórico: versão + data + o que mudou |
| `PACKAGE-MANIFEST.json` | Inventário da árvore lançada (arquivos, tamanhos, SHA-256) |
| `README.md` (badge e textos de versão) | Espelho para quem chega |
| `CITATION.cff` | Espelho para citação |
| `docs/PORTABILITY.md` e `docs/adapters/*.md` | Espelhos de portabilidade (número no cabeçalho de cada adaptador) — conferir todos, não só um |
| `landing-page/llms.txt` e textos de versão em `landing-page/`/`portal/` | Espelhos de apresentação — os mais esquecidos; conferir sempre |

Antes de publicar, buscar o número da versão anterior na árvore ativa
(excluindo `ARCHIVE/` e o histórico do `CHANGELOG.md`) e justificar cada
ocorrência restante.

## Gate de release

Nenhum release sai sem todos os itens aplicáveis:

1. **Escopo fechado:** Unreleased descreve tudo que entrou; nada entrou
   sem registro.
2. **Bump justificado** pela tabela acima, incluindo decisão explícita se
   houver remoção/renomeação (breaking change conforme a
   [`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md)).
3. **Caminhos conferidos:** nenhum caminho publicado sumiu sem aviso;
   módulos novos estão roteados (sem órfãos) e pares novos estão no
   [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md).
4. **Espelhos de versão concordando** (tabela acima).
5. **Manifesto regenerado** a partir da árvore final e conferido
   (contagem de arquivos e hashes), com SHA-256 registrado para
   verificação de integridade de quem baixa.
6. **Validação e testes executados** sobre a árvore final — resultado
   real registrado, não presumido (contrato em
   [`QUALITY-AND-EVIDENCE.md`](QUALITY-AND-EVIDENCE.md)). Validação que
   não pôde rodar é declarada como não verificada no release.
7. **Referências novas governadas:** URL que entrou tem finalidade,
   módulo consumidor e data de verificação ou `[PREENCHER: data]` no
   [`REFERENCES/REFERENCE-INDEX.md`](../REFERENCES/REFERENCE-INDEX.md).
8. **Artefato distribuível íntegro:** o que o usuário baixa corresponde
   ao manifesto (mesmos arquivos, mesmos hashes); se houver ZIP, o
   checksum dele é publicado junto.
9. **Notas de migração** quando MAJOR: o que quebrou, o que fazer com
   cópias locais e até quando o legado continua acessível.

Checklist executável deste gate: `CHECKLISTS/ADDITIVE-RELEASE.md`
(o checklist genérico `CHECKLISTS/RELEASE.md` é para projetos do usuário,
não para publicar este pacote — ver mapa de migração).

## O que release não faz

- Não apaga conteúdo legado fora de breaking change explícito.
- Não reescreve histórico do `CHANGELOG.md` nem baselines em `ARCHIVE/`.
- Não promete compatibilidade que não foi verificada: cliente de IA não
  testado é declarado como não testado nas notas.
