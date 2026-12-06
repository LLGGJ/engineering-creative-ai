# Changelog

## [Unreleased]

### Added

- `VIDEO/REMOTION-PLAYBOOK.md`: regras, padrões, comandos e erros comuns para vídeo programático com Remotion, baseado na documentação e nas skills oficiais do projeto.
- `VIDEO/MOTION-DESIGN-PRINCIPLES.md`: hierarquia, ritmo, easing, tipografia, margens seguras, som e acessibilidade em vídeo.
- `VIDEO/PLATFORM-EXPORT-PRESETS.md`: presets FFmpeg por plataforma, vídeo para web e verificação com ffprobe.
- `landing-page/privacidade.html` e `landing-page/extras.css`: aviso de privacidade que informa os terceiros carregados (GitHub Pages, Google Fonts, jsDelivr) e complementos de acessibilidade.

### Changed

- Lote 1 de especialistas aprofundado, preservando o conteúdo anterior: `SOFTWARE-ENGINEERING.md` (fluxos de bug e refatoração, revisão de código), `API-INTELLIGENCE.md` (fontes de verdade, autenticação, diagnóstico por status, cliente robusto), `SECURITY-AUDIT.md` (escopo, modelagem de ameaças, checklist, severidade, divulgação responsável) e `QUALITY-ASSURANCE.md` (priorização por risco, desenho de casos, relatório de teste).
- Landing page 100% em português: textos que ainda estavam em inglês foram traduzidos.
- `VIDEO/README.md`, `VIDEO/CODE-ANIMATION.md`, `VIDEO/VIDEO-FROM-ZERO.md`, `SKILL.md` e `CORE/ROUTER.md` roteiam os novos módulos de vídeo.
- Landing page: versão atualizada para 3.1.0 (estava em 3.0.3), link para pular ao conteúdo, foco visível, canonical e metadados Open Graph/Twitter, GSAP com versão fixada, cartões de módulos atualizados (Vídeo e motion, Padrão web e LGPD, núcleo com verificação de terceiros) e link de privacidade no rodapé.
- Validação e testes cobrem os novos módulos e a landing page.

## [3.1.0] - 2026-12-03

### Added

- Módulo `WEB/` com o padrão obrigatório para criar sites (`WEB/WEB-BUILD-STANDARDS.md`): ícones Lucide, banner de cookies e páginas legais conforme LGPD, acessibilidade WCAG 2.2 AA, desempenho, SEO e segurança.
- `WEB/ICONS-LUCIDE.md`: política de ícones (Lucide como padrão, instalação por framework, desempenho, acessibilidade).
- `WEB/LEGAL-COMPLIANCE/COOKIE-BANNER-ANPD-SPEC.md`: especificação do banner alinhada ao guia da ANPD (duas camadas, botões de mesmo destaque, sem pré-marcação, retirada fácil).
- `WEB/LEGAL-COMPLIANCE/ECA-DIGITAL-MINORS.md`: orientações para sites acessíveis a menores de 18 anos (Lei 15.211/2025, em vigor desde 17/03/2026).
- `CORE/SKILL-MCP-AND-PLUGIN-VETTING.md`: verificação de skills, MCPs, plugins e agentes de terceiros, incluindo operações seguras em repositórios.
- `PROMPTS/WEBSITE-STANDARDS-PREAMBLE.md`: bloco pronto para incluir em qualquer prompt de site.
- `EVALUATIONS/WEB-STANDARDS-TEST-CASES.md`: casos de avaliação para os novos comportamentos.
- Landing page cinematográfica independente (Three.js, GSAP, Lenis, ícones Lucide) com fallback para movimento reduzido ou ausência de WebGL; workflow que empacota a landing page como artifact estático.
- README: banner SVG animado, badges, exemplos de pedidos, FAQ e logo da Skill.

### Changed

