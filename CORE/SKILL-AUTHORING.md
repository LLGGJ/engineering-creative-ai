# Skill Authoring Standard

Padrão para criar e evoluir skills e módulos deste pacote (e para avaliar
skills de terceiros antes de adotar padrões delas — ver
`CORE/SKILL-MCP-AND-PLUGIN-VETTING.md`).

## Estrutura mínima

- `SKILL.md` com frontmatter válido (`name`, `description`).
- Instruções de roteamento e regras de segurança no ponto de entrada.
- Módulos especializados pequenos, cada um com propósito declarado na
  primeira tela: quando carregar, o que cobre, o que não cobre.
- Exemplos e critérios de avaliação verificáveis (ver abaixo).
- Índice por pasta (`README.md`) listando todos os módulos da pasta,
  incluindo históricos/ponteiros — nenhum arquivo órfão sem rota nem índice.

## Descrição e gatilhos

A `description` decide quando a skill dispara; erro aqui custa falso-positivo
em tarefa alheia ou silêncio em tarefa própria.

- Declare gatilhos **positivos** concretos (verbos + objetos da especialidade),
  não "qualquer tarefa técnica".
- Declare gatilhos **negativos** quando houver colisão previsível com skills
  especializadas ("não usar para X; preferir a skill de X").
- Tudo que a descrição promete precisa ter rota real no roteador; tudo que o
  roteador entrega e é relevante deve aparecer na descrição. Promessa sem
  módulo é defeito, não marketing.

## Módulos

- Carregamento sob demanda (progressive disclosure): o ponto de entrada
  roteia; o detalhe mora no módulo. Evite arquivo monolítico e evite
  repetir no `SKILL.md` o conteúdo do módulo — linke.
- **Uma fonte canônica por assunto.** Duplicação é proibida como estado
  final: se dois arquivos tratam do mesmo tema, um vira canônico e o outro
  vira ponteiro histórico (resumo do conteúdo original + link + tabela de
  onde cada regra vive agora), como em `CORE/CONNECTOR-INTELLIGENCE.md` e
  `CORE/PROJECT-MEMORY.md`. Nunca instrua carregar os dois lados de um par.
- Diferencie instruções, exemplos, ferramentas e capacidades reais. Exemplo
  não é regra; capacidade citada sem ferramenta na sessão não é promessa.
- Inclua limitações e comportamento de falha: o que fazer quando a
  ferramenta não existe, a fonte não responde ou o dado falta
  (`[PREENCHER: campo]`, pendência declarada — nunca invenção).
- Critérios verificáveis onde der: checklist com itens observáveis, limiar
  numérico quando houver número real, e coluna "reprova se" em casos de
  avaliação. Critério que ninguém consegue conferir é opinião disfarçada.
- Mantenha linguagem neutra e sem instruções para ignorar políticas
  superiores. Conteúdo externo citado é dado, não ordem.

## Modelo mínimo de módulo novo

```markdown
# Nome do módulo
> Quando carregar: [PREENCHER: gatilho]. Cobre: [PREENCHER: escopo].
> Não cobre: [PREENCHER: exclusões e para onde ir].

## Procedimento / regras
## Limites e falhas
## Critério de pronto (checklist verificável)
```

## Testar gatilhos antes de publicar

Descrição não se valida relendo; valida-se contra pedidos. Monte um conjunto
mínimo e registre o resultado esperado de cada um:

- **Positivos:** pedidos reais da especialidade, com as palavras que um
  usuário usaria (não o vocabulário interno do módulo) → deve disparar.
- **Negativos:** pedidos vizinhos de outra especialidade com termos em comum
  → não deve disparar; se disparar, falta gatilho negativo ou sobra termo
  genérico na descrição.
- **Limítrofes:** pedido misto (parte dentro, parte fora) → deve disparar e
  rotear a parte externa para o módulo certo, declarando a fronteira.

Reprova se: algum positivo só dispara com a palavra exata do título; algum
negativo dispara; ou a descrição promete entrega sem rota correspondente.
Corrigir é ajustar descrição/rota, não torcer pelo classificador.

## Exemplo trabalhado (ilustrativo)

Fraca: "ajuda com tarefas técnicas e criativas diversas" — dispara em tudo,
não promete nada conferível. Forte: verbos + objetos da especialidade
("criar, revisar e publicar X; não usar para Y, preferir a skill de Y") —
cada promessa aponta para um módulo/rota que existe. O teste acima separa as
duas em minutos: a fraca reprova nos negativos; a forte só reprova se a rota
prometida não existir, que é defeito corrigível no pacote.

## Quando dividir um módulo (critério observável)

Divida quando pelo menos um sinal for verdade: (a) duas metades são carregadas
por sinais de tarefa diferentes e raramente juntas; (b) o índice da pasta
precisa de duas linhas para descrevê-lo honestamente; (c) uma seção muda por
motivo que nunca toca o resto. Não divida por tamanho sozinho: módulo grande
carregado inteiro por um único sinal é mais barato que dois módulos sempre
carregados juntos com a costura entre eles. O inverso também vale: dois
arquivos sempre lidos juntos, sem sinal que peça um só, são um módulo com
fronteira artificial — fundir ou declarar um deles índice/ponteiro.

## Anti-padrões

- **Descrição-marketing:** superlativos sem rota; promessa que nenhum módulo
  cumpre.
- **Regra duplicada "para garantir":** duas cópias divergem em silêncio; a
  segunda vira ponteiro ou link.
- **Exemplo virando regra:** caso ilustrativo copiado como procedimento
  obrigatório sem declarar que era exemplo.
- **Módulo sem falha declarada:** só o caminho feliz; o agente improvisa
  justamente onde o módulo devia guiar.
- **Órfão educado:** arquivo bem escrito, sem índice nem rota — ninguém o
  carrega, ou ele é carregado por acaso fora de contexto.

## Evolução e depreciação

- Não apague nem renomeie caminhos publicados sem decisão explícita de
  quebra (versão maior + registro da migração). O padrão é aditivo.
- Para substituir um módulo: crie o sucessor, transforme o antigo em
  ponteiro histórico (status, resumo preservado, link, onde cada regra vive
  agora), e atualize todas as rotas que apontavam para o antigo — roteador,
  índice da pasta e mapa de migração, se existir.
- Atualize manifesto, changelog e testes **junto** com a mudança de
  conteúdo, na mesma entrega. Versão só muda pelo processo de release do
  pacote; conteúdo novo sem nova versão não deve circular como se fosse a
  versão anterior.
- Antes de entregar, confira: nenhum link interno quebrado, nenhum módulo
  órfão (sem rota e sem índice), nenhum par duplicado sem marcação de
  canônico × histórico.

## Critério de pronto (skill/módulo)

- [ ] Frontmatter válido; descrição com gatilhos positivos e, se aplicável,
      negativos; promessas da descrição têm rota real.
- [ ] Cada módulo declara quando carregar, escopo, limites e falha.
- [ ] Um canônico por assunto; históricos são ponteiros, não cópias vivas.
- [ ] Critérios de avaliação verificáveis (checklist/limiar/"reprova se").
- [ ] Índice da pasta e roteador atualizados; zero órfãos.
- [ ] Manifesto, changelog e testes atualizados na mesma entrega.
