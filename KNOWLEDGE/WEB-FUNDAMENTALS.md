# Web — fundamentos para diagnosticar e decidir

Conceitos por trás de site rápido e utilizável. O padrão obrigatório de
construção (acessibilidade, LGPD, segurança, evidências) é
`WEB/WEB-BUILD-STANDARDS.md` — esta ficha explica o *porquê* e como
diagnosticar quando algo foge do padrão.

**Quando carregar:** site lento, imagem/fonte pesando, cache servindo versão
velha, dúvida de renderização (servidor × navegador), Core Web Vitals fora
da meta.

## Conceitos que mudam decisão

- **Caminho crítico de renderização** — HTML → CSS → layout → pintura; JS
  síncrono no caminho bloqueia a primeira tela. Quando importa: "página em
  branco por segundos" quase sempre é recurso bloqueante, não "servidor
  lento".
- **Core Web Vitals (metas de campo, percentil 75)** — LCP ≤ 2,5 s (maior
  conteúdo visível), INP ≤ 200 ms (resposta ao toque/clique), CLS ≤ 0,1
  (pulos de layout). Quando importa: priorizar correção — LCP pede imagem/
  fonte/servidor; INP pede menos JS na interação; CLS pede dimensões
  reservadas. Medição de laboratório orienta; quem confirma é dado de campo.
- **Imagem certa para a tela** — servir o tamanho exibido (srcset/sizes),
  formato moderno com fallback, dimensões declaradas para não pular layout.
  Quando importa: foto de 4000 px exibida a 400 px é o desperdício mais
  comum em site de pequeno negócio.
- **Fonte web** — cada peso/família é download e possível troca visual
  (FOUT/CLS). Quando importa: limitar pesos usados, `font-display: swap` e
  subconjunto quando possível; fonte do sistema é opção legítima.
- **Cache** — recurso com nome versionado (hash) pode ter cache longo;
  HTML, cache curto ou revalidação. Quando importa: usuário vendo versão
  velha após deploy, ou todo mundo baixando tudo de novo a cada visita.
- **Renderização: servidor × cliente** — HTML pronto do servidor aparece
  rápido e é indexável; renderizar tudo no navegador atrasa conteúdo e
  depende de JS. Quando importa: página de conteúdo/marketing raramente
  precisa ser app; app interativo raramente precisa ser só HTML.
- **Progressive enhancement** — conteúdo e ação principal funcionam sem JS/
  sem rede perfeita; JS melhora. Quando importa: público em celular fraco e
  rede instável é a regra, não a exceção.

## Erros comuns

- Otimizar pela nota da ferramenta sem olhar qual métrica reprova e para
  quem (celular × desktop mudam o diagnóstico).
- Lazy-load na imagem principal (LCP): atrasa justamente o que mede.
- Biblioteca inteira importada para usar uma função; framework pesado para
  página estática.
- Layout que pula quando banner, fonte ou imagem carrega (CLS) — reservar
  espaço antes.
- Testar só em Wi-Fi e desktop e declarar rápido para público móvel.

## Como verificar

- Lighthouse/PageSpeed (laboratório) + dados de campo quando existirem;
  registrar aparelho, rede simulada e data da medição.
- Aba de rede: peso total, maior recurso, o que bloqueia a primeira pintura.
- Navegação só por teclado e zoom 200% sem perda de conteúdo/ação
  (detalhes e critério em `WEB/WEB-BUILD-STANDARDS.md`).
- Sem JS e com rede lenta simulada: conteúdo principal legível e CTA
  alcançável.

## Referências internas

- Padrão obrigatório e evidências: `WEB/WEB-BUILD-STANDARDS.md`, `WEB/README.md`.
- Cena 3D: `KNOWLEDGE/WEB-3D-PLAYBOOK.md`.
- Ícones: `WEB/ICONS-LUCIDE.md`.
