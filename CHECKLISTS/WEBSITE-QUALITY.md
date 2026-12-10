# Checklist — Site empresarial

**Escopo:** entregar/auditar site empresarial (conteúdo, design, acessibilidade,
privacidade/LGPD, técnica). Padrões: `WEB/WEB-BUILD-STANDARDS.md`. Com login,
dados pessoais ou pagamento, combine com [SECURITY.md](SECURITY.md); ao publicar,
com [RELEASE.md](RELEASE.md). Índice e regras de preenchimento: [README.md](README.md).

## Conteúdo
- [ ] ⛔ Informações da empresa verificadas.
  - Verificar: nome, contatos, endereço, horários, preços e serviços conferem com
    fonte fornecida pela empresa; dado sem fonte = `[PREENCHER]`, não texto final.
  - Evidência: fonte de cada dado publicado (documento, perfil oficial, confirmação do cliente).
  - N/A: nunca para dado publicado; campo que a empresa não tem (ex.: sem endereço
    físico) é omitido e a omissão registrada.
- [ ] ⛔ Nenhum depoimento, número ou prêmio inventado.
  - Verificar: todo depoimento, estatística, prêmio e logo de cliente tem origem
    real identificável; item sem origem = remover ou marcar `[PREENCHER]`.
  - Evidência: lista de depoimentos/números/prêmios → origem de cada um.
  - N/A: site sem nenhum desses elementos — declare.
- [ ] Pendências marcadas como `[PREENCHER]` e listadas na entrega.
  - Verificar: busca por `[PREENCHER]` no site entregue; cada ocorrência está na
    lista de pendências da entrega com o que falta e de quem depende.
  - Evidência: contagem de ocorrências + lista de pendências entregue.
  - N/A: nenhuma pendência — evidência é a busca com 0 ocorrências.
- [ ] Objetivo e CTA claros.
  - Verificar: cada página tem um objetivo e um CTA principal identificável sem
    rolar além da primeira tela (ou justificativa de design registrada); CTAs
    concorrentes de mesmo destaque na mesma página = revisar.
  - Evidência: página → objetivo/CTA principal, conferido em captura ou navegação.
  - N/A: página puramente informativa/legal sem CTA — nomeie quais são.

## Design e experiência
- [ ] Identidade visual coerente.
  - Verificar: cores, tipografia e logo seguem a identidade fornecida/aprovada em
    todas as páginas; página fora do padrão = Falhou até alinhar ou justificar.
  - Evidência: referência da identidade (arquivo/guia/aprovação) + páginas conferidas.
  - N/A: cliente sem identidade definida — registre a direção visual aprovada no lugar.
- [ ] Ícones somente Lucide, sem emoji de interface (`WEB/ICONS-LUCIDE.md`).
  - Verificar: busca/inspeção de ícones e emojis na interface; emoji como ícone ou
    ícone fora do conjunto Lucide = 0 ocorrências.
  - Evidência: método de conferência + contagem de ocorrências.
  - N/A: site sem ícones — declare.
- [ ] Mobile testado.
  - Verificar: páginas principais navegadas em largura móvel real ou emulada
    registrada (ex.: 360–430 px): sem rolagem horizontal, texto legível, alvos de
    toque acionáveis, menu funcional.
  - Evidência: larguras/dispositivos testados + capturas ou registro por página.
  - N/A: nunca para site público; limitação de dispositivo vira limitação declarada.
- [ ] 3D otimizado e com fallback.
  - Verificar: cena 3D carrega sem travar a página, respeita
    `prefers-reduced-motion`/dispositivo fraco com fallback estático ou simplificado,
    e o conteúdo essencial existe sem o 3D.
  - Evidência: comportamento observado com/sem WebGL ou com movimento reduzido +
    peso dos modelos carregados.
  - N/A: site sem 3D — declare.
- [ ] Imagens e modelos comprimidos.
  - Verificar: peso total por página dentro do orçamento do projeto:
    `[PREENCHER: orçamento de peso por página]`; sem orçamento definido, registre
    o peso medido das páginas principais sem declarar Passou por peso.
    Referência de desempenho: Core Web Vitals no percentil 75 — LCP até 2,5 s,
    INP até 200 ms, CLS até 0,1 (`WEB/WEB-BUILD-STANDARDS.md`).
  - Evidência: ferramenta/medição usada + peso e/ou CWV por página principal.
  - N/A: nunca por completo; página sem imagem/modelo registra peso mesmo assim.

## Acessibilidade
- [ ] Navegação por teclado e foco visível.
  - Verificar: percorrer páginas principais só com teclado (Tab/Shift+Tab/Enter/
    Esc): todos os elementos interativos alcançáveis, ordem lógica, foco visível
    em cada parada, nenhum foco preso.
  - Evidência: páginas percorridas + problemas encontrados (ou "nenhum").
  - N/A: nunca para site público.
- [ ] Contraste e legibilidade adequados (WCAG 2.2 AA).
  - Verificar: contraste medido ≥ 4,5:1 para texto e ≥ 3:1 para texto grande e
    componentes de interface (`WEB/WEB-BUILD-STANDARDS.md`); texto sobre imagem/
    vídeo conferido no pior fundo.
  - Evidência: ferramenta de medição + pares texto/fundo medidos e razões obtidas.
  - N/A: nunca para texto publicado.
