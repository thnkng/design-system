# FormStatus
Retorno de formulário: `<p class="form-status" role="status" data-kind="success|error">`. Com `data-kind`, o texto fica em areia com um ponto magenta à esquerda; sem ele, em `fg-muted`.

- Sucesso e erro usam o mesmo ponto: a frase é que diz o que aconteceu. Seja específico ("Use um e-mail corporativo.").
- `.notice` é um aviso em caixa (borda `line`), para avisos fixos como "precisa de JavaScript".
- Mensagens longas podem ter um `<small>` com o detalhe.
