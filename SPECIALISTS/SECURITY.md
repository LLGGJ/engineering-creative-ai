# Defensive Security — arquivo legado (ponteiro histórico)

> **Não carregue este arquivo como fonte de instrução.** Ele é o stub original de
> segurança, mantido apenas porque caminhos já publicados não são removidos nem
> renomeados neste pacote. O conteúdo vigente está nos arquivos abaixo.

## Use em vez deste

| Necessidade | Arquivo vigente |
| --- | --- |
| Auditoria defensiva autorizada (escopo, processo, limites, saída) | `SPECIALISTS/SECURITY-AUDIT.md` |
| Conferência verificável antes de entregar/publicar | `CHECKLISTS/SECURITY.md` |
| Relatar vulnerabilidade neste repositório | `SECURITY.md` (raiz) |
| Avaliar skill, MCP ou plugin de terceiros | `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md` |

Carregar este stub junto do especialista vigente é redundante e pode gerar
instruções divergentes; em caso de conflito, vale o arquivo vigente da tabela.

## Registro histórico

Texto original deste stub (preservado só como registro, sem força de instrução):
auditar somente sistemas próprios ou autorizados; definir escopo, ativos,
fronteiras de confiança e dados sensíveis; revisar autenticação, autorização,
validação, sessão, segredos, dependências, configuração, logs e backups; para
cada achado informar evidência, impacto, severidade, condição, mitigação e
reteste; não explorar terceiros nem exfiltrar dados. Todos esses pontos foram
incorporados, com mais detalhe, em `SPECIALISTS/SECURITY-AUDIT.md`.
