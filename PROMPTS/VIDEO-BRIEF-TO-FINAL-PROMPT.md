# Prompt mestre — produzir vídeo do zero

Ver `README.md` desta pasta para o esquema de variáveis e de lacuna
`{{PENDENTE: campo}}`.

## Variáveis

| Variável | Obrigatória | Significado | Exemplo (fictício) |
| --- | --- | --- | --- |
| `{{TEMA}}` | Sim | Assunto/produto do vídeo | "lançamento de um cardápio novo" (fictício) |
| `{{PUBLICO}}` | Sim | Quem vai assistir e onde | "clientes do bairro, no Instagram" (fictício) |
| `{{OBJETIVO}}` | Sim | Ação ou efeito esperado (CTA) | "pedir pelo link da bio" (fictício) |
| `{{DURACAO}}` | Sim | Duração alvo | "30 segundos" (fictício) |
| `{{FORMATO}}` | Sim | Proporção/resolução de entrega | "9:16 vertical" (fictício) |
| `{{ESTILO}}` | Não | Direção visual/sonora desejada | "rápido, cores quentes, narração animada" (fictício) |
| `{{MATERIAIS_DISPONIVEIS}}` | Não | Fotos, vídeos, logo, textos e licenças já em mãos | "logo em PNG; fotos dos pratos" (fictício) |
| `{{RESTRICOES}}` | Não | Orçamento, prazo, proibições (voz clonada, material de terceiros etc.) | "sem custo pago; entrega em 2 dias" (fictício) |

## Prompt (copiar e preencher)

```text
Atue como diretor criativo, roteirista, diretor de fotografia, editor
e engenheiro de pós-produção. Crie um plano executável e produza um
vídeo sobre {{TEMA}}, para {{PUBLICO}}, com objetivo {{OBJETIVO}},
duração {{DURACAO}}, formato {{FORMATO}} e estilo {{ESTILO}}.
Materiais disponíveis: {{MATERIAIS_DISPONIVEIS}}. Restrições:
{{RESTRICOES}}.

Antes de produzir:
1. Defina conceito, logline e CTA.
2. Escreva roteiro completo com narração e textos na tela.
3. Crie storyboard plano a plano com duração, enquadramento, ação,
   câmera, luz e transição.
4. Liste assets, áudio, fontes e licenças; material sem licença
   confirmada vira lacuna {{PENDENTE: licenca_do_material}} e não
   entra na versão final.
5. Escolha pipeline adequado: geração IA, Remotion/Canvas/Three.js,
   Blender ou edição híbrida.
6. Verifique ferramentas instaladas e serviços conectados; não invente
   disponibilidade.
7. Produza primeiro um preview e peça aprovação antes de ações pagas
   ou irreversíveis.
8. Monte, mixe, legende, exporte e faça QA.
9. Entregue arquivos, projeto-fonte, instruções e relatório de
   limitações.

Não use material protegido sem autorização. Não clone voz/rosto sem
consentimento. Nunca declare render ou revisão concluídos sem
evidência. Fato não confirmado (preço, prazo, promessa) vira lacuna
{{PENDENTE: campo}}, nunca texto inventado na tela ou na narração.
```

## Saída esperada

- Preview para aprovação antes de custo/irreversível; depois, arquivo
  final no `{{FORMATO}}` e `{{DURACAO}}` pedidos, projeto-fonte,
  roteiro/storyboard e relatório de limitações e licenças.

## Critério de qualidade

- Duração e formato entregues conferem com o pedido; legendas
  presentes e legíveis no formato final.
- Nenhum material sem licença/consentimento na versão final; lacunas
  `{{PENDENTE: ...}}` listadas.
- QA executado e relatado com evidência (arquivo gerado, duração,
  resolução); render não concluído é declarado como tal.
- CTA e fatos exibidos conferem com o brief confirmado.

### Critérios de saída

- **Pronto:** arquivo final na duração/formato pedidos, legendas
  legíveis, QA com evidência (duração/resolução do arquivo gerado),
  licenças e lacunas listadas.
- **Parcial com lacunas:** preview entregue para aprovação, ou final
  sem algum material cuja licença segue `{{PENDENTE: ...}}` — o
  material não entra "provisoriamente" na versão final.
- **Parar e escalar:** custo pago, voz/rosto de terceiro sem
  consentimento ou fato (preço/prazo/promessa) não confirmado no
  roteiro: parar antes de produzir/publicar essa parte.

## Exemplo preenchido (fictício — não copiar para entrega real)

```text
Tema: lançamento de um cardápio novo (fictício). Público: clientes do
bairro, no Instagram (fictício). Objetivo: pedir pelo link da bio
(fictício). Duração: 30 segundos (fictício). Formato: 9:16 vertical
(fictício). Estilo: rápido, cores quentes, narração animada
(fictício). Materiais: logo em PNG; fotos dos pratos (fictício).
Restrições: sem custo pago; entrega em 2 dias (fictício).
```

## Anti-padrões

- Duração sem unidade ou formato sem proporção ("vídeo curto, pra
  rede social"): impossível julgar a entrega; corrija antes de enviar.
- Slideshow de imagens estáticas vendido como animação: movimento,
  transições e ritmo fazem parte do critério, não são enfeite.
- Preço, prazo ou promessa inventados na narração/texto na tela para
  "fechar o roteiro": fato ausente é `{{PENDENTE: ...}}`, não copy.
- Declarar render/QA concluídos sem arquivo e medição que provem.
