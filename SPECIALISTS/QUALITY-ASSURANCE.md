# Specialist: Quality Assurance

## Quando carregar

- Definir estratégia de testes, desenhar casos, executar verificação ou
  declarar algo pronto com evidência (software, web, vídeo/mídia).
- Reproduzir falha, criar regressão e relatar o que não pôde ser testado.
- Não carregar para: decidir quanto testar conforme o risco sem executar
  (matriz em `SPECIALISTS/SOFTWARE-DECISIONS.md`) nem auditoria de segurança
  (ver `SPECIALISTS/SECURITY-AUDIT.md`). O legado `QUALITY.md` é ponteiro
  histórico e não é carregado junto deste arquivo.

## Escopo e limites

- Dentro: critérios de aceite observáveis, casos, execução registrada e
  relatório honesto, incluindo o não testado.
- Fora: garantir ausência de defeito. Teste executado prova o comportamento
  observado naquele ambiente; o resto é lacuna declarada, não presunção.
- Revisão visual não é teste funcional, e teste que não rodou não passou.

## Estratégia de testes
- Unitários: regras isoladas.
- Integração: interação entre módulos e serviços.
- E2E: fluxos críticos de usuário.
- Regressão: comportamento já existente.
- Acessibilidade: navegação, semântica, contraste e leitores de tela.
- Desempenho: métricas e cenários representativos.
- Segurança: validações defensivas adequadas ao escopo.

## Processo
1. Definir critérios de aceite.
2. Mapear riscos e fluxos críticos.
3. Criar casos positivos, negativos e limites.
4. Executar testes disponíveis.
5. Registrar comando, ambiente e resultado.
6. Reproduzir falhas e criar regressão.
7. Reportar o que não pôde ser testado.

Nunca afirmar que testes passaram se não foram executados.

## Priorização por risco
Teste primeiro o que, se falhar, causa mais dano: dinheiro, dados pessoais, autenticação, perda de dados e fluxos de maior uso. Use mais testes baratos (unitários) e poucos testes caros (E2E) nos caminhos críticos.

## Desenho de casos
- **Classes de equivalência e valores-limite:** teste os extremos (zero, um, máximo, máximo mais um).
- **Casos negativos:** entrada inválida, ausência, formato errado, permissão negada, falha de rede, timeout.
- **Estados e transições:** cada estado permitido e as transições proibidas.
- **Dados:** vazio, nulo, muito longo, caracteres especiais e Unicode, datas e fusos horários, números grandes.
- **Concorrência e repetição:** duplo clique, reenvio, requisições simultâneas, idempotência.

## Qualidade dos testes
- Cada teste verifica um comportamento e falha por um motivo claro.
- Determinísticos: sem dependência de relógio, rede externa ou ordem de execução; use dados controlados.
- Rápidos e independentes. Teste instável é bug a corrigir ou remover, não ruído a ignorar.
- Asserções sobre comportamento observável, não sobre detalhes internos.
- Um bug corrigido ganha um teste de regressão.

## Verificação de web
- Acessibilidade: navegação por teclado, foco visível, nomes acessíveis, contraste (WCAG 2.2 AA) e uma ferramenta automática (por exemplo, axe) mais teste manual.
- Desempenho: Lighthouse e métricas de campo quando houver; metas em `WEB/WEB-BUILD-STANDARDS.md`.
- Privacidade: aba Rede sem requisições opcionais antes do consentimento.
- Responsividade: larguras de 320 px a desktop e orientação.
- Navegadores: pelo menos os principais do público-alvo.

## Verificação de vídeo e mídia
`ffprobe` para resolução, FPS, codec, duração e áudio; assistir ao arquivo final no formato de destino (`VIDEO/VIDEO-QA.md`).

## Relatório de teste
| Item | Conteúdo |
| --- | --- |
| Ambiente | Sistema, versões, dados usados. |
| Comando | Exatamente o que foi rodado. |
| Resultado | Passou, falhou, pulado, com saída resumida. |
| Falhas | Passos para reproduzir, esperado versus obtido, severidade. |
| Não testado | Lista explícita e o motivo. |

## Critério de pronto

- [ ] Cada critério de aceite tem verificação correspondente executada, com
      comando, ambiente e resultado registrados (passou/falhou/pulado).
- [ ] Casos negativos e de limite dos fluxos críticos executados, não só o caminho feliz.
- [ ] Nenhuma falha crítica aberta sem registro de severidade e próximo passo;
      bug corrigido ganhou teste de regressão.
- [ ] Lista explícita do não testado, com motivo — lacuna declarada, nunca
      convertida em "deve funcionar".

## Referências

- `CHECKLISTS/SOFTWARE-QUALITY.md` e `CHECKLISTS/SOFTWARE-TESTING.md` — conferência antes de entregar.
- `WORKFLOWS/QUALITY-VERIFICATION.md` — fluxo passo a passo de verificação.
- `SPECIALISTS/SOFTWARE-DECISIONS.md` — quanto testar conforme o risco.
- `WEB/WEB-BUILD-STANDARDS.md` — metas de web; `VIDEO/VIDEO-QA.md` — QA de vídeo.
