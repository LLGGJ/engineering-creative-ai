# Ícones: Lucide como padrão

Em qualquer site criado ou revisado com esta Skill, **os ícones de interface vêm do Lucide** (https://lucide.dev). Licença do Lucide: ISC (confirme o texto atual em https://lucide.dev/license).

## Regras

1. Use somente Lucide para ícones de interface (menu, setas, contato, recursos, segurança, formulários).
2. Não use emojis como ícones de interface e não misture outra biblioteca (Font Awesome, Material Icons, Heroicons etc.) no mesmo projeto.
3. Se o cliente já tem um sistema de ícones obrigatório, registre a exceção na entrega e mantenha **uma única** biblioteca.
4. Não invente nomes de ícones. Escolha em https://lucide.dev/icons ou valide pelo pacote instalado; um import inexistente deve falhar no build.
5. Nomes podem mudar entre versões principais (renomeações e aliases). Fixe a versão e rode o build após atualizar.
6. Logotipos de marcas (Instagram, WhatsApp, GitHub etc.) não fazem parte do escopo do Lucide. Use os ativos oficiais da marca, respeitando as diretrizes dela, ou uma biblioteca específica de marcas como Simple Icons (https://simpleicons.org).

## Instalação por ambiente

Confirme o comando e a tag vigentes em https://lucide.dev/guide/installation antes de instalar. Não presuma `latest`: a documentação do Lucide mostra pacotes diferentes entre as linhas v0 e v1.

| Ambiente | Pacote (conferir na documentação) |
| --- | --- |
| JavaScript puro / HTML estático | `lucide` |
| React / Next.js | `lucide-react` |
| React Native | `lucide-react-native` |
| Vue | `@lucide/vue` (linha v1) ou `lucide-vue-next` (linha v0) |
| Svelte 5 | `@lucide/svelte` |
| Solid | `@lucide/solid` ou `lucide-solid` |
| Angular | `@lucide/angular` |
| Astro | `@lucide/astro` |
| Preact | `lucide-preact` |
| SVG/sprite/fonte (somente casos específicos) | `lucide-static` |

## Desempenho

- Importe apenas os ícones usados (tree-shaking). Não faça `import * as icons`.
- A documentação do `lucide-static` desaconselha sprites e fontes de ícones em produção, porque carregam o conjunto inteiro. Use apenas em protótipos.
- Em HTML sem bundler, prefira colar o SVG inline dos poucos ícones usados, principalmente os visíveis na primeira dobra, para evitar salto de layout.
- Se usar CDN, fixe a versão exata (a documentação do Lucide recomenda ancorar a versão em vez de `@latest`). Para privacidade e desempenho, prefira hospedar o arquivo no próprio domínio, pois um CDN de terceiros recebe o IP do visitante.
- "Versão exata" significa `x.y.z` na URL: `@latest`, `@1` e `@0` são proibidos porque trocam o arquivo sem mudança no código. Com CDN, some `integrity` (SRI) calculado do arquivo exato e `crossorigin="anonymous"`. Modelo (não copiar sem preencher e verificar — hash não se inventa nem se reaproveita de outra versão; sem verificação possível, hospede o arquivo ou registre a pendência na entrega):

  ```html
  <script src="https://cdn.example.invalid/lucide@[PREENCHER: x.y.z]/dist/umd/lucide.min.js"
          integrity="[PREENCHER: hash SRI verificado desse arquivo]"
          crossorigin="anonymous" defer></script>
  ```

  O caminho do arquivo dentro do pacote muda entre linhas de versão: confirme na documentação da versão fixada, não presuma o caminho acima.

## Exemplos

React:

```jsx
import { Menu, ShieldCheck } from "lucide-react";

<button type="button" aria-label="Abrir menu">
  <Menu aria-hidden="true" size={24} strokeWidth={2} />
</button>
<ShieldCheck aria-hidden="true" size={20} />
```

HTML com SVG inline (ícone `cookie`, verificado no pacote oficial):

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true" focusable="false">
  <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/>
  <path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/>
  <path d="M11 17v.01"/><path d="M7 14v.01"/>
</svg>
```

JavaScript puro com a biblioteca `lucide` (confira a API atual na documentação). A biblioteca precisa estar carregada antes — hospedada no próprio domínio ou via CDN com versão exata e SRI, conforme a seção Desempenho; o trecho abaixo não carrega nada sozinho:

```html
<i data-lucide="mail" aria-hidden="true"></i>
<script>lucide.createIcons();</script>
```

Errado × certo (mesmo botão):

```html
<!-- ERRADO: emoji de envelope como ícone, sem nome acessível -->
<button type="button">[emoji]</button>

<!-- CERTO: Lucide, nome acessível, ícone decorativo oculto do leitor de tela -->
<button type="button" aria-label="Enviar e-mail">
  <i data-lucide="mail" aria-hidden="true"></i>
</button>
```

## Consistência visual

- Defina tamanho e espessura de traço globalmente, com uma escala curta (16, 20, 24 px) e um único `stroke-width` por projeto. O padrão do Lucide é 2.
- Use `currentColor` para que o ícone herde a cor do texto e respeite contraste e modo escuro.
- Alinhe o ícone ao texto (flex com `gap`) e mantenha o mesmo peso visual em toda a página.

## Acessibilidade

- Ícone decorativo: `aria-hidden="true"`.
- Botão ou link só com ícone: nome acessível obrigatório (`aria-label` ou texto visualmente oculto) e foco visível.
- Não use ícone ou cor como único meio de transmitir informação.
- Alvo de toque com pelo menos 24 por 24 px CSS (WCAG 2.2, critério 2.5.8); prefira 44 px em celular.

## Ícones úteis (existem no Lucide; confirme na versão fixada)

`menu`, `x`, `arrow-right`, `chevron-down`, `phone`, `mail`, `map-pin`, `clock`, `calendar`, `check`, `search`, `user`, `star`, `download`, `external-link`, `message-circle`, `settings`, `lock`, `shield-check`, `file-text`, `scale`, `cookie`.

O ícone `cookie` é indexado no Lucide com as tags de consentimento, privacidade e legal, e serve para o botão de preferências do banner.

## Verificação antes de entregar

- [ ] Nenhum emoji ou outra biblioteca de ícones na interface.
- [ ] Todos os ícones importados existem na versão fixada (build passa).
- [ ] Ícones decorativos com `aria-hidden`; botões só com ícone com nome acessível.
- [ ] Somente os ícones usados entram no bundle.
- [ ] Versão do Lucide registrada no `package.json` ou no HTML.
