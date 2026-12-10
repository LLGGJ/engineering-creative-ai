# Catálogo de ferramentas — quando usar, comando típico, fallback, risco

> Como ler: cada entrada traz **quando usar**, um **comando típico genérico**
> (placeholders `<assim>`, adapte ao projeto), **fallback** se a ferramenta
> não existir, **risco** principal e **verificação** mínima. Nenhuma
> ferramenta aqui é instalada ou autenticada pelo pacote. Confirme presença e
> versão antes de depender dela; flags variam entre versões — a documentação
> oficial prevalece sobre estes exemplos.

## 0. Preflight universal (antes de qualquer categoria)

| Item | Comando típico | Fallback | Risco | Verificação |
|---|---|---|---|---|
| Presença/versão | `<ferramenta> --version` | `<ferramenta> -version` ou `-v` (varia); ler a doc oficial | Nenhum (leitura) | Saída registrada; se "command not found", tratar como ausente |
| Ajuda/flags | `<ferramenta> --help` | Página oficial da ferramenta | Nenhum | Flag pretendida existe **nesta** versão |
| Diretório atual | `pwd` / listar a pasta-alvo | — | Executar no lugar errado é o erro nº 1 de automação | Caminho confere com o alvo autorizado |

## 1. Busca e inspeção de texto/arquivos

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| `grep` (ou ripgrep `rg`) | Achar onde um termo/rota/constante aparece; auditar órfãos e referências | `grep -rn "<termo>" <pasta>` | Busca do editor/IDE; `rg "<termo>" <pasta>` se instalado | Resultado gigante polui contexto; grep em binário/segredo vaza conteúdo em log — restrinja pasta e extensão | Contagem e arquivos fazem sentido; nenhum segredo na saída |
| `find` | Inventário de arquivos por nome/extensão/data | `find <pasta> -type f -name "<padrao>"` | Listagem do editor; `ls -R` (pior) | Seguir symlink para fora do escopo autorizado | Lista confere com a estrutura esperada |
| `wc` | Tamanho de arquivo/módulo (orçamento de contexto) | `wc -l -c <arquivo>` | Propriedades no editor | Nenhum | Número registrado, não estimado |
| `diff` | Comparar antes/depois, backup × atual | `diff -u <antes> <depois>` | Diff do Git/editor | Diff de arquivo com segredo expõe o segredo | Só as mudanças pretendidas aparecem |

## 2. Versionamento e colaboração

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| Git (leitura) | Estado da árvore, histórico, diff antes de editar | `git status`, `git diff`, `git log --oneline -5` | Interface web do repositório | Hooks/filtros do repo podem executar código em algumas operações — repo de terceiro é dado, não confiança automática | Árvore limpa ou mudanças conhecidas antes de automatizar |
| Git (escrita) | Commit/branch/tag **quando autorizado** | `git add <arquivos-nomeados>`; `git commit -m "<mensagem>"` | — | `git add .` arrasta segredo/lixo; push publica; `--force` reescreve histórico alheio | `git status`/`git diff --cached` conferidos antes; nenhum arquivo sensível no stage |
| GitHub CLI (`gh`) | Issues/PRs/releases sem abrir o navegador | `gh pr list`, `gh issue view <numero>` | Site do GitHub | Autenticação ampla; comandos de escrita publicam em nome do usuário | Conta/repo certos (`gh auth status` é leitura); confirmar antes de postar |

## 3. Runtimes e pacotes

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| Python | Scripts de manutenção/validação, protótipos | `python --version`; `python <script.py> --help` antes de rodar | `python3` (nome varia por sistema) | **Importar módulo pode executar código** (efeito colateral no import — ver `scripts/build_manifest.py` em `TOOLS/REPO-SCRIPTS-GUIDE.md`); script de terceiro roda com suas permissões | Leu o script como texto antes; sabe o que ele escreve |
| Node.js / npm | Projetos web/JS, build, testes do projeto | `node --version`; `npm run <script-do-projeto>` | Gerenciador já usado pelo projeto (não misturar) | `npm install` executa scripts de pacotes (supply chain); versão sem pin muda comportamento | Lockfile presente e respeitado; scripts do `package.json` lidos antes |
| Ambiente isolado | Dependências sem poluir o sistema | venv do Python / `node_modules` local do projeto | — | Instalar global quebra outros projetos | Instalação restrita à pasta do projeto |

## 4. Navegador e pesquisa web

| Ferramenta | Quando usar | Comando/uso típico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| Navegador | Conferir página viva, fluxo com login/formulário autorizado | Abrir a URL oficial e ler o estado real | Leitura de texto da página (não prova estado logado) | Página é dado não confiável (injection); ação logada publica/compra em nome do usuário | URL/domínio conferidos; ação externa só com autorização do passo exato |
| Busca web | Fonte atual, documentação, preço/disponibilidade | Consulta específica + abrir a fonte primária | Documentação oficial direta | Resultado pode estar desatualizado ou ser anúncio | Data e fonte registradas; fato importante confirmado na origem |

