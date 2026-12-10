# Guia dos scripts existentes deste repositório

> Escopo: documenta, a partir da **leitura do código-fonte**, os utilitários
> que já existem no pacote. Este guia não altera script algum. Se o código
> mudar, este guia deve ser atualizado na mesma entrega — divergência entre
> guia e código é defeito.

## Visão geral

| Artefato | Tipo | Escreve algo? | Quando usar |
|---|---|---|---|
| `scripts/validate_package.py` | Validação | Não (só leitura) | Antes de entregar/publicar qualquer mudança no pacote |
| `scripts/check_additive_changes.py` | Validação | Não (só leitura) | Provar que nenhum caminho de um manifesto anterior desapareceu |
| `scripts/build_manifest.py` | Geração | **Sim — sobrescreve `PACKAGE-MANIFEST.json`** | Regenerar manifesto após mudança de arquivos (procedimento seguro abaixo) |
| `APPLY-3.1.0-PATCH.py` (raiz) | Patch histórico | Sim (vários arquivos) | **Não executar** na árvore atual — superado (ver seção própria) |
| `.github/workflows/validate.yml` | CI | Não no repo (roda em runner) | Validação automática em push/PR |
| `.github/workflows/build-landing-page.yml` | CI | Artefato de build | Montar a landing page como artefato |
| `.github/workflows/deploy-github-pages.yml` | CI | Publica no GitHub Pages | Deploy da landing page |

Pré-requisito comum aos scripts Python: um interpretador Python disponível
(o CI usa Python 3.11; confirme o seu com `python --version` — em alguns
sistemas o comando é `python3`). Nenhum dos três scripts de `scripts/`
declara dependências externas: usam apenas a biblioteca padrão
(`hashlib`, `json`, `re`, `sys`, `argparse`, `pathlib`, conforme o arquivo).

---

## 1. `scripts/validate_package.py` — validar o pacote (somente leitura)

**Uso típico**

```bash
python scripts/validate_package.py
```

Sem argumentos. Não há `--help` implementado (o script ignora argumentos e
roda a validação direto).

**Entradas** (lidas da raiz do repositório, derivada da posição do script)

- `PACKAGE-MANIFEST.json` — nome, versão, `file_count` e lista
  `files[]` com `path`, `bytes` e `sha256`.
- `SKILL.md` — precisa declarar `Master Skill X.Y.Z` no título; a versão do
  manifesto tem de ser igual a ela.
- Lista interna de arquivos obrigatórios (README, SKILL, CHANGELOG, LICENSE,
  roteador, padrões web/vídeo, etc.).
- Documentos de entrada (`SKILL.md`, `CORE/ROUTER.md`, `WEB/README.md`,
  `AGENTS.md`): todo caminho entre crases no formato `pasta/arquivo.ext`
  (extensões `md|json|py|js|css|html|txt`) precisa existir em disco.

**Saídas**

- Sucesso: uma linha `OK: <nome> <versão> — <N> arquivos; ...` e código de
  saída `0`.
- Falha: `ERROR: <motivo>` em stderr e código de saída `1`, na **primeira**
  falha encontrada (não acumula erros). Motivos possíveis: manifesto ausente,
  nome/versão divergentes, arquivo obrigatório ausente, referência quebrada
  nos documentos de entrada, arquivo em disco fora do manifesto, caminho do
  manifesto ausente em disco, hash ou tamanho divergente, `file_count`
  divergente.

**Riscos e limites**

- Não escreve nada; é o script mais seguro do pacote e deve rodar primeiro.
- A varredura de "arquivos reais" exclui apenas `.git/`, `__pycache__/` e o
  próprio manifesto — **não respeita `.gitignore`**. Um arquivo local
  ignorado pelo Git (ex.: `.env`, `node_modules/`, `dist/`) presente na
  árvore faz a validação falhar com "files missing from manifest" — o que,
  na prática, funciona como alarme útil: **não** "corrija" regenerando o
  manifesto com o arquivo sensível dentro (ver seção 3).
