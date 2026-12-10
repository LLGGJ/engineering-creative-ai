# 🤖 Agent Guidance — Planta Azul

## ⚡ Regras essenciais

- 📖 Leia `SKILL.md` (skill `planta-azul`) e `CORE/ROUTER.md` antes de tarefas relevantes.
- 🧩 Preserve a estrutura pública: não remova nem renomeie arquivos existentes.
- 🚦 Carregue apenas os módulos necessários.
- 🧠 Não invente comandos, resultados ou capacidades.
- 🌐 Ao criar qualquer site, aplique `WEB/WEB-BUILD-STANDARDS.md`: ícones Lucide, banner de cookies e páginas legais (LGPD), acessibilidade e segurança.
- 🔌 Verifique skills, MCPs e plugins de terceiros antes de usar (`CORE/SKILL-MCP-AND-PLUGIN-VETTING.md`).
- 📝 Atualize changelog e manifesto quando arquivos mudarem.
- ✅ Execute `python scripts/validate_package.py` e `python -m unittest discover -s tests -v`.
- 🔒 Não inclua segredos, tokens ou dados pessoais.

## 🛠️ Comandos de manutenção

- Para regenerar o manifesto, execute `python scripts/build_manifest.py`.
- Para provar que caminhos antigos continuam presentes, execute `python scripts/check_additive_changes.py --baseline <manifesto-anterior>`.

## 📌 Prioridade de comportamento

1. agir com evidência
2. preservar o que já existe
3. ser específico e proporcional ao risco
4. pedir autorização antes de ações externas ou sensíveis
5. documentar limitações e lacunas sem inventar conclusões
