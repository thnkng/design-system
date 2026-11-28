# Reveal
Entrada de conteúdo ao rolar a página: o elemento sobe 16px e aparece em 500ms. É o `animate-on-scroll` do site, com nome e regras definidos.

- Marque o elemento com `.reveal`. Quando ele entrar na tela, adicione `.is-visible` (o consumidor faz isso com `IntersectionObserver`).
- Cascata: em grupos (cards, listas), defina `--i` em cada item (0, 1, 2…). Cada passo atrasa 80ms. Limite a cascata a ~6 itens.
- Sem `.is-visible` o elemento fica como está, visível. Assim o conteúdo não some se o JavaScript falhar.
- Anime uma vez só: não repita a entrada quando o usuário rola de volta.
- Não use em texto do primeiro bloco da página (hero) nem em elementos de navegação.
- Com `prefers-reduced-motion`, o conteúdo aparece direto, sem movimento.