- Valida estrutura/integridade, não qualidade de conteúdo: manifesto
  consistente com conteúdo ruim passa.
- Manifesto JSON inválido ou ilegível interrompe com exceção do Python
  (traceback), não com a mensagem `ERROR:` tratada.

---

## 2. `scripts/check_additive_changes.py` — compatibilidade aditiva (somente leitura)

**Uso típico**

```bash
python scripts/check_additive_changes.py --baseline <manifesto-anterior.json>
```

`--baseline` é **obrigatório** (único argumento; `--help` funciona, via
`argparse`). Caminho relativo é resolvido a partir da **raiz do
repositório**, não do diretório atual do terminal.

**Entradas**

- Manifesto baseline informado (formato antigo com `files` como lista de
  textos também é aceito; o formato atual usa objetos com `path`).
- `PACKAGE-MANIFEST.json` atual da raiz.

**Saídas e códigos de saída**

- `0` — todos os caminhos do baseline continuam no manifesto atual:
  `OK: preserved <N> paths from baseline <versão>`. O próprio
  `PACKAGE-MANIFEST.json` é tratado como caminho estável dos dois lados.
- `1` — algum caminho sumiu: `ERROR: additive compatibility violation;
  removed paths: ...` em stderr, listando os removidos.
- `2` — arquivo baseline não encontrado.

**Riscos e limites**

- Só leitura; seguro de rodar a qualquer momento.
- Compara **caminhos**, não conteúdo: arquivo esvaziado ou reescrito por
  completo passa, desde que o caminho exista nos dois manifestos.
- Se o manifesto **atual** estiver ausente ou com JSON inválido, o script
  quebra com exceção (não há tratamento) — rode
  `scripts/validate_package.py` antes para diagnosticar.
- Não detecta renomeação como tal: caminho antigo removido + novo caminho
  aparece como remoção (código `1`), que é o comportamento desejado pela
  política aditiva.

---

## 3. `scripts/build_manifest.py` — regenerar o manifesto (ESCREVE; leia antes)

**Uso típico**

```bash
python scripts/build_manifest.py
```

Sem argumentos e sem `--help`: qualquer invocação executa a regeneração.

### Comportamento real (pelo código-fonte)

1. Lê o `PACKAGE-MANIFEST.json` existente (se houver) e **preserva os campos
   dele** (nome, versão etc.), atualizando só `file_count` e `files`. Ou
   seja: **não muda a versão** — quem muda versão edita os campos antes, de
   forma consciente.
2. Varre **toda a árvore** do repositório recursivamente e, para cada
   arquivo, registra caminho relativo, tamanho em bytes e SHA-256 do
   conteúdo.
3. Exclui da varredura apenas: o próprio manifesto, qualquer caminho com
   `.git` e qualquer caminho com `__pycache__`.
4. Sobrescreve `PACKAGE-MANIFEST.json` e imprime
   `Manifest updated: <N> files.`

### Riscos (os dois principais são estruturais)

- **Sobrescreve ao importar.** O código roda no nível do módulo, sem guarda
  `if __name__ == '__main__'`. Importar o arquivo (em teste, REPL ou outro
  script) já regenera e sobrescreve o manifesto — não é uma biblioteca
  importável. Trate qualquer referência a ele como execução.
- **Ignora o `.gitignore`.** A varredura não consulta `.gitignore` nem
  qualquer lista de exclusão além das três acima. Arquivos locais que o Git
  ignoraria — `.env`, `.env.*`, `.venv/`, `node_modules/`, `dist/`,
  `build/`, `*.log`, `.DS_Store` etc. — **entram no manifesto** se estiverem
  na árvore, com caminho, tamanho e **hash publicados**. Para um arquivo de
  segredo, isso vaza existência, tamanho e um oráculo para confirmar o
  conteúdo. O conteúdo em si não é copiado, mas o estrago já é real.
- **Sem dry-run, sem backup, sem escrita atômica.** Não há modo de prévia,
  cópia de segurança nem arquivo temporário: a escrita é direta sobre o
  manifesto. Interrupção no meio pode deixar JSON truncado.
