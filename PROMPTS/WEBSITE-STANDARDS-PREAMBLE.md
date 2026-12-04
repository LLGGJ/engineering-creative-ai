# Preâmbulo de padrões para qualquer prompt de site

Cole o bloco abaixo no início de todo prompt enviado a uma IA de desenvolvimento. Substitua os campos `[PREENCHER]` somente com fatos confirmados. Fundamentos em `WEB/WEB-BUILD-STANDARDS.md`.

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
   - Páginas: Política de Privacidade, Política de Cookies e, se aplicável, Termos de
     Uso, com links no rodapé e no banner.
   - NÃO inventar razão social, CNPJ, endereço, encarregado (DPO), e-mail de
     privacidade, prazos ou fornecedores. Use [PREENCHER: campo] e liste as pendências.
   - Se o público puder incluir menores de 18 anos, sinalize e aplique práticas de
     proteção reforçada (ECA Digital) e recomende revisão jurídica.

3. ACESSIBILIDADE (WCAG 2.2 AA): HTML semântico, lang="pt-BR", link "Pular para o
   conteúdo", navegação por teclado, foco visível, contraste 4,5:1, alvos de toque
   de no mínimo 24x24 px, labels em formulários, prefers-reduced-motion respeitado.

4. DESEMPENHO E SEO: LCP até 2,5 s, INP até 200 ms, CLS até 0,1; imagens AVIF/WebP com
   width e height; fontes hospedadas localmente; title, description, canonical, Open
   Graph, sitemap.xml e robots.txt; JSON-LD apenas com dados verificados.

5. SEGURANÇA: HTTPS com HSTS, CSP, X-Content-Type-Options, Referrer-Policy,
   Permissions-Policy; sem segredos no front-end; validação de formulários no
   servidor com limite de taxa.

6. INTEGRIDADE: nenhum depoimento, número, prêmio, cliente ou preço inventado.
   Marque lacunas com placeholders.

7. ENTREGA: informe o que foi implementado, pendências [PREENCHER], verificações
   realmente executadas (Lighthouse, axe, teste de teclado, teste de cookies na aba
   Rede) e o que exige revisão jurídica. Não declare conformidade legal.
```
