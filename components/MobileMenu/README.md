# MobileMenu
Abaixo de 760px a navegação do header vira menu: botão `.mobile-menu-toggle` (44px, ícone de menu) e a lista `.mobile-nav` em `surface-raised`, um link por linha.

- O botão controla a lista com `aria-controls` e `aria-expanded`; troque o ícone para "fechar" quando aberto.
- Link ativo em areia com fundo areia a 5%; demais em `fg-muted`.
- O header no mobile usa sempre `header-glass-scrolled` (mais opaco).