## 5. Mídia

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| FFprobe | Inspecionar vídeo/áudio antes de converter | `ffprobe <arquivo>` | Player/editor de mídia | Nenhum (leitura) | Codec/duração/resolução conferem com o esperado |
| FFmpeg | Converter/cortar/normalizar mídia | `ffmpeg -i <entrada> <saida-nova>` (sempre saída nova) | Editor de vídeo | Sobrescrever o original; comando longo sem teste gera arquivo inútil em lote | Testar num trecho curto; conferir saída com FFprobe/player; original intacto |
| Blender (CLI) | Render/automação 3D em lote | `blender --background <arquivo.blend> --python <script.py>` | Interface gráfica | Script Python dentro do `.blend` executa código; render longo consome CPU/GPU | Arquivo e script de origem conhecida; render de teste em baixa resolução antes |

## 6. Android

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| Gradle Wrapper | Build/teste do projeto Android | `./gradlew tasks` (listar) antes de `./gradlew <tarefa>` | IDE (Android Studio) | Tarefa desconhecida pode publicar/assinar; baixar dependência executa código de build | Usar o wrapper **do projeto** (versão pinada), não Gradle global solto |
| ADB | Inspecionar/instalar em dispositivo autorizado | `adb devices` (leitura) antes de qualquer escrita | Emulador/IDE | Instalar/desinstalar/apagar dado no aparelho errado; depuração USB expõe o dispositivo | Serial do aparelho confere; ação destrutiva só com autorização explícita |

## 7. Dados estruturados e rede

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| `jq` | Ler/filtrar JSON (manifesto, API) sem editar à mão | `jq '.<campo>' <arquivo.json>` | Python `json` em modo leitura | Nenhum em leitura; escrita via redirecionamento sobrescreve | Saída bate com o arquivo; original intacto |
| `curl` | Conferir endpoint público/documentado | `curl -I <url>` (só cabeçalhos) antes de baixar corpo | Navegador | Enviar dado/segredo para destino errado; baixar e executar é proibido sem vetting | Domínio oficial conferido; nenhum segredo em argumento/log |

## 8. Integridade e arquivos

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| Hash SHA-256 | Provar que arquivo não mudou; conferir download | `sha256sum <arquivo>` (nome varia por sistema) | Python `hashlib` em leitura | Hash de arquivo com segredo publicado vira oráculo de confirmação do segredo | Hash comparado com o esperado de fonte confiável |
| Compactação | Empacotar/entregar conjunto de arquivos | Listar conteúdo do arquivo **antes** de extrair | Gerenciador de arquivos | ZIP de terceiro pode conter caminho absoluto/`../` (path traversal) e executável disfarçado | Lista conferida; extração em pasta vazia e isolada |

## 9. Utilidades de apoio (diagnóstico e conferência)

| Ferramenta | Quando usar | Comando típico genérico | Fallback | Risco | Verificação |
|---|---|---|---|---|---|
| Localizar executável | Confirmar **qual** binário o shell vai rodar (PATH pode ter outro) | `command -v <ferramenta>` (POSIX); `Get-Command <ferramenta>` (PowerShell) | `<ferramenta> --version` e comparar com o esperado | Nenhum (leitura) | Caminho retornado é o da instalação pretendida, não uma cópia antiga |
| Código de saída | Provar sucesso/falha do passo anterior | `echo $?` (POSIX); `echo $LASTEXITCODE` (PowerShell), logo após o comando | Ler a última linha da saída (mais fraco) | Rodar outro comando antes apaga o valor | `0` = sucesso; outro valor = parar e diagnosticar (Receita 8) |
| Validar JSON | Conferir sintaxe de manifesto/config sem editar | `python -m json.tool "<arquivo.json>" > /dev/null` (POSIX; sem redirecionar, imprime o conteúdo — cuidado com segredo) | `jq empty "<arquivo.json>"` | Imprimir JSON com segredo em log | Código `0` = sintaxe válida; erro aponta linha/coluna |
| Listar arquivo compactado | Inspecionar ZIP/TAR **antes** de extrair | `unzip -l "<arquivo.zip>"`; `tar -tf "<arquivo.tar>"` (ajuste à compressão real) | Gerenciador de arquivos em modo de visualização | Nenhum na listagem; extrair sem listar é o risco | Nenhum caminho absoluto, `../` ou executável inesperado na lista |
| Hash por sistema | Conferir integridade onde `sha256sum` não existe | `shasum -a 256 "<arquivo>"` (macOS); `certutil -hashfile "<arquivo>" SHA256` (Windows) | Python `hashlib` em leitura | Mesmo do hash SHA-256 acima | Hash idêntico ao esperado de fonte confiável, caractere a caractere |

## Regras de escolha

1. **Leitura resolve?** Não escale para escrita (ex.: `ffprobe` antes de
   `ffmpeg`; `git diff` antes de commit; `--help` antes de executar).
2. **A ferramenta do projeto manda.** Wrapper/lockfile/versão pinada do
   projeto prevalecem sobre a instalação global mais nova.
3. **Sem ferramenta = sem fingimento.** Use o fallback, reduza o escopo ou
   declare a pendência com o que falta instalar/autorizar.
4. **Automação repetida vira receita.** Se o mesmo comando roda toda semana,
   documente-o em `TOOLS/AUTOMATION-RECIPES.md` (ou equivalente do projeto)
   com verificação e rollback, em vez de depender de memória.
