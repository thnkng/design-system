# Header
Barra fixa no topo em vidro escuro: fundo `header-glass` (carbon a 76%) + `backdrop-filter: blur(16px)`, borda inferior `line`; ao rolar vira `header-glass-scrolled` com `shadow-header` (uma linha de areia a 8%).

- Ordem: logo padrão (`thinkng-logo-on-dark.svg`) → nav (Inter 600 0.9rem, `fg-muted`; hover em `fg`; ativo em `fg` com traço magenta de 2px embaixo) → CTA `.btn-accent.btn-small` (rótulo em 19px).
- Conteúdo no `.container` (máx. 1280px, padding lateral 64px). Abaixo de 760px a nav vira menu mobile.
- `html { scroll-padding-top: 88px }` compensa a altura do header nas âncoras.