- `SKILL.md` e `CORE/ROUTER.md` passam a rotear LGPD, cookies, ícones, menores e ecossistema de terceiros, e a exigir o padrão web em todo pedido de site.
- Política de entrega unificada: sites de empresas/clientes externos geram prompt completo (com o preâmbulo de padrões); projetos próprios, demos e protótipos seguem execução direta. Esta mudança incorpora a intenção do overlay `APPLY-3.1.0-PATCH.py`.
- `cookie-consent.js` e `.css`: botões de rejeitar, configurar e aceitar com o mesmo destaque; foco preso no diálogo, fechamento por `Esc` e retorno do foco; validade da escolha (365 dias) e versão da política; evento `cookieconsent:revoked`; método `reset()`; links configuráveis; integração opcional com Google Consent Mode; ícone Lucide `cookie`.
- `CORE/TOOL-AND-CONNECTOR-INTELLIGENCE.md`, `SPECIALISTS/CINEMATIC-WEB-DESIGN.md`, `WORKFLOWS/WEBSITE-PRODUCTION.md`, `CHECKLISTS/WEBSITE-QUALITY.md`, `REFERENCES/REFERENCE-INDEX.md` e `AGENTS.md` atualizados.
- `scripts/validate_package.py` lê a versão de `SKILL.md` (fonte única) e verifica se os caminhos citados nos documentos de entrada existem; testes ampliados.
- Pages: o deploy exige GitHub Pages habilitado em Settings → Pages com fonte "GitHub Actions".

### Nota

- `APPLY-3.1.0-PATCH.py` foi mantido por compatibilidade aditiva, mas está superado: suas verificações de base detectam que `SKILL.md` já não está na versão 3.0.3 e o script aborta sem alterar nada.

## [3.0.3] - 2026-11-15

### Changed

- Reforçadas as proibições críticas da skill para evitar inventar acessos, ferramentas e resultados.
- Adicionado um template de entrega mais operacional e um bloco de regras para tarefas por tipo.
- Ajustado o roteador para explicitar negação informada, autorização e limites do ambiente.
- Validação e documentação melhoradas para manter coerência entre comportamento, risco e evidência.

## [3.0.2] - 2026-11-15

### Changed

- Adicionada regra explícita de decisão do agente: execução direta, pergunta de bloqueio, autorização ou negação informada.
- Reforçado o padrão de resposta para tarefas reais, com contexto, evidência, riscos e limites.
- Expandido o conjunto de comportamentos esperados por tipo de tarefa (imagem, site, documento, vídeo, código e ações externas).
- Casos de avaliação e critérios de aprovação ajustados para priorizar execução real sobre prompt genérico.

## [3.0.1] - 2026-11-15

### Changed

- Regras de execução do agente ajustadas para priorizar a execução direta da tarefa, com prompts somente quando explicitamente solicitados ou bloqueados por ambiente/permissão.
- Casos de avaliação revisados para refletir criação/análise direta de sites, arquivos e imagens.
- Testes de regressão reforçados para impedir que a skill se converta em simples gerador de prompts.

## [3.0.0] - 2026-11-15

### Added

- União aditiva das bases locais 1.x e 2.x.
- Cópias integrais dos dois baselines em `ARCHIVE/PREVIOUS-BASELINES/` para preservar conteúdo anterior.
- Portal estático cinematográfico com efeitos CSS/Canvas e respeito a `prefers-reduced-motion`.
- Política de estrutura aditiva, versionamento, arquitetura, instalação, qualidade e suporte.
- `AGENTS.md`, `CITATION.cff`, templates GitHub e workflow de validação.
- Validador de manifesto com SHA-256 e testes automatizados com `unittest`.
- Roteador central e módulos adicionais de pesquisa, vídeo e atualização segura.

### Changed

- README e SKILL revisados para explicar capacidades reais, limites, instalação e roteamento.
- Manifesto regenerado para refletir todos os arquivos da distribuição.

### Preserved

- Nenhum arquivo dos dois baselines locais foi descartado; conflitos de caminhos estão preservados no arquivo histórico.

## [2.0.0] - 2026-11-14

- Base modular com pipeline audiovisual completo.

## [1.0.0] - 2026-11-14

- Primeira base modular de conhecimento.
