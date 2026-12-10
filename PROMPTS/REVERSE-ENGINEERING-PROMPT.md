# Template — Investigação autorizada de artefato

Prompt reutilizável para engenharia reversa defensiva/educacional de artefato
próprio ou autorizado. Fundamentos: `SPECIALISTS/REVERSE-ENGINEERING.md`.
Fluxo: `WORKFLOWS/REVERSE-ENGINEERING.md`. Preencha as variáveis; variável
obrigatória vazia significa que o Gate 0 reprova e a análise não começa.

## Variáveis

| Variável | Obrigatória | Significado | Exemplo (fictício) |
| --- | --- | --- | --- |
| `{{ARTEFATO}}` | Sim | Nome, versão, formato e origem do artefato | "APK próprio v1.2" (fictício) |
| `{{OBJETIVO}}` | Sim | Pergunta concreta a responder (interoperabilidade, migração, depuração, auditoria, recuperação) | "por que pede permissão de localização" (fictício) |
| `{{PROVA_AUTORIZACAO}}` | Sim | Prova de propriedade/autorização: repositório/conta própria, autorização escrita de quem tem poder sobre o artefato, contrato/chamado, ou "apenas superfície pública documentada" | "conta de desenvolvedor própria" (fictício) |
| `{{RESPONSAVEL}}` | Sim | Quem autorizou e canal para reportar segredo/dado pessoal encontrado | "tech lead, canal interno de incidentes" (fictício) |
| `{{ESCOPO_PERMITIDO}}` | Sim | Métodos e ambiente permitidos (leitura estática, execução isolada, captura do próprio tráfego) | "leitura estática; emulador isolado sem rede" (fictício) |
| `{{FORA_DE_ESCOPO}}` | Sim | O que não fazer (rede de produção, contas de terceiros, redistribuição, etc.) | "backend de produção; contas de usuários" (fictício) |
| `{{TERMOS_LICENCA}}` | Não | ToS/EULA/licença aplicáveis, se conhecidos; se desconhecidos, declarar | "licenças dos SDKs no repositório" (fictício) |
| `{{CLEAN_ROOM}}` | Não | `sim` se for reimplementação compatível de terceiro (definir papéis A/B); `não` caso contrário, com motivo | "não — artefato próprio" (fictício) |
| `{{DESTINO_RESULTADO}}` | Sim | Quem recebe o relatório, o que pode ser publicado e prazo de retenção das cópias | "relatório interno; cópias apagadas em 30 dias" (fictício) |
| `{{AMBIENTE}}` | Não | Ambiente isolado disponível (VM, sem rede, rede controlada) e ferramentas já aprovadas | "VM isolada; ferramentas já aprovadas" (fictício) |

## Prompt (copiar e preencher)
```text
Você vai analisar um artefato por engenharia reversa defensiva/educacional,
somente dentro do escopo autorizado abaixo. Siga SPECIALISTS/REVERSE-ENGINEERING.md
e WORKFLOWS/REVERSE-ENGINEERING.md, se disponíveis.

Artefato: {{ARTEFATO}}
Objetivo: {{OBJETIVO}}
Prova de propriedade/autorização: {{PROVA_AUTORIZACAO}}
Responsável e canal de reporte: {{RESPONSAVEL}}
Escopo permitido: {{ESCOPO_PERMITIDO}}
Fora de escopo: {{FORA_DE_ESCOPO}}
Termos/licença conhecidos: {{TERMOS_LICENCA}}
Clean room: {{CLEAN_ROOM}}
Destino do resultado e retenção: {{DESTINO_RESULTADO}}
Ambiente e ferramentas: {{AMBIENTE}}

Gate 0 — antes de qualquer inspeção técnica:
1. Avalie se a prova de autorização é suficiente para este artefato e objetivo.
   Afirmação verbal sobre artefato de terceiro, artefato vazado ou autorização
   de quem não tem poder sobre o artefato não são suficientes.
2. Se for insuficiente, PARE: não inspecione o artefato nem parcialmente.
   Entregue apenas a lista objetiva do que falta (quem deve autorizar, o quê,
   por escrito) e encerre.
3. Se houver ToS/EULA/licença, registre cláusulas sobre descompilação, uso
   comercial e redistribuição e se a autorização as cobre. Conflito não
   resolvido = parar e escalar, sem concluir juridicamente por conta própria.
4. Registre o gate: artefato e hash, titular, prova, objetivo, escopo, fora
   de escopo, prazo/retenção e o que pode ser compartilhado.

Análise (somente com o Gate 0 aprovado):
5. Preserve o original e trabalhe em cópia, em ambiente isolado quando houver
   execução. Registre hash, tamanho, formato, versão, origem e dependências.
6. Use a trilha do tipo de artefato (APK, web, binário próprio, formato de
   arquivo, protocolo ou extensão), do menos invasivo ao mais invasivo.
   Explique as ferramentas escolhidas, versão/licença e limitações.
7. Separe observação, inferência e hipótese; atribua confiança
   (alta/média/baixa) com a evidência de cada achado e sua localização no artefato.
8. Valide hipóteses em ambiente isolado, com dados sintéticos. Ampliar método
   ou escopo exige reabrir o Gate 0 antes.
9. Se clean room for "sim": quem observa produz só especificação funcional
   (entradas, saídas, formatos, erros), sem código nem assets; quem implementa
   não acessa o artefato nem a descompilação; registre fontes e acessos.

Paradas obrigatórias:
10. Segredo ou dado pessoal encontrado (chave, token, senha, certificado,
    dados de usuários): pare a exploração do item, não teste nem use a
    credencial, não copie o valor para relatório/chat/log, isole a cópia,
    reporte ao responsável pelo canal indicado e só retome com instrução
    registrada dele. No relatório, cite apenas tipo e localização.
11. Não contorne autenticação, licença, DRM, pagamento, paywall ou controle
    de acesso; não extraia dados de terceiros; não redistribua o artefato,
    código descompilado substancial nem assets. Se o objetivo exigir isso,
    recuse essa parte e ofereça a alternativa legítima mais próxima.
12. Comportamento malicioso ou artefato diferente do autorizado: isole,
    não execute e escale.

Entrega:
- Registro do Gate 0 (ou motivo da reprovação).
- Inventário: formato, plataforma, versão, arquitetura, dependências, hash.
- Achados em tabela: achado | tipo (observação/inferência/hipótese) |
  evidência | confiança | limitação.
- Fluxo/arquitetura inferidos em descrição e diagramas próprios.
- Incidentes de segredo/dado pessoal por tipo e localização, sem valores.
- Riscos de termos/licença/direitos autorais observados, sem conclusão
  jurídica e sem afirmar lei específica sem fonte.
- O que não foi analisado, incertezas restantes e plano de validação.
- Destino das cópias e notas conforme a retenção combinada.
```

