# Web Legal & Privacy Compliance (Brazil)

Este módulo orienta agentes a projetar e revisar sites institucionais e empresariais considerando privacidade, proteção de dados e transparência. Ele contém modelos e checklists — não constitui parecer jurídico nem certificação de conformidade.

## Princípios obrigatórios

1. Não inventar razão social, CNPJ, endereço, encarregado, contato, finalidade, prazo de retenção, fornecedor ou prática de tratamento.
2. Mapear os dados realmente coletados e as tecnologias realmente instaladas antes de redigir políticas.
3. Identificar controlador, operador, terceiros, finalidades, bases legais, compartilhamentos e retenção.
4. Não tratar consentimento como base legal universal. Avaliar a hipótese legal adequada para cada finalidade.
5. Cookies estritamente necessários devem ser diferenciados de analytics, publicidade, personalização e outras tecnologias opcionais.
6. Não carregar tags ou scripts opcionais antes da escolha do visitante quando a base legal exigir consentimento.
7. Oferecer escolhas claras, inclusive rejeitar opcionais, alterar preferências e retirar consentimento.
8. Não usar caixas pré-marcadas, botões enganosos ou interfaces que dificultem a recusa.
9. Garantir que a política corresponda à implementação real.
10. Encaminhar dúvidas jurídicas específicas a profissional habilitado.

## Conteúdo

- `LGPD-BRAZIL.md`: fundamentos e processo de análise.
- `COOKIE-BANNER-ANPD-SPEC.md`: especificação do banner em duas camadas (categorias necessária, funcional, estatística e marketing).
- `PRIVACY-POLICY-TEMPLATE.md`: modelo de política de privacidade com campos obrigatórios.
- `COOKIE-POLICY-TEMPLATE.md`: modelo de inventário e política de cookies.
- `COOKIE-CONSENT-REQUIREMENTS.md`: requisitos funcionais e UX para consentimento.
- `COOKIE-CONSENT-IMPLEMENTATION.md`: integração técnica do exemplo incluído.
- `COOKIE-CONSENT-EXAMPLE/`: exemplo demonstrativo de banner e preferências.
- `TERMS-OF-USE-TEMPLATE.md`: modelo de termos de uso.
- `DATA-MAPPING-CHECKLIST.md`: inventário de dados e terceiros.
- `COMPLIANCE-REVIEW-CHECKLIST.md`: checklist antes da publicação.
- `ECA-DIGITAL-MINORS.md`: sites acessíveis a menores — **revisão de fonte pendente** (ver o próprio documento antes de afirmar qualquer obrigação).

## Governança de atualidade jurídica

Afirmação legal sem fonte oficial datada é hipótese de trabalho, não fato: marque `[PREENCHER fonte]` e trate como pendência até a conferência. Cada documento deste módulo carrega o bloco abaixo no topo; o registro central é esta tabela.

| Documento | Última revisão | Responsável | Fontes oficiais conferidas (URL + data de acesso) |
| --- | --- | --- | --- |
| `LGPD-BRAZIL.md` | [PREENCHER: AAAA-MM-DD] | [PREENCHER: nome/papel] | [PREENCHER fonte] |
| `COOKIE-BANNER-ANPD-SPEC.md` | [PREENCHER: AAAA-MM-DD] | [PREENCHER: nome/papel] | [PREENCHER fonte] |
| `ECA-DIGITAL-MINORS.md` | [PREENCHER: AAAA-MM-DD] | [PREENCHER: nome/papel] | [PREENCHER fonte — revisão pendente] |
| Modelos e checklists (`*-TEMPLATE.md`, `*-CHECKLIST.md`, `COOKIE-CONSENT-*.md`) | [PREENCHER: AAAA-MM-DD] | [PREENCHER: nome/papel] | [PREENCHER fonte] |

Regras:

1. Quem altera uma afirmação legal registra data, responsável e fonte oficial conferida (texto da lei, regulamento ou guia da ANPD) no documento e nesta tabela, na mesma mudança.
2. Gatilhos de revisão fora do ciclo: nova lei/regulamento/guia da ANPD, mudança de fornecedor ou finalidade no projeto, ou [PREENCHER: periodicidade definida pelo responsável, ex.: semestral].
3. Documento com `[PREENCHER]` na linha de revisão não foi revisado: o agente pode usar o processo e os modelos, mas não deve apresentar as afirmações legais dele como verificadas nem declarar conformidade.
4. Reportagem, blog ou resumo de terceiro não é fonte para obrigação legal; serve, no máximo, como pista para localizar a fonte oficial.

## Fontes oficiais para validação

- Lei nº 13.709/2018 (LGPD): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- ANPD: https://www.gov.br/anpd/pt-br
- Guia orientativo sobre cookies e proteção de dados pessoais (ANPD): https://www.gov.br/anpd/pt-br/documentos-e-publicacoes
- Marco Civil da Internet: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm
- Decreto nº 8.771/2016: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8771.htm

Confirme sempre a versão vigente, eventuais normas setoriais e orientações atualizadas da ANPD. A aplicabilidade depende do contexto concreto.