- **Sem confirmação.** Não pergunta nada; rodou, escreveu.
- Lê o conteúdo integral de cada arquivo em memória para o hash — árvore com
  arquivo gigante (vídeo, binário) torna a execução lenta/pesada e o
  manifesto passa a "abençoar" esse arquivo como parte do pacote.

### Procedimento seguro (obrigatório até o script ganhar proteções)

1. **Confira a árvore antes.** Liste o que existe de fato e procure arquivo
   que não pertence ao pacote — em especial qualquer coisa que o
   `.gitignore` cobriria (`.env*`, `.venv/`, `node_modules/`, `dist/`,
   `build/`, logs, caches). Se houver, **remova/mova para fora da árvore**
   antes; nunca regenere com ele dentro.
2. **Backup fora da árvore.** Copie o `PACKAGE-MANIFEST.json` atual para
   **fora** do repositório (backup dentro da árvore entraria na própria
   varredura e viraria parte do manifesto).
3. **Valide antes para ter linha de base:**
   `python scripts/validate_package.py` e anote o resultado (mesmo que
   falhe por arquivo novo ainda fora do manifesto — esse é o motivo típico
   de regenerar).
4. **Execute uma única vez, de forma explícita:**
   `python scripts/build_manifest.py`. Nunca importe o módulo.
5. **Inspecione o diff do manifesto** antes de qualquer commit: confira
   `file_count`, os caminhos novos/removidos e se **nenhum** caminho
   sensível ou inesperado entrou. Diff estranho = restaure o backup do
   passo 2 e investigue.
6. **Valide depois:** `python scripts/validate_package.py` precisa passar;
   se houver baseline anterior relevante, rode também
   `scripts/check_additive_changes.py --baseline <baseline>`.
7. Só então considere commit — lembrando que manifesto novo com arquivo
   sensível dentro **não se corrige com novo commit**: o hash já vazou no
   histórico; trate como incidente (rotacione o segredo).

---

## 4. `APPLY-3.1.0-PATCH.py` (raiz) — patch histórico, NÃO executar

- É um overlay corretivo de uso único, feito para uma base antiga (espera
  marcadores da versão 3.0.3 em arquivos como `SKILL.md` e
  `scripts/validate_package.py`).
- O próprio `CHANGELOG.md` registra que ele está **superado** e mantido só
  por compatibilidade aditiva: na árvore atual, as verificações de base
  detectam a divergência e ele aborta sem alterar nada.
- Mesmo assim, **não execute** "para testar": pelo código, ele escreve vários
  arquivos em sequência (sem dry-run, backup ou rollback) e ao final chama
  `scripts/build_manifest.py` via subprocesso — com todos os riscos da
  seção 3. Num checkout antigo compatível, ele alteraria a árvore de verdade.
- Trate-o como artefato histórico/documental. Instruções antigas que mandem
  executá-lo estão desatualizadas em relação ao `CHANGELOG.md`.

## 5. Workflows de CI (`.github/workflows/`)

| Workflow | Gatilho | O que faz | Risco/observação |
|---|---|---|---|
| `validate.yml` | push, pull request, manual | Python 3.11; roda `validate_package.py`, `check_additive_changes.py` contra os baselines V1 e V2 em `ARCHIVE/PREVIOUS-BASELINES/` e a suíte `python -m unittest discover -s tests -v`; permissão `contents: read` | Somente leitura no repo; é a rede de segurança oficial — falha aqui bloqueia a entrega, não se contorna |
| `build-landing-page.yml` | push | Monta a landing page e sobe artefato; `contents: read` | Artefato pode ficar incompleto se a lista de arquivos copiados divergir do HTML — confira o artefato, não só o status verde |
| `deploy-github-pages.yml` | push | Valida arquivos da landing, sobe artefato Pages e publica; permissões `contents: read`, `pages: write`, `id-token: write`; concorrência com cancelamento | **Publica** em nome do repositório: mudança na landing vai ao ar sem passo manual extra |

