# Spinner
Indicador de espera curta e sem duração conhecida: anel em `line` (areia a 10%) com um arco em `accent`, girando a cada 0.8s.

- Tamanhos: `.spinner-sm` (16px, dentro de botões e campos), `.spinner` (24px), `.spinner-lg` (40px, área vazia de um card).
- Na seção clara (`.light-section` ou `.on-light`): anel em carbon a 12%, arco continua magenta.
- Para carregar conteúdo com formato previsível (cards, listas), prefira Skeleton. Se o progresso é conhecido, use Progress.
- Acessibilidade: `role="status"` e `aria-label="Carregando"`. Com `prefers-reduced-motion`, gira mais devagar em vez de parar.
