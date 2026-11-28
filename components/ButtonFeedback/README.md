# ButtonFeedback
Efeitos de clique e de estado para o Button existente. São classes opcionais somadas a `.btn`; o botão padrão não muda.

- **`.btn-press`** — ao clicar, o botão afunda (escala 0.97, 80ms). Vale para qualquer variante.
- **`.btn-ripple`** — ao clicar, um clarão se espalha do centro e volta à cor do botão em 600ms. Só no `.btn-primary` (o clarão é `fg-muted`). Não use no `.btn-accent`: o magenta não ganha versão mais clara nem mais escura. Nem no `.btn-secondary` (o vidro não comporta o efeito).
- **`.is-loading`** — depois do clique, enquanto a ação roda: o rótulo some, um spinner de 18px em areia entra no lugar (no primário, em carbon) e o botão não aceita novos cliques. Mantenha a largura do botão. Marque `aria-busy="true"`.
- **`.is-done`** — confirmação: um check (`.btn-check`, SVG fornecido pelo consumidor) se desenha em 400ms ao lado do novo rótulo ("Enviado"). Volte ao estado normal depois de ~1.5s ou troque de tela.
- A troca entre os estados é feita pelo consumidor, em JavaScript. A prévia tem um exemplo no primeiro botão.
- Use `.is-loading` em toda ação que demore mais de ~300ms (envio de formulário, pagamento). `.btn-press` e `.btn-ripple` são para os CTAs; em links de navegação, o hover já basta.
- Com `prefers-reduced-motion`, o botão não afunda nem sobe e o check aparece pronto.
