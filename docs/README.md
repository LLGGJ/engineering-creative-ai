# Documentação — hub

Este é o índice de `docs/`. Ele existe para que cada tema tenha **um único
documento dono**: os demais documentos apenas apontam para ele, em vez de
repetir o conteúdo. Se você encontrar a mesma regra escrita em dois lugares,
trate isso como defeito de documentação e corrija deixando a regra só no
documento dono (ver "Regra anti-duplicação" abaixo).

> Para instalar **a partir de um link** (inclusive mandar o link no Claude
> do celular e fazer o site ali), a fonte única é o bootstrap canônico
> [`../INSTALAR-COM-IA.md`](../INSTALAR-COM-IA.md) da raiz. Este hub cobre
> arquitetura, governança e manutenção do pacote — não repete o README.

## Qual documento responde o quê

| Pergunta | Documento dono | Público |
|---|---|---|
| Como o pacote é organizado? Como uma tarefa vira módulos carregados? Onde entra um módulo novo? | [`ARCHITECTURE.md`](ARCHITECTURE.md) | Quem contribui ou audita a estrutura |
| Como instalo mandando o link para uma IA (Claude Code, Codex, Cursor, chat, Claude no celular)? | [`../INSTALAR-COM-IA.md`](../INSTALAR-COM-IA.md) (bootstrap canônico) + resumo por cliente em [`PORTABILITY.md`](PORTABILITY.md) | Quem só tem o link — inclusive só o celular |
| Como instalo além do caminho rápido do README? Como confirmo que instalou? E se der errado? | [`INSTALLATION.md`](INSTALLATION.md) | Quem instala em cliente diferente ou sem suporte nativo a Skills |
| Como levo a Skill para outro cliente de IA (Claude Code, Codex, Gemini, Copilot, Cursor, só chat)? O que copio em cada um? | [`PORTABILITY.md`](PORTABILITY.md) (matriz) + adaptadores finos em [`adapters/`](adapters/): [`claude-code.md`](adapters/claude-code.md), [`codex.md`](adapters/codex.md), [`gemini.md`](adapters/gemini.md), [`copilot.md`](adapters/copilot.md), [`cursor.md`](adapters/cursor.md), [`chat-only.md`](adapters/chat-only.md) | Quem usa cliente diferente do caminho rápido do README |
| Posso remover/renomear um arquivo publicado? Como descontinuar sem quebrar cópias locais? | [`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md) | Mantenedores |
| Dois arquivos tratam do mesmo tema: qual carrego? Qual é legado? | [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md) | Agentes e mantenedores |
| O que conta como "verificado"? O que uma entrega precisa provar? | [`QUALITY-AND-EVIDENCE.md`](QUALITY-AND-EVIDENCE.md) | Agentes e revisores |
| Isso é PATCH, MINOR ou MAJOR? O que um release precisa atualizar? | [`RELEASE-AND-VERSIONING.md`](RELEASE-AND-VERSIONING.md) | Mantenedores |
| Como o GitHub Pages e o módulo legal entraram no pacote? | [`GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md`](GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md) | Mantenedores (registro histórico + operação atual) |
| Quais fontes externas o pacote usa, para quê e quem consome cada uma? | [`../REFERENCES/REFERENCE-INDEX.md`](../REFERENCES/REFERENCE-INDEX.md) | Agentes e mantenedores |

## Caminhos de leitura

- **Primeiro uso pelo link:** `INSTALAR-COM-IA.md` (raiz) → prompt pronto na
  sua IA → teste de fumaça. No celular, ver a seção "Claude no celular" de
  [`adapters/chat-only.md`](adapters/chat-only.md).
- **Primeiro uso manual:** `README.md` (raiz) → `SKILL.md` → `CORE/ROUTER.md`.
  Só abra `docs/` se algo falhar ou se quiser entender a estrutura.
- **Outro cliente de IA:** `PORTABILITY.md` (escolher o modo na matriz) →
  adaptador do cliente em `adapters/` (o que copiar) →
  `INSTALLATION.md` (confirmar com os três testes e diagnosticar falha).
  Nenhuma regra de comportamento mora no adaptador: ele só aponta para
  `SKILL.md` + `CORE/ROUTER.md`.
- **Contribuir com módulo novo:** `ARCHITECTURE.md` (onde entra) →
  `MODULE-MIGRATION-MAP.md` (não duplicar tema existente) →
  `ADDITIVE-STRUCTURE-POLICY.md` (o que não pode quebrar) →
  `QUALITY-AND-EVIDENCE.md` (o que a entrega precisa provar).
- **Publicar uma versão:** `RELEASE-AND-VERSIONING.md` →
  `ADDITIVE-STRUCTURE-POLICY.md` → `QUALITY-AND-EVIDENCE.md`.
- **Auditar fontes externas:** `REFERENCES/REFERENCE-INDEX.md` — toda URL
  tem finalidade, módulo consumidor e data de verificação (ou
  `[PREENCHER: data]` quando ainda não verificada).

## Regra anti-duplicação

1. Cada tema tem um documento dono (tabela acima). Os outros documentos
   **linkam**; não copiam parágrafos, tabelas nem listas de regras.
2. Resumo de uma linha com link é permitido; reescrever a regra com outras
   palavras, não — é assim que duas cópias passam a divergir.
3. Ao mudar uma regra, mude no documento dono e confira quem linka para
   ele (`grep -rn` pelo nome do arquivo) para garantir que o contexto do
   link continua verdadeiro.
4. `README.md` (raiz) é vitrine e início rápido; `docs/` é a referência
   completa. Se um detalhe de governança aparecer no README, ele deve ser
   um resumo com link para cá — e vice-versa: passo de instalação mora no
   README, complemento e diagnóstico moram em `INSTALLATION.md`.

## Manutenção deste hub

- Documento novo em `docs/` só entra com linha na tabela acima e dono de
  tema claro. Sem dono claro, provavelmente é seção de um documento
  existente. Adaptador novo em `adapters/` só entra com linha em
  `PORTABILITY.md` (matriz), link neste hub e na tabela de portabilidade
  do `README.md` da raiz — adaptador sem esses três apontamentos é órfão.
- Renomear/remover documento daqui segue
  [`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md): caminho
  publicado é contrato.
