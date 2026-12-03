// The pictures of the example studio: drawn posters, no stock and no real brands.
import { mkdirSync } from 'node:fs'
import { chromium, work } from './lib.mjs'
const out = `${work}/art`
mkdirSync(out, { recursive: true })
const W = 1920, H = 1080, G = 1500, GH = 1000
const svg = (w, h, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`
const text = (x, y, s, fill, t, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${fill}" font-family="Inter Tight" font-weight="600" letter-spacing="${-s * 0.045}" ${extra}>${t}</text>`
const loaf = (x, y, r, a, b) => `<g transform="translate(${x} ${y})"><path d="M${-r} 0 A${r} ${r * 0.8} 0 0 1 ${r} 0 Z" fill="${a}"/>${[-0.5, 0, 0.5].map((k) => `<path d="M${k * r - r * 0.14} ${-r * 0.2} q${r * 0.14} ${-r * 0.22} ${r * 0.28} 0" transform="rotate(${k * 24})" stroke="${b}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`).join('')}</g>`
const arch = (x, y, w, h, f) => `<path d="M${x} ${y} V${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} V${y} Z" fill="${f}"/>`
const wheel = (x, y, r, c, sw = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${sw}"/>${Array.from({ length: 12 }, (_, i) => `<line x1="${x}" y1="${y}" x2="${x + r * Math.cos((i * Math.PI) / 6)}" y2="${y + r * Math.sin((i * Math.PI) / 6)}" stroke="${c}" stroke-width="3"/>`).join('')}`
const pics = {
  home: [W, H, '#e8b54a', `<rect x="0" y="0" width="960" height="540" fill="#1f3d36"/><circle cx="480" cy="540" r="540" fill="#d9582f"/><rect x="960" y="540" width="960" height="540" fill="#f1e7d4"/><path d="M1920 0 A540 540 0 0 1 1380 540 H1920 Z" fill="#2b4c9b"/><circle cx="1440" cy="810" r="170" fill="#16130f"/><path d="M0 540 A540 540 0 0 0 540 1080 H0 Z" fill="#f3c9b8"/>`],
  bakery: [W, H, '#c2410c', `${loaf(1180, 760, 470, '#f6dfb8', '#c2410c')}<rect x="640" y="760" width="1080" height="26" fill="#7c2608"/>${text(290, 330, 220, '#fbeedb', 'Harbour')}${text(296, 415, 60, '#f6b48a', 'Bakery, since 1962')}`],
  museum: [W, H, '#21463c', `${[0, 1, 2, 3, 4].map((i) => arch(180 + i * 330, 1080, 240, 620 + (i % 2) * 130, ['#e7d9b8', '#d98e5f', '#e7d9b8', '#7fae9a', '#e7d9b8'][i])).join('')}<circle cx="960" cy="230" r="120" fill="#e9b949"/>`],
  bikes: [W, H, '#1d4ed8', `${wheel(560, 660, 300, '#f4f1ea')}${wheel(1360, 660, 300, '#f4f1ea')}<path d="M560 660 L820 330 H1220 L960 660 Z M820 330 L960 660 M1360 660 L1200 270 H1290 M760 270 H880" stroke="#ffcf4a" stroke-width="26" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`],
  theatre: [W, H, '#2a1540', `<path d="M300 0 L0 1080 H820 Z" fill="#7c3aed" opacity=".75"/><path d="M1620 0 L1100 1080 H1920 V1000 Z" fill="#e0559a" opacity=".7"/><ellipse cx="960" cy="1010" rx="760" ry="130" fill="#f7d774"/><circle cx="960" cy="720" r="120" fill="#fdf3dc"/><path d="M800 1010 Q960 720 1120 1010 Z" fill="#fdf3dc"/>`],
  g1: [G, GH, '#f1e3c8', `${loaf(750, 640, 420, '#c2410c', '#f1e3c8')}`],
  g2: [G, GH, '#7c2608', `${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => loaf(230 + c * 350, 300 + r * 290, 130, ['#f6dfb8', '#f0a06a', '#fbeedb'][(r + c) % 3], '#7c2608')).join('')).join('')}`],
  g3: [G, GH, '#fbeedb', `<rect x="430" y="130" width="640" height="760" rx="18" fill="#c2410c"/>${text(500, 330, 130, '#fbeedb', 'Harbour')}${loaf(750, 760, 210, '#f6dfb8', '#c2410c')}`],
  g4: [G, GH, '#e7d9b8', `${[0, 1, 2].map((i) => arch(180 + i * 400, 1000, 320, 660 - i * 110, ['#21463c', '#d98e5f', '#7fae9a'][i])).join('')}`],
}
const browser = await chromium.launch()
for (const [name, [w, h, bg, body]] of Object.entries(pics)) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.goto('file://' + import.meta.dirname + '/blank.html')
  await page.setContent(`<style>@font-face{font-family:'Inter Tight';font-weight:100 900;src:url('file://${import.meta.dirname}/../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2')}body{margin:0}svg{display:block}</style>${svg(w, h, bg, body)}`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `${out}/${name}.png` })
  await page.close()
}
await browser.close()
