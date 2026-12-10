# Preâmbulo de padrões para qualquer prompt de site

Cole o bloco abaixo no início de todo prompt de site enviado a uma IA de
desenvolvimento, uma única vez (composição em `README.md` desta pasta).
Preencha as variáveis somente com fatos confirmados; dado ausente vira
lacuna no formato único `{{PENDENTE: campo}}`. Fundamentos em
`WEB/WEB-BUILD-STANDARDS.md`.

## Variáveis

| Variável | Obrigatória | Significado | Exemplo (fictício) |
| --- | --- | --- | --- |
| `{{IDIOMA_DO_SITE}}` | Sim | Idioma principal do site (valor do atributo `lang`) | "pt-BR" (fictício; confirme o real) |
| `{{PUBLICO_INCLUI_MENORES}}` | Sim | `sim`, `não` ou `a confirmar`: o público pode incluir menores de 18 anos? | "a confirmar" (fictício) |
| `{{PAGINAS_LEGAIS_APLICAVEIS}}` | Não | Quais páginas legais se aplicam além de Privacidade e Cookies | "Termos de Uso" (fictício) |

## Bloco para colar (preencher e colar)

```text
PADRÕES OBRIGATÓRIOS (não negociáveis)

1. ÍCONES: use apenas a biblioteca Lucide (https://lucide.dev), com imports individuais
   (tree-shaking) e versão fixada. Proibido emoji como ícone de interface e proibido
   misturar outra biblioteca de ícones. Ícones decorativos com aria-hidden="true";
   botões só com ícone com aria-label. Logotipos de marcas: use os ativos oficiais.

2. PRIVACIDADE E LGPD:
   - Banner de cookies em duas camadas. Primeira camada com três botões de mesmo
     destaque visual: "Rejeitar opcionais", "Configurar" e "Aceitar opcionais".
   - Nenhuma categoria opcional pré-marcada. Segunda camada com categorias,
     finalidades e como bloquear cookies no navegador.
   - Botão persistente "Preferências de cookies" (ícone Lucide "cookie") em todas as páginas.
   - Analytics, pixels, remarketing, chat, mapas e vídeos de terceiros só carregam
     depois do consentimento. Valide na aba Rede.
   - Páginas: Política de Privacidade, Política de Cookies e, se aplicável,
     {{PAGINAS_LEGAIS_APLICAVEIS}}, com links no rodapé e no banner.
   - NÃO inventar razão social, CNPJ, endereço, encarregado (DPO), e-mail de
     privacidade, prazos ou fornecedores. Marque cada dado ausente como lacuna
     {{PENDENTE: campo}} e liste as pendências na entrega.
   - Público pode incluir menores de 18 anos: {{PUBLICO_INCLUI_MENORES}}. Se "sim" ou
     "a confirmar", sinalize, aplique práticas de proteção reforçada (ECA Digital)
     e recomende revisão jurídica.

3. ACESSIBILIDADE (WCAG 2.2 AA): HTML semântico, lang="{{IDIOMA_DO_SITE}}", link "Pular para o
   conteúdo", navegação por teclado, foco visível, contraste 4,5:1, alvos de toque
   de no mínimo 24x24 px, labels em formulários, prefers-reduced-motion respeitado.

4. DESEMPENHO E SEO: LCP até 2,5 s, INP até 200 ms, CLS até 0,1; imagens AVIF/WebP com
   width e height; fontes hospedadas localmente; title, description, canonical, Open
   Graph, sitemap.xml e robots.txt; JSON-LD apenas com dados verificados.

5. SEGURANÇA: HTTPS com HSTS, CSP, X-Content-Type-Options, Referrer-Policy,
   Permissions-Policy; sem segredos no front-end; validação de formulários no
   servidor com limite de taxa.

6. INTEGRIDADE: nenhum depoimento, número, prêmio, cliente ou preço inventado.
   Marque cada lacuna como {{PENDENTE: campo}}.

7. ENTREGA: informe o que foi implementado, as lacunas {{PENDENTE: ...}} restantes,
   verificações realmente executadas (Lighthouse, axe, teste de teclado, teste de
   cookies na aba Rede) e o que exige revisão jurídica. Não declare conformidade legal.
```

## Saída esperada

Este arquivo não é um prompt completo: a saída é o bloco acima,
preenchido, colado uma única vez no início do prompt de site escolhido
(ex.: `CINEMATIC-WEBSITE-PROMPT.md` ou
`BUSINESS-WEBSITE-PRIVACY-COMPLIANCE-PROMPT.md`). A entrega do trabalho
resultante deve trazer o relatório do item 7 do bloco.

## Critério de qualidade

- Bloco colado uma só vez, sem variáveis `{{...}}` restantes além de
  lacunas deliberadas `{{PENDENTE: ...}}`.
- Cada padrão do bloco ou foi cumprido com evidência da verificação
  correspondente (Lighthouse, axe, teclado, aba Rede) ou consta como
  limitação/pendência declarada — nunca como cumprido sem teste.
- Nenhum dado legal inventado e nenhuma declaração de conformidade
  legal.

### Critérios de saída

- **Pronto:** relatório do item 7 do bloco presente, com cada padrão
  cumprido com evidência ou declarado como limitação/pendência.
- **Parcial com lacunas:** site entregue com lacunas legais
  `{{PENDENTE: ...}}` listadas e revisão jurídica recomendada; nunca
  rotulado como conforme.
- **Parar e escalar:** dado legal obrigatório ausente que impeça
  publicar (ex.: controlador não confirmado) ou público com menores
  sem definição de proteção — escalar antes de publicar, não depois.

## Exemplo preenchido (fictício — não copiar para entrega real)

```text
Idioma do site: pt-BR (fictício; confirme o real). Público pode
incluir menores de 18 anos: a confirmar (fictício). Páginas legais
aplicáveis além de Privacidade e Cookies: Termos de Uso (fictício).
```

Nota de preenchimento: `{{PAGINAS_LEGAIS_APLICAVEIS}}` vazia = apagar
o trecho "e, se aplicável, {{PAGINAS_LEGAIS_APLICAVEIS}}," da frase do
item 2, sem deixar pontuação órfã.

## Anti-padrões

- Colar o preâmbulo duas vezes (ele e a repetição dentro do prompt
  específico) gerando regras duplicadas que podem divergir.
- Preencher `{{PUBLICO_INCLUI_MENORES}}` com `não` por padrão sem
  confirmar com o cliente: o padrão seguro é `a confirmar`.
- Tratar banner de cookies visual como bloqueio técnico: sem evidência
  na aba Rede, o padrão não foi cumprido.
- Declarar "conforme LGPD/WCAG" a partir deste bloco: ele exige
  verificações e revisão, não confere conformidade.
