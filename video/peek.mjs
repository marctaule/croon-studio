import { chromium, panelUrl, siteUrl, size, work } from './lib.mjs'
const b = await chromium.launch(); const c = await b.newContext({ viewport: size, storageState: `${work}/session.json`, reducedMotion: 'reduce' }); const p = await c.newPage()
const shots = { dash: `${panelUrl}/admin`, project: `${panelUrl}/admin/content/project`, page: `${panelUrl}/admin/content/page`, models: `${panelUrl}/admin/models`, site: siteUrl }
for (const [k, u] of Object.entries(shots)) { await p.goto(u); await p.waitForLoadState('networkidle'); await p.waitForTimeout(500); await p.screenshot({ path: `${work}/peek-${k}.png` }) }
await p.goto(shots.project); await p.getByRole('link', { name: /Harbour Bakery/ }).first().click(); await p.waitForTimeout(1500); await p.screenshot({ path: `${work}/peek-record.png` })
console.log(await p.getByRole('button').allInnerTexts())
await p.goto(shots.page); await p.getByRole('link', { name: /^Home/ }).first().click(); await p.waitForTimeout(1500); await p.screenshot({ path: `${work}/peek-home.png` }); console.log((await p.getByRole('button').evaluateAll(l=>l.map(e=>e.getAttribute('aria-label')||e.innerText))).join(' | '))
await b.close()
