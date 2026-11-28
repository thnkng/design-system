# Preloader
Tela de carregamento da página: o balão do logo (versão on-dark) no centro, com o ponto magenta pulsando, e uma barra de progresso fina embaixo.

- Estrutura: `.preloader` (cobre a tela, fundo `bg` carbon) → `.preloader-mark` (SVG do símbolo com `.preloader-bubble` em areia, `.preloader-t` em carbon, `.preloader-dot` em magenta) → `.progress.is-indeterminate`.
- Só o ponto se move (1.2s, vai e volta). O balão e o T ficam parados: o logo nunca gira, pisca nem se deforma.
- Sobre areia (raro: só se a página abrir numa seção clara): `.preloader.on-light`.
- Quando a página estiver pronta, adicione `.is-done`: o preloader some em 400ms. O consumidor fornece esse gatilho (por exemplo, no evento `load`).
- Use só no carregamento inicial ou em trocas de página que passem de ~1s. Para esperas dentro da página, use Spinner, Skeleton ou Progress.
- Acessibilidade: `role="status"` e `aria-label="Carregando"`. Com `prefers-reduced-motion`, o ponto para de pulsar.
