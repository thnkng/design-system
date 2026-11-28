// Build do Design System Thinkng. Sem dependências: só Node 22+.
//
// Gera, a partir das fontes (tokens/tokens.json, components/, docs/, assets/, web/):
//   tokens/tokens.css                          variáveis CSS
//   skills/thinkng-design-system/{assets,references}/   skill autocontida (Claude e OpenAI)
//   site/                                      home publicada, galeria, llms.txt e o .zip da skill
//
// Uso: node scripts/build.mjs          (SITE_URL=https://... para trocar a URL pública)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, cpSync, rmSync, statSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync, crc32 } from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// O GitHub Pages informa a URL com http; os links publicados usam sempre https.
const SITE_URL = (process.env.SITE_URL || "https://www.thinkng.co/design-system").replace(/\/$/, "").replace(/^http:\/\//, "https://");
const REPO_URL = "https://github.com/thnkng/design-system";
const SKILL = "thinkng-design-system";

const read = (p) => readFileSync(join(root, p), "utf8");
const write = (p, s) => {
  mkdirSync(dirname(join(root, p)), { recursive: true });
  writeFileSync(join(root, p), s);
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const tokens = JSON.parse(read("tokens/tokens.json"));
const pkg = JSON.parse(read("package.json"));

// ───────────────────────── tokens.css ─────────────────────────
const firstTheme = tokens.color?.themes?.[0]?.id;
const rawValue = (v) => (v && typeof v === "object" ? v[firstTheme] ?? Object.values(v)[0] : v);
const cssValue = (v) => {
  v = rawValue(v);
  const alias = typeof v === "string" && v.match(/^\{([A-Za-z0-9_.-]+)\}$/);
  return alias ? `var(--${alias[1]})` : String(v);
};
const colorByName = Object.fromEntries((tokens.color?.tokens ?? []).map((t) => [t.name, rawValue(t.value)]));
const resolvedColor = (v) => {
  v = rawValue(v);
  for (let i = 0; i < 8; i++) {
    const a = typeof v === "string" && v.match(/^\{(.+)\}$/);
    if (!a) break;
    v = colorByName[a[1]];
  }
  return v;
};
const otherFamilies = Object.entries(tokens).filter(([k, f]) => !["color", "type", "meta"].includes(k) && f?.tokens);

const css = [`/* ${tokens.name} — generated from tokens.json. Não edite à mão: rode \`npm run build\`. */`, ":root {"];
const cssSection = (title, list) => {
  css.push(`  /* ${title} */`);
  for (const t of list) css.push(`  --${t.name}: ${cssValue(t.value)};`);
};
cssSection("color", tokens.color?.tokens ?? []);
css.push("  /* type */");
for (const [name, value] of Object.entries(tokens.type?.families ?? {})) css.push(`  --font-${name}: ${value};`);
const typeStyles = (tokens.type?.groups ?? []).flatMap((g) => g.styles.map((s) => ({ ...s, group: g.name })));
for (const s of typeStyles) {
  css.push(`  --text-${s.name}: ${s.fontSize};`);
  if (s.lineHeight !== undefined) css.push(`  --text-${s.name}-line-height: ${s.lineHeight};`);
  if (s.fontWeight !== undefined) css.push(`  --text-${s.name}-weight: ${s.fontWeight};`);
}
for (const [key, fam] of otherFamilies) cssSection(key, fam.tokens);
css.push("}", "");
write("tokens/tokens.css", css.join("\n"));

// ───────────────────────── markdown mínimo ─────────────────────────
// Cobre o que os docs usam: títulos, parágrafos, listas, tabelas, citações, código, negrito, itálico e links.
function mdInline(s, link) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${esc(link(u.replace(/&amp;/g, "&")))}">${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}
function md(src, { link = (u) => u, shift = 0 } = {}) {
  const lines = src.replace(/\r/g, "").split("\n");
  const out = [];
  const isBlock = (l) => /^(#{1,6} |\||\s*[-*] |\d+\. |> |```|---+\s*$)/.test(l);
  for (let i = 0; i < lines.length; ) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("```")) {
      const buf = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) buf.push(lines[i]);
      i++;
      out.push(`<pre><code>${esc(buf.join("\n"))}</code></pre>`);
    } else if (/^#{1,6} /.test(l)) {
      const n = Math.min(6, l.match(/^#+/)[0].length + shift);
      const text = l.replace(/^#+ /, "");
      out.push(`<h${n} id="${slug(text)}">${mdInline(text, link)}</h${n}>`);
      i++;
    } else if (/^---+\s*$/.test(l)) {
      out.push("<hr>");
      i++;
    } else if (l.startsWith("|")) {
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i]);
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const body = rows.slice(2).map((r) => `<tr>${cells(r).map((c) => `<td>${mdInline(c, link)}</td>`).join("")}</tr>`).join("");
      out.push(`<div class="table-wrap"><table><thead><tr>${cells(rows[0]).map((c) => `<th>${mdInline(c, link)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`);
    } else if (/^\s*[-*] /.test(l) || /^\d+\. /.test(l)) {
      const ordered = /^\d+\. /.test(l);
      const items = [];
      for (; i < lines.length && (/^\s*[-*] /.test(lines[i]) || /^\d+\. /.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length)); i++) {
        if (/^\s*[-*] |^\d+\. /.test(lines[i])) items.push(lines[i].replace(/^\s*([-*]|\d+\.) /, ""));
        else items[items.length - 1] += " " + lines[i].trim();
      }
      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}>${items.map((t) => `<li>${mdInline(t.replace(/^\[[ x]\] /, ""), link)}</li>`).join("")}</${tag}>`);
    } else if (l.startsWith("> ")) {
      const buf = [];
      for (; i < lines.length && lines[i].startsWith(">"); i++) buf.push(lines[i].replace(/^> ?/, ""));
      out.push(`<blockquote>${md(buf.join("\n"), { link })}</blockquote>`);
    } else {
      const buf = [];
      for (; i < lines.length && lines[i].trim() && !isBlock(lines[i]); i++) buf.push(lines[i]);
      out.push(`<p>${mdInline(buf.join(" "), link)}</p>`);
    }
  }
  return out.join("\n");
}

// ───────────────────────── componentes ─────────────────────────
const components = readdirSync(join(root, "components"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(root, "components", d.name, "preview.html")))
  .map(({ name }) => {
    const html = read(`components/${name}/preview.html`);
    const meta = html.match(/<!--\s*@dsCard([^>]*)-->/)?.[1] ?? "";
    const attr = (k) => meta.match(new RegExp(`${k}=(?:"([^"]*)"|(\\S+))`))?.slice(1).find(Boolean);
    const readme = existsSync(join(root, "components", name, "README.md")) ? read(`components/${name}/README.md`) : "";
    const summary = readme.replace(/\r/g, "").split("\n").filter((l) => l.trim() && !l.startsWith("#"))[0] ?? "";
    return {
      name,
      html,
      markup: html.replace(/<!--\s*@dsCard[^>]*-->\s*/, "").replace(/\s*<script><\/script>\s*$/, "").trim(),
      readme,
      summary: summary.replace(/^[-*] /, ""),
      group: attr("group") ?? "Capa",
      subtitle: attr("subtitle") ?? "",
      height: Number(attr("height") ?? 240),
      width: attr("width") ? Number(attr("width")) : null,
    };
  });
const groupOrder = ["Marca", "Ações", "Tipografia", "Formulários", "Autoavaliação", "Superfícies", "Dados", "Navegação", "Sobreposições", "Conteúdo", "Movimento", "Exemplos"];
const playgroundNames = new Set([...read("web/playground.js").matchAll(/\{ name: "(\w+)"/g)].map((m) => m[1]));
const gallery = components
  .filter((c) => c.name !== "Cover")
  .sort((a, b) => (groupOrder.indexOf(a.group) + 1 || 99) - (groupOrder.indexOf(b.group) + 1 || 99) || a.name.localeCompare(b.name));

// ───────────────────────── referências (skill e llms) ─────────────────────────
const brandBook = read("docs/brand-book.md");
const nomeMarca = read("docs/nome-e-marca.md");
const logosReadme = read("assets/logos/README.md");

const componentsMd = [
  "# Componentes",
  "",
  "Cada componente usa as variáveis de `tokens.css` e as classes de `bundle.css`. A marcação abaixo é a de referência: copie e troque só o texto.",
  "",
  ...gallery.flatMap((c) => [
    `## ${c.name}`,
    "",
    `Grupo: ${c.group}${c.subtitle ? ` — ${c.subtitle}` : ""}`,
    "",
    c.readme.replace(/^# .*\n/, "").trim(),
    "",
    "```html",
    c.markup,
    "```",
    "",
  ]),
].join("\n");

const tokensMd = [
  `# Tokens — ${tokens.name}`,
  "",
  "Gerado de `tokens.json`. Em CSS, cada token vira `var(--nome)`.",
  "",
  "## Cor",
  "",
  "| Token | Valor | Uso |",
  "|---|---|---|",
  ...(tokens.color?.tokens ?? []).map((t) => `| \`${t.name}\` | \`${rawValue(t.value)}\` | ${(t.usage ?? "").replace(/\|/g, "/").replace(/\n/g, " ")} |`),
  "",
  "## Tipografia",
  "",
  `Famílias: ${Object.entries(tokens.type?.families ?? {}).map(([k, v]) => `\`${k}\` = ${v}`).join("; ")}`,
  "",
  "| Estilo | Grupo | Tamanho | Peso | Altura de linha | Uso |",
  "|---|---|---|---|---|---|",
  ...typeStyles.map((s) => `| \`${s.name}\` | ${s.group} | ${s.fontSize} | ${s.fontWeight} | ${s.lineHeight} | ${(s.usage ?? "").replace(/\|/g, "/")} |`),
  "",
  ...otherFamilies.flatMap(([k, f]) => [
    `## ${k[0].toUpperCase() + k.slice(1)}`,
    "",
    "| Token | Valor | Uso |",
    "|---|---|---|",
    ...f.tokens.map((t) => `| \`${t.name}\` | \`${t.value}\` | ${(t.usage ?? "").replace(/\|/g, "/")} |`),
    "",
  ]),
].join("\n");

// ───────────────────────── skill autocontida ─────────────────────────
const skillDir = `skills/${SKILL}`;
for (const d of ["assets", "references"]) rmSync(join(root, skillDir, d), { recursive: true, force: true });
cpSync(join(root, "tokens/tokens.css"), join(root, skillDir, "assets/tokens.css"));
cpSync(join(root, "tokens/tokens.json"), join(root, skillDir, "assets/tokens.json"));
cpSync(join(root, "components/bundle.css"), join(root, skillDir, "assets/bundle.css"));
// A skill leva só os SVGs; os PNGs ficam no kit de logos (site/downloads/thinkng-logos.zip).
cpSync(join(root, "assets/logos"), join(root, skillDir, "assets/logos"), { recursive: true, filter: (src) => !src.split(sep).includes("png") });
const skillLinks = (s) => s.replace(/\]\(\.\.\/assets\/logos\/README\.md\)/g, "](../assets/logos/README.md)");
write(`${skillDir}/references/brand-book.md`, skillLinks(brandBook));
write(`${skillDir}/references/nome-e-marca.md`, skillLinks(nomeMarca));
write(`${skillDir}/references/components.md`, componentsMd);
write(`${skillDir}/references/tokens.md`, tokensMd);

