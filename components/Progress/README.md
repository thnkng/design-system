# Progress
Barra de progresso fina (4px): trilho em `line` (areia a 10%), preenchimento em `accent` (3.8:1 sobre carbon), cantos `radius-pill`.

- Progresso conhecido: defina `--value` no `.progress-bar` (ex.: `style="--value:64%"`). A largura transita em 200ms.
- Sem duração conhecida: `.progress.is-indeterminate` faz um trecho de 40% percorrer o trilho a cada 1.2s.
- Sempre com um rótulo de texto em `fg-muted` por perto dizendo o que está em andamento.
- Acessibilidade: `role="progressbar"` com `aria-valuenow` quando o valor é conhecido. Com `prefers-reduced-motion`, a versão indeterminada fica parada e esmaecida.