Regras para mexer em workflow: menor permissão possível (comece em
`contents: read`), action de terceiro é código de terceiro (vetting em
`CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` e pinagem conforme
`TOOLS/AUTOMATION-GUARDRAILS.md`), e workflow que publica exige o mesmo
cuidado de um comando de publicação manual.

## 6. Testes (`tests/`)

- Comando oficial (o mesmo do CI e do `AGENTS.md`):
  `python -m unittest discover -s tests -v`.
- Rodar a suíte pode criar `__pycache__/` local — inofensivo e já excluído da
  varredura do manifesto, mas não commite cache.
- Teste verde prova o que o teste verifica (estrutura/conteúdo esperado),
  não qualidade geral do pacote; combine com `validate_package.py`.

## 7. Ordem segura e diagnóstico por sintoma

Ordem para qualquer entrega que mexa em arquivos do pacote — cada passo só
começa com o anterior conferido:

```text
1. Inventário da árvore (sem arquivo local estranho/sensível dentro)
2. python scripts/validate_package.py          → linha de base (pode falhar
                                                  por arquivo novo: esperado)
3. Mudança de conteúdo pronta e revisada
4. Regenerar manifesto SÓ se arquivos mudaram  → procedimento seguro do §3
5. python scripts/validate_package.py          → precisa passar (código 0)
6. python -m unittest discover -s tests -v     → suíte verde
7. check_additive_changes.py --baseline <...>  → se houver baseline relevante
8. Revisar diff completo antes de qualquer commit/publicação (Receita 7)
```

| Sintoma | Causa provável (pelo comportamento documentado) | Ação segura |
|---|---|---|
| Validação: "files missing from manifest" | Arquivo novo ou arquivo local ignorado pelo Git (`.env`, `node_modules/`…) presente na árvore | Identifique o arquivo: se é do pacote, siga o §3; se é local/sensível, tire-o da árvore — **não** regenere o manifesto com ele dentro |
| Validação: hash/tamanho divergente | Arquivo editado depois da última geração do manifesto | Confira o diff do arquivo; se a edição é a pretendida, regenere pelo §3; se não é, restaure o arquivo |
| Validação: referência quebrada em documento de entrada | Caminho entre crases aponta para arquivo inexistente (renomeado/apagado/erro de digitação) | Corrija a referência ou restaure o arquivo; não apague a citação só para passar |
| Validação: nome/versão divergentes | `SKILL.md` e manifesto declaram versões diferentes | Decida qual é a versão da entrega e alinhe os dois conscientemente antes de regenerar |
| Traceback em vez de `ERROR:` | Manifesto ausente ou JSON inválido/ilegível (limite conhecido dos scripts) | Confira existência e sintaxe do JSON em leitura (catálogo §9) e restaure o backup se estiver truncado |
| `check_additive_changes.py` retorna `2` | Baseline não encontrado (caminho relativo resolve da raiz do repo) | Corrija o caminho do baseline; não trate como "passou" |
| `check_additive_changes.py` retorna `1` | Caminho do baseline sumiu do manifesto atual (remoção ou renomeação) | Restaure o caminho ou registre a quebra aditiva como decisão explícita — nunca ignore |
| Manifesto mudou sem você rodar o gerador | Alguém/algum teste **importou** `build_manifest.py` (importar já sobrescreve — §3) | Inspecione o diff; se indevido, restaure o backup e corrija quem importa |

## 8. Checklist copiável de entrega

```text
[ ] Árvore sem arquivo local/sensível estranho ao pacote
[ ] validate_package.py: código 0, saída registrada
[ ] Suíte de testes: verde, saída registrada
[ ] Manifesto regenerado só se arquivos mudaram, pelo procedimento do §3,
    com diff inspecionado (file_count e caminhos conferem, nada sensível)
[ ] Baseline aditivo conferido, quando houver baseline relevante
[ ] Diff completo revisado; nenhum segredo, cache ou arquivo local no stage
[ ] Evidência registrada no modelo de AUTOMATION-GUARDRAILS.md §7,
    incluindo o que NÃO foi verificado
```
