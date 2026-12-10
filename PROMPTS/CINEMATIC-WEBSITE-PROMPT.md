# Template — Prompt para site empresarial 3D cinematográfico (canônico)

Prompt canônico deste tema. `CINEMATIC-WEBSITE.md` é apenas um ponteiro
histórico para cá. Componha com `WEBSITE-STANDARDS-PREAMBLE.md` colado no
início (ver `README.md` desta pasta para o esquema de variáveis e de
lacuna `{{PENDENTE: campo}}`).

## Variáveis

| Variável | Obrigatória | Significado | Exemplo (fictício) |
| --- | --- | --- | --- |
| `{{EMPRESA}}` | Sim | Nome confirmado da empresa | "Padaria Horizonte" (fictício) |
| `{{SEGMENTO}}` | Sim | Ramo de atuação confirmado | "panificação artesanal" (fictício) |
| `{{REGIAO_ATENDIDA}}` | Sim | Área geográfica de atendimento confirmada | "bairro Centro e arredores" (fictício) |
| `{{OBJETIVO_CONVERSAO}}` | Sim | Ação principal esperada do visitante | "pedidos de orçamento pelo formulário" (fictício) |
| `{{SERVICOS_CONFIRMADOS}}` | Sim | Lista de serviços/produtos confirmados pelo cliente | "pães de fermentação natural; encomendas para eventos" (fictício) |
| `{{DIFERENCIAIS_CONFIRMADOS}}` | Não | Fatos comprováveis que diferenciam a empresa | "forno próprio no local" (fictício) |
| `{{CONTATOS_PUBLICOS}}` | Sim | Canais públicos confirmados (telefone, e-mail, endereço, redes) | "telefone e endereço da loja" (fictício; use os reais confirmados) |
| `{{IDENTIDADE_VISUAL}}` | Não | Cores, logo e fontes existentes; se não houver, declarar | "logo existente em SVG; marrom e creme" (fictício) |
| `{{REFERENCIA_ESTETICA}}` | Não | Referência visual opcional aprovada pelo cliente (ver seção própria) | "nenhuma" ou URL aprovada (fictício) |

## Prompt (copiar e preencher)

```text
Você é um diretor de arte digital, UX/UI designer e engenheiro front-end
sênior. Crie um site premium para {{EMPRESA}}, que atua em {{SEGMENTO}}
e atende {{REGIAO_ATENDIDA}}.

Objetivo de conversão: {{OBJETIVO_CONVERSAO}}
Serviços confirmados: {{SERVICOS_CONFIRMADOS}}
Diferenciais confirmados: {{DIFERENCIAIS_CONFIRMADOS}}
Contatos públicos: {{CONTATOS_PUBLICOS}}
Identidade visual existente: {{IDENTIDADE_VISUAL}}

Use somente informações confirmadas. Não invente depoimentos, clientes,
prêmios, estatísticas, preços, certificações ou funcionalidades. Dado
necessário ausente vira lacuna no formato {{PENDENTE: campo}} e entra na
lista de pendências da entrega — nunca um fato inventado.

Direção de arte: desenvolva uma experiência premium, cinematográfica e
original. Use profundidade, iluminação, materiais, composição,
tipografia e movimento com propósito narrativo; especifique direção 3D,
câmera, materiais, iluminação, animações, microinterações e
comportamento responsivo.

Estrutura mínima:
1. Hero memorável com proposta de valor clara e CTA.
2. Apresentação da empresa.
3. Serviços/produtos.
4. Diferenciais comprovados.
5. Processo de atendimento.
6. Prova social somente se houver material verdadeiro.
7. FAQ baseado em informações confirmadas.
8. Contato e CTA final.
9. Rodapé com informações reais.

Interação e tecnologia: escolha tecnologia apropriada. Considere
Three.js/React Three Fiber e GSAP somente quando agregarem valor, sem
adicioná-los por modismo. Todas as interações devem funcionar; não
simule formulários ou integrações.

Qualidade obrigatória: mobile-first e responsivo; acessibilidade,
contraste e navegação por teclado; SEO técnico e metadados;
carregamento otimizado, assets comprimidos e 3D progressivo; fallback
quando WebGL não estiver disponível; respeito a
prefers-reduced-motion; CTA, telefone e links testados; sem lorem ipsum
na entrega final.

Entrega: implemente, execute build e testes disponíveis, corrija erros
e apresente instruções para executar/publicar. Informe honestamente o
que não foi testado ou integrado e liste as lacunas {{PENDENTE: ...}}
restantes.
```

