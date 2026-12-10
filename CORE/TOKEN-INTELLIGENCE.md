# Token Intelligence — eficiência sem perder qualidade

Procedimento operacional de orçamento de contexto. Quem decide **o que**
carregar é `CORE/ROUTER.md` (tabela tarefa → módulos, tamanhos no Apêndice A,
tetos por porte, prioridade de corte, fallback, zonas proibidas e legados);
este arquivo decide **como** gastar: estimar antes, carregar por fase, ler
parcial, resumir estado e reportar o custo. Nunca reduza precisão, segurança,
obrigação legal ou validação para economizar tokens.

## Estimativa declarada

- Custo de um módulo ≈ **bytes ÷ 4** (`wc -c`), mistura PT/código, erro
  típico ±30%. Tamanhos prontos: Apêndice A de `CORE/ROUTER.md`; meça de novo
  se o arquivo mudou desde então.
- Estimativa serve para orçar e cortar. Não alegue economia percentual sem
  medição real (contagem do provedor), e não apresente estimativa como fato.

## Tetos por porte (mesmos do roteador)

| Porte | Teto de módulos* | Conduta |
| --- | --- | --- |
| XS pontual | ≤ 3k tokens | 0–1 módulo ou só o índice da pasta |
| P simples, 1 domínio | ≤ 6k | 1 especialista canônico + ≤1 apoio |
| M multi-etapa | ≤ 12k | especialista + workflow; checklist na entrega |
| G grande/multi-domínio | ≤ 20k | por fases, com resumo entre elas |
| XL > 20k | justificativa registrada | fatiar; nunca o pacote inteiro (≈160k) |

\* Além de `SKILL.md` e da seção do roteador já em contexto. Estourou: corte
na ordem inversa da prioridade do roteador (fundo/exemplos → conhecimento →
checklist fora de fase → workflow → especialista → padrão obrigatório →
segurança/legal, estes últimos nunca).

## Procedimento (toda tarefa M ou maior; resumido nas menores)

1. **Roteie antes de ler.** Classifique pelo `CORE/ROUTER.md`; liste os
   módulos candidatos e some o custo estimado **antes** de carregar qualquer
   um. Candidato sem sinal concreto na tarefa não entra "por garantia".
2. **Índice antes da pasta.** Para descobrir, leia o índice da pasta
   (`CORE/README.md`, `SPECIALISTS/README.md`, `PROMPTS/README.md`,
   `KNOWLEDGE/README.md`, `WORKFLOWS/README.md`, `CHECKLISTS/README.md`,
   `VIDEO/README.md`, `WEB/README.md`, `WEB/LEGAL-COMPLIANCE/README.md`,
   `TOOLS/README.md`, `EVALUATIONS/README.md`, `docs/README.md`,
   `REFERENCES/REFERENCE-INDEX.md`) — nunca a pasta inteira.
3. **Carregue por fase.** Descoberta (índice/especialista) → execução
   (workflow/padrão) → verificação (checklist/avaliação). Módulo de fase
   futura não ocupa contexto agora; ao trocar de fase, resuma o que importa
   e solte o detalhe.
4. **Leia parcial.** Busca por termo, títulos e intervalos relevantes antes
   do arquivo inteiro — inclusive este roteador (seção, não apêndice) e
   módulos grandes (`SPECIALISTS/REVERSE-ENGINEERING.md`,
   `REFERENCES/REFERENCE-INDEX.md`, `README.md` da raiz). Arquivo inteiro só
   quando a tarefa é sobre ele ou a leitura parcial não resolveu.
5. **Só canônico.** Legado e zona proibida (`ARCHIVE/`, `landing-page/`,
   `portal/`) custam contexto e competem com a regra vigente: não carregue
   (mapa legado → canônico no roteador e em `docs/MODULE-MIGRATION-MAP.md`).
6. **Estado resumido, não histórico.** Tarefa longa: copie
   `CORE/PROJECT-MEMORY-TEMPLATE.md` para `PROJECT_STATE.md` na raiz do
   projeto do usuário e mantenha lá decisões, arquitetura, testes e próximos
   passos em poucas linhas. Nunca escreva estado no template nem em
   `CORE/PROJECT-MEMORY.md` (legado). Retomada lê o `PROJECT_STATE.md`, não a
   conversa inteira.
