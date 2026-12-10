# Política de segurança — Planta Azul

Este documento diz como relatar uma vulnerabilidade neste projeto e o que esperar
depois do relato. Para auditoria defensiva de um sistema (seu ou autorizado), use
`SPECIALISTS/SECURITY-AUDIT.md`; para conferir uma entrega, `CHECKLISTS/SECURITY.md`;
para avaliar skill/MCP/plugin de terceiros, `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md`.

## Versões suportadas

| Versão | Suporte de segurança |
| --- | --- |
| [PREENCHER: versão ou faixa suportada, ex. `x.y.z`] | [PREENCHER: sim/não e até quando] |
| Versões anteriores à faixa acima | Sem correção garantida; atualize para uma versão suportada |

> Pendência do mantenedor: preencher a tabela acima a cada release. Enquanto ela
> estiver com `[PREENCHER]`, não presuma que uma versão antiga receberá correção.

## Como relatar (divulgação responsável)

1. **Não abra issue pública** com detalhes exploráveis, prova de conceito, segredo
   ou dado pessoal. Issue pública serve para bug comum (ver `SUPPORT.md`).
2. Use o canal privado de relato de vulnerabilidades do GitHub deste repositório
   (aba **Security** → **Report a vulnerability**), se ele estiver habilitado.
   Se não estiver, peça ao mantenedor — por uma issue pública **sem detalhes
   técnicos da falha** — que habilite o canal privado ou indique um contato.
   Contato alternativo: [PREENCHER: canal privado definido pelo mantenedor].
3. Inclua, no relato privado:
   - versão/commit afetado e ambiente;
   - descrição da falha e do impacto esperado;
   - passos mínimos para reproduzir, sem dados reais de terceiros;
   - evidência redigida (sem segredos, tokens ou dados pessoais);
   - sugestão de correção, se tiver.
4. Não acesse, altere nem exfiltre dados de terceiros para "provar" a falha.
   Pare no mínimo necessário para demonstrar o problema no seu próprio ambiente.

## O que esperar

- Confirmação de recebimento: [PREENCHER: prazo-alvo, ex. X dias úteis].
- Triagem e classificação de severidade: [PREENCHER: prazo-alvo].
- Correção ou mitigação publicada antes da divulgação pública dos detalhes,
  sempre que possível; o prazo de embargo é combinado com quem relatou:
  [PREENCHER: prazo padrão de embargo, se houver].
- Crédito a quem relatou, se a pessoa quiser ser identificada.

Estes prazos são metas do mantenedor, não garantia contratual. Se um prazo
estiver como `[PREENCHER]`, ele ainda não foi definido — não o invente ao
responder a um relato.

## Escopo

Dentro do escopo: o conteúdo deste repositório (instruções da skill, scripts,
workflows de CI, landing page e portal) e formas de ele induzir um agente ou
usuário a uma ação insegura (por exemplo, instrução embutida que manda executar
código não verificado ou vazar segredo).

Fora do escopo: vulnerabilidades em produtos de terceiros apenas citados aqui
(relate ao responsável por eles), e testes contra sistemas de terceiros sem
autorização — este projeto não autoriza isso.

## Segredos encontrados

Se você encontrar um segredo (chave, token, senha) neste repositório ou em um
relato:

1. **Não copie o valor** para issue, PR, log, chat ou relatório. Refira-se a ele
   só pelo tipo e local (arquivo/linha ou nome da variável).
2. Trate-o como comprometido: avise o dono pelo canal privado acima para que ele
   **revogue/rotacione** a credencial. Apagar o arquivo não basta — histórico,
   forks e caches podem manter cópia.
3. Só depois da rotação, remova o segredo do código e substitua por referência
   a variável de ambiente ou cofre de segredos, sem registrar o valor antigo.
4. Verifique onde mais ele pode ter vazado (logs, artefatos, manifesto, imagens)
   e registre a verificação sem reproduzir o valor.

## Para mantenedores

- Antes de cada release, rode a varredura de segredos e a revisão de dependências
  descritas em `CHECKLISTS/SECURITY.md` (procedimento documentado; a execução é
  decisão de quem publica) e registre data, ferramenta e resultado resumido —
  nunca os valores encontrados.
- Mantenha a tabela de versões suportadas e os prazos acima preenchidos e atuais.
- Habilite o canal privado de relato do GitHub e confira periodicamente se ele
  continua ativo.