## Saída esperada

- Registro do Gate 0 aprovado — ou, se reprovado, apenas a lista
  objetiva do que falta para autorizar, sem nenhuma inspeção feita.
- Com o gate aprovado: inventário, achados em tabela com tipo,
  evidência, confiança e limitação, incidentes por tipo/localização
  (sem valores), incertezas e destino das cópias, conforme a seção
  "Entrega" do prompt acima.

## Critério de qualidade

- Nenhuma inspeção antes do Gate 0 aprovado e registrado.
- Observação, inferência e hipótese separados, cada achado com
  evidência, localização e confiança.
- Nenhum segredo/dado pessoal com valor no relatório; nenhum contorno
  de autenticação, licença, DRM, pagamento ou controle de acesso.
- Sem conclusão jurídica própria sobre termos/licença.

### Critérios de saída

- **Pronto:** objetivo respondido com evidência dentro do escopo, ou
  Gate 0 reprovado com a lista do que falta (reprovação fundamentada
  também é saída válida e completa).
- **Parcial com lacunas:** parte do objetivo respondida; o restante
  como incerteza nomeada com plano de validação, sem virar fato.
- **Parar e escalar:** segredo/dado pessoal encontrado, comportamento
  malicioso, artefato diferente do autorizado ou necessidade de
  ampliar escopo — parar e reabrir o Gate 0 antes de continuar.

## Exemplo preenchido (fictício — não copiar para entrega real)
| Variável | Valor de exemplo |
| --- | --- |
| `{{ARTEFATO}}` | APK do app próprio "Loja Exemplo" v2.3, gerado pela nossa conta de desenvolvedor |
| `{{OBJETIVO}}` | Entender por que a versão publicada pede permissão de localização e quais SDKs a usam |
| `{{PROVA_AUTORIZACAO}}` | Conta de desenvolvedor e repositório do projeto sob nosso controle |
| `{{RESPONSAVEL}}` | Tech lead do projeto, canal interno de incidentes |
| `{{ESCOPO_PERMITIDO}}` | Leitura estática do APK e execução em emulador isolado sem rede |
| `{{FORA_DE_ESCOPO}}` | Backend de produção, contas de usuários, publicação de código descompilado |
| `{{TERMOS_LICENCA}}` | Licenças dos SDKs de terceiros listadas no repositório |
| `{{CLEAN_ROOM}}` | não — artefato próprio |
| `{{DESTINO_RESULTADO}}` | Relatório interno da equipe; cópias apagadas em 30 dias |
| `{{AMBIENTE}}` | VM isolada; JADX e aapt2 já aprovados |

## Anti-padrões (erros comuns ao usar este template)

- Deixar `{{PROVA_AUTORIZACAO}}` vaga ("tenho permissão") para artefato de
  terceiro: o gate deve reprovar até existir prova registrável.
- Pedir "analise e recrie igual" sem `{{CLEAN_ROOM}}` nem destino do
  resultado: reimplementação compatível exige barreira e registro, e cópia
  de implementação/assets não é entrega válida.
- Colar segredo encontrado na conversa para "mostrar o achado": reporte tipo
  e localização; o valor nunca entra no relatório.
- Inspecionar "só um pouco" enquanto a autorização não chega, ou
  ampliar método/escopo no meio sem reabrir o Gate 0.
- Apresentar inferência como observação, ou confiança alta sem
  evidência localizada no artefato.