- [ ] `prefers-reduced-motion` respeitado.
  - Verificar: com a preferência ativada, animações não essenciais param ou são
    reduzidas e nenhum conteúdo depende da animação para ser entendido.
  - Evidência: como foi ativada a preferência + comportamento observado.
  - N/A: site sem animação — declare onde conferiu.
- [ ] Botões só com ícone têm nome acessível.
  - Verificar: cada botão/link só com ícone expõe nome acessível (aria-label ou
    equivalente) que descreve a ação; contagem de botões sem nome = 0.
  - Evidência: lista de botões só com ícone → nome acessível de cada um.
  - N/A: nenhum botão só com ícone — declare.

## Privacidade e LGPD
- [ ] ⛔ Banner de cookies com Rejeitar, Configurar e Aceitar de mesmo destaque.
  - Verificar: os três botões visíveis na primeira camada, mesmo tamanho/destaque
    visual, sem exigir rolagem nem clique prévio para rejeitar.
  - Evidência: captura do banner em desktop e mobile.
  - N/A: site sem cookies/tecnologias de rastreamento além do estritamente
    necessário — evidência é o inventário de cookies/requisições que prova isso.
- [ ] ⛔ Nenhuma categoria opcional pré-marcada.
  - Verificar: ao abrir Configurar, categorias opcionais começam desligadas;
    apenas a categoria estritamente necessária vem ativa e identificada como tal.
  - Evidência: captura da tela de configuração no primeiro acesso.
  - N/A: mesmo critério do banner acima (sem rastreamento opcional), com o
    inventário como evidência.
- [ ] Botão persistente de preferências de cookies.
  - Verificar: depois da escolha, continua acessível (rodapé ou botão fixo) um
    caminho para rever/alterar o consentimento, e alterar a escolha tem efeito
    (categorias desligadas param de carregar).
  - Evidência: onde fica o acesso + teste de alteração de escolha e efeito observado.
  - N/A: mesmo critério do banner acima, com o inventário como evidência.
- [ ] ⛔ Nenhuma requisição opcional na aba Rede antes da escolha.
  - Verificar: em sessão limpa, antes de qualquer escolha no banner, a aba Rede
    mostra 0 requisições de analytics/publicidade/rastreamento opcional.
  - Evidência: registro da aba Rede (domínios requisitados) antes da escolha.
  - N/A: mesmo critério do banner acima — e a evidência é justamente esse registro.
- [ ] Política de privacidade e política de cookies publicadas e linkadas.
  - Verificar: as duas páginas existem, estão linkadas (banner e rodapé) e
    descrevem o que o site realmente coleta (conferir contra o inventário de
    cookies/formulários); divergência política × prática = Falhou.
  - Evidência: URLs das políticas + conferência contra o inventário.
  - N/A: nunca para site que coleta qualquer dado; site sem coleta registra a
    página/aviso equivalente ou a decisão do cliente.
- [ ] Possível público infantil avaliado (`WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md`).
  - Verificar: foi avaliado se o site pode atrair/ser usado por crianças ou
    adolescentes e, se sim, os requisitos aplicáveis foram aplicados ou listados
    como pendência do cliente.
  - Evidência: conclusão da avaliação e base (público, conteúdo, canais).
  - N/A: nunca sem avaliar; conclusão "sem público infantil provável" também é
    registrada com a base.
- [ ] Revisão jurídica recomendada ao cliente.
  - Verificar: a entrega recomenda por escrito revisão jurídica das políticas e
    do consentimento, sem declarar conformidade legal garantida.
  - Evidência: trecho da entrega com a recomendação.
  - N/A: cliente já tem revisão jurídica feita — registre quem revisou e quando,
    se informado.

## Técnica
- [ ] SEO básico e metadados.
  - Verificar: cada página pública tem título e descrição próprios, um único H1,
    e metadados de compartilhamento (OG) quando aplicável; título duplicado entre
    páginas principais = corrigir ou justificar.
  - Evidência: página → título/descrição conferidos.
  - N/A: página privada/sem indexação intencional — nomeie quais e o mecanismo
    usado (noindex/robots), conferido.
- [ ] ⛔ Cabeçalhos de segurança e sem segredos no front-end.
  - Verificar: cabeçalhos de segurança presentes na resposta de produção (ou
    limitação da hospedagem registrada); busca por chaves/tokens no código
    entregue ao navegador com 0 ocorrências de segredo real.
  - Evidência: cabeçalhos observados + método/contagem da busca de segredos.
  - N/A: cabeçalhos são N/A só em entrega sem hospedagem definida — registre que
    cabem a quem hospedar; segredos no front-end nunca são N/A.
- [ ] Formulários e links realmente funcionam.
  - Verificar: cada formulário enviado em teste chega ao destino combinado (ou o
    destino ainda é `[PREENCHER]` listado); links internos/externos das páginas
    principais sem destino quebrado (contagem de quebrados = 0).
  - Evidência: formulário → teste feito e destino confirmado; método e contagem
    da conferência de links.
  - N/A: site sem formulários — declare; links nunca são N/A em site publicado.
- [ ] Build e testes executados e registrados.
  - Verificar: build final gerado do código entregue e testes/verificações
    relevantes executados sobre ele; falhas = 0 ou registradas como conhecidas.
  - Evidência: comandos + código de saída + contagem passou/falhou.
  - N/A: site estático sem build — registre as verificações substitutas
    (links, renderização, console sem erros nas páginas principais).

## Fechamento

Registre páginas conferidas, contagem Passou/Falhou/N/A/Pendente por seção,
pendências `[PREENCHER]` e limitações declaradas ao cliente.
