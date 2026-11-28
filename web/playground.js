// Playground do Thinkng Design System: escolha um componente, ajuste os controles e copie o HTML.
// Cada entrada: { name, group, bg, controls: [{ id, label, type: select|text|range|check, options, min, max, value }], render(v) }.
(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ICON = {
    nenhum: "",
    calendar: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    arrowRight: "M5 12h14M12 5l7 7-7 7",
    search: "M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.3-4.3",
    book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM6.5 17H20v4H6.5",
    blocks: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
    x: "M18 6 6 18M6 6l12 12",
    check: "M20 6 9 17l-5-5",
  };
  const icon = (n, size) => (ICON[n] ? `<svg viewBox="0 0 24 24"${size ? ` style="width:${size}px;height:${size}px"` : ""} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[n]}"/></svg>` : "");
  const icons = Object.keys(ICON);
  const LEVELS = ["Awareness", "Active", "Operational", "Systemic", "Transformational"];
  const LEVEL_TEXT = ["Fala-se de IA, mas ainda não há iniciativas estruturadas.", "Pilotos e experimentos que ainda não chegam à operação.", "IA em produção, com patrocínio e orçamento.", "IA em vários processos e em todo projeto novo.", "IA no modelo de negócio e na forma de decidir."];
  const DIMS = ["Estratégia", "Dados", "Tecnologia", "Pessoas", "Governança"];
  const sel = (id, label, options, value) => ({ id, label, type: "select", options, value: value ?? options[0] });
  const txt = (id, label, value) => ({ id, label, type: "text", value });
  const rng = (id, label, min, max, value, step = 1) => ({ id, label, type: "range", min, max, value, step });
  const chk = (id, label, value = false) => ({ id, label, type: "check", value });

  const C = [
    { name: "Button", group: "Ações", controls: [sel("variant", "Variante", ["accent", "primary", "secondary"]), txt("label", "Rótulo", "Avaliar minha empresa"), sel("icon", "Ícone", icons), chk("small", "Pequeno (.btn-small)"), sel("state", "Estado", ["normal", "carregando", "concluído", "desabilitado"]), chk("press", "Afunda ao clicar (.btn-press)", true)],
      render: (v) => {
        const cls = ["btn", `btn-${v.variant}`, v.small && "btn-small", v.press && "btn-press", v.state === "carregando" && "is-loading", v.state === "concluído" && "is-done"].filter(Boolean).join(" ");
        const inner = v.state === "concluído" ? `<svg class="btn-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Enviado` : `${icon(v.icon)}${esc(v.label)}`;
        return `<button class="${cls}"${v.state === "carregando" ? ' aria-busy="true"' : ""}${v.state === "desabilitado" ? " disabled" : ""}>${inner}</button>`;
      } },
    { name: "IconButton", group: "Ações", controls: [sel("variant", "Variante", ["secondary", "primary", "accent"]), sel("icon", "Ícone", icons.slice(1), "download"), txt("label", "aria-label", "Baixar material"), chk("small", "Pequeno"), chk("tip", "Com tooltip", true)],
      render: (v) => `<button class="btn btn-${v.variant} btn-icon${v.small ? " btn-small" : ""}"${v.tip ? ` data-tooltip="${esc(v.label)}"` : ""} aria-label="${esc(v.label)}">${icon(v.icon)}</button>` },
    { name: "LinkButton", group: "Ações", controls: [txt("label", "Texto", "Marcar todos"), sel("tag", "Elemento", ["button (.link-button)", "a (.mail-link)"])],
      render: (v) => (v.tag.startsWith("button") ? `<button class="link-button" type="button">${esc(v.label)}</button>` : `<a class="mail-link" href="#">${esc(v.label)}</a>`) },
    { name: "Eyebrow", group: "Tipografia", controls: [txt("text", "Eyebrow", "Como atuamos"), txt("title", "Título", "Quatro frentes, da avaliação à construção."), txt("lead", "Parágrafo", "A consultoria é a nossa entrega principal.")],
      render: (v) => `<header class="section-heading" style="margin:0">\n  <p class="eyebrow">${esc(v.text)}</p>\n  <h2>${esc(v.title)}</h2>${v.lead ? `\n  <p>${esc(v.lead)}</p>` : ""}\n</header>` },
    { name: "Badge", group: "Dados", controls: [txt("label", "Texto", "Em produção"), sel("style", "Estilo", ["padrão", "outline", "solid"]), sel("dot", "Ponto", ["nenhum", "magenta", "green", "amber", "blue", "cyan"], "green")],
      render: (v) => `<span class="badge${v.style === "outline" ? " badge-outline" : v.style === "solid" ? " badge-solid" : ""}"${v.dot === "nenhum" ? "" : v.dot === "magenta" ? " data-dot" : ` data-dot="${v.dot}"`}>${esc(v.label)}</span>` },
    { name: "Chip", group: "Dados", controls: [txt("items", "Opções (vírgula)", DIMS.join(", ")), rng("on", "Quantos ligados", 0, 5, 2)],
      render: (v) => `<div class="chip-group" role="group" aria-label="Filtros">\n${v.items.split(",").map((t, i) => `  <button class="chip" aria-pressed="${i < v.on}">${esc(t.trim())}</button>`).join("\n")}\n</div>` },
    { name: "Field", group: "Formulários", controls: [txt("label", "Rótulo", "E-mail corporativo"), txt("placeholder", "Placeholder", "voce@empresa.com"), sel("kind", "Tipo", ["input", "textarea"]), txt("hint", "Dica", ""), sel("state", "Estado", ["normal", "inválido", "desabilitado"]), txt("error", "Mensagem de erro", "Use um e-mail corporativo.")],
      render: (v) => {
        const bad = v.state === "inválido", dis = v.state === "desabilitado" ? " disabled" : "";
        const ctl = v.kind === "textarea" ? `<textarea class="textarea" placeholder="${esc(v.placeholder)}"${bad ? ' aria-invalid="true"' : ""}${dis}></textarea>` : `<input class="input" placeholder="${esc(v.placeholder)}"${bad ? ' aria-invalid="true"' : ""}${dis}>`;
        return `<label class="field${bad ? " is-invalid" : ""}" style="max-width:420px">\n  <span class="field-label">${esc(v.label)}</span>\n  ${ctl}${v.hint ? `\n  <span class="field-hint">${esc(v.hint)}</span>` : ""}${bad ? `\n  <span class="field-error">${esc(v.error)}</span>` : ""}\n</label>`;
      } },
    { name: "Select", group: "Formulários", controls: [txt("label", "Rótulo", "Dimensão"), txt("options", "Opções (vírgula)", DIMS.join(", ")), chk("disabled", "Desabilitado")],
      render: (v) => `<label class="field" style="max-width:320px">\n  <span class="field-label">${esc(v.label)}</span>\n  <select class="select"${v.disabled ? " disabled" : ""}>${v.options.split(",").map((o) => `<option>${esc(o.trim())}</option>`).join("")}</select>\n</label>` },
    { name: "Choice", group: "Formulários", controls: [sel("type", "Tipo", ["checkbox", "radio"]), txt("legend", "Legenda", "Materiais"), txt("items", "Opções (vírgula)", "Agentic SDLC, AI-first, Private AI, Arquiteturas de referência"), rng("checked", "Marcados", 0, 4, 1), chk("desc", "Com descrição")],
      render: (v) => `<fieldset class="choice-group">\n  <legend>${esc(v.legend)}</legend>\n${v.items.split(",").map((t, i) => `  <label class="choice"><input type="${v.type}" name="g"${(v.type === "radio" ? i === v.checked - 1 : i < v.checked) ? " checked" : ""}><span>${esc(t.trim())}${v.desc ? "<small>Descrição curta da opção.</small>" : ""}</span></label>`).join("\n")}\n</fieldset>` },
    { name: "Switch", group: "Formulários", controls: [txt("label", "Rótulo", "Receber o resultado por e-mail"), chk("on", "Ligado", true), chk("disabled", "Desabilitado")],
      render: (v) => `<label class="switch"><input type="checkbox"${v.on ? " checked" : ""}${v.disabled ? " disabled" : ""}><span class="switch-track"></span>${esc(v.label)}</label>` },
    { name: "FormStatus", group: "Formulários", controls: [sel("kind", "Tipo", ["success", "error", "neutro", "notice"]), txt("text", "Mensagem", "Materiais liberados. Os links também foram para o seu e-mail.")],
      render: (v) => (v.kind === "notice" ? `<p class="notice">${esc(v.text)}</p>` : `<p class="form-status"${v.kind === "neutro" ? "" : ` data-kind="${v.kind}"`} role="status">${esc(v.text)}</p>`) },
    { name: "LeadForm", group: "Formulários", bg: "surface", controls: [txt("title", "Título", "Quer receber o resultado por e-mail?"), txt("label", "Rótulo do campo", "E-mail corporativo"), txt("button", "Botão", "Enviar resultado"), sel("variant", "Botão", ["primary", "accent", "secondary"])],
      render: (v) => `<form class="lead-form lead-form-inline">\n  <p class="form-title">${esc(v.title)}</p>\n  <label class="field"><span class="field-label">${esc(v.label)}</span><input class="input" type="email" placeholder="voce@empresa.com"></label>\n  <button class="btn btn-${v.variant}">${esc(v.button)}</button>\n</form>` },
    { name: "Toast", group: "Sobreposições", controls: [sel("kind", "Tipo", ["padrão", "success", "warning", "info"], "success"), txt("title", "Título", "Materiais liberados."), txt("text", "Detalhe", "Os links também foram para o seu e-mail."), txt("action", "Ação", "")],
      render: (v) => `<div class="toast"${v.kind === "padrão" ? "" : ` data-kind="${v.kind}"`} role="status"><div><strong>${esc(v.title)}</strong>${v.text ? `<p>${esc(v.text)}</p>` : ""}</div>${v.action ? `<button class="link-button">${esc(v.action)}</button>` : ""}</div>` },
    { name: "Tooltip", group: "Sobreposições", controls: [txt("text", "Dica", "Baixar material"), chk("open", "Sempre visível", true)],
      render: (v) => `<button class="btn btn-secondary btn-icon${v.open ? " is-open" : ""}" data-tooltip="${esc(v.text)}" aria-label="${esc(v.text)}">${icon("download")}</button>` },
    { name: "Modal", group: "Sobreposições", controls: [txt("title", "Título", "Agendar conversa"), txt("text", "Texto", "Escolha um horário na agenda. Na conversa, entendemos onde a sua empresa está com dados e IA."), txt("primary", "Ação principal", "Escolher horário"), txt("secondary", "Ação secundária", "Agora não")],
      render: (v) => `<dialog class="modal is-inline" open>\n  <button class="btn btn-secondary btn-icon btn-small modal-close" aria-label="Fechar">${icon("x")}</button>\n  <div class="modal-body"><h2>${esc(v.title)}</h2><p>${esc(v.text)}</p></div>\n  <div class="modal-actions">${v.secondary ? `<button class="btn btn-secondary btn-small">${esc(v.secondary)}</button>` : ""}<button class="btn btn-accent btn-small">${esc(v.primary)}</button></div>\n</dialog>` },
    { name: "Progress", group: "Movimento", controls: [rng("value", "Valor (%)", 0, 100, 40), chk("indeterminate", "Indeterminado")],
      render: (v) => `<div class="progress${v.indeterminate ? " is-indeterminate" : ""}" role="progressbar" aria-valuemin="0" aria-valuemax="100"${v.indeterminate ? "" : ` aria-valuenow="${v.value}"`} style="max-width:420px"><div class="progress-bar" style="--value:${v.value}%"></div></div>` },
    { name: "Spinner", group: "Movimento", controls: [sel("size", "Tamanho", ["sm", "padrão", "lg"], "padrão")],
      render: (v) => `<span class="spinner${v.size === "padrão" ? "" : ` spinner-${v.size}`}" role="status" aria-label="Carregando"></span>` },
    { name: "Skeleton", group: "Movimento", controls: [rng("lines", "Linhas de texto", 1, 5, 3)],
      render: (v) => `<div style="display:grid;gap:10px;max-width:420px" aria-busy="true">\n  <span class="skeleton skeleton-title"></span>\n${Array.from({ length: v.lines }, (_, i) => `  <span class="skeleton skeleton-text"${i === v.lines - 1 ? ' style="width:70%"' : ""}></span>`).join("\n")}\n</div>` },
    { name: "Stat", group: "Superfícies", controls: [txt("value", "Número", "5"), txt("label", "Rótulo", "níveis de maturidade")],
      render: (v) => `<div class="stat"><span class="stat-value">${esc(v.value)}</span><span class="stat-label">${esc(v.label)}</span></div>` },
    { name: "InfoCard", group: "Superfícies", controls: [sel("icon", "Ícone", icons, "search"), txt("index", "Índice", "01"), txt("title", "Título", "Avaliação de maturidade em IA"), txt("term", "Termo de mercado", "AI Maturity Assessment"), txt("text", "Texto", "Avaliamos dados, processos, pessoas e tecnologia. Você recebe o diagnóstico, o nível de maturidade e um roadmap priorizado."), chk("selectable", "Selecionável (MaterialCard)"), chk("selected", "Selecionado")],
      render: (v) => `<article class="info-card${v.selectable ? " material-card" : ""}${v.selected ? " is-selected" : ""}" style="max-width:320px">${icon(v.icon)}${v.index ? `<span class="front-index">${esc(v.index)}</span>` : ""}<h3>${esc(v.title)}${v.term ? `<span class="term">${esc(v.term)}</span>` : ""}</h3><p>${esc(v.text)}</p>${v.selectable ? `<span class="material-check"><input type="checkbox" id="pc"${v.selected ? " checked" : ""}><label for="pc">Quero este</label></span>` : ""}</article>` },
    { name: "SignalPanel", group: "Superfícies", bg: "surface", controls: [txt("kicker", "Eyebrow", "Avaliação de maturidade"), txt("title", "Título", "Onde sua empresa está e qual é o próximo passo."), txt("items", "Itens (|)", "Diagnóstico de dados, processos, pessoas e tecnologia.|Nível de maturidade em IA, no modelo do Gartner.|Roadmap priorizado para chegar ao próximo nível.")],
      render: (v) => `<div class="signal-panel" style="max-width:520px">\n  <p class="eyebrow">${esc(v.kicker)}</p>\n  <h2>${esc(v.title)}</h2>\n  <ul class="check-list">\n${v.items.split("|").map((t) => `    <li><span class="tick">✓</span><span>${esc(t.trim())}</span></li>`).join("\n")}\n  </ul>\n</div>` },
    { name: "CTABanner", group: "Superfícies", controls: [txt("title", "Título", "Vamos conversar sobre a sua empresa."), txt("text", "Texto", "Conte em poucas linhas onde a sua empresa está com dados e IA."), txt("primary", "Botão principal", "Agendar conversa"), txt("secondary", "Botão secundário", "Avaliar minha empresa")],
      render: (v) => `<div class="cta-band">\n  <div><h2>${esc(v.title)}</h2>${v.text ? `<p>${esc(v.text)}</p>` : ""}</div>\n  <div class="actions"><a class="btn btn-accent" href="#">${esc(v.primary)}</a>${v.secondary ? `<a class="btn btn-secondary" href="#">${esc(v.secondary)}</a>` : ""}</div>\n</div>` },
    { name: "EmptyState", group: "Superfícies", controls: [sel("icon", "Ícone", icons, "inbox"), txt("title", "Título", "Nenhum material marcado."), txt("text", "Texto", "Marque os materiais que quiser, informe seu e-mail e baixe tudo de uma vez."), txt("action", "Ação", "Marcar todos")],
      render: (v) => `<div class="empty-state">${icon(v.icon)}<h3>${esc(v.title)}</h3><p>${esc(v.text)}</p>${v.action ? `<button class="btn btn-secondary btn-small">${esc(v.action)}</button>` : ""}</div>` },
    { name: "Quote", group: "Tipografia", controls: [txt("text", "Citação", "Think, de pensar o problema. ng, de engineering."), txt("by", "Autoria", "Frase de origem do nome Thinkng")],
      render: (v) => `<figure class="quote"><blockquote style="margin:0"><p>${esc(v.text)}</p></blockquote><figcaption>${esc(v.by)}</figcaption></figure>` },
    { name: "Tabs", group: "Navegação", controls: [txt("tabs", "Abas (vírgula)", "Avaliação, Transformação, Playbooks, Construção"), rng("active", "Aba ativa", 1, 6, 1)],
      render: (v) => { const t = v.tabs.split(",").map((s) => s.trim()); const a = Math.min(v.active, t.length); return `<div class="tabs">\n  <div class="tab-list" role="tablist">\n${t.map((s, i) => `    <button class="tab" role="tab" aria-selected="${i + 1 === a}">${esc(s)}</button>`).join("\n")}\n  </div>\n  <p class="tab-panel" role="tabpanel">Conteúdo da aba ${esc(t[a - 1] ?? "")}.</p>\n</div>`; } },
    { name: "Breadcrumb", group: "Navegação", controls: [txt("path", "Caminho (/)", "Início / Materiais / Agentic SDLC")],
      render: (v) => { const p = v.path.split("/").map((s) => s.trim()); return `<nav class="breadcrumb" aria-label="Você está em"><ol>${p.map((s, i) => (i === p.length - 1 ? `<li><span aria-current="page">${esc(s)}</span></li>` : `<li><a href="#">${esc(s)}</a></li>`)).join("")}</ol></nav>`; } },
    { name: "Pagination", group: "Navegação", controls: [rng("total", "Total de páginas", 1, 20, 8), rng("current", "Página atual", 1, 20, 2)],
      render: (v) => {
        const n = v.total, c = Math.min(v.current, n), pages = [...new Set([1, c - 1, c, c + 1, n].filter((p) => p >= 1 && p <= n))].sort((a, b) => a - b);
        let out = [], last = 0;
        for (const p of pages) { if (p - last > 1) out.push('<span class="is-gap">…</span>'); out.push(p === c ? `<a href="#" aria-current="page">${p}</a>` : `<a href="#">${p}</a>`); last = p; }
        return `<nav class="pagination" aria-label="Paginação">${c > 1 ? '<a href="#">Anterior</a>' : ""}${out.join("")}${c < n ? '<a href="#">Próxima</a>' : ""}</nav>`;
      } },
    { name: "Steps", group: "Dados", controls: [txt("items", "Etapas (vírgula)", "Diagnóstico, Nível de maturidade, Roadmap priorizado, Transformação AI-first"), rng("current", "Etapa atual", 1, 6, 3)],
      render: (v) => { const s = v.items.split(",").map((x) => x.trim()); return `<ol class="steps">${s.map((x, i) => `<li${i + 1 < v.current ? ' class="is-done"' : i + 1 === v.current ? ' class="is-current"' : ""}>${esc(x)}</li>`).join("")}</ol>`; } },
    { name: "Avatar", group: "Dados", controls: [txt("initials", "Iniciais", "TK"), sel("size", "Tamanho", ["sm", "padrão", "lg"], "padrão"), chk("person", "Com nome e cargo", true), txt("name", "Nome", "Nome Sobrenome"), txt("role", "Cargo", "Cargo na empresa")],
      render: (v) => { const a = `<span class="avatar${v.size === "padrão" ? "" : ` avatar-${v.size}`}">${esc(v.initials)}</span>`; return v.person ? `<span class="person">${a}<span><strong>${esc(v.name)}</strong><span>${esc(v.role)}</span></span></span>` : a; } },
    { name: "LevelList", group: "Dados", bg: "light", controls: [rng("count", "Níveis exibidos", 1, 5, 5)],
      render: (v) => `<ol class="level-list" style="grid-template-columns:repeat(${v.count},minmax(0,1fr))">\n${LEVELS.slice(0, v.count).map((l, i) => `  <li><span class="level-number">${i + 1}</span><h3>${l}</h3><p>${LEVEL_TEXT[i]}</p></li>`).join("\n")}\n</ol>` },
    { name: "MaturityGauge", group: "Autoavaliação", bg: "surface", controls: [rng("score", "Nota (1 a 5)", 1, 5, 2.3, 0.1)],
      render: (v) => {
        const s = Number(v.score), lvl = Math.min(5, Math.max(1, Math.ceil(s))), pct = Math.round(((s - 1) / 4) * 100);
        return `<div style="display:grid;justify-items:center;gap:14px">\n  <div class="assess-gauge" style="--value:${pct}"><svg viewBox="0 0 200 112"><path class="assess-gauge-track" d="M 16 100 A 84 84 0 0 1 184 100" pathLength="100"/><path class="assess-gauge-fill" d="M 16 100 A 84 84 0 0 1 184 100" pathLength="100"/></svg><div class="assess-gauge-label"><span class="assess-gauge-level">Nível ${lvl}</span><span class="assess-gauge-name">${LEVELS[lvl - 1]}</span></div></div>\n  <p style="margin:0;color:var(--fg-muted)">Nota <strong style="color:var(--fg)">${s.toFixed(1)}</strong> de 5</p>\n  <ol class="assess-levels" style="width:100%;max-width:320px">\n${LEVELS.map((l, i) => `    <li${i + 1 < lvl ? ' class="is-past"' : i + 1 === lvl ? ' class="is-current"' : ""}><span>${i + 1}</span>${l}</li>`).join("\n")}\n  </ol>\n</div>`;
      } },
    { name: "DimensionBars", group: "Autoavaliação", controls: DIMS.map((d, i) => rng(`d${i}`, d, 1, 5, [2.5, 1.5, 3, 2, 1][i], 0.5)),
      render: (v) => {
        const vals = DIMS.map((_, i) => Number(v[`d${i}`]));
        const best = DIMS[vals.indexOf(Math.max(...vals))], worst = DIMS[vals.indexOf(Math.min(...vals))];
        return `<div style="display:grid;gap:18px">\n  <ul class="assess-bars">\n${DIMS.map((d, i) => `    <li><span class="assess-bar-label">${d}</span><span class="assess-bar-track"><span class="assess-bar-fill" style="--value:${Math.round((vals[i] / 5) * 100)}%"></span></span><span class="assess-bar-score">${vals[i].toFixed(1)}</span></li>`).join("\n")}\n  </ul>\n  <div class="assess-insights"><div><p class="assess-insight-label">Ponto mais forte</p><p class="assess-insight-value">${best}</p></div><div><p class="assess-insight-label">Por onde começar</p><p class="assess-insight-value">${worst}</p></div></div>\n</div>`;
      } },
    { name: "QuizOption", group: "Autoavaliação", controls: [rng("q", "Pergunta nº", 1, 10, 1), sel("dim", "Dimensão", DIMS), rng("picked", "Opção marcada (0 = nenhuma)", 0, 5, 2)],
      render: (v) => {
        const opts = ["Ainda não aparece. Falamos de IA, mas sem objetivo definido.", "Há interesse da liderança e algumas ideias soltas.", "Há objetivos de IA definidos para algumas áreas.", "A IA faz parte do planejamento das principais áreas.", "A IA orienta a estratégia e o modelo de negócio."];
        return `<div style="display:grid;gap:18px;max-width:640px">\n  <div class="assess-top"><span class="assess-count">${v.q} <span class="assess-count-total">de 10</span></span><span class="assess-chip">${esc(v.dim)}</span></div>\n  <div class="assess-progress"><span style="--value:${v.q * 10}%"></span></div>\n  <p class="assess-question-text">Como a IA aparece na estratégia da empresa?</p>\n  <div class="assess-options">\n${opts.map((o, i) => `    <div class="assess-option"><input type="radio" name="pq" id="pq${i}"${i + 1 === v.picked ? " checked" : ""}><label for="pq${i}"><span class="assess-key">${i + 1}</span>${o}</label></div>`).join("\n")}\n  </div>\n</div>`;
      } },
    { name: "FAQ", group: "Conteúdo", controls: [rng("open", "Pergunta aberta (0 = nenhuma)", 0, 3, 1)],
      render: (v) => { const qa = [["Quanto custa a avaliação?", "Depende do porte e do escopo. Conte o contexto e enviamos uma proposta."], ["Preciso ter os dados organizados?", "Não. A avaliação começa justamente por aí."], ["Vocês também constroem?", "Sim, com parceiros de execução e a Thinkng liderando a arquitetura."]]; return `<div class="faq-list" style="max-width:640px">\n${qa.map(([q, a], i) => `  <details${i + 1 === v.open ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("\n")}\n</div>`; } },
    { name: "Logo", group: "Marca", controls: [sel("kind", "Peça", ["logo", "symbol", "wordmark", "app-icon"]), sel("on", "Fundo", ["escuro", "claro"]), rng("h", "Altura (px)", 16, 160, 40)],
      render: (v) => {
        const dark = v.on === "escuro";
        const file = v.kind === "app-icon" ? (dark ? "thinkng-app-icon.svg" : "thinkng-app-icon-light.svg") : `thinkng-${v.kind}${dark ? "-on-dark" : ""}.svg`;
        return `<img src="assets/logos/${file}" alt="Thinkng" style="height:${v.h}px;width:auto;display:block">`;
      }, bgFrom: (v) => (v.on === "claro" ? "light" : "bg") },
  ];

  // ───── UI
  const $ = (s, r = document) => r.querySelector(s);
  const list = $("#pg-list"), controls = $("#pg-controls"), stage = $("#pg-stage"), code = $("#pg-code"), title = $("#pg-title"), bgSel = $("#pg-bg");
  const groups = [...new Set(C.map((c) => c.group))];
  list.innerHTML = groups.map((g) => `<p class="pg-group">${g}</p>` + C.filter((c) => c.group === g).map((c) => `<a href="#${c.name}" data-name="${c.name}">${c.name}</a>`).join("")).join("");
  const BG = { bg: "var(--bg)", surface: "var(--surface)", raised: "var(--surface-raised)", light: "var(--light-section)", black: "#000000", white: "#ffffff" };
  let current, values;

  function draw() {
    const html = current.render(values);
    stage.className = "pg-stage" + (bgSel.value === "light" || bgSel.value === "white" ? " light-section" : "");
    stage.style.background = BG[bgSel.value];
    stage.innerHTML = html;
    code.textContent = html;
  }
  function select(name) {
    current = C.find((c) => c.name === name) || C[0];
    values = Object.fromEntries(current.controls.map((c) => [c.id, c.value]));
    title.textContent = current.name;
    list.querySelectorAll("a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.name === current.name));
    bgSel.value = current.bg ?? (current.bgFrom ? current.bgFrom(values) : "bg");
    controls.innerHTML = current.controls.map((c) => {
      const id = `ctl-${c.id}`;
      if (c.type === "select") return `<label class="field"><span class="field-label">${c.label}</span><select class="select" id="${id}">${c.options.map((o) => `<option${o === c.value ? " selected" : ""}>${o}</option>`).join("")}</select></label>`;
      if (c.type === "text") return `<label class="field"><span class="field-label">${c.label}</span><input class="input" id="${id}" value="${esc(c.value)}"></label>`;
      if (c.type === "range") return `<label class="field"><span class="field-label">${c.label} <output id="${id}-out">${c.value}</output></span><input type="range" id="${id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"></label>`;
      return `<label class="switch"><input type="checkbox" id="${id}"${c.value ? " checked" : ""}><span class="switch-track"></span>${c.label}</label>`;
    }).join("");
    current.controls.forEach((c) => {
      const el = $(`#ctl-${c.id}`);
      el.addEventListener("input", () => {
        values[c.id] = c.type === "check" ? el.checked : c.type === "range" ? Number(el.value) : el.value;
        if (c.type === "range") $(`#ctl-${c.id}-out`).textContent = el.value;
        if (current.bgFrom) bgSel.value = current.bgFrom(values);
        draw();
      });
    });
    draw();
  }
  bgSel.addEventListener("change", draw);
  $("#pg-copy").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(code.textContent); e.target.textContent = "Copiado"; setTimeout(() => (e.target.textContent = "Copiar HTML"), 1400); } catch {}
  });
  addEventListener("hashchange", () => select(decodeURIComponent(location.hash.slice(1))));
  select(decodeURIComponent(location.hash.slice(1)));
  window.THINKNG_PLAYGROUND = C.map((c) => c.name);
})();
