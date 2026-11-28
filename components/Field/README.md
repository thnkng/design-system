# Field
Campo de formulário sobre carbon: `.input`, `.textarea` e `.select` em `surface-raised`, texto em areia (`fg`, 9.9:1), placeholder em `fg-muted` (5.3:1), borda `border-control` (areia a 45%, 3.4:1 sobre o próprio campo), raio `radius-md`, altura mínima 48px.

- Estrutura: `label.field` → `.field-label` (areia, Inter 600 0.9rem) → controle → `.field-hint` (`fg-muted`, 0.84rem) ou `.field-error`.
- **Foco:** borda e anel em `accent` (2px, folga de 3px em `bg`), para o magenta encostar no carbon (3.8:1). O consumidor não precisa fazer nada além de não remover o outline.
- **Erro:** `.field.is-invalid` deixa a borda magenta; a mensagem `.field-error` fica em areia com um ponto magenta antes (texto pequeno não vai em magenta). Ligue a mensagem ao campo com `aria-describedby` e marque `aria-invalid="true"`.
- Campos ficam sobre `bg` ou `surface`. Dentro de um card `surface-raised`, use o mesmo campo: a borda de 45% ainda separa, e o anel de foco mantém a folga em carbon.
- O botão de envio é um `.btn-accent` (rótulo em 19px).
