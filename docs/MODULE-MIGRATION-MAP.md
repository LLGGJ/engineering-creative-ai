# Mapa de migração de módulos (legado → canônico)

A união das bases antigas deixou pares de arquivos sobre o mesmo tema.
Este mapa é o **registro oficial** desses pares: para cada tema, qual é o
módulo canônico (o que se carrega e onde conteúdo novo entra) e qual é o
legado/complementar (mantido por compatibilidade, conforme a
[`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md)).

## Regra de uso

1. **Carregue o canônico.** O legado só entra se o canônico apontar para
   ele ou se faltar um detalhe específico que só exista no legado — e,
   nesse caso, o detalhe deve ser migrado para o canônico na mesma
   manutenção, para o par não divergir mais.
2. **Conteúdo novo entra no canônico**, nunca no legado.
3. **Nenhum roteador manda carregar os dois lados.** Se `SKILL.md` ou
   `CORE/ROUTER.md` citarem os dois arquivos de um par como leitura
   obrigatória, isso é defeito de roteamento: corrija para citar só o
   canônico (o legado continua existindo no caminho antigo).
4. **Par novo só nasce registrado aqui.** Criou arquivo sobre tema que já
   tem módulo? Ou o conteúdo entra no módulo existente, ou o par é
   registrado nesta tabela com relação e regra — sem isso, é duplicação.
5. Remoção de legado não é decisão deste mapa: só em breaking change
   explícito, pelo processo da política aditiva.

## Pares legado → canônico

| Tema | Canônico (carregar / evoluir) | Legado ou complementar (compatibilidade) | Relação |
|---|---|---|---|
| Roteamento de tarefas | `CORE/ROUTER.md` | `CORE/OPERATING-MODEL.md` | Complementar, não legado: o roteador classifica e seleciona módulos; o modelo operacional governa executar/perguntar/autorizar. Carregar o roteador sempre que rotear; o modelo, quando a decisão de execução não for óbvia |
| Ferramentas e conectores | `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md` | `CORE/CONNECTOR-INTELLIGENCE.md` | Legado contido no canônico (que cobre ferramentas além de conectores). Não carregar os dois |
| Memória de projeto | `CORE/PROJECT-MEMORY-TEMPLATE.md` | `CORE/PROJECT-MEMORY.md` | O template é o artefato que se copia/preenche por projeto; o outro é registro/exemplo anterior. Nunca escrever estado de projeto dentro do template do pacote |
| APIs | `SPECIALISTS/API-INTELLIGENCE.md` | `SPECIALISTS/API-ENGINEERING.md` | Legado contido no canônico (diagnóstico, RFCs, sintomas). Não carregar os dois |
| Qualidade / QA | `SPECIALISTS/QUALITY-ASSURANCE.md` | `SPECIALISTS/QUALITY.md` | Legado mínimo (stub) substituído pelo canônico. Não carregar os dois |
| Segurança | `SPECIALISTS/SECURITY-AUDIT.md` | `SPECIALISTS/SECURITY.md` | Legado mínimo (stub) substituído pelo canônico. Não carregar os dois |
| Direção de vídeo | `VIDEO/VIDEO-FROM-ZERO.md` (+ índice `VIDEO/README.md`) | `SPECIALISTS/VIDEO-DIRECTOR.md` | Legado mínimo (stub); o domínio de vídeo vive em `VIDEO/`. Não carregar o stub |
| Prompt de site cinematográfico | `PROMPTS/CINEMATIC-WEBSITE-PROMPT.md` | `PROMPTS/CINEMATIC-WEBSITE.md` | Legado curto substituído pelo prompt completo. Para site de cliente, o canônico ainda exige o preâmbulo `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md` |
| Checklist de qualidade de software | `CHECKLISTS/SOFTWARE-QUALITY.md` | `CHECKLISTS/SOFTWARE-TESTING.md` | Sobreposição parcial: qualidade é o checklist de fechamento; testes é o recorte de estratégia/execução de testes. Em entrega de software, carregar qualidade e, se houver trabalho de testes, também o de testes — sem repetir itens entre eles |
| Checklist de release | `CHECKLISTS/ADDITIVE-RELEASE.md` | `CHECKLISTS/RELEASE.md` | O aditivo é o gate deste pacote (preservação de caminhos); o genérico é referência para release de projetos do usuário. Publicar versão da Skill usa o aditivo + [`RELEASE-AND-VERSIONING.md`](RELEASE-AND-VERSIONING.md) |

## Agrupamentos (um tema, vários papéis — não são duplicação)

Estes conjuntos parecem duplicados, mas cada arquivo tem um papel
distinto. O erro a evitar é tratar qualquer um deles como "a regra" e
ignorar os outros, ou copiar regra de um para outro.

### Cookies / LGPD

| Papel | Arquivo |
|---|---|
| Especificação normativa do banner (o que deve acontecer) | `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md` |
| Requisitos de consentimento (fundamento) | `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-REQUIREMENTS.md` |
| Implementação (como construir) | `WEB/LEGAL-COMPLIANCE/COOKIE-CONSENT-IMPLEMENTATION.md` |
| Texto da política de cookies do site | `WEB/LEGAL-COMPLIANCE/COOKIE-POLICY-TEMPLATE.md` |
| Índice e contexto do módulo legal | `WEB/LEGAL-COMPLIANCE/README.md` |
| Especialista que roteia o tema | `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md` |
| Processo de auditoria | `WORKFLOWS/PRIVACY-AND-COOKIE-AUDIT.md` |
| Briefing para site de empresa/cliente | `PROMPTS/BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md` |
| Padrão geral de site que impõe o banner | `WEB/WEB-BUILD-STANDARDS.md` |

Regra: mudou a exigência do banner, muda na especificação; os demais
arquivos linkam para ela. Exemplo de implementação que contradiz a
especificação é defeito do exemplo, não da especificação — ou a
especificação é rebaixada conscientemente, nunca os dois divergindo em
silêncio.

### Apresentação (não é módulo da Skill)

`landing-page/` é a apresentação vigente (GitHub Pages); `portal/` é o
portal local legado, mantido por compatibilidade. Nenhum dos dois é fonte
de regra de comportamento — ver camadas em
[`ARCHITECTURE.md`](ARCHITECTURE.md) e o registro em
[`GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md`](GITHUB-PAGES-AND-LEGAL-MODULE-ADDENDUM.md).

### Histórico

Tudo em `ARCHIVE/` é legado por definição: preservado para consulta,
proibido como fonte primária e fora do roteamento. Se um conteúdo de
`ARCHIVE/` voltar a ser necessário, ele é reintroduzido como módulo ativo
novo (registrado aqui se criar par), não "ressuscitado" por link direto.

## Como consolidar um par (quando houver decisão)

1. Comparar os dois arquivos e listar o que só existe no legado.
2. Migrar esse conteúdo para o canônico (ou registrar por que foi
   descartado).
3. Reduzir o legado a ponteiro: aviso de descontinuação, sucessor e data,
   mantendo o caminho (política aditiva).
4. Atualizar `SKILL.md`/`CORE/ROUTER.md` para citar só o canônico e
   registrar o novo estado nesta tabela.
5. Preservar o original completo em `ARCHIVE/` antes de reduzir o legado.

Enquanto a consolidação não acontece, vale a regra de uso no topo: o par
existe, mas só o canônico é carregado e evoluído.
