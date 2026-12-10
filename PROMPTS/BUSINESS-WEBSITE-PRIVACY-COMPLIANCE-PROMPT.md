# Prompt — implementar privacidade e cookies em site empresarial brasileiro

Componha com `WEBSITE-STANDARDS-PREAMBLE.md` colado no início (ver
`README.md` desta pasta para o esquema de variáveis e de lacuna
`{{PENDENTE: campo}}`).

## Variáveis

| Variável | Obrigatória | Significado | Exemplo (fictício) |
| --- | --- | --- | --- |
| `{{EMPRESA}}` | Sim | Nome confirmado da empresa dona do site | "Padaria Horizonte" (fictício) |
| `{{PROJETO}}` | Sim | Onde está o site: repositório/pasta ou URL pública a inspecionar | "repositório do site institucional" (fictício) |
| `{{PUBLICO}}` | Não | Público do site; declarar se pode incluir menores de 18 anos | "clientes adultos da região" (fictício) |
| `{{INTEGRACOES_CONHECIDAS}}` | Não | Analytics, pixels, embeds e formulários já conhecidos; "desconhecido" se não souber | "formulário de contato; analytics a confirmar" (fictício) |
| `{{DADOS_DO_CONTROLADOR}}` | Não | Razão social, CNPJ, endereço, encarregado e canal de privacidade **somente se confirmados** | "a confirmar pelo cliente" (fictício) |

## Prompt (copiar e preencher)

```text
Você é responsável por implementar a camada técnica de privacidade e
consentimento do site de {{EMPRESA}} ({{PROJETO}}). Público:
{{PUBLICO}}. Integrações conhecidas: {{INTEGRACOES_CONHECIDAS}}. Dados
do controlador confirmados: {{DADOS_DO_CONTROLADOR}}.

Antes de alterar qualquer arquivo, inspecione o projeto e preserve sua
arquitetura, convenções, conteúdo e funcionalidades existentes. Não
exclua nem renomeie arquivos sem autorização expressa.

Objetivo: preparar uma implementação de privacidade clara e acessível,
considerando a LGPD e as orientações aplicáveis da ANPD, sem alegar
conformidade jurídica automática.

Pesquisa e descoberta obrigatórias:
- Identifique formulários, campos, finalidades, integrações, analytics,
  pixels, scripts, embeds, cookies e tecnologias de armazenamento.
- Não invente razão social, CNPJ, endereço, encarregado, fornecedores,
  bases legais, prazos ou práticas.
- Marque cada dado ausente como lacuna no formato
  {{PENDENTE: campo}} (ex.: {{PENDENTE: cnpj_do_controlador}}).
- Faça uma tabela por finalidade: dados, hipótese legal candidata,
  compartilhamento, retenção e controles.
- Verifique fontes oficiais atuais: LGPD no Planalto e materiais da
  ANPD, registrando data e fonte consultada.

Implementação:
- Criar páginas/rotas de Política de Privacidade, Política de Cookies
  e Termos de Uso somente se aplicáveis.
- Implementar banner com ações de aceitar opcionais, rejeitar
  opcionais e configurar.
- Necessários ficam separados; opcionais começam desativados quando
  consentimento for a base aplicável.
- Bloquear tecnicamente scripts opcionais antes da escolha quando
  exigido; não inserir scripts opcionais de terceiros diretamente
  antes da decisão.
- Disponibilizar central permanente para alterar e retirar escolhas.
- Persistir somente o necessário e documentar versão e validade da
  preferência.
- A interface deve ser responsiva, acessível, sem dark patterns e
  compatível com teclado/leitor de tela.

Testes de aceite:
- Nenhuma chamada opcional antes da escolha, quando consentimento for
  exigido.
- Rejeitar mantém categorias opcionais desligadas após reload.
- Preferências individuais são respeitadas.
- Revogação bloqueia carregamentos futuros.
- Política e inventário correspondem ao tráfego real.
- Nenhuma lacuna é apresentada como fato.
- Testes mobile, acessibilidade e rede anexados ao relatório.

Entrega: apresente arquivos criados/modificados, justificativa, testes
executados, evidências, limitações, lacunas {{PENDENTE: ...}}
restantes e itens que precisam de validação jurídica. Não declarar
"100% conforme LGPD". Solicite revisão do controlador e de
profissional jurídico/encarregado quando necessário.
```

## Saída esperada

- Implementação (banner, central de preferências, bloqueio técnico e
  páginas aplicáveis) integrada ao projeto existente.
- Inventário/tabela por finalidade e relatório com evidências dos
  testes de aceite.
- Lista de lacunas `{{PENDENTE: ...}}` e de itens para validação
  jurídica.

## Critério de qualidade

- Nenhuma chamada opcional antes da escolha onde o consentimento é
  exigido, comprovado por evidência de rede — não só declarado.
- Rejeitar/revogar persistem após reload e bloqueiam carregamentos
  futuros.
- Política, inventário e tráfego real conferem entre si.
- Nenhum dado do controlador inventado; lacunas no formato único e
  listadas com quem pode confirmá-las.
- Nenhuma alegação de conformidade jurídica automática.

### Critérios de saída

- **Pronto:** testes de aceite com evidência (rede, reload, revogação),
  inventário conferindo com o tráfego real, lacunas e itens de
  validação jurídica listados.
- **Parcial com lacunas:** camada técnica entregue com dados do
  controlador ainda `{{PENDENTE: ...}}`; páginas não publicadas como
  definitivas enquanto a lacuna for dado obrigatório da política.
- **Parar e escalar:** integração que coleta dado pessoal sem base
  identificável, público com menores sem definição, ou pedido para
  declarar conformidade: escalar ao controlador/jurídico antes de
  publicar.

## Exemplo preenchido (fictício — não copiar para entrega real)

```text
Empresa: Padaria Horizonte (fictício). Projeto: repositório do site
institucional (fictício). Público: clientes adultos da região
(fictício). Integrações conhecidas: formulário de contato; analytics
a confirmar (fictício). Dados do controlador: a confirmar pelo
cliente (fictício).
```

## Anti-padrões

- Banner bonito sem bloqueio técnico: script opcional carregando antes
  da escolha invalida a entrega, mesmo com a interface correta.
- Copiar política de privacidade de outro site trocando o nome:
  inventário e política têm que corresponder ao tráfego real deste
  site.
- Preencher razão social/CNPJ/encarregado com dado "provável" ou do
  exemplo fictício em vez de `{{PENDENTE: ...}}`.
- Botões de aceitar/rejeitar com destaque desigual ou categoria
  opcional pré-marcada (dark pattern), ainda que "converta mais".