## Referência estética externa (opcional, datada)

- Referência registrada neste template: https://profitize.com.br/build
  — citada como inspiração de qualidade/direção em revisão de
  2026-12-09. A disponibilidade e o conteúdo atuais **não** foram
  verificados nessa revisão; confirme antes de usar e registre a data
  da verificação no relatório da entrega.
- Uso permitido: apenas inspiração de nível de acabamento. Não copie
  marca, textos, layout proprietário ou ativos, e não descreva a página
  sem tê-la analisado de fato.
- Critérios que a referência deve satisfazer para valer o uso (avalie e
  registre): hierarquia visual clara, profundidade/movimento com
  propósito (não decoração), tipografia legível, CTA evidente e
  desempenho aceitável em mobile. Se não satisfizer, descarte-a.
- Fallback: sem referência utilizável (indisponível, inadequada ou não
  aprovada pelo cliente em `{{REFERENCIA_ESTETICA}}`), trabalhe só com
  os critérios acima como lista de qualidade e com a identidade visual
  confirmada do cliente. A ausência de referência nunca bloqueia a
  entrega nem autoriza inventar uma.

## Saída esperada

- Site implementado e build funcional, com instruções de
  execução/publicação.
- Conceito, sitemap e narrativa resumidos no relatório de entrega.
- Lista de lacunas `{{PENDENTE: ...}}` restantes e do que não foi
  testado/integrado.

## Critério de qualidade

- Nenhum fato inventado (depoimento, número, preço, certificação);
  toda lacuna no formato único e listada.
- CTA principal visível e funcional em mobile e desktop; links e
  telefone testados.
- Fallback sem WebGL e `prefers-reduced-motion` verificados, não só
  declarados.
- Build e testes disponíveis executados com resultado real relatado;
  o não executado é declarado como não executado.
- Se uma referência estética foi usada: data de verificação, critérios
  avaliados e o que foi (e não foi) aproveitado constam do relatório.

### Critérios de saída

- **Pronto:** build funcional com instruções, CTA/links/telefone
  testados, fallback sem WebGL e `prefers-reduced-motion` verificados,
  lacunas listadas.
- **Parcial com lacunas:** site entregue sem prova social, preço ou
  contato não confirmados (seções omitidas ou marcadas
  `{{PENDENTE: ...}}`), nunca preenchidas com conteúdo inventado.
- **Parar e escalar:** identidade/contatos/serviços obrigatórios
  ausentes a ponto de a página afirmar algo não confirmado, ou
  referência estética não aprovada sendo tratada como requisito.

## Exemplo preenchido (fictício — não copiar para entrega real)

```text
Empresa: Padaria Horizonte (fictício). Segmento: panificação
artesanal (fictício). Região atendida: bairro Centro e arredores
(fictício). Objetivo de conversão: pedidos de orçamento pelo
formulário (fictício). Serviços confirmados: pães de fermentação
natural; encomendas para eventos (fictício). Diferenciais
confirmados: forno próprio no local (fictício). Contatos públicos:
telefone e endereço da loja (fictício; use os reais confirmados).
Identidade visual: logo existente em SVG; marrom e creme (fictício).
Referência estética: nenhuma (fictício).
```

## Anti-padrões

- Depoimento, número, prêmio ou "clientes atendidos" inventados para
  preencher a estrutura mínima: seção sem material verdadeiro é
  omitida, não fabricada.
- 3D/animação que bloqueia CTA, quebra em mobile ou ignora
  `prefers-reduced-motion`: efeito não compensa conversão perdida.
- Copiar layout/textos/ativos da referência estética em vez de usar só
  o nível de acabamento como inspiração.
- Lorem ipsum, formulário simulado ou link morto na entrega final
  apresentados como prontos.
