# Button
Botão/link de ação com raio de 8px, altura mínima de 48px e rótulo Inter 700. Sobre carbon por padrão.

- **`.btn .btn-accent`** — o CTA principal ("Avaliar minha empresa", "Agendar conversa"). Fundo `accent` #FB1A48, rótulo em areia (`fg`) a **19px**: 3.5:1, que passa como texto grande. Um por área visível. Vale no header também: `.btn-small` não reduz o rótulo do botão magenta.
- **`.btn .btn-primary`** — ação forte neutra: fundo areia (`fg`), texto carbon (`bg`), 13:1.
- **`.btn .btn-secondary`** — ação secundária: vidro escuro (`glass-control`, blur 12px), borda `border-control` (areia a 45%, ≥3.3:1), texto areia.
- **`.btn-small`** — modificador para o header: 38px de altura, padding 14px, 0.84rem (exceto no `.btn-accent`).
- **Hover:** nenhuma cor muda, o magenta menos ainda. O botão sobe 2px (`translateY(-2px)`) e ganha `shadow-lift`, uma sombra mais escura que o fundo.
- Em `.light-section`: o primário vira carbon com texto areia e o secundário vira contorno carbon.
- Botão magenta sobre `surface-raised` (2.9:1 de borda) só funciona porque o rótulo é grande e legível; prefira colocá-lo sobre `bg` ou `surface`.
- Ícone opcional à esquerda com gap 10px (o site usa Lucide).
