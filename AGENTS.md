# AGENTS.md — Design System Thinkng

Instruções para agentes de IA (Claude Code, OpenAI Codex, Cursor, Copilot e afins) que trabalham **neste repositório** ou que usam a marca Thinkng em outro projeto.

## Usar a marca em outro projeto

A forma completa e portátil é a skill em [`skills/thinkng-design-system/`](skills/thinkng-design-system/SKILL.md): leia o `SKILL.md` e siga os arquivos que ele aponta. Resumo:

- Carregue `tokens/tokens.css` e depois `components/bundle.css`; use as classes documentadas em `components/<Componente>/README.md` e a marcação de `components/<Componente>/preview.html`.
- 60 carbon (`bg` #26282B) · 30 areia (`fg` #F5F0E8) · 10 magenta (`accent` #FB1A48, sem variações). Texto pequeno nunca em magenta.
- Só Inter; raio 8px; sem gradientes decorativos, branco puro ou preto puro.
- O nome é **Thinkng**, com o "ng" em `accent` quando houver cor (`<span class="ng">ng</span>`). Tagline: **"Consultoria especializada em IA"** (nunca "boutique de engenharia de IA").
- Para textos e posicionamento, o site oficial https://www.thinkng.co/ é a referência; se este repositório divergir dele, o site vale.
- Logos: copie de `assets/logos/`, nunca redesenhe.
- Regras completas: [`docs/brand-book.md`](docs/brand-book.md) e [`docs/nome-e-marca.md`](docs/nome-e-marca.md).

## Trabalhar neste repositório

Fontes (edite estas):

- `tokens/tokens.json` — todos os tokens. Formato: cada família é `{"tokens":[{"name","value","usage"}]}`; `type` tem `fonts`, `families` e `groups`. Aliases de cor como `"{bg}"`.
- `components/bundle.css`, `components/<Componente>/README.md` e `preview.html` (linha 1 é o comentário `@dsCard` com grupo, altura e subtítulo).
- `docs/*.md`, `assets/**`, `skills/thinkng-design-system/SKILL.md` e `agents/openai.yaml`.
- `web/home.css`, `web/playground.js` e `scripts/build.mjs` — a home, o playground e as páginas de logos e brand book.
- `assets/logos/*.svg` — os logos. Depois de mudar um SVG, rode `node scripts/export-logos.mjs` para regenerar `assets/logos/png/` (precisa de Chrome ou Edge).

Ao criar um componente: CSS em `components/bundle.css` (só tokens, nada de cor solta), `README.md` com a diretriz e `preview.html` com a marcação e o `@dsCard`. Se ele tiver variações, adicione uma entrada em `web/playground.js`. Use textos reais do site; nunca invente números, clientes ou depoimentos.

Gerados por `npm run build` (não edite à mão):

- `tokens/tokens.css`
- `skills/thinkng-design-system/assets/` e `skills/thinkng-design-system/references/`
- `site/` (fora do git) — home, galeria, `llms.txt`, `llms-full.txt` e o `.zip` da skill.

Depois de mudar qualquer fonte, rode `npm run build` e confira `site/index.html`. Sem dependências: só Node 22+.

Convenções:

- Textos em português do Brasil, frases curtas, sem hype.
- Toda cor nova precisa de nota de uso e de contraste conferido (4.5:1 para texto; 3:1 para texto grande, ícones e bordas de controle).
- Não crie variações do magenta.
