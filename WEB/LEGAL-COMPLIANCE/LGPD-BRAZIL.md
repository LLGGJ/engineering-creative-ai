# LGPD — Guia operacional para projetos web no Brasil

> Material educacional e operacional. Não é aconselhamento jurídico, auditoria certificadora nem garantia de conformidade.
>
> **Governança de atualidade jurídica** — Última revisão deste documento: [PREENCHER: AAAA-MM-DD] · Responsável: [PREENCHER: nome/papel] · Fontes oficiais conferidas: [PREENCHER fonte: URLs + data de acesso] · Próxima revisão/gatilho: [PREENCHER]. Registro central em `README.md` deste diretório. Com `[PREENCHER]` aqui, as afirmações legais abaixo estão **não revisadas**.

## 1. Antes de escrever qualquer política

Faça descoberta factual. Pergunte ao responsável pelo negócio e inspecione a aplicação:

- Quem decide por que e como os dados são tratados (controlador)?
- Quais fornecedores tratam dados em nome do controlador (operadores)?
- Quais dados são coletados em formulários, chat, checkout, analytics, logs e integrações?
- Para cada operação: finalidade específica, necessidade, base legal, destinatários, retenção e controles.
- Há dados pessoais sensíveis, dados de crianças/adolescentes ou transferências internacionais?
- Como titulares exercem direitos e como a organização responde?
- Quais cookies, pixels, SDKs, fontes externas e scripts de terceiros são carregados?

Não deduza respostas a partir do design ou do setor da empresa.

## 2. Princípios a traduzir em decisões de produto

Finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação e responsabilização/prestação de contas.

Aplicações práticas:
- Coletar somente campos necessários.
- Explicar a finalidade junto ao formulário.
- Não reutilizar dados para finalidade incompatível sem análise.
- Definir retenção e descarte.
- Restringir acessos e proteger tráfego, armazenamento e backups.
- Manter inventário de fornecedores e compartilhamentos.
- Criar canal acessível para solicitações dos titulares.

## 3. Bases legais

A LGPD prevê hipóteses legais distintas. A escolha depende da operação e dos fatos. Não marcar consentimento em tudo por conveniência.

Avalie, conforme o caso, obrigação legal/regulatória, execução de contrato ou procedimentos preliminares, exercício regular de direitos, proteção da vida, tutela da saúde, legítimo interesse (com análise e salvaguardas aplicáveis), consentimento e demais hipóteses previstas em lei.

Para cada finalidade registre:
- operação de tratamento;
- hipótese legal e justificativa;
- dados estritamente necessários;
- expectativa razoável do titular;
- impacto e salvaguardas;
- retenção e compartilhamentos.

Exemplo de registro (duas operações do mesmo site hipotético; as hipóteses são campos a validar, não conclusões deste guia):

| Operação | Dados necessários | Hipótese legal | Salvaguarda | Retenção |
| --- | --- | --- | --- | --- |
| Enviar newsletter a quem se cadastrou | E-mail | [PREENCHER: hipótese validada; se for consentimento, caixa não pré-marcada e descadastro em todo envio] | Link de descadastro funcional; lista não compartilhada | [PREENCHER: até descadastro ou critério definido] |
| Medir audiência com analytics de terceiro | Identificadores de navegação | [PREENCHER: hipótese validada para esta finalidade] | Script bloqueado até a escolha na categoria estatística, quando a hipótese exigir | [PREENCHER: duração configurada no fornecedor] |

O ponto do exemplo é o contraste: operações diferentes, registros diferentes. Um único "consentimento" genérico cobrindo as duas é o erro que este registro existe para evitar.

## 4. Direitos dos titulares

Disponibilize um canal e um fluxo operacional para receber, validar, encaminhar e responder solicitações previstas na LGPD, incluindo confirmação e acesso, correção, anonimização/bloqueio/eliminação quando cabíveis, portabilidade nos termos aplicáveis, informação sobre compartilhamento, informação sobre consentimento e revogação, oposição e revisão de decisões automatizadas nos termos legais.

Não prometa eliminação absoluta quando houver obrigação de conservação ou outra hipótese legal de retenção. Explique limites de forma transparente.

## 5. Cookies e tecnologias semelhantes

- Inventariar cookies próprios e de terceiros, local storage, pixels, tags, SDKs e identificadores.
- Classificar finalidade e duração com base em evidência técnica.
- Distinguir tecnologias estritamente necessárias das opcionais.
- Avaliar base legal para cada finalidade.
- Quando consentimento for a base aplicável, bloquear o disparo antes da escolha.
- Oferecer aceitar, rejeitar opcionais e configurar preferências com destaque equivalente.
- Permitir alteração e revogação posterior.
- Registrar versão do aviso, categorias escolhidas e data/hora sem coletar dados excessivos.

Um banner isolado não torna um site conforme.

## 6. Segurança e incidentes

Aplicar controles proporcionais ao risco: HTTPS, controle de acesso, privilégio mínimo, atualização de dependências, gestão de segredos, backups, logging minimizado, proteção de formulários e plano de resposta a incidentes. Avaliar obrigações de comunicação conforme a regulamentação vigente da ANPD e a natureza do incidente.

## 7. Entregáveis mínimos do projeto

- Mapa de dados e fornecedores.
- Registro de finalidades e bases legais.
- Política de privacidade alinhada ao fluxo real.
- Inventário e política de cookies.
- Interface de preferências e mecanismo de bloqueio prévio quando exigido.
- Canal de contato e fluxo de direitos.
- Checklist de segurança e revisão humana.
- Registro das decisões e pendências.

## 8. Fontes primárias

- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- ANPD: https://www.gov.br/anpd/pt-br
- Publicações e guias ANPD: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes

Antes de entregar, verifique a redação vigente da lei, regulamentos, guias, decisões e regras setoriais aplicáveis.
