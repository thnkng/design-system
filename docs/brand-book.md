# Brand book

Design system da Thinkng, consultoria especializada em IA. Estrutura, tipografia, medidas e textos de referência vêm do site oficial (thinkng.co, `statics/styles.css`): quando houver diferença, o site vale. A Thinkng é **escura por padrão**: carbon domina, a areia faz o texto e o ritmo, o magenta pontua. A Thinkng vende consultoria, não produto: não há produtos próprios nem cores de produto.

## Posicionamento

- **O que a Thinkng é:** uma consultoria especializada em IA. Avalia a maturidade da empresa em dados e IA e conduz a transição para AI-first.
- **Frase de abertura (hero):** "Ativamos a IA dentro da sua empresa."
- **Frentes de atuação:** Avaliação de maturidade em IA (AI Maturity Assessment), Transformação AI-first, Playbooks de engenharia (Agentic SDLC) e Construção de soluções.
- **Construção:** a consultoria é a entrega principal. Quando faz sentido construir, a Thinkng lidera a arquitetura e a parte técnica com parceiros de execução. Não apresente a Thinkng como fábrica de software.
- **Método:** os cinco níveis do AI Maturity Model do Gartner (Awareness, Active, Operational, Systemic, Transformational). Use os termos de mercado; não invente nomes de frameworks ou papéis.
- **Não invente** números, clientes, depoimentos, logos ou certificações.

## Princípios

- **60 carbon · 30 areia · 10 magenta.** `bg` carbon #26282B (com `surface` #2F3236 e `surface-raised` #383B40) ocupa ~60% da tela: fundo, header, footer, a maioria das seções. A areia #F5F0E8 ocupa ~30%: títulos e texto (`fg`, `fg-muted`) e, no máximo, uma ou duas seções claras por página (`light-section`). O magenta `accent` #FB1A48 fica nos ~10%: CTA, ícones, focus ring, link ativo. Nada de branco puro nem preto puro.
- **Um magenta só.** #FB1A48 é o único magenta da marca e não tem variações: nem mais claro, nem mais escuro, nem rosa, nem no hover.
- **Sênior e enxuto.** Uma família tipográfica (Inter), um raio (`radius-md`, 8px) em quase tudo. Nada de gradientes decorativos.
- **Vidro escuro.** Header e botão secundário usam carbon translúcido + `backdrop-filter: blur`.
- **Ritmo das seções.** `bg` → `surface` → `bg` → (uma `.light-section`, opcional) → `bg`, com o footer em `bg`. Conte as áreas: se a areia passar de um terço da página, ou o magenta virar bloco de fundo, a proporção quebrou.

## Voz e conteúdo

- Português do Brasil, frases curtas e diretas, primeira pessoa do plural, sem jargão vazio: "Ativamos a IA dentro da sua empresa.", "Quatro frentes, da avaliação à construção.", "A IA chegou. O resultado, ainda não."
- Vocabulário de consultoria e de mercado, sem hype: maturidade, diagnóstico, roadmap, casos de uso, governança, AI-first, AI Maturity Assessment, Agentic SDLC, parceiros de execução.
- O nome da marca no texto é "Thinkng". Onde houver cor (logo, títulos, texto corrido, slides, site e documentos), o "ng" vem em `accent` e o "Think" na cor do texto ao redor; em HTML, `<span class="ng">ng</span>`.
- Origem, grafia, pronúncia e tagline do nome: ver [Nome e marca](nome-e-marca.md).
- Títulos com ponto final. Eyebrows em caixa alta, 2–5 palavras. CTAs com verbo: "Avaliar minha empresa", "Agendar conversa", "Liberar downloads".
- Rodapé padrão: "Thinkng · Consultoria especializada em IA", seguido da frase de origem "Think, de pensar o problema. ng, de engineering."

## Cor — regra 60-30-10

| Papel | Token | Valor | Onde |
|---|---|---|---|
| 60% dominante | `bg` | #26282B | fundo da página, header, footer, maioria das seções |
| 60% dominante | `surface` | #2F3236 | seções alternadas |
| 60% dominante | `surface-raised` | #383B40 | cards, painéis e campos |
| 30% secundária | `fg` | #F5F0E8 (areia) | títulos, texto principal, todo texto pequeno |
| 30% secundária | `fg-muted` | #B8B1A6 | parágrafos, nav, legendas |
| 30% secundária | `light-section` · `light-section-alt` | #F5F0E8 · #EBE4D8 | no máximo 1 ou 2 seções claras por página; texto em `ink` (#26282B) e `ink-muted` (#5F5B54) |
| 10% destaque | `accent` | #FB1A48 | botões, ícones, link ativo, focus ring, texto a partir de 24px (ou 19px em negrito) |

### Contraste de cada par texto/fundo

