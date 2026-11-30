// Génère les icônes et écrans de démarrage Android à partir de assets/icon-fg.svg (nécessite Playwright).
// Usage : node scripts/icons.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const res = path.join(root, 'android/app/src/main/res');
const fg = fs.readFileSync(path.join(root, 'assets/icon-fg.svg'), 'utf8');
const BG = 'radial-gradient(circle at 50% 40%,#2c1210,#12090c 58%,#07080c)';
const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const bungee = fs.readFileSync(path.join(root, 'node_modules/@fontsource/bungee/files/bungee-latin-400-normal.woff2')).toString('base64');
const html = (w, h, body) => `<html><head><style>@font-face{font-family:B;src:url(data:font/woff2;base64,${bungee})}</style></head><body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;background:transparent">${body}</body></html>`;
const svgImg = (s) => `<img src="data:image/svg+xml;base64,${Buffer.from(fg).toString('base64')}" style="width:${s}px;height:${s}px;display:block">`;
const browser = await chromium.launch();
const page = await browser.newPage();
async function shot(file, w, h, body, transparent = true) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html(w, h, body));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(30);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
}
for (const [d, k] of Object.entries(dens)) {
  const s = Math.round(48 * k), f = Math.round(108 * k);
  const icon = (r) => `<div style="width:${s}px;height:${s}px;border-radius:${r};background:${BG};display:grid;place-items:center;overflow:hidden">${svgImg(s * 1.05)}</div>`;
  await shot(`${res}/mipmap-${d}/ic_launcher.png`, s, s, icon('22%'));
  await shot(`${res}/mipmap-${d}/ic_launcher_round.png`, s, s, icon('50%'));
  // icône adaptative : l'illustration tient dans la zone sûre (66/108)
  await shot(`${res}/mipmap-${d}/ic_launcher_foreground.png`, f, f, `<div style="width:${f}px;height:${f}px;display:grid;place-items:center">${svgImg(f * 0.72)}</div>`);
}
const splash = (w, h) => `<div style="width:${w}px;height:${h}px;background:radial-gradient(circle at 50% 45%,#2a110d,#07080c 60%);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:B,Impact,sans-serif">${svgImg(Math.min(w, h) * 0.42)}<div style="color:#fff;font-size:${Math.min(w, h) * 0.12}px;letter-spacing:2px;margin-top:-${Math.min(w, h) * 0.03}px">BASTON</div><div style="color:#ff5a3c;font-size:${Math.min(w, h) * 0.055}px;letter-spacing:${Math.min(w, h) * 0.02}px">INFINIE</div></div>`;
for (const dir of fs.readdirSync(res).filter((x) => x.startsWith('drawable'))) {
  const f = path.join(res, dir, 'splash.png');
  if (!fs.existsSync(f)) continue;
  const m = /drawable-(port|land)-(\w+)/.exec(dir);
  let w = 480, h = 320;
  if (m) { const base = m[1] === 'port' ? [320, 480] : [480, 320]; const k = dens[m[2]]; w = Math.round(base[0] * k); h = Math.round(base[1] * k); }
  await shot(f, w, h, splash(w, h), false);
}
await shot(path.join(root, 'assets/icon-512.png'), 512, 512, `<div style="width:512px;height:512px;border-radius:22%;background:${BG};display:grid;place-items:center;overflow:hidden">${svgImg(540)}</div>`);
await browser.close();
console.log('icônes générées');
