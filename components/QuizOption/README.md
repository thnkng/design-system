# QuizOption
Uma pergunta da autoavaliação do site: contador (`.assess-count`), dimensão (`.assess-chip`), barra de progresso (`.assess-progress`), a pergunta e as opções (`.assess-option`).

- Cada opção é um radio escondido + `<label>` em cartão. A tecla (`.assess-key`, 1–5) ajuda quem usa teclado.
- Marcada: borda magenta, fundo `surface-raised`, tecla em areia com número carbon.
- No hover a opção anda 4px para a direita (desligado com `prefers-reduced-motion`).
- Uma pergunta por vez; o progresso usa `--value` em %.
