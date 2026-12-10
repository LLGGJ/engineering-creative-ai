# Módulo WEB

Conhecimento e exemplos para criar sites de forma consistente, acessível, rápida e em conformidade prática com a legislação brasileira de privacidade.

## Leia primeiro

| Arquivo | Quando usar |
| --- | --- |
| `WEB/WEB-BUILD-STANDARDS.md` | Sempre que criar, reformular ou revisar um site. Reúne os requisitos obrigatórios. |
| `WEB/ICONS-LUCIDE.md` | Sempre que o site tiver ícones. Lucide é o padrão. |
| `WEB/LEGAL-COMPLIANCE/README.md` | Privacidade, LGPD, cookies, políticas e termos. |
| `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md` | Implementar ou auditar o banner de cookies. |
| `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md` | O público pode incluir menores de 18 anos. **Revisão de fonte pendente**: usar o processo, não afirmar as obrigações do panorama. |
| `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md` | Escrever prompt de site para outra IA. |

## Fluxo resumido

1. Entender o negócio e o público (inclui possível presença de menores).
2. Mapear dados e tecnologias reais (`WEB/LEGAL-COMPLIANCE/DATA-MAPPING-CHECKLIST.md`).
3. Construir seguindo `WEB/WEB-BUILD-STANDARDS.md` e `WEB/ICONS-LUCIDE.md`.
4. Implementar banner e páginas legais com os modelos de `WEB/LEGAL-COMPLIANCE/`.
5. Verificar com `CHECKLISTS/WEBSITE-QUALITY.md` e `WEB/LEGAL-COMPLIANCE/COMPLIANCE-REVIEW-CHECKLIST.md`, incluindo: desempenho rotulado (laboratório × campo no percentil 75), acessibilidade manual além da ferramenta automática, SEO técnico (canonical/sitemap/`robots.txt`/`noindex` sem conflito) e privacidade além do banner (sinal GPC, cookies de terceiros bloqueados, sem dado pessoal em URL/eventos/logs) — critérios e referências em `WEB-BUILD-STANDARDS.md` seções 2–5, 7 e 9.
6. Entregar com evidências, pendências `[PREENCHER]` e recomendação de revisão jurídica. Sem medição executada, desempenho/SEO/acessibilidade vão como pendência, nunca como resultado afirmado.

## Exemplo de roteamento

- "Site institucional com formulário e analytics": `WEB-BUILD-STANDARDS.md` + `ICONS-LUCIDE.md` + mapeamento de dados + spec do banner (quatro categorias, segunda camada com finalidade/prazo/fornecedores) + modelos de políticas.
- "Só revisar o banner existente": `COOKIE-BANNER-ANPD-SPEC.md` + `COOKIE-CONSENT-REQUIREMENTS.md`, conferindo inclusive revogação parcial de uma categoria.
- "Página para escola/curso com alunos menores": fluxo acima + `ECA-DIGITAL-MINORS.md` (processo e práticas protetivas; obrigações específicas só após revisão de fonte e jurídica).

## Limites

Os modelos e checklists não são parecer jurídico nem certificação. Normas e orientações mudam: confirme nas fontes oficiais listadas em cada documento. A atualidade jurídica de cada documento legal (data de revisão, responsável e fonte conferida) é governada pelo registro em `WEB/LEGAL-COMPLIANCE/README.md`; documento com `[PREENCHER]` nesse registro está não revisado e não sustenta afirmação legal em entrega.
