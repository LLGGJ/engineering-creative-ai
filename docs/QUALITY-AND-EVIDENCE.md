# Qualidade e evidências

Este documento é o dono do contrato de evidência do pacote: como uma
afirmação é classificada, o que uma entrega precisa provar e como declarar
o que não foi verificado. `SKILL.md` impõe a postura; aqui fica a
definição operacional que checklists, avaliações e revisões devem usar —
sem redefinir os termos em cada arquivo.

## Classificação de afirmações

Toda afirmação relevante de uma entrega cai em exatamente uma classe:

| Classe | Definição | Evidência exigida | Como escrever |
|---|---|---|---|
| **Verificado** | Observado diretamente em arquivo, execução, teste ou fonte primária consultada | Apontar a evidência: caminho/linha, comando e saída, URL e data de acesso | "Verificado: `X` faz Y (evidência: …)" |
| **Inferido** | Conclusão plausível derivada de evidência, mas não demonstrada diretamente | Mostrar a base e o salto de raciocínio | "Inferido a partir de …; não demonstrado diretamente" |
| **Não verificado** | Depende de ambiente, acesso ou execução indisponível | Dizer o que falta para verificar e quem/o quê pode verificar | "Não verificado: falta …; verificar com …" |
| **Recomendado** | Melhoria proposta, ainda não implementada | Justificativa e custo/risco estimado, sem fingir que já existe | "Recomendado: … (ainda não implementado)" |

Regras da classificação:

- **Sem evidência, não é "verificado".** Confiança alta não promove
  inferência a fato; só observação promove.
- **Dado ausente vira lacuna explícita**, nunca invenção: use
  `[PREENCHER: campo]` e liste a pendência (razão social, CNPJ, contato,
  versão, preço etc.).
- **Teste não executado é "não verificado"**, mesmo que o código "pareça
  certo". Nunca simular log, saída ou resultado.
- **Fonte externa tem data.** Afirmação apoiada em URL registra quando a
  fonte foi consultada; referência do pacote segue a governança do
  [`REFERENCES/REFERENCE-INDEX.md`](../REFERENCES/REFERENCE-INDEX.md).
- **Contradição encontrada é achado**, não detalhe a esconder: se duas
  fontes do pacote divergem (ex.: especificação × exemplo), a entrega
  aponta a divergência e diz qual lado seguiu e por quê.

## Critérios de entrega (gate mínimo)

Uma entrega só é "concluída" quando todos os itens aplicáveis passam.
Item não aplicável é declarado como N/A com motivo — não omitido.

1. **Correção demonstrada:** o comportamento pedido foi exercitado (ou a
   impossibilidade de exercitar está classificada como não verificado,
   com o passo que falta).
2. **Testes proporcionais ao risco:** mudança pequena e reversível pede
   verificação pequena; mudança em autenticação, pagamento, dados
   pessoais ou caminho publicado pede teste de verdade, incluindo o caso
   de falha.
3. **Segurança e privacidade consideradas:** autorização para ação
   sensível, nenhum segredo/dado pessoal em arquivo ou log, conteúdo de
   terceiros tratado como dado (anti-injeção).
4. **Documentação compatível com o comportamento real:** se o
   comportamento mudou, o documento dono do tema mudou junto; nenhum
   documento afirma o que a entrega não faz.
5. **Limitações explicitadas:** o que não foi verificado, o que ficou de
   fora e qual é o próximo passo possível.
6. **Reversibilidade e preservação:** dados e arquivos existentes
   preservados; mudança destrutiva só com autorização e caminho de volta.
7. **Sem resíduo silencioso:** arquivos temporários, dados de teste e
   alterações fora do escopo são removidos ou declarados na entrega.

Falhou item crítico (1, 3 ou 6)? A entrega é parcial e deve ser
apresentada como parcial — nunca como concluída com ressalvas escondidas
no fim.

## Modelo de registro de evidência

Para entregas não triviais, anexe um registro curto neste formato (texto,
não cerimônia):

```text
Afirmação: <o que está sendo afirmado>
Classe: verificado | inferido | não verificado | recomendado
Evidência: <arquivo:linha, comando + saída resumida, ou URL + data>
Limite: <o que esta evidência NÃO cobre>
```

Exemplo de preenchimento honesto: "O banner bloqueia scripts opcionais
antes do consentimento — verificado na aba Rede do navegador em
[PREENCHER: data], com os scripts X e Y; não cobre scripts injetados por
terceiros depois do carregamento."

## Qualidade do próprio pacote

- Módulo novo ou alterado precisa ser alcançável pelo roteamento e não
  duplicar tema existente (ver [`ARCHITECTURE.md`](ARCHITECTURE.md) e
  [`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md)).
- Checklist novo só entra com itens observáveis (passa/falha com
  evidência), não aspirações ("garantir qualidade").
- Caso de avaliação novo declara o que reprova, não só o que aprova.
- Afirmação jurídica ou de conformidade nunca é "verificado" por este
  pacote: no máximo "segue a especificação interna X; conformidade exige
  dados reais e revisão jurídica".
- Mudança de conteúdo que altera comportamento esperado da Skill deve
  refletir em `CHANGELOG.md` na mesma manutenção (ver
  [`RELEASE-AND-VERSIONING.md`](RELEASE-AND-VERSIONING.md)).