// ───────────────────────── site ─────────────────────────
const site = join(root, "site");
rmSync(site, { recursive: true, force: true });
mkdirSync(join(site, "components"), { recursive: true });
cpSync(join(root, "tokens/tokens.css"), join(site, "tokens.css"));
cpSync(join(root, "tokens/tokens.json"), join(site, "tokens.json"));
cpSync(join(root, "components/bundle.css"), join(site, "bundle.css"));
cpSync(join(root, "web/home.css"), join(site, "home.css"));
cpSync(join(root, "web/playground.js"), join(site, "playground.js"));
cpSync(join(root, "assets"), join(site, "assets"), { recursive: true });
cpSync(join(root, skillDir), join(site, SKILL), { recursive: true });

const logoInline = read("assets/logos/thinkng-logo-on-dark.svg").replace(/<title>.*?<\/title>/, "").replace(/ width="[^"]*" height="[^"]*"/, ' class="logo-img"');
const docLink = (u) =>
  u === "nome-e-marca.md" || u === "docs/nome-e-marca.md" ? "brand-book.html#nome-e-marca"
  : u.includes("assets/logos/README.md") ? "index.html#marca"
  : u;

const nav = [
  ["Cores", "index.html#cores"],
  ["Tipografia", "index.html#tipografia"],
  ["Componentes", "index.html#componentes"],
  ["Playground", "playground.html"],
  ["Logos", "logos.html"],
  ["Brand book", "brand-book.html"],
  ["Para IA", "index.html#para-ia"],
];
const page = ({ title, description, body, active }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="assets/logos/thinkng-symbol-on-dark.svg" type="image/svg+xml">
<link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="bundle.css">
<link rel="stylesheet" href="home.css">
</head>
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header sticky">
  <div class="header-inner">
    <a class="logo" href="index.html" aria-label="Design System Thinkng — início">${logoInline}<span class="logo-suffix">Design System</span></a>
    <nav class="site-nav" aria-label="Seções">${nav.map(([t, h]) => `<a href="${h}"${t === active ? ' class="active" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
    <a class="btn btn-secondary btn-small" href="${REPO_URL}">GitHub</a>
  </div>
</header>
<main id="conteudo">
${body}
</main>
<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <a class="logo" href="index.html" aria-label="Thinkng — início">${logoInline}</a>
      <p>Think<span class="ng">ng</span> · Consultoria especializada em IA</p>
      <p>Think, de pensar o problema. ng, de engineering.</p>
    </div>
    <div class="footer-links">
      <a href="${REPO_URL}">Repositório</a>
      <a href="llms.txt">llms.txt</a>
      <a href="llms-full.txt">llms-full.txt</a>
      <a href="downloads/${SKILL}.zip">Skill (.zip)</a>
      <a href="downloads/thinkng-logos.zip">Logos (.zip)</a>
    </div>
  </div>
  <p class="copyright container">© ${new Date().getFullYear()} thinkng.co · versão ${esc(pkg.version)}</p>
</footer>
<script>
  // Header ganha sombra ao rolar; botões de copiar.
  const h = document.querySelector('.site-header');
  addEventListener('scroll', () => h.classList.toggle('scrolled', scrollY > 8), { passive: true });
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); const t = b.textContent; b.textContent = 'Copiado'; setTimeout(() => (b.textContent = t), 1400); } catch {}
  }));
</script>
</body>
</html>
`;

// Páginas individuais dos componentes (usadas pelos iframes da galeria)
for (const c of components) {
  writeFileSync(
    join(site, "components", `${c.name}.html`),
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${c.name} · ${esc(tokens.name)}</title><link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="../bundle.css"></head><body>\n${c.html}\n</body></html>\n`
  );
}

// Home
const pct = (n) => `<span class="ratio-num">${n}</span>`;
const colorGroups = [
  ["Carbon · 60%", ["bg", "surface", "surface-raised"]],
  ["Areia · 30%", ["fg", "fg-muted", "light-section", "light-section-alt", "ink", "ink-muted"]],
  ["Magenta · 10%", ["accent"]],
  ["Linhas e vidro", ["line", "border-control", "header-glass", "header-glass-scrolled", "glass-control"]],
  ["Apoio — só gráficos e estados", ["blue", "green", "amber", "cyan"]],
];
const colorToken = Object.fromEntries((tokens.color?.tokens ?? []).map((t) => [t.name, t]));
const swatch = (name) => {
  const t = colorToken[name];
  if (!t) return "";
  const v = rawValue(t.value);
  return `<li class="swatch"><span class="swatch-chip" style="background:${esc(resolvedColor(v))}"></span><span class="swatch-name"><code>${esc(name)}</code> <button class="copy" data-copy="var(--${esc(name)})" aria-label="Copiar var(--${esc(name)})">copiar</button></span><span class="swatch-value">${esc(v)}</span><span class="swatch-usage">${esc(t.usage ?? "")}</span></li>`;
};
const listedColors = new Set(colorGroups.flatMap(([, n]) => n));
const extraColors = (tokens.color?.tokens ?? []).map((t) => t.name).filter((n) => !listedColors.has(n));
if (extraColors.length) colorGroups.push(["Outras", extraColors]);

const scaleRow = (t, kind) => {
  const v = String(t.value);
  const visual =
    kind === "spacing" ? `<span class="bar" style="width:${esc(v)}"></span>`
    : kind === "radius" ? `<span class="radius-demo" style="border-radius:${esc(v)}"></span>`
    : kind === "shadow" ? `<span class="shadow-demo" style="box-shadow:${esc(v)}"></span>`
    : "";
  return `<li class="scale-row"><code>${esc(t.name)}</code><span class="scale-value">${esc(v)}</span>${visual}<span class="scale-usage">${esc(t.usage ?? "")}</span></li>`;
};

const logoFiles = ["thinkng-logo-on-dark.svg", "thinkng-logo.svg", "thinkng-symbol-on-dark.svg", "thinkng-symbol.svg", "thinkng-app-icon.svg", "thinkng-app-icon-light.svg"].filter((f) => existsSync(join(root, "assets/logos", f)));

const home = page({
  title: "Design System Thinkng",
  description: "Tokens, componentes, logos e regras de marca da Thinkng — prontos para pessoas e para IA (Claude, ChatGPT e outras).",
  active: "",
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <p class="eyebrow">Design system</p>
      <h1>A marca Think<span class="ng">ng</span>, pronta para usar.</h1>
      <p class="lead">Tokens, componentes, logos e regras de voz da Thinkng, consultoria especializada em IA. Para quem constrói e para a IA que constrói junto.</p>
      <div class="actions">
        <a class="btn btn-accent" href="#componentes">Ver componentes</a>
        <a class="btn btn-secondary" href="#para-ia">Usar com IA</a>
      </div>
    </div>
    <div class="hero-cover"><iframe src="components/Cover.html" title="Capa do design system" scrolling="no"></iframe></div>
  </div>
</section>

<section class="section surface-section" id="principios">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Princípios</p><h2>Escura por padrão, magenta na medida.</h2></header>
    <div class="ratio" role="img" aria-label="Proporção de cor: 60% carbon, 30% areia, 10% magenta">
      <div class="ratio-carbon">${pct("60")}<span>carbon</span></div>
      <div class="ratio-sand">${pct("30")}<span>areia</span></div>
      <div class="ratio-accent">${pct("10")}</div>
    </div>
    <div class="process-grid principles">
      <article class="process-card"><p class="eyebrow">Um magenta só</p><h3>#FB1A48, sem variações.</h3><p>Nem mais claro, nem mais escuro, nem no hover. Fica em CTA, ícone, foco e no “ng” do nome.</p></article>
      <article class="process-card"><p class="eyebrow">Sênior e enxuto</p><h3>Uma fonte, um raio.</h3><p>Inter de 300 a 800 e <code>radius-md</code> de 8px em quase tudo. Nada de gradiente decorativo.</p></article>
      <article class="process-card"><p class="eyebrow">Contraste primeiro</p><h3>Texto pequeno em areia.</h3><p>Magenta como texto só a partir de 24px. O destaque de texto pequeno vem de um traço ou ponto ao lado.</p></article>
    </div>
  </div>
</section>

<section class="section" id="cores">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Cores</p><h2>Paleta e onde cada cor entra.</h2><p>Clique em “copiar” para levar a variável CSS. Contraste de cada par no <a href="brand-book.html#contraste-de-cada-par-texto-fundo">brand book</a>.</p></header>
    ${colorGroups.map(([title, names]) => `<h3 class="group-title">${esc(title)}</h3><ul class="swatches">${names.map(swatch).join("")}</ul>`).join("\n")}
  </div>
</section>

<section class="section surface-section" id="tipografia">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Tipografia</p><h2>Inter, com pesos que fazem a voz.</h2></header>
    <ul class="type-list">
      ${typeStyles.map((s) => `<li class="type-row"><div class="type-meta"><code>${esc(s.name)}</code><span>${esc(s.fontSize)} · ${esc(s.fontWeight)} · ${esc(s.lineHeight)}</span></div><p class="type-sample" style="font-size:${esc(s.fontSize)};font-weight:${esc(s.fontWeight)};line-height:${esc(s.lineHeight)}${s.name === "eyebrow" ? ";text-transform:uppercase;letter-spacing:0.08em" : ""}">${s.name === "logo-word" ? "Think<span class=\"ng\">ng</span>" : esc(s.sample ?? s.name)}</p></li>`).join("\n")}
    </ul>
  </div>
</section>

<section class="section" id="medidas">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Medidas</p><h2>Espaço, raio, sombra e tamanho.</h2></header>
    <div class="scales">
      ${otherFamilies.map(([k, f]) => `<div><h3 class="group-title">${esc(k)}</h3><ul class="scale">${f.tokens.map((t) => scaleRow(t, k)).join("")}</ul></div>`).join("\n")}
    </div>
  </div>
</section>

<section class="section surface-section" id="marca">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Marca</p><h2>Logos e o nome.</h2><p>Copie o SVG; nunca redesenhe. Sobre fundo escuro ou preto use as versões <em>on-dark</em>; sobre branco ou areia, as sem sufixo. Grafia, pronúncia e tagline em <a href="brand-book.html#nome-e-marca">Nome e marca</a>.</p></header>
    <ul class="logos">
      ${logoFiles.map((f) => `<li class="logo-tile${f.includes("on-dark") || f === "thinkng-app-icon.svg" ? "" : " on-light"}"><img src="assets/logos/${f}" alt="${esc(f)}" loading="lazy"><span><code>${esc(f)}</code><a href="assets/logos/${f}" download>baixar</a></span></li>`).join("\n")}
    </ul>
    <div class="actions"><a class="btn btn-primary" href="logos.html">Ver todos os logos e tamanhos</a><a class="btn btn-secondary" href="downloads/thinkng-logos.zip" download>Baixar kit (.zip)</a></div>
  </div>
</section>

<section class="section" id="componentes">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Componentes</p><h2>${gallery.length} componentes, prontos para copiar.</h2><p>Cada um traz a diretriz de uso e a marcação. Carregue <code>tokens.css</code> e <code>bundle.css</code> e use as mesmas classes. ${playgroundNames.size} deles dá para configurar no <a href="playground.html">playground</a>.</p></header>
    <nav class="chips" aria-label="Componentes">${gallery.map((c) => `<a href="#c-${slug(c.name)}">${esc(c.name)}</a>`).join("")}</nav>
    ${gallery
      .map(
        (c) => `<article class="component" id="c-${slug(c.name)}">
      <header><div><p class="component-group">${esc(c.group)}</p><h3>${esc(c.name)}</h3><p>${mdInline(c.summary, docLink)}</p></div><div class="component-links">${playgroundNames.has(c.name) ? `<a class="btn btn-secondary btn-small" href="playground.html#${c.name}">Configurar</a>` : ""}<a class="mail-link" href="components/${c.name}.html">Abrir sozinho</a></div></header>
      <div class="component-frame"><iframe src="components/${c.name}.html" title="Prévia de ${esc(c.name)}" loading="lazy" style="height:${c.height}px${c.width ? `;min-width:${c.width}px` : ""}"></iframe></div>
      <details><summary>Diretrizes e código</summary><div class="prose">${md(c.readme.replace(/^# .*\n/, ""), { link: docLink })}</div><pre><code>${esc(c.markup)}</code></pre></details>
    </article>`
      )
      .join("\n")}
  </div>
</section>

<section class="section light-section" id="para-ia">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Para IA</p><h2>Ensine a marca para a sua IA.</h2><p>O design system vai junto como skill: regras, tokens, CSS, logos e a marcação de cada componente. Funciona no Claude, no ChatGPT e em qualquer IA que leia arquivos.</p></header>
    <div class="ai-grid">
      <article class="ai-card">
        <p class="ai-tag">Claude Code</p>
        <h3>Plugin, em dois comandos.</h3>
        <p>A skill fica disponível em todos os projetos e o Claude a carrega sozinho quando o assunto é a marca.</p>
        <pre><code>/plugin marketplace add thnkng/design-system
/plugin install ${SKILL}@thinkng</code></pre>
        <button class="btn btn-primary btn-small" data-copy="/plugin marketplace add thnkng/design-system&#10;/plugin install ${SKILL}@thinkng">Copiar comandos</button>
      </article>
      <article class="ai-card">
        <p class="ai-tag">Claude.ai e Claude Desktop</p>
        <h3>Envie a skill em .zip.</h3>
        <p>Em <strong>Configurações → Capabilities → Skills</strong>, faça upload do arquivo. Em Projetos, você também pode anexar o <code>llms-full.txt</code> ao conhecimento do projeto.</p>
        <a class="btn btn-primary btn-small" href="downloads/${SKILL}.zip" download>Baixar skill (.zip)</a>
      </article>
      <article class="ai-card">
        <p class="ai-tag">ChatGPT e OpenAI Codex</p>
        <h3>Mesma skill, mesmo arquivo.</h3>
        <p>No Codex, descompacte o .zip em <code>~/.codex/skills/</code>; o <code>AGENTS.md</code> do repositório cobre quem trabalha nele. No ChatGPT, anexe o <code>llms-full.txt</code> a um Projeto ou GPT.</p>
        <a class="btn btn-primary btn-small" href="llms-full.txt">Abrir llms-full.txt</a>
      </article>
      <article class="ai-card">
        <p class="ai-tag">Qualquer IA</p>
        <h3>Um link basta.</h3>
        <p><code>llms.txt</code> é o índice; <code>llms-full.txt</code> tem tudo num arquivo só: brand book, nome, tokens e componentes.</p>
        <button class="btn btn-primary btn-small" data-copy="${SITE_URL}/llms-full.txt">Copiar link</button>
      </article>
    </div>
  </div>
</section>
`,
});
writeFileSync(join(site, "index.html"), home);

// Brand book
const brandBody = md(brandBook, { link: docLink }) + "\n" + md(nomeMarca, { link: docLink }) + "\n" + md(logosReadme.replace(/^# Logos/, "## Arquivos de logo"), { link: docLink });
const toc = [...brandBody.matchAll(/<h([12]) id="([^"]+)">(.*?)<\/h\1>/g)].map(([, lvl, id, t]) => `<a class="toc-${lvl}" href="#${id}">${t}</a>`).join("");
writeFileSync(
  join(site, "brand-book.html"),
  page({
    title: "Brand book · Design System Thinkng",
    description: "Regras completas da marca Thinkng: cor, contraste, tipografia, espaço, movimento, logo, nome e voz.",
    active: "Brand book",
    body: `<section class="section"><div class="container doc"><aside class="toc" aria-label="Neste documento">${toc}</aside><article class="prose">${brandBody}</article></div></section>`,
  })
);

// Logos: todas as versões, fundos e tamanhos
const pngDir = join(root, "assets/logos/png");
const pngGroups = existsSync(pngDir)
  ? readdirSync(pngDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => ({
      dir: d.name,
      files: readdirSync(join(pngDir, d.name)).sort((a, b) => (parseInt(a.match(/(\d+)\.\w+$/)?.[1] ?? 0) - parseInt(b.match(/(\d+)\.\w+$/)?.[1] ?? 0))),
    }))
  : [];
const pngLabel = {
  "logo-on-dark": "Logo completo · fundo escuro ou preto", "logo-on-light": "Logo completo · fundo claro ou branco",
  "symbol-on-dark": "Símbolo · fundo escuro ou preto", "symbol-on-light": "Símbolo · fundo claro ou branco",
  "wordmark-on-dark": "Wordmark · fundo escuro ou preto", "wordmark-on-light": "Wordmark · fundo claro ou branco",
  "app-icon": "Ícone de app e favicon", "app-icon-light": "Ícone de app claro", avatar: "Avatar para redes sociais",
};
const pieces = [
  ["Logo completo", "thinkng-logo-on-dark.svg", "thinkng-logo.svg", "tall"],
  ["Símbolo", "thinkng-symbol-on-dark.svg", "thinkng-symbol.svg", "square"],
  ["Wordmark", "thinkng-wordmark-on-dark.svg", "thinkng-wordmark.svg", "tall"],
  ["Ícone de app", "thinkng-app-icon.svg", "thinkng-app-icon-light.svg", "square"],
];
const bgs = [["Carbon", "var(--bg)", "dark"], ["Preto", "#000000", "dark"], ["Branco", "#ffffff", "light"], ["Areia", "var(--light-section)", "light"]];
writeFileSync(
  join(site, "logos.html"),
  page({
    title: "Logos · Design System Thinkng",
    description: "Biblioteca de logos da Thinkng: versões para fundo escuro e claro, SVG e PNG em vários tamanhos, favicon e ícones de app.",
    active: "Logos",
    body: `
<section class="section">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Biblioteca de logos</p><h2>Todos os logos, em todos os fundos e tamanhos.</h2><p>Fundo escuro ou preto: versões <em>on-dark</em>. Fundo claro ou branco: versões sem sufixo. Prefira sempre o SVG; use o PNG onde o SVG não é aceito.</p></header>
    <div class="actions" style="margin:0 0 40px"><a class="btn btn-accent" href="downloads/thinkng-logos.zip" download>Baixar kit completo (.zip)</a><a class="btn btn-secondary" href="#tamanhos">Ver tamanhos em PNG</a></div>
    ${pieces.map(([name, dark, light, shape]) => `<h3 class="group-title">${name}</h3>
    <div class="logo-matrix">${bgs.map(([bgName, color, kind]) => { const f = kind === "dark" ? dark : light; return `<figure class="logo-cell ${shape}" style="background:${color}"><img src="assets/logos/${f}" alt="${esc(name)} sobre ${bgName.toLowerCase()}" loading="lazy"><figcaption><span>${bgName}</span><a href="assets/logos/${f}" download>${esc(f)}</a></figcaption></figure>`; }).join("")}</div>`).join("\n")}
  </div>
</section>
<section class="section surface-section" id="tamanhos">
  <div class="container">
    <header class="section-head"><p class="eyebrow">PNG</p><h2>Tamanhos prontos para baixar.</h2><p>Logos e wordmarks por altura (<code>-h40</code> = 40px de altura); símbolos e ícones quadrados por lado. Para telas de alta densidade, use o dobro da altura exibida.</p></header>
    <div class="png-groups">
    ${pngGroups.map((g) => `<div class="png-group"><h3>${esc(pngLabel[g.dir] ?? g.dir)}</h3><ul>${g.files.map((f) => `<li><a href="assets/logos/png/${g.dir}/${f}" download>${esc(f.replace(/^thinkng-/, "").replace(/\.(png|ico)$/, "").replace(/.*-(h?\d+)$/, "$1").replace(/^h/, "altura ").replace(/^(\d+)$/, "$1 px").replace("favicon", "favicon.ico"))}</a></li>`).join("")}</ul></div>`).join("")}
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Regras</p><h2>Como usar o logo.</h2></header>
    <div class="prose">${md(logosReadme.split("## Regras")[1] ?? "", { link: docLink })}</div>
    <h3 class="group-title" style="margin-top:32px">No HTML</h3>
    <pre><code>${esc(`<!-- Favicon e ícones -->
<link rel="icon" href="/thinkng-app-icon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/thinkng-app-icon-180.png">

<!-- Logo no header (fundo escuro) -->
<a class="logo" href="/"><img class="logo-img" src="/thinkng-logo-on-dark.svg" alt="Thinkng" width="138" height="40"></a>`)}</code></pre>
  </div>
</section>`,
  })
);

// Playground
writeFileSync(
  join(site, "playground.html"),
  page({
    title: "Playground · Design System Thinkng",
    description: "Configure os componentes do Design System Thinkng e copie o HTML.",
    active: "Playground",
    body: `
<section class="section pg-section">
  <div class="container">
    <header class="section-head"><p class="eyebrow">Playground</p><h2>Configure e copie.</h2><p>Escolha um componente, ajuste os controles e copie o HTML. Ele usa as mesmas classes de <code>bundle.css</code>.</p></header>
    <div class="pg">
      <nav class="pg-list" id="pg-list" aria-label="Componentes"></nav>
      <div class="pg-main">
        <div class="pg-toolbar"><h3 id="pg-title"></h3><label class="pg-bg">Fundo <select class="select" id="pg-bg"><option value="bg">Carbon (bg)</option><option value="surface">Surface</option><option value="raised">Surface raised</option><option value="light">Areia (light-section)</option><option value="black">Preto</option><option value="white">Branco</option></select></label></div>
        <div class="pg-stage" id="pg-stage"></div>
        <div class="pg-code-head"><span>HTML</span><button class="btn btn-secondary btn-small" id="pg-copy">Copiar HTML</button></div>
        <pre class="pg-code"><code id="pg-code"></code></pre>
      </div>
      <aside class="pg-controls" id="pg-controls" aria-label="Controles"></aside>
    </div>
  </div>
</section>
<script src="playground.js"></script>`,
  })
);

// llms.txt e llms-full.txt (https://llmstxt.org)
const llms = `# Design System Thinkng

> Design system e marca da Thinkng, consultoria especializada em IA: tokens, componentes CSS, logos, voz e grafia do nome. Escuro por padrão: 60% carbon (#26282B), 30% areia (#F5F0E8), 10% magenta (#FB1A48, sem variações). Fonte única: Inter. Raio: 8px.

Para aplicar a marca, carregue tokens.css e bundle.css e siga o brand book. Para ter tudo em um arquivo só, use llms-full.txt.

## Docs

- [Tudo em um arquivo](${SITE_URL}/llms-full.txt): brand book, nome e marca, tokens e componentes
- [Skill](${SITE_URL}/${SKILL}/SKILL.md): instruções resumidas para agentes (Claude Skills e OpenAI Codex)
- [Brand book](${SITE_URL}/${SKILL}/references/brand-book.md): cor, contraste, tipografia, espaço, movimento, logo
- [Nome e marca](${SITE_URL}/${SKILL}/references/nome-e-marca.md): grafia, pronúncia, tagline e o "ng" em destaque
- [Componentes](${SITE_URL}/${SKILL}/references/components.md): diretriz e marcação HTML de cada componente
- [Tokens](${SITE_URL}/${SKILL}/references/tokens.md): tabela de todos os tokens

## Arquivos

- [tokens.css](${SITE_URL}/tokens.css): variáveis CSS
- [bundle.css](${SITE_URL}/bundle.css): classes dos componentes
- [tokens.json](${SITE_URL}/tokens.json): tokens com notas de uso
- [Logo sobre fundo escuro ou preto](${SITE_URL}/assets/logos/thinkng-logo-on-dark.svg)
- [Logo sobre fundo claro ou branco](${SITE_URL}/assets/logos/thinkng-logo.svg)
- [Biblioteca de logos](${SITE_URL}/logos.html): todas as versões, PNG em vários tamanhos, favicon e ícones de app
- [Kit de logos (.zip)](${SITE_URL}/downloads/thinkng-logos.zip)

## Optional

- [Skill em .zip](${SITE_URL}/downloads/${SKILL}.zip): para Claude.ai, Claude Desktop e Codex
- [Repositório](${REPO_URL})
`;
writeFileSync(join(site, "llms.txt"), llms);
writeFileSync(
  join(site, "llms-full.txt"),
  [
    read(`${skillDir}/SKILL.md`).replace(/^---[\s\S]*?---\s*/, ""),
    brandBook,
    nomeMarca,
    logosReadme,
    tokensMd,
    componentsMd,
    "# tokens.css\n\n```css\n" + read("tokens/tokens.css") + "```",
    "# bundle.css\n\n```css\n" + read("components/bundle.css") + "```",
  ].join("\n\n---\n\n")
);

// .zip da skill (pasta thinkng-design-system/ na raiz do zip)
function zip(dir, prefix) {
  const files = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else files.push(p);
    }
  };
  walk(dir);
  files.sort();
  const local = [], central = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(`${prefix}/${relative(dir, f).split(sep).join("/")}`);
    const data = readFileSync(f);
    const comp = deflateRawSync(data);
    const crc = crc32(data) >>> 0;
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
    h.writeUInt32LE(0, 10); h.writeUInt32LE(crc, 14); h.writeUInt32LE(comp.length, 18); h.writeUInt32LE(data.length, 22);
    h.writeUInt16LE(name.length, 26); h.writeUInt16LE(0, 28);
    local.push(h, name, comp);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt32LE(0, 12); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(data.length, 24);
    c.writeUInt16LE(name.length, 28); c.writeUInt32LE(offset, 42);
    central.push(c, name);
    offset += 30 + name.length + comp.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, cd, end]);
}
mkdirSync(join(site, "downloads"), { recursive: true });
writeFileSync(join(site, "downloads", `${SKILL}.zip`), zip(join(root, skillDir), SKILL));
writeFileSync(join(site, "downloads", "thinkng-logos.zip"), zip(join(root, "assets/logos"), "thinkng-logos"));
writeFileSync(join(site, ".nojekyll"), "");

const kb = (p) => `${(statSync(join(site, p)).size / 1024).toFixed(0)} KB`;
console.log(`tokens/tokens.css, ${skillDir}/ e site/ gerados — ${components.length} componentes, llms-full.txt ${kb("llms-full.txt")}, zip ${kb(`downloads/${SKILL}.zip`)}`);
