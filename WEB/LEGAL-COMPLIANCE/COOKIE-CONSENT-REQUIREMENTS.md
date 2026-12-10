# Requisitos de UX e engenharia — consentimento de cookies

> **Governança de atualidade jurídica** — Última revisão deste documento: [PREENCHER: AAAA-MM-DD] · Responsável: [PREENCHER: nome/papel] · Fontes oficiais conferidas: [PREENCHER fonte: URLs + data de acesso] · Próxima revisão/gatilho: [PREENCHER]. Registro central em `README.md` deste diretório. Com `[PREENCHER]` aqui, as afirmações legais abaixo estão **não revisadas**.

## Estados

1. `unknown`: visitante ainda não escolheu; só tecnologias necessárias ativas.
2. `accepted`: todas as categorias opcionais (funcional, estatística e marketing) aceitas de uma vez.
3. `rejected`: todas as opcionais recusadas.
4. `custom`: subconjunto das opcionais escolhido na segunda camada.

Exemplo de transições (o estado nunca substitui as categorias: quem decide o carregamento é a categoria, não o rótulo):

| Ação do visitante | Estado | functional | analytics | marketing | Evento |
| --- | --- | --- | --- | --- | --- |
| Primeira visita | `unknown` | não | não | não | `cookieconsent:ready` |
| Aceitar opcionais | `accepted` | sim | sim | sim | `cookieconsent:change` |
| Configurar: desligar só marketing | `custom` | sim | sim | não | `cookieconsent:change` + `cookieconsent:revoked` (`revokedCategories: ["marketing"]`) |
| Rejeitar opcionais | `rejected` | não | não | não | `cookieconsent:change` + `cookieconsent:revoked` (categorias antes consentidas) |

## Interface mínima

- Aviso curto, linguagem simples e link para a política.
- Ações visíveis: **Aceitar opcionais**, **Rejeitar opcionais**, **Configurar**.
- Na tela de configuração, categorias necessárias aparecem sempre ativas e não podem ser desligadas se forem realmente indispensáveis.
- Categorias opcionais são funcional, estatística e marketing; começam desligadas quando consentimento for a base legal aplicável. Funcional (preferências/conveniência) não é necessária disfarçada: se dá para usar o site sem ela, é opcional.
- A segunda camada mostra, para cada categoria, finalidade, prazo/duração e fornecedores do inventário real; campo sem inventário fica `[PREENCHER]` e bloqueia a publicação como pendência.
- Ações de aceitar e rejeitar devem ter destaque e esforço equivalentes.
- Não usar cores, contrastes, posição ou texto para induzir aceitação.
- Preferências podem ser reabertas em todas as páginas.
- Suporte a teclado, foco visível, leitores de tela, contraste e `prefers-reduced-motion`.

## Comportamento

- Não inicializar analytics, publicidade, pixels ou SDKs opcionais antes da escolha quando o consentimento for exigido.
- Não basta esconder o banner: bloquear a execução real dos scripts e requisições opcionais.
- Persistir versão do aviso, data/hora e categorias selecionadas, com minimização de dados.
- Permitir alteração e retirada de consentimento, inclusive parcial: revogar uma categoria dispara `cookieconsent:revoked` com `revokedCategories`, sem exigir revogar as demais e sem depender de script já ter sido injetado (`reloadRecommended` indica se recarregar é necessário).
- Se a versão das finalidades ou fornecedores mudar materialmente, avaliar a necessidade de pedir nova escolha.
- Não assumir que apagar o registro local remove cookies de terceiros já instalados. Documentar o mecanismo de cada fornecedor.
- Não armazenar dados pessoais desnecessários no registro de consentimento.

## Testes obrigatórios

- Primeira visita: nenhum script opcional executa antes da escolha.
- Rejeitar: scripts opcionais permanecem bloqueados após recarregar.
- Aceitar analytics sem marketing: somente analytics é ativado.
- Personalizar: cada categoria respeita a escolha individual.
- Revogar: bloqueia carregamentos futuros e orienta sobre remoção de cookies existentes.
- Revogar parcialmente (uma categoria): evento disparado só com ela, demais categorias intactas após recarregar.
- Navegação entre páginas: preferência permanece consistente.
- Navegador sem localStorage: interface continua funcional e falha de forma segura.
- Teclado/leitor de tela: todos os controles são alcançáveis e nomeados.

O exemplo técnico deste módulo é uma base demonstrativa. Integração real exige inventário, configuração e testes dos fornecedores presentes no site.