| Texto | Fundo | Contraste | Serve para |
|---|---|---|---|
| `fg` #F5F0E8 | `bg` #26282B | 13.0:1 | todo texto |
| `fg` | `surface` #2F3236 | 11.4:1 | todo texto |
| `fg` | `surface-raised` #383B40 | 9.9:1 | todo texto |
| `fg-muted` #B8B1A6 | `bg` | 6.9:1 | todo texto |
| `fg-muted` | `surface` | 6.1:1 | todo texto |
| `fg-muted` | `surface-raised` | 5.3:1 | todo texto (inclui placeholder) |
| `accent` #FB1A48 | `bg` | 3.8:1 | texto ≥24px ou ≥19px bold, ícones, foco |
| `accent` | `surface` | 3.3:1 | texto ≥24px ou ≥19px bold, ícones, foco |
| `accent` | `surface-raised` | **2.9:1** | só botão magenta (o rótulo é que conta); não use para ícone nem texto |
| `fg` | `accent` (rótulo do `.btn-accent`) | 3.5:1 | texto grande: Inter 700 a 19px ou mais |
| `bg` | `fg` (rótulo do `.btn-primary`) | 13.0:1 | todo texto |
| `ink` #26282B | `light-section` #F5F0E8 | 13.0:1 | todo texto |
| `ink` | `light-section-alt` #EBE4D8 | 11.7:1 | todo texto |
| `ink-muted` #5F5B54 | `light-section` | 6.0:1 | todo texto |
| `ink-muted` | `light-section-alt` | 5.3:1 | todo texto |
| `accent` | `light-section` | 3.5:1 | texto ≥24px ou ≥19px bold, ícones |
| `accent` | `light-section-alt` | 3.1:1 | texto ≥24px ou ≥19px bold, ícones |
| borda `border-control` (areia 45%) | `bg` · `surface` · `surface-raised` | 3.9 · 3.6 · 3.4:1 | borda de botão secundário e de campo |

### Regras do magenta

- **Texto pequeno fica em areia.** Eyebrows, legendas e links pequenos usam `fg`. Quando precisarem de destaque, ganham um traço, um ponto ou um ícone em magenta ao lado (o `.eyebrow` já vem com um traço de 16px).
- **Botão magenta:** rótulo em areia, Inter 700, 19px ou mais. Vale também no header.
- **Hover:** o magenta não muda. O botão sobe 2px e ganha `shadow-lift`.
- **Foco:** anel `accent` de 2px com uma folga em `bg` entre o anel e o elemento, para o magenta sempre encostar no carbon (3.8:1), inclusive dentro de cards.
- Magenta nunca é bloco de fundo de seção.
- Cores de apoio `blue`, `green`, `amber`, `cyan` ficam fora do 60-30-10: só em gráficos e estados, sempre com rótulo de texto (blue, green e cyan ficam abaixo de 3:1 sobre carbon).

## Tipografia

- Inter (300–800). O site serve a fonte self-hosted (`@fontsource/inter@5`, subset latin); aqui ela vem do Google Fonts.
- Pesos intermediários fazem parte da voz: h2 em 550, h3 em 650, itens de lista em 550, eyebrow em 800, botões em 700.
- Escala desktop (a do site): h1 2.2rem, h2 1.75rem, painel 1.3rem, subtítulo do hero 1.02rem, lead 0.95rem, h3 1rem, corpo 15px / 1.6, nav 0.85rem, botão 0.88rem. Títulos com `letter-spacing: 0` e line-height 1.05–1.08; o h1 tem `max-width: 15.5ch` e `text-wrap: balance`.
- Única exceção de tamanho: o rótulo do `.btn-accent` fica em 19px, para o texto sobre magenta contar como texto grande.
- Breakpoints em 1080, 760 e 420px reduzem a escala e colapsam grids.

## Espaço e layout

- `.container`: até 1280px, padding lateral 64px.
- Seções: 72px verticais (`space-section`); compactas 48px. Cabeçalho de seção com 28px abaixo e no máximo 840px de largura.
- Cards: padding 22px, painéis 26px; grids com gap 18px.

## Forma e elevação

- `radius-md` (8px) em botões, cards e painéis. `radius-pill` só na barra de progresso.
- Em fundo escuro, a elevação vem de **bordas sutis** (`line`, areia a 10%) e de **sombras mais escuras que o próprio fundo** (`shadow-card`, `shadow-panel`). Nada de sombra clara ou colorida.
- Foco: `outline: 2px solid accent; outline-offset: 3px`, com a folga preenchida em `bg`.

## Iconografia

- Ícones Lucide (classe `lucide`), traço fino. Ícone de destaque em `accent` sobre `bg` e `surface`; sobre `surface-raised` use `fg`.

## Movimento

- Transições de 200ms; botões sobem 2px no hover; elementos com `animate-on-scroll` entram ao rolar. Há `prefers-reduced-motion` que encurta as animações — respeite sempre.
- Durações: 200ms para resposta a uma ação, 400–600ms para entradas e saídas, 1.2–1.4s para laços de espera.
- Componentes de movimento (grupo **Movimento**): Preloader, Spinner, Progress, Skeleton, ButtonFeedback e Reveal. O movimento sempre comunica um estado (carregando, clicado, concluído, chegou); nada se move só para enfeitar.
- O magenta é a cor do que está em andamento: ponto do preloader, arco do spinner, barra de progresso.

## Logo

Ver [Logos](../assets/logos/README.md). O símbolo é um **balão de fala** com um **T** e um **ponto magenta** dentro ("T."); ao lado, o wordmark **Thinkng** em Inter 700, com "Think" em areia e "ng" em magenta.

- **Padrão:** `thinkng-logo-on-dark.svg` e `thinkng-symbol-on-dark.svg` (balão e "Think" em areia, T em carbon), sobre carbon.
- **Alternativas** para `.light-section` e impressão: `thinkng-logo.svg` e `thinkng-symbol.svg`.
- O logo segue o 60-30-10: fundo carbon (60%), balão e "Think" em areia (30%), ponto e "ng" em magenta (10%).
- O logo usa a mesma grafia do nome no texto: "Thinkng". Nunca "ThinkNG" nem "thinkng" em caixa baixa.