7. **Reutilize com validade.** Resultado anterior só vale se fonte, versão e
   contexto continuam os mesmos. Não reutilize cache para disponibilidade,
   preço, versão atual, vulnerabilidade recente ou estado de produção sem
   revalidar na fonte oficial.
8. **Agrupe o independente.** Consultas/leituras independentes em lote;
   dependentes em sequência. Não repita pesquisa já confirmada sem mudança
   temporal ou inconsistência.
9. **Saída proporcional.** Resposta curta para tarefa simples; relatório
   aprofundado só para tarefa complexa ou pedido explícito. Não repita o
   histórico nem cole documentação externa no contexto — cite o trecho usado.
10. **Feche o orçamento.** Ao concluir tarefa G/XL (ou quando cortou algo),
    reporte em 1–2 linhas: módulos carregados, custo estimado total e o que
    foi cortado/adiado e por quê. Lacuna por corte é declarada, nunca
    disfarçada de conclusão.

## Quando o orçamento não fecha

Nesta ordem: (a) leitura parcial em vez de integral; (b) índice em vez de
módulos de fundo (`KNOWLEDGE/*`, exemplos, prompts); (c) adiar
checklist/avaliação para a fase de verificação; (d) fatiar a tarefa em
sub-tarefas com resumo entre elas; (e) reduzir escopo **declarando** a
redução. Nunca: pular validação, segurança, obrigação legal ou o padrão
obrigatório do domínio (ex.: `WEB/WEB-BUILD-STANDARDS.md` em site) para
caber no teto.

## Exemplo trabalhado de orçamento (estimativas do Apêndice A do roteador)

Pedido: "cria um site institucional simples" → porte M (teto ≤ 12k).
Candidatos pela tabela: `WEB/WEB-BUILD-STANDARDS.md` (≈1,8k, obrigatório) +
`WEB/ICONS-LUCIDE.md` (≈1,3k, obrigatório) = ≈3,1k na fase de execução.
`WORKFLOWS/WEBSITE-PRODUCTION.md` (≈1,9k) entra se a produção for
multi-etapa; `CHECKLISTS/WEBSITE-QUALITY.md` (≈2,6k) fica **adiado** para a
fase de verificação, não somado agora. Total por fase fica abaixo do teto sem
cortar nada obrigatório — o ganho veio de fasear, não de remover. Se o pedido
fosse só "troca a cor do botão" (XS, ≤ 3k), nenhum dos quatro entraria por
rotina: só o padrão obrigatório se a alteração tocar regra dele, lido por
seção. Números são estimativas bytes÷4 do apêndice; arquivo alterado desde
então exige remedida antes de decidir corte.

## Resumo entre fases (modelo mínimo)

Ao trocar de fase em tarefa G/XL, o resumo que substitui o detalhe solto tem
quatro linhas, nem mais: decisão tomada e motivo; fato verificado e fonte;
pendência/`[PREENCHER]` aberto; próximo passo concreto. Resumo que repete o
histórico não economiza; resumo sem fonte obriga reler tudo depois.

## Sinais observáveis de orçamento mal gasto

- Módulo carregado e nunca citado na decisão ou na entrega.
- Índice e todos os módulos da pasta no mesmo contexto.
- Legado e canônico do mesmo par carregados juntos.
- Checklist de verificação ocupando contexto durante a execução.
- Releitura integral de arquivo já resumido em `PROJECT_STATE.md` sem
  mudança de fonte/versão que a justifique.

Qualquer sinal acima em tarefa M ou maior: corrigir na fase seguinte e
registrar o corte no fechamento do orçamento (passo 10), em vez de repetir o
padrão até o fim.

## Não fazer

- Carregar todos os módulos, a pasta inteira ou legado + canônico juntos.
- Resumir código/regra crítica perdendo detalhe necessário à decisão.
- Omitir teste relevante para encurtar a resposta.
- Repetir histórico, prompt ou documentação já em contexto.
- Afirmar economia, contagem ou "contexto otimizado" sem medição.
