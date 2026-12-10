# Segurança — fundamentos aplicáveis

Conceitos mínimos para não criar vulnerabilidade óbvia. Auditoria completa
é processo de especialista: `SPECIALISTS/SECURITY-AUDIT.md`; privacidade e
LGPD: `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`. Esta ficha não autoriza
testar sistema de terceiro: só ambiente próprio ou com autorização expressa.

**Quando carregar:** login/sessão, permissão por usuário, segredo/chave,
formulário ou qualquer entrada externa, upload, headers de site.

## Conceitos que mudam decisão

- **Autenticação × autorização** — quem é (login) × o que pode (permissão).
  Quando importa: estar logado não autoriza ver dado de outro usuário;
  checar permissão no servidor, em cada operação, sobre o recurso concreto.
- **Menor privilégio** — conta, token e processo com só o acesso necessário.
  Quando importa: chave de API com escopo total vazada vira incidente total;
  escopo mínimo vira incidente contido.
- **Segredo não mora em código nem no navegador** — chave, token e senha vão
  em cofre/variável de ambiente do servidor; o que vai para o navegador é
  público por definição. Quando importa: chave em front-end ou repositório
  deve ser tratada como vazada e rotacionada, não só removida do arquivo.
- **Entrada é dado, nunca código** — validar tipo/faixa/formato no servidor
  e parametrizar consultas (SQL), escapar saída (HTML) e restringir destino
  de requisição feita pelo servidor. Quando importa: é a raiz de injeção
  SQL, XSS e SSRF — três classes que nascem de misturar dado com comando.
- **Senha** — nunca em texto puro nem com hash rápido genérico: função
  própria para senha (ex.: Argon2/bcrypt, conforme biblioteca mantida) com
  sal por usuário. Quando importa: vazamento de banco não pode virar lista
  de senhas utilizáveis.
- **Sessão e cookie** — cookie de sessão com `HttpOnly`, `Secure` e
  `SameSite` adequados; ação que muda estado precisa de proteção CSRF
  quando autenticação é por cookie. Quando importa: sem isso, outro site
  pode agir em nome do usuário logado.
- **Defesa em profundidade** — nenhuma camada sozinha é a segurança:
  validação + permissão + limite de taxa + log. Quando importa: uma falha
  isolada não pode ser o caminho inteiro até o dado.
- **Log sem segredo** — registrar evento e identificador, nunca senha,
  token ou dado pessoal desnecessário. Quando importa: log vazado não pode
  ser o segundo vazamento.

## Erros comuns

- Esconder botão no front-end achando que isso é permissão (a API continua
  aberta para quem chamar direto).
- Confiar em ID vindo do cliente sem checar dono ("trocar o número na URL e
  ver o pedido do outro").
- Mensagem de erro que entrega detalhe interno (consulta, caminho, versão)
  para quem está de fora.
- Upload aceitando qualquer tipo/tamanho e servindo do mesmo domínio sem
  validação.
- Dependência abandonada ou versão antiga conhecida vulnerável sem plano de
  atualização; segredo "temporário" que nunca rotaciona.

## Como verificar

- Com conta comum, tentar acessar recurso de outro usuário pela API direta
  (não só pela tela): deve recusar.
- Buscar segredo no repositório e no pacote entregue ao navegador: zero
  ocorrência; se houve, rotacionar e registrar.
- Entrada hostil de teste (aspas, marcação HTML, tamanho absurdo) tratada
  como dado, sem executar nem quebrar a página — só em ambiente próprio/
  autorizado.
- Headers e flags de cookie conferidos na resposta real do site publicado,
  não só na configuração pretendida.

## Referências internas

- Auditoria e processo: `SPECIALISTS/SECURITY-AUDIT.md`, `CHECKLISTS/SECURITY.md`.
- Privacidade/LGPD: `SPECIALISTS/PRIVACY-LGPD-COMPLIANCE.md`,
  `WEB/WEB-BUILD-STANDARDS.md`.
- Chaves de API e webhooks: `KNOWLEDGE/API-FUNDAMENTALS.md`.
