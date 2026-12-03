import { chromium, panelUrl, size, work } from './lib.mjs'
const b = await chromium.launch(); const c = await b.newContext({ viewport: size, storageState: `${work}/session.json`, reducedMotion: 'reduce' }); const p = await c.newPage()
const shot = async (k) => { await p.waitForLoadState('networkidle'); await p.waitForTimeout(500); await p.screenshot({ path: `${work}/p2-${k}.png` }) }
for (const [k, u] of Object.entries({ blocks: '/blocks', menu: '/menu', team: '/team' })) { await p.goto(panelUrl + '/admin' + u); await shot(k) }
await p.goto(panelUrl + '/admin/models'); await p.getByRole('button', { name: 'New model' }).first().click(); await shot('newmodel'); await p.keyboard.press('Escape')
await p.goto(panelUrl + '/admin/blocks'); await p.getByRole('main').getByRole('link', { name: /Quote/ }).click(); await shot('quote')
await p.goto(panelUrl + '/admin/models'); await p.getByRole('main').getByRole('link', { name: /^Pages/ }).click(); await p.waitForTimeout(800); await p.getByRole('button', { name: /^(Edit )?Sections/ }).first().click().catch((e) => console.log('sections', e.message.slice(0, 200))); await shot('sections')
await p.goto(panelUrl + '/admin/team'); await p.getByRole('button', { name: 'Invite' }).first().click().catch((e) => console.log(e.message.slice(0, 100))); await shot('invite')
await b.close()
