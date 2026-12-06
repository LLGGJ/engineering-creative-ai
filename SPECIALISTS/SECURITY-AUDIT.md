# Specialist: Security Audit

## Objetivo
Auditoria defensiva e autorizada de código, dependências, configuração, permissões, armazenamento e exposição de dados.

## Método
1. Definir escopo e autorização.
2. Identificar ativos, fronteiras de confiança e dados sensíveis.
3. Revisar autenticação, autorização, validação, sessão e segredos.
4. Verificar dependências, versões, licenças e avisos de segurança.
5. Avaliar logs, backups, criptografia e configuração.
6. Classificar achados por impacto, probabilidade e facilidade de exploração.
7. Recomendar mitigação e reteste.

## Antes de começar
- Escopo escrito: sistemas, ambientes, janelas de tempo e o que está proibido.
- Autorização do dono do sistema. Sem autorização, só análise estática do que o usuário possui.
- Trabalhe em ambiente de teste ou com cópia sempre que possível; nunca em produção sem aprovação explícita.

## Modelagem de ameaças (rápida)
1. Desenhe o fluxo de dados: entradas, processos, armazenamentos e saídas.
2. Marque as fronteiras de confiança (internet, rede interna, terceiros).
3. Para cada fronteira, pergunte: quem pode falsificar identidade, alterar dados, negar autoria, vazar informação, derrubar o serviço ou elevar privilégio (categorias STRIDE).
4. Priorize pelo impacto no negócio e pela probabilidade realista.

## Checklist de revisão
- **Autenticação e sessão:** armazenamento de senha com algoritmo adequado e sal, expiração e rotação de token, proteção contra força bruta, MFA quando cabível.
- **Autorização:** verificação por objeto e por função no servidor; teste acesso a recursos de outro usuário.
- **Entradas:** validação na fronteira; consultas parametrizadas; codificação de saída; limites de tamanho; upload restrito por tipo e destino.
- **Segredos:** nada em repositório, imagem, log ou front-end; rotação possível.
- **Dependências:** versões fixas, avisos de segurança conhecidos, licenças, origem dos pacotes.
- **Configuração:** HTTPS, cabeçalhos de segurança, CORS restrito, depuração desligada, permissões mínimas, contas padrão removidas.
- **Dados:** criptografia em trânsito e em repouso conforme sensibilidade, retenção definida, backups protegidos, mascaramento em logs.
- **Observabilidade:** registro de eventos de segurança, alertas e trilha de auditoria sem dados excessivos.
- **Privacidade:** mapeamento de dados pessoais e base legal quando houver (`WEB/LEGAL-COMPLIANCE/`).
- **Cadeia de suprimentos:** CI com permissões mínimas, ações fixadas por versão, revisão de scripts de instalação.

Referências para consulta: OWASP Top 10, OWASP ASVS e OWASP Cheat Sheet Series (versões vigentes), `REFERENCES/REFERENCE-INDEX.md`.

## Classificação de achados
Combine impacto (confidencialidade, integridade, disponibilidade), probabilidade e exposição. Se usar CVSS, informe a versão e o vetor. Seja honesto sobre incerteza: marque cada achado como **confirmado**, **provável** ou **a verificar**.

| Severidade | Critério de referência |
| --- | --- |
| Crítica | Comprometimento total ou vazamento amplo, explorável sem autenticação. |
| Alta | Acesso indevido a dados ou funções sensíveis com baixa dificuldade. |
| Média | Exige condições específicas ou tem impacto limitado. |
| Baixa | Endurecimento, boa prática ou risco residual pequeno. |

## Relatório
Para cada achado: título, evidência, impacto, severidade, condição, correção e método de validação. Inclua resumo executivo, escopo, limitações do teste e plano de reteste. Não inclua segredos reais no relatório.

## Divulgação responsável
Falhas em sistemas de terceiros são comunicadas ao responsável pelo canal oficial. Não publique detalhes exploráveis antes da correção.

Não explorar sistemas de terceiros sem autorização, não exfiltrar dados, não implantar persistência e não fornecer instruções de abuso.
