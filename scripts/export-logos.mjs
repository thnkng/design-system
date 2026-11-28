// Exporta os logos SVG de assets/logos/ para PNG em vários tamanhos e gera o favicon.ico.
// Usa o Chrome ou o Edge instalados (modo headless): nenhuma dependência.
// Os PNGs ficam no repositório; rode de novo só quando um SVG mudar.
//
// Uso: node scripts/export-logos.mjs        (CHROME=/caminho/do/navegador para escolher)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, mkdtempSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logos = join(root, "assets/logos");
const out = join(logos, "png");

const browser = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("Chrome ou Edge não encontrado. Defina CHROME=/caminho/do/navegador.");

const ratio = (file) => {
  const [, , w, h] = readFileSync(join(logos, file), "utf8").match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  return w / h;
};

// [svg, pasta, prefixo do arquivo, modo, tamanhos]. modo "h" = tamanhos são alturas; "sq" = quadrado.
const jobs = [
  ["thinkng-logo-on-dark.svg", "logo-on-dark", "thinkng-logo-on-dark", "h", [24, 32, 40, 48, 64, 80, 120, 160, 240, 320]],
  ["thinkng-logo.svg", "logo-on-light", "thinkng-logo", "h", [24, 32, 40, 48, 64, 80, 120, 160, 240, 320]],
  ["thinkng-symbol-on-dark.svg", "symbol-on-dark", "thinkng-symbol-on-dark", "sq", [16, 32, 48, 64, 128, 256, 512, 1024]],
  ["thinkng-symbol.svg", "symbol-on-light", "thinkng-symbol", "sq", [16, 32, 48, 64, 128, 256, 512, 1024]],
  ["thinkng-wordmark-on-dark.svg", "wordmark-on-dark", "thinkng-wordmark-on-dark", "h", [24, 40, 80, 160]],
  ["thinkng-wordmark.svg", "wordmark-on-light", "thinkng-wordmark", "h", [24, 40, 80, 160]],
  ["thinkng-app-icon.svg", "app-icon", "thinkng-app-icon", "sq", [16, 32, 48, 180, 192, 256, 512, 1024]],
  ["thinkng-app-icon-light.svg", "app-icon-light", "thinkng-app-icon-light", "sq", [180, 192, 512, 1024]],
];
// Filtro opcional: `node scripts/export-logos.mjs symbol` exporta só as pastas cujo nome contém "symbol" e não apaga as outras.
const only = process.argv[2];
if (only) jobs.splice(0, jobs.length, ...jobs.filter((j) => j[1].includes(only)));
// Avatares para redes sociais: símbolo centralizado em fundo sólido (sem cantos arredondados; a rede recorta).
const avatars = [
  ["thinkng-symbol-on-dark.svg", "#26282B", "thinkng-avatar-dark"],
  ["thinkng-symbol.svg", "#F5F0E8", "thinkng-avatar-light"],
];

if (!only) rmSync(out, { recursive: true, force: true });
else for (const j of jobs) rmSync(join(out, j[1]), { recursive: true, force: true });
const tmp = mkdtempSync(join(tmpdir(), "tk-logos-"));
let n = 0;
const shot = (html, w, h, file) => {
  const page = join(tmp, `p${n++}.html`);
  writeFileSync(page, `<!doctype html><html><head><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:transparent}</style></head><body>${html}</body></html>`);
  mkdirSync(dirname(file), { recursive: true });
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--default-background-color=00000000", `--window-size=${w},${h}`, `--screenshot=${file}`, pathToFileURL(page).href,
  ], { stdio: "ignore" });
};
const img = (svg, w, h, extra = "") => `<img src="${pathToFileURL(join(logos, svg)).href}" style="display:block;width:${w}px;height:${h}px${extra}">`;

for (const [svg, dir, prefix, mode, sizes] of jobs) {
  const r = ratio(svg);
  for (const s of sizes) {
    const h = s;
    const w = mode === "sq" ? s : Math.round(s * r);
    shot(img(svg, w, h), w, h, join(out, dir, mode === "sq" ? `${prefix}-${s}.png` : `${prefix}-h${s}.png`));
  }
}
for (const [svg, bg, prefix] of only ? [] : avatars) {
  for (const s of [400, 800]) {
    const inner = Math.round(s * 0.62);
    shot(`<div style="width:${s}px;height:${s}px;background:${bg};display:grid;place-items:center">${img(svg, inner, inner)}</div>`, s, s, join(out, "avatar", `${prefix}-${s}.png`));
  }
}

// favicon.ico com 16, 32 e 48 px (PNGs embutidos)
if (!only) writeIco();
function writeIco() {
const icoSizes = [16, 32, 48];
const pngs = icoSizes.map((s) => readFileSync(join(out, "app-icon", `thinkng-app-icon-${s}.png`)));
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((p, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(icoSizes[i] % 256, e); header.writeUInt8(icoSizes[i] % 256, e + 1);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(p.length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += p.length;
});
writeFileSync(join(out, "app-icon", "favicon.ico"), Buffer.concat([header, ...pngs]));
}
rmSync(tmp, { recursive: true, force: true });
console.log(`${n} PNGs + favicon.ico em assets/logos/png/ (via ${browser})`);
