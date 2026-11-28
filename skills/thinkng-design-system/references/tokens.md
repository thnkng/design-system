# Tokens — Thinkng

Gerado de `tokens.json`. Em CSS, cada token vira `var(--nome)`.

## Cor

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#26282b` | Carbon — o 60% da marca: fundo da página, do header, do footer e da maioria das seções. Areia (fg) sobre ele: 13.0:1. |
| `surface` | `#2f3236` | Carbon um tom acima: seções alternadas. fg 11.4:1, fg-muted 6.1:1. |
| `surface-raised` | `#383b40` | Cards, painéis e campos de formulário. fg 9.9:1, fg-muted 5.3:1. Magenta aqui só em botão (rótulo ≥19px bold): accent sobre surface-raised dá 2.86:1, abaixo de 3:1 para ícone ou texto. |
| `fg` | `#f5f0e8` | Areia — o 30% da marca: títulos e texto principal, eyebrows e todo texto pequeno; fundo do .btn-primary. 13.0:1 sobre bg. |
| `fg-muted` | `#b8b1a6` | Areia apagada: parágrafos, nav, legendas, placeholder. 6.9:1 sobre bg, 6.1:1 sobre surface, 5.3:1 sobre surface-raised. |
| `light-section` | `#f5f0e8` | Fundo de seção clara (parte dos 30% de areia): no máximo 1 ou 2 por página, para dar ritmo. Texto em ink (13.0:1). |
| `light-section-alt` | `#ebe4d8` | Variação da seção clara. ink 11.7:1, ink-muted 5.3:1. |
| `ink` | `{bg}` | Texto principal dentro de .light-section (= carbon). |
| `ink-muted` | `#5f5b54` | Parágrafos dentro de .light-section. 6.0:1 sobre light-section, 5.3:1 sobre light-section-alt. |
| `accent` | `#fb1a48` | Magenta da marca, o 10%, sem variações (nem para hover). Botões (rótulo Inter 700 ≥19px), ícones, focus ring, traço do link ativo, texto ≥24px ou ≥19px bold. 3.76:1 sobre bg, 3.28:1 sobre surface, 2.86:1 sobre surface-raised, 3.46:1 sobre light-section. Nunca texto pequeno, nunca fundo de seção. |
| `logo-ink` | `{accent}` | Ponto dentro do balão e "ng" do wordmark (= accent). |
| `line` | `rgba(245, 240, 232, 0.10)` | Bordas e divisórias sutis (areia a 10%): cards, painéis, header, footer, small-note. No lugar das sombras longas. |
| `border-control` | `rgba(245, 240, 232, 0.45)` | Borda de controles: .btn-secondary e campos. ≥3.35:1 sobre bg, surface e surface-raised. |
| `header-glass` | `rgba(38, 40, 43, 0.76)` | Fundo do header fixo (carbon translúcido) com backdrop-filter blur(16px). |
| `header-glass-scrolled` | `rgba(38, 40, 43, 0.92)` | Fundo do header.scrolled. |
| `glass-control` | `rgba(56, 59, 64, 0.55)` | Fundo do .btn-secondary: vidro escuro translúcido (surface-raised a 55%) com blur 12px. |
| `blue` | `#0b5fff` | Cor de apoio, fora do 60-30-10: só gráficos e estados, sempre com rótulo de texto. Sobre bg dá 2.88:1. |
| `green` | `#147d64` | Cor de apoio, fora do 60-30-10: só gráficos e estados, sempre com rótulo de texto. Sobre bg dá 2.92:1. |
| `amber` | `#d97706` | Cor de apoio, fora do 60-30-10: só gráficos e estados. Sobre bg dá 4.64:1. |
| `cyan` | `#087f8c` | Cor de apoio, fora do 60-30-10: só gráficos e estados, sempre com rótulo de texto. Sobre bg dá 3.11:1. |

## Tipografia

Famílias: `sans` = "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

