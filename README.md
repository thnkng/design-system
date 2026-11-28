# Design System Thinkng

Tokens, componentes, logos e regras de marca da Thinkng.

Tokens, componentes, logos e regras de marca da Thinkng, consultoria especializada em IA. Feito para pessoas e para IA: o mesmo conteúdo sai como CSS, como site e como skill para Claude, ChatGPT/Codex e qualquer IA que leia arquivos.

**Home:** https://www.thinkng.co/design-system/ · **Playground:** [/playground.html](https://www.thinkng.co/design-system/playground.html) · **Logos:** [/logos.html](https://www.thinkng.co/design-system/logos.html) · **Brand book:** [docs/brand-book.md](docs/brand-book.md)

- **51 componentes**, com diretriz e marcação. Os do site (frentes, níveis de maturidade, FAQ, materiais, autoavaliação…) foram portados de `thinkng.co`; os demais (badge, abas, tabela, modal, toast…) seguem as mesmas regras.
- **Playground** com 35 componentes configuráveis: variante, tamanho, estado, textos e fundo, com o HTML pronto para copiar.
- **Biblioteca de logos**: logo, símbolo, wordmark, versões vazadas e ícone de app, para fundo escuro/preto e claro/branco, em SVG e PNG de 16 a 1024px, favicon e avatares. Kit completo em [`assets/logos/`](assets/logos/README.md).

## Em uma linha

Escuro por padrão: **60% carbon** (`bg` #26282B) · **30% areia** (`fg` #F5F0E8) · **10% magenta** (`accent` #FB1A48, sem variações). Só Inter. Raio 8px. O nome é **Thinkng**, com o "ng" em magenta. Tagline: **Consultoria especializada em IA**. Para textos, o site oficial [thinkng.co](https://www.thinkng.co/) é a referência.

## Usar no código

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="components/bundle.css">

<a class="btn btn-accent" href="#contato">Agendar conversa</a>
```

O `bundle.css` importa a Inter do Google Fonts. A marcação de cada componente está em `components/<Componente>/preview.html` e as diretrizes no `README.md` da mesma pasta.

## Usar com IA

A skill [`skills/thinkng-design-system/`](skills/thinkng-design-system/SKILL.md) é autocontida: regras, tokens, CSS, logos e a marcação de todos os componentes.

| Ferramenta | Como |
|---|---|
| **Claude Code** | `/plugin marketplace add thnkng/design-system` e depois `/plugin install thinkng-design-system@thinkng` |
| **Claude.ai / Claude Desktop** | Baixe o [.zip da skill](https://www.thinkng.co/design-system/downloads/thinkng-design-system.zip) e envie em Configurações → Capabilities → Skills. Em Projetos, anexe o [`llms-full.txt`](https://www.thinkng.co/design-system/llms-full.txt). |
| **OpenAI Codex** | Descompacte o .zip em `~/.codex/skills/`. Neste repositório, o [`AGENTS.md`](AGENTS.md) já orienta o agente. |
| **ChatGPT** | Anexe o [`llms-full.txt`](https://www.thinkng.co/design-system/llms-full.txt) a um Projeto ou GPT. |
| **Qualquer IA** | Aponte para [`llms.txt`](https://www.thinkng.co/design-system/llms.txt) (índice) ou `llms-full.txt` (tudo em um arquivo). |

## Estrutura

| Caminho | O que é |
|---|---|
| `tokens/tokens.json` | Fonte única dos tokens: cor, tipografia, espaço, raio, sombra, tamanho |
| `tokens/tokens.css` | Tokens como variáveis CSS (**gerado**) |
| `components/bundle.css` | Classes dos componentes |
| `components/<Componente>/` | `README.md` (diretrizes) e `preview.html` (marcação) |
| `assets/logos/` | Logos oficiais em SVG e, em `png/`, em vários tamanhos; `assets/legado/` só como referência |
| `scripts/export-logos.mjs` | Exporta os SVGs para PNG e gera o `favicon.ico` (usa o Chrome/Edge instalado) |
| `web/playground.js` | Componentes configuráveis do playground |
| `docs/brand-book.md`, `docs/nome-e-marca.md` | Regras completas da marca e do nome |
| `skills/thinkng-design-system/` | Skill para Claude e OpenAI. `SKILL.md` e `agents/` são fonte; `assets/` e `references/` são **gerados** |
| `.claude-plugin/` | Manifesto do plugin e marketplace do Claude Code |
| `AGENTS.md`, `CLAUDE.md` | Instruções para agentes que trabalham neste repositório |
| `web/home.css`, `scripts/build.mjs` | Fonte da home publicada |

## Desenvolvimento

Requer Node 22+; não há dependências.

```sh
npm run build
```

Isso regenera `tokens/tokens.css`, a skill e a pasta `site/` (home, brand book, galeria, `llms.txt`, `llms-full.txt` e o `.zip`). Para ver localmente, sirva `site/` com qualquer servidor estático, por exemplo `npx serve site`.

Edite sempre as fontes (`tokens.json`, `components/`, `docs/`, `SKILL.md`), rode o build e faça commit também dos arquivos gerados: o plugin do Claude Code instala direto do repositório.

A cada push na `main`, o GitHub Actions ([`.github/workflows/pages.yml`](.github/workflows/pages.yml)) gera e publica a home no GitHub Pages.
