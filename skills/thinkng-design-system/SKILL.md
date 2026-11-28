---
name: thinkng-design-system
description: Design system e marca da Thinkng (tokens, componentes CSS, logos, voz e grafia do nome). Use sempre que for criar ou revisar qualquer coisa visual ou de texto com a marca Thinkng — páginas, landing pages, componentes de UI, slides, documentos, PDFs, e-mails, posts, propostas — ou quando alguém pedir "no padrão da Thinkng", "com a nossa marca" ou citar thinkng.co.
---

# Design System Thinkng

A Thinkng é uma **consultoria especializada em IA**: avalia a maturidade da empresa em dados e IA e conduz a transição para AI-first. A marca é **escura por padrão**: carbon domina, a areia faz o texto, o magenta pontua. O site oficial (thinkng.co) é a referência de texto: se algo aqui divergir dele, o site vale.

## Arquivos desta skill

| Arquivo | Para quê |
|---|---|
| `assets/tokens.css` | Todas as variáveis CSS (`--bg`, `--accent`, `--space-card`…). Carregue primeiro. |
| `assets/bundle.css` | Classes dos componentes (`.btn`, `.eyebrow`, `.site-header`…). Carregue depois dos tokens. |
| `assets/tokens.json` | Os mesmos tokens em JSON, com nota de uso em cada um. |
| `assets/logos/*.svg` | Logos oficiais. Nunca redesenhe o logo: copie o SVG. |
| `references/brand-book.md` | Regras completas: cor, contraste, tipografia, espaço, movimento, logo. |
| `references/nome-e-marca.md` | Grafia, pronúncia, tagline e destaque do "ng". |
| `references/components.md` | Cada componente: diretriz de uso e marcação HTML pronta. |
| `references/tokens.md` | Tabela de todos os tokens com valor e uso. |

Leia `references/brand-book.md` antes de um trabalho visual grande. Antes de usar um componente, copie a marcação dele de `references/components.md` em vez de inventar classes.

## Regras que valem sempre

**Cor — 60 · 30 · 10**
- 60% carbon: `bg` #26282B (fundo), `surface` #2F3236 (seções alternadas), `surface-raised` #383B40 (cards, campos).
- 30% areia: `fg` #F5F0E8 (títulos e texto), `fg-muted` #B8B1A6 (parágrafos, legendas). No máximo 1–2 seções claras por página (`.light-section` #F5F0E8, texto `ink` #26282B / `ink-muted` #5F5B54).
- 10% magenta: `accent` #FB1A48 — CTA, ícones, link ativo, foco. **Um magenta só**: sem tons mais claros, mais escuros, rosa ou hover diferente. Nunca como fundo de seção.
- Nada de branco puro, preto puro ou gradientes decorativos. `blue`, `green`, `amber`, `cyan` só em gráficos e estados, sempre com rótulo.

**Contraste**
- Texto pequeno nunca em magenta: fica em areia, com um traço/ponto/ícone magenta ao lado.
- Magenta como texto só a partir de 24px (ou 19px em negrito), e não sobre `surface-raised`.
- Botão magenta (`.btn-accent`): rótulo areia, Inter 700, 19px.

**Tipografia**
- Só Inter (300–800). Pesos da voz: h1 600, h2 550, h3 650, eyebrow 800 caixa alta, botões 700.
- Escala desktop (a do site): h1 2.2rem, h2 1.75rem, lead 0.95rem, h3 1rem, corpo 15px / 1.6. Títulos com line-height 1.05–1.08.

**Forma e espaço**
- Raio único `radius-md` 8px. Container 1280px com 64px de lateral. Seções com 72px de padding vertical, cards com padding 22px, grids com gap 18px.
- Elevação em fundo escuro: borda `line` (areia 10%) + sombra mais escura que o fundo. Nunca sombra clara ou colorida.
- Movimento: 200ms para resposta, 400–600ms para entrada; hover sobe 2px sem trocar cor. Respeite `prefers-reduced-motion`.

**Nome e voz**
- Escreva **Thinkng** (nunca ThinkNG, Think NG, Thinking, THINKNG). Com cor disponível, o "ng" vai em `accent`: `Think<span class="ng">ng</span>`.
- Na primeira aparição, use a tagline **"Consultoria especializada em IA"** ("Thinkng · Consultoria especializada em IA"). Nunca as antigas: "boutique de engenharia de IA", "software house", "da descoberta ao deploy".
- Rodapé: "Thinkng · Consultoria especializada em IA" e a frase de origem "Think, de pensar o problema. ng, de engineering."
- Português do Brasil, frases curtas e diretas, primeira pessoa do plural, sem jargão vazio. Títulos com ponto final; CTAs com verbo ("Avaliar minha empresa", "Agendar conversa").

**Posicionamento**
- Hero oficial: "Ativamos a IA dentro da sua empresa."
- Quatro frentes: Avaliação de maturidade em IA (AI Maturity Assessment), Transformação AI-first, Playbooks de engenharia (Agentic SDLC), Construção de soluções.
- A consultoria é a entrega principal; a construção é feita com parceiros de execução, com a Thinkng liderando a arquitetura.
- Método: os cinco níveis do AI Maturity Model do Gartner (Awareness, Active, Operational, Systemic, Transformational).
- Não invente números, clientes, depoimentos, logos ou certificações.

**Logo**
- Sobre carbon: `thinkng-logo-on-dark.svg` / `thinkng-symbol-on-dark.svg`. Sobre areia ou impressão: `thinkng-logo.svg` / `thinkng-symbol.svg`.
- Altura 40px em header e footer; mínimo 24px (logo) e 16px (símbolo). Não recolorir nem aplicar sobre fotos.

## Como começar uma página

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="bundle.css"> <!-- já importa a Inter do Google Fonts -->

<header class="site-header"><div class="header-inner">…logo…<nav class="site-nav">…</nav>
  <a class="btn btn-accent btn-small" href="#contato">Agendar conversa</a></div></header>
<section style="padding:var(--space-section) var(--space-container)">
  <p class="eyebrow">Consultoria especializada em IA</p>
  <h1>Ativamos a IA dentro da sua empresa.</h1>
</section>
```

Quando não der para carregar arquivos (artifact de arquivo único, slide, e-mail), cole o conteúdo de `assets/tokens.css` e `assets/bundle.css` dentro de `<style>` e incorpore o SVG do logo inline.

Para formatos sem CSS (Word, PowerPoint, Canva, imagens): use os mesmos hex, Inter, a proporção 60-30-10 e as regras de nome acima.

## Antes de entregar

- [ ] A tela é majoritariamente carbon; areia no texto; magenta só em CTA, ícone, foco e no "ng".
- [ ] Nenhum texto pequeno em magenta; nenhum magenta variante.
- [ ] Só Inter; raio 8px; sem gradiente decorativo, sem emoji como ícone.
- [ ] Nome grafado "Thinkng", tagline "Consultoria especializada em IA" na primeira aparição.
- [ ] Logo vindo de `assets/logos/`, não redesenhado.