| Estilo | Grupo | Tamanho | Peso | Altura de linha | Uso |
|---|---|---|---|---|---|
| `h2` | Display | 1.75rem | 550 | 1.05 | Títulos de seção (--text-h2). Desktop; reduz nos breakpoints 1080/760/420px. |
| `h1` | Display | 2.2rem | 600 | 1.08 | Título do hero (--text-h1), max-width 15.5ch, text-wrap: balance. |
| `contact-title` | Display | 1.75rem | 550 | 1.05 | Título da seção de contato (no site é um h2, mesmo tamanho de --text-h2). |
| `panel-title` | Display | 1.3rem | 550 | 1.05 | Título do signal-panel (--text-panel-title). |
| `logo-word` | Display | 1.7rem | 700 | 1 | Referência do wordmark "Thinkng": Inter 700, tracking -2.5%, "Think" em fg (areia) e "ng" em accent sobre carbon. Na interface use o SVG (assets/Logos), não texto vivo. |
| `hero-subtitle` | Text | 1.02rem | 400 | 1.45 | Subtítulo do hero, cor fg-muted, max-width 700px. |
| `section-lead` | Text | 0.95rem | 400 | 1.6 | Parágrafo de abertura de seção (.section-heading p, .lead), max-width 760px, cor fg-muted. |
| `h3` | Text | 1rem | 650 | 1.3 | Títulos de card e de fase (--text-h3). |
| `body` | Text | 15px | 400 | 1.6 | Texto corrido (--text-body). p usa a cor fg-muted. Cards e listas usam 0.9rem. |
| `small-note` | Text | 0.95rem | 400 | 1.6 | Nota de rodapé de card (.small-note), com borda superior. |
| `copyright` | Text | 0.88rem | 400 | 1.6 | Linha de copyright do footer. |
| `button` | UI | 0.88rem | 700 | 1 | Rótulo de .btn. Exceção: .btn-accent usa 19px (ver Button), para o rótulo sobre magenta contar como texto grande. |
| `button-small` | UI | 0.84rem | 700 | 1 | Rótulo de .btn-small (header). Não vale para .btn-accent, que fica em 19px. |
| `nav` | UI | 0.85rem | 600 | 1.6 | Links da navegação, cor fg-muted; ativo em fg com traço magenta embaixo. |
| `eyebrow` | UI | 0.76rem | 800 | 1.6 | Rótulo acima de títulos (.eyebrow, .panel-kicker), uppercase, cor fg (areia) com um traço magenta de 16px à esquerda. |

## Spacing

| Token | Valor | Uso |
|---|---|---|
| `space-btn-gap` | `10px` | Gap entre ícone e rótulo no .btn. |
| `space-12` | `12px` | Gap de check-list e de grids compactos (product-layer, a trilha de etapas da consultoria). |
| `space-btn-x-sm` | `14px` | Padding horizontal do .btn-small. |
| `space-18` | `18px` | Gap padrão de grids de cards (process-grid) e do contact-card. |
| `space-btn-x` | `22px` | Padding horizontal do .btn. |
| `space-card` | `22px` | Padding de cards (info-card, process-card); 18px no mobile. |
| `space-panel` | `26px` | Padding do signal-panel. |
| `space-heading` | `28px` | Margem abaixo do .section-heading. |
| `space-footer` | `56px` | Padding superior do footer (inferior 36px). |
| `space-container` | `64px` | Padding lateral do .container no desktop. |
| `space-section-compact` | `48px` | Padding vertical de .compact-section (36px no mobile). |
| `space-section` | `72px` | Padding vertical de .section-spacing (52px no mobile). |

## Radius

| Token | Valor | Uso |
|---|---|---|
| `radius-none` | `0px` | Seções e header: cantos retos. |
| `radius-xs` | `4px` | Detalhes mínimos: linhas de skeleton. |
| `radius-sm` | `6px` | Controles pequenos (chips, toggles). |
| `radius-md` | `8px` | O raio da marca: botões, cards, painéis. Quase tudo usa 8px. |
| `radius-pill` | `999px` | Pílulas: barra de progresso. |

## Shadow

| Token | Valor | Uso |
|---|---|---|
| `shadow-soft` | `0 18px 40px rgba(17, 18, 20, 0.45)` | Elevação padrão em fundo escuro: sombra mais escura que o bg, sempre junto com borda line. |
| `shadow-header` | `0 1px 0 rgba(245, 240, 232, 0.08)` | Header ao rolar: só uma linha de areia a 8%. |
| `shadow-card` | `0 16px 36px rgba(17, 18, 20, 0.40)` | Contact-card e cards elevados, com borda line. |
| `shadow-panel` | `0 24px 56px rgba(17, 18, 20, 0.50)` | Signal-panel do hero, com borda line. |
| `shadow-lift` | `0 12px 24px rgba(17, 18, 20, 0.55)` | Hover de botões: o botão sobe 2px e ganha esta sombra. O magenta não muda de cor. |

## Size

| Token | Valor | Uso |
|---|---|---|
| `container-max` | `1280px` | Largura máxima do .container. |
| `btn-height` | `48px` | min-height do .btn. |
| `btn-height-sm` | `38px` | min-height do .btn-small. |
| `logo-height` | `40px` | Altura do logo completo (SVG) no header e no footer. Mínimo 24px. |
| `logo-symbol-min` | `16px` | Tamanho mínimo do símbolo (balão) sozinho. |
