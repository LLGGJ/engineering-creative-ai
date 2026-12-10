# Sites acessíveis a crianças e adolescentes (ECA Digital)

Este módulo orienta o agente a **reconhecer quando um site pode atrair a incidência do ECA Digital** e a escalar para revisão jurídica. Não é parecer jurídico. A regulamentação e o cronograma de fiscalização continuam evoluindo: confirme sempre nas fontes oficiais antes de afirmar qualquer obrigação.

> **Governança de atualidade jurídica** — Última revisão deste documento: [PREENCHER: AAAA-MM-DD] · Responsável: [PREENCHER: nome/papel] · Fontes oficiais conferidas: [PREENCHER fonte: URLs + data de acesso] · Próxima revisão/gatilho: [PREENCHER]. Registro central em `README.md` deste diretório.

> ⚠️ **REVISÃO DE FONTE PENDENTE — não citar o panorama abaixo como fato.** As afirmações específicas desta seção (número e vigência da lei, decreto regulamentador, autoridade fiscalizadora, fim da autodeclaração, valor de multas e cronograma da ANPD) foram registradas sem fonte oficial datada identificada neste documento — uma delas apoiada apenas em "reportagem de out/2026" não identificada. Até o responsável conferir cada item na fonte oficial (texto da lei/decreto no Planalto, ato ou página da ANPD, com URL e data de acesso registrados acima), o agente deve tratar cada bullet como **[PREENCHER fonte]** e não reproduzi-lo em entrega, política ou prompt como obrigação verificada. O que continua utilizável sem essa revisão é o processo: perguntar se o público inclui menores, aplicar práticas protetivas e escalar para revisão jurídica.

## Panorama (NÃO VERIFICADO — revisão de fonte pendente)

- [PREENCHER fonte] O Estatuto Digital da Criança e do Adolescente (**Lei nº 15.211/2025**, "ECA Digital") entrou em vigor em **17/03/2026** e se aplica a produtos e serviços digitais acessíveis a menores de 18 anos.
- [PREENCHER fonte] Foi regulamentado pelo **Decreto nº 12.880/2026**. A **ANPD** é a autoridade responsável por aplicar e fiscalizar a lei.
- [PREENCHER fonte] A lei encerra a autodeclaração de idade como controle em sites restritos a maiores de 18 anos e exige mecanismos confiáveis de verificação para conteúdo restrito (por exemplo, conteúdo adulto e serviços que vendem bebidas alcoólicas ou cigarros).
- [PREENCHER fonte] Prevê configurações de privacidade mais protetivas por padrão, restrições à publicidade e mais transparência para esse público.
- [PREENCHER fonte] As multas noticiadas chegam a R$ 50 milhões por infração (confirmar no texto da lei).
- [PREENCHER fonte] A ANPD adotou um cronograma escalonado: a primeira fase priorizou lojas de aplicativos e sistemas operacionais, e a partir de agosto de 2026 passou a acompanhar as demais plataformas, em caráter educativo (conforme reportagem de out/2026, não identificada — substituir pela fonte oficial). Verifique o estágio atual.
- [PREENCHER fonte] A LGPD já tinha regra própria (art. 14): tratamento de dados de crianças no melhor interesse delas, com consentimento específico de ao menos um dos pais ou responsável legal (confirmar o texto vigente).

## Pergunta obrigatória ao criar um site

Antes de definir cookies, formulários e publicidade, o agente pergunta ou verifica: **o público do site inclui, ou pode incluir, menores de 18 anos?**

| Situação | Ação do agente |
| --- | --- |
| Site claramente B2B ou profissional, sem conteúdo direcionado a menores | Seguir `WEB/WEB-BUILD-STANDARDS.md`. Registrar a premissa na entrega. |
| Educação, jogos, entretenimento, moda, escolas, apps sociais, comunidades | Tratar como possível incidência. Aplicar a lista abaixo e recomendar revisão jurídica. |
| Conteúdo adulto, apostas, bebidas alcoólicas, tabaco ou outros itens restritos | Exigir verificação de idade confiável. Não implementar só um botão "Tenho 18 anos". Escalar para jurídico e para um provedor adequado de verificação. |
| Dúvida | Assumir cautela e pedir confirmação ao usuário. |

## Práticas recomendadas quando houver incidência provável

1. **Minimização.** Não coletar dados de menores sem necessidade clara.
2. **Sem rastreamento publicitário por padrão.** Analytics e marketing desativados; sem perfilamento para anúncios sem validação jurídica.
3. **Padrões protetivos.** Configurações mais restritivas de privacidade por padrão; perfis, contato com desconhecidos e geolocalização desativados até escolha consciente.
4. **Sem design persuasivo abusivo.** Evite recompensas de retenção, contagem de tempo para pressionar e outros padrões que explorem vulnerabilidade.
5. **Linguagem adequada à idade** nos avisos de privacidade, com versão simples.
6. **Canais de denúncia e ajuda** visíveis e supervisão parental quando o serviço envolver interação ou compras.
7. **Verificação de idade proporcional ao risco**, com privacidade: confiável, auditável e sem coleta excessiva. A escolha técnica e o provedor dependem de regulamentação da ANPD e de revisão jurídica.

## Fontes oficiais e de acompanhamento

Candidatas a fonte para a revisão pendente — nenhuma foi registrada aqui com data de acesso, portanto nenhuma sustenta ainda as afirmações do panorama:

- ANPD: https://www.gov.br/anpd/pt-br — [PREENCHER: página/ato específico + data de acesso]
- Perguntas e respostas sobre o ECA Digital (ANPD, MJSP e Secom, atualizado em 18/03/2026 — [PREENCHER fonte: confirmar autoria e data no próprio documento]): https://www.gov.br/mj/pt-br/assuntos/sua-protecao/sedigi/eca-digital/faq_eca-digital_defeso-eleitoral.pdf
- Decretos de regulamentação: https://www.gov.br/mj/pt-br/assuntos/arquivos-imprensa/sedigi/decretos-eca-digital.pdf — [PREENCHER: conferir se é a coletânea vigente + data de acesso]
- Texto da lei no Planalto: [PREENCHER: URL direta do texto da lei; hoje só há a instrução de pesquisar "Lei 15.211/2025" em https://www.planalto.gov.br]

## Exemplo de registro de decisão (ilustrativo)

Site de escola de idiomas com página de matrícula que um responsável preenche, mas com conteúdo de divulgação acessível a adolescentes: registrar na entrega "público pode incluir menores de 18 anos (premissa declarada por [PREENCHER: quem confirmou], em [PREENCHER: data]); aplicadas minimização e analytics/marketing desativados por padrão; incidência e obrigações específicas **não afirmadas** — revisão de fonte e jurídica pendentes". É esse registro, e não uma conclusão legal, que o agente entrega.

## Limites

O agente não decide se o ECA Digital se aplica a um negócio específico, nem escolhe método de verificação de idade como exigência legal. Ele sinaliza o risco, aplica as práticas acima e encaminha a decisão a profissional habilitado.
