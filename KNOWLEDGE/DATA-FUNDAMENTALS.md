# Dados — fundamentos de modelagem e operação

Conceitos para guardar informação sem criar armadilha futura.

**Quando carregar:** modelar tabelas/coleções, consulta lenta, escolher
SQL × NoSQL, migração de esquema, backup/restauração, dado duplicado
divergindo.

## Conceitos que mudam decisão

- **Fonte única da verdade** — cada fato mora num lugar só; o resto é cópia
  derivada e reconstruível. Quando importa: mesmo dado editável em dois
  lugares diverge — é questão de tempo, não de cuidado.
- **Identidade e chave** — toda entidade precisa de identificador estável
  que não muda quando o nome muda. Quando importa: usar e-mail/telefone
  como chave quebra quando a pessoa troca de e-mail/telefone.
- **Relacional × documento/chave-valor** — relacional (SQL) quando há
  relações, consultas variadas e regras de integridade; documento quando o
  agregado é lido/escrito inteiro e o formato varia. Quando importa:
  escolher pelo padrão de acesso real, não pela moda; "sem esquema" vira
  esquema implícito espalhado no código.
- **Índice** — acelera leitura por uma coluna ao custo de escrita e espaço.
  Quando importa: consulta lenta filtrando/ordenando sem índice é a causa
  mais comum; índice em tudo também custa.
- **Transação** — conjunto de escritas que vale inteiro ou nada (ex.:
  debitar e creditar). Quando importa: qualquer operação com duas escritas
  que não podem ficar pela metade.
- **Consistência × disponibilidade** — replicação assíncrona pode ler dado
  atrasado por instantes. Quando importa: saldo, estoque e permissão
  costumam exigir leitura consistente; feed/contador tolera atraso.
- **Migração** — mudança de esquema versionada, aplicada em ordem, com
  caminho de volta pensado. Quando importa: alterar coluna em uso sem
  etapa de compatibilidade derruba a versão antiga ainda rodando.
- **Backup só existe depois da restauração testada** — arquivo gerado não
  prova nada. Quando importa: antes de migração, troca de provedor e
  qualquer operação destrutiva.

## Erros comuns

- Guardar lista dentro de campo texto (JSON solto) e depois precisar
  filtrar/ordenar por dentro dela.
- Dinheiro em ponto flutuante: usar inteiro em centavos ou decimal exato.
- Data sem fuso horário gravada como texto local: comparar/ordenar vira
  loteria. Gravar instante com fuso (UTC) e exibir no fuso do usuário.
- Apagar de verdade o que devia ser arquivado (histórico, auditoria, LGPD:
  retenção e eliminação têm regra própria — ver especialista de privacidade).
- Otimizar consulta sem olhar o plano de execução; adivinhar gargalo.

## Como verificar

- Consulta crítica com plano de execução (`EXPLAIN` ou equivalente) e tempo
  medido com volume parecido com o real, não com 10 linhas de teste.
- Restauração de backup executada em ambiente separado, com conferência de
  contagens — registrar data do teste: `[PREENCHER: última restauração testada]`.
- Migração aplicada em cópia dos dados antes de produção, com volta
  ensaiada ou justificativa de irreversibilidade.
- Regras de integridade no banco (chave estrangeira, único, não-nulo), não
  só na aplicação: outra escrita por fora não deve conseguir corromper.

## Referências internas

- Privacidade/retenção de dados pessoais: `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`.
- Contrato que expõe os dados: `KNOWLEDGE/API-FUNDAMENTALS.md`.
- Acesso e segredos do banco: `KNOWLEDGE/SECURITY-BASICS.md`.
