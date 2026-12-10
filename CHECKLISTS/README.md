# CHECKLISTS — índice e roteamento

Índice de todos os checklists desta pasta. Use-o para escolher **um checklist principal**
pelo gatilho da tarefa e, no máximo, os complementares indicados — não carregue todos
por padrão.

## Como preencher qualquer checklist daqui

- Marque cada item como **Passou**, **Falhou** ou **N/A**; item não verificado é
  **Pendente**, nunca Passou.
- **Evidência obrigatória:** registre o que foi observado/medido (comando e saída
  resumida, arquivo/linha, captura, URL, contagem ou hash), não só a marcação.
- **N/A só com justificativa** escrita ao lado do item, usando a regra de N/A do
  próprio item. N/A justificado sai do denominador ao calcular percentual de
  aprovação; N/A sem justificativa conta como Pendente.
- **Item bloqueador** (marcado `⛔`) com Falhou ou Pendente impede a entrega/
  publicação correspondente até ser resolvido ou aceito por escrito por quem
  autorizou a tarefa, com o risco registrado.
- Limiar marcado `[PREENCHER: ...]` deve ser definido pelo projeto/cliente antes
  da verificação; sem limiar definido, registre a medição e não declare Passou
  nesse critério.

## Qual checklist usar

| Checklist | Gatilho — usar quando… | Não usar para… | Complementar típico |
|---|---|---|---|
| [SOFTWARE-QUALITY.md](SOFTWARE-QUALITY.md) | Avaliar se uma mudança de software está pronta para entregar: requisitos, escopo, revisão, documentação, reprodutibilidade | Desenhar/executar a estratégia de testes (é o TESTING) | SOFTWARE-TESTING, SECURITY |
| [SOFTWARE-TESTING.md](SOFTWARE-TESTING.md) | Planejar e executar testes de uma mudança: níveis, casos, ambiente, regressão, resultado | Julgar prontidão geral da entrega (é o QUALITY) | SOFTWARE-QUALITY |
| [SECURITY.md](SECURITY.md) | Revisão defensiva de segurança: autorização, segredos, entradas, autenticação/autorização, dependências | Substituir os checklists de qualidade/testes ou de release | SOFTWARE-QUALITY, RELEASE |
| [WEBSITE-QUALITY.md](WEBSITE-QUALITY.md) | Entregar/auditar site empresarial: conteúdo, design, acessibilidade, LGPD/cookies, técnica | Software sem interface web pública; vídeo | SECURITY (se houver login/dados) |
| [VIDEO-PRODUCTION.md](VIDEO-PRODUCTION.md) | Produzir/exportar vídeo: brief, roteiro, direitos, render, áudio/legendas, export | Site ou software; publicação da skill | — |
| [AI-AGENT-DELIVERY.md](AI-AGENT-DELIVERY.md) | Entregar agente/automação com IA: objetivo, ferramentas, permissões, critérios de aceite, evidências | Software comum sem agente; release de produto | SECURITY, SOFTWARE-TESTING |
| [RELEASE.md](RELEASE.md) | Publicar uma versão de produto/serviço: versão, build, produção, rollback, smoke test | Release aditiva deste pacote de skill (é o ADDITIVE-RELEASE) | SECURITY, SOFTWARE-QUALITY |
| [ADDITIVE-RELEASE.md](ADDITIVE-RELEASE.md) | Nova versão deste pacote seguindo a política aditiva: nada removido/renomeado, manifesto, ZIP limpo | Publicar produto/serviço genérico (é o RELEASE) | SKILL-PUBLISHING |
| [SKILL-PUBLISHING.md](SKILL-PUBLISHING.md) | Publicar/distribuir uma skill: frontmatter, gatilhos, links, licenças, evals, ZIP, instalação | Release de software comum (é o RELEASE) | ADDITIVE-RELEASE (neste pacote) |

## Combinações frequentes

- **Mudança de código comum:** SOFTWARE-QUALITY (principal) + SOFTWARE-TESTING.
- **Mudança com login, dados pessoais ou pagamentos:** os dois acima + SECURITY.
- **Site novo/alterado:** WEBSITE-QUALITY; + SECURITY se houver área logada/formulário
  com dados pessoais; + RELEASE ao publicar.
- **Nova versão deste pacote:** ADDITIVE-RELEASE + SKILL-PUBLISHING (RELEASE só se
  houver também publicação em plataforma/serviço).
- **Agente de IA entregue a cliente:** AI-AGENT-DELIVERY + SECURITY +
  SOFTWARE-TESTING para os testes do agente.

## Registro de conclusão

Ao fechar um checklist, registre: checklist usado, data, responsável, contagem
Passou/Falhou/N/A/Pendente, itens bloqueadores em aberto e onde as evidências
ficaram. Percentual, se reportado, é `Passou / (Passou + Falhou)` — N/A
justificado fora do denominador, Pendente nunca conta como Passou.
