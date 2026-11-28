# Toast
Aviso temporário no canto da tela: `.toast` em `surface-raised` com `shadow-card`, título em `<strong>`, detalhe em `<p>` e ação opcional em `.link-button`.

- O ponto à esquerda indica o tipo: magenta (padrão), `data-kind="success"` (verde), `"warning"` (âmbar) ou `"info"` (azul). O texto diz o que aconteceu; a cor só reforça.
- Entra com `.is-entering`; some sozinho depois de ~5s, exceto erros.
- Agrupe em `.toast-stack`, fixo no canto inferior direito.
