# Addendum v3.1.0 — GitHub Pages & Legal Compliance

> **Natureza deste documento:** registro histórico do que a v3.1.0
> adicionou, mais a operação atual dessas duas frentes. Ele não é
> instrução de instalação (isso é o [`README.md`](../README.md) +
> [`INSTALLATION.md`](INSTALLATION.md)) nem substitui workflows,
> diretórios ou documentos existentes. O addendum foi aditivo: nenhum
> arquivo existente foi substituído pela sua entrada.

## GitHub Pages

Workflow: `.github/workflows/deploy-github-pages.yml`.

- Publica o conteúdo estático de `landing-page/` (camada de apresentação;
  ver [`ARCHITECTURE.md`](ARCHITECTURE.md)).
- Dispara em pushes para `main` quando `landing-page/**` ou o próprio
  workflow muda, e manualmente.
- Usa Actions oficiais `configure-pages`, `upload-pages-artifact` e
  `deploy-pages`.
- Não altera o workflow existente `build-landing-page.yml`, que continua
  responsável pelo artefato da landing. Os dois workflows têm papéis
  distintos: um constrói/valida o artefato, o outro publica no Pages.
  Mudança em `landing-page/` precisa considerar os dois — em especial,
  arquivo novo referenciado pelo HTML precisa entrar no artefato e na
  publicação, senão a página publicada quebra com recurso faltando.

### Ativação manual única

No GitHub: `Settings` → `Pages` → `Build and deployment` → `Source` →
selecione `GitHub Actions`. O workflow não consegue habilitar isso
sozinho; sem essa ativação, ele falha ou não publica.

Após a ativação e uma execução bem-sucedida, a URL esperada para este
repositório é `https://llggj.github.io/engineering-creative-ai/` (o repositório publicado se chama
`engineering-creative-ai`; `planta-azul` é o nome da skill/pasta instalada,
não entra em URL nenhuma — link com `planta-azul` no endereço está quebrado).
A URL só
está disponível depois de ativar o Pages e o workflow terminar com
sucesso; domínio customizado ou restrições de Pages da organização podem
torná-la diferente. Não cite a URL como ativa sem ter verificado a
publicação (contrato em
[`QUALITY-AND-EVIDENCE.md`](QUALITY-AND-EVIDENCE.md)).

### Diagnóstico rápido

| Sintoma | Verificar primeiro |
|---|---|
| Workflow não roda em push | O push tocou `landing-page/**` ou o próprio workflow? Branch é `main`? |
| Workflow roda e falha na publicação | Pages ativado com fonte `GitHub Actions`? Permissões do repositório para Pages? |
| Página abre sem estilo/script/imagem | O arquivo referenciado está dentro de `landing-page/` e incluído no artefato publicado? |
| Conteúdo publicado é antigo | A última execução do workflow terminou com sucesso depois do push? Cache do navegador? |

## Módulo legal

A v3.1.0 adicionou o módulo em `WEB/LEGAL-COMPLIANCE/`, mais especialista,
workflow e prompt em diretórios já existentes. O agrupamento completo e o
papel de cada arquivo (especificação, requisitos, implementação, template,
auditoria, briefing) estão registrados no
[`MODULE-MIGRATION-MAP.md`](MODULE-MIGRATION-MAP.md), seção
"Cookies / LGPD" — este addendum não duplica aquela tabela.

Limites que continuam valendo:

- O conteúdo é educacional e operacional; exige dados reais, análise
  contextual e revisão jurídica. **Não é uma declaração de conformidade**
  e nenhum documento do pacote deve ser citado como tal.
- Dado real ausente (razão social, CNPJ, encarregado, prazos,
  fornecedores) vira `[PREENCHER: campo]` com pendência listada — nunca
  valor inventado.
- Afirmação jurídica apoiada em fonte externa precisa de fonte
  identificada e data no
  [`REFERENCES/REFERENCE-INDEX.md`](../REFERENCES/REFERENCE-INDEX.md)
  (seção "Privacidade, LGPD e menores"); afirmação sem fonte datada deve
  ser tratada como não verificada até a fonte ser registrada.
- Exemplo de implementação e especificação do banner precisam concordar;
  divergência entre eles é defeito a corrigir em um dos lados, nunca
  silêncio dos dois.

## Política de preservação (registro do overlay)

Na entrada deste addendum, o pacote overlay continha apenas arquivos
novos, para extração sobre a raiz do repositório mesclando pastas — sem
substituir diretórios inteiros e sem nenhum arquivo existente incluído
para substituição. Isso é o registro de como a v3.1.0 foi montada, não um
procedimento atual: hoje, atualização de cópia local segue a
[`ADDITIVE-STRUCTURE-POLICY.md`](ADDITIVE-STRUCTURE-POLICY.md) e
[`INSTALLATION.md`](INSTALLATION.md). Artefato de patch/overlay de uma
versão específica não deve permanecer na árvore ativa como caminho de
instalação para usuários novos.
