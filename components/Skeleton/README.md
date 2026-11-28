# Skeleton
Blocos no lugar do conteúdo enquanto ele carrega: bloco em `surface-raised` (ou `surface`, dentro de um card raised) com um brilho de areia a 6% passando a cada 1.4s.

- `.skeleton` é o bloco base (defina largura e altura); `.skeleton-text` é uma linha de texto (14px); `.skeleton-title` é um título (24px, 60% da largura).
- Monte o esqueleto dentro do próprio componente (ex.: `.contact-card`), com a mesma estrutura do conteúdo final, para a página não pular quando ele chegar.
- Marque o contêiner com `aria-busy="true"` enquanto carrega.
- Com `prefers-reduced-motion`, o brilho para e os blocos ficam estáticos.
