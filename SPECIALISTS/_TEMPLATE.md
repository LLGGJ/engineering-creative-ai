# Specialist: [PREENCHER: nome do especialista]

> Template canônico de especialista. Copie esta estrutura ao criar ou nivelar um
> arquivo em `SPECIALISTS/` e apague este bloco. Baseado nos arquivos-modelo do
> pacote (`API-INTELLIGENCE.md`, `QUALITY-ASSURANCE.md`,
> `PRIVACY-LGPD-COMPLIANCE.md`) e no formato adotado pelos especialistas novos
> (`SOFTWARE-DECISIONS.md`, `SOFTWARE-OPERATIONS.md`, `SECURITY-AUDIT.md`).
> Não inflar: seção sem conteúdo real vira uma linha honesta ou sai; lacuna de
> fato vira `[PREENCHER: campo]`, nunca invenção.

## Quando carregar

- Gatilhos concretos: tipos de pedido, artefatos e sintomas que pedem este módulo.
- Combinações: quais outros especialistas/workflows carregar junto, e para quê.
- Não carregar para: pedidos vizinhos que pertencem a outro módulo (nomeie o
  arquivo certo). Especialista legado/ponteiro nunca é carregado junto do vigente.

## Escopo e limites

- Dentro: o que este módulo decide, produz e verifica.
- Fora: o que ele não faz, não promete e não substitui (ex.: parecer jurídico,
  teste em dispositivo real, aprovação de terceiro).
- Autorização: ações externas, irreversíveis ou sensíveis que exigem aval
  explícito antes, mesmo com o plano pronto.
- Evidência: não afirmar resultado sem execução/observação registrada;
  não executado é declarado como pendente, nunca como "deve funcionar".

## Entradas necessárias

- Dados, arquivos, acessos e decisões sem os quais o processo não começa.
- O que fazer quando faltar: perguntar só o que bloqueia; registrar o resto
  como `[PREENCHER: campo]` na saída em vez de presumir.

## Processo

1. Passos numerados, na ordem de execução, cada um com saída observável.
2. Decisões com alternativas relevantes: critério, evidência e trade-off
   registrados (não só a escolha final).
3. Verificação embutida no passo, não prometida para depois.
4. Falha conhecida do domínio: sintoma → o que verificar (tabela quando couber).

## Limites e regras obrigatórias

- Proibições específicas do domínio (o que nunca fazer, mesmo se pedido).
- Segurança, privacidade e segredos: mínimo necessário, nada de credencial em
  código, log, exemplo ou entrega.
- Anti-invenção: métrica, preço, prazo, contato ou capacidade sem fonte ou
  medição vira `[PREENCHER: campo]` e a conclusão é marcada como provisória.

## Saída

- Artefatos entregues, em lista fechada (relatório, plano, código, tabela...).
- Formato de cada artefato quando ele importa (colunas, campos, estrutura).
- Sempre incluir: o que foi verificado, o que não foi e por quê, pendências.

## Critério de pronto

Verificável por terceiro, sem confiar na palavra de quem executou. Cada item
aponta para evidência observável, por exemplo:

- [ ] [PREENCHER: artefato] existe e contém [PREENCHER: campos/seções].
- [ ] [PREENCHER: verificação] executada com comando/ambiente/resultado registrados.
- [ ] Nenhum `[PREENCHER]` restante sem pendência listada com dono ou próximo passo.
- [ ] Limitações e itens não testados declarados explicitamente na entrega.

Critério vago ("qualidade garantida", "tudo funcionando") não é critério:
reescreva como observação, medição ou teste com resultado registrado.

## Referências

- Arquivos internos relacionados (workflows, checklists, padrões) com o papel
  de cada um — referenciar, não duplicar o conteúdo.
- Fontes externas primárias (especificação, documentação oficial, norma) com
  nome e, quando houver, URL; confirmar versão/vigência na data do uso.
- Arquivo legado substituído por este, se existir: ponteiro histórico que
  resume e aponta para cá, sem ser carregado junto.
