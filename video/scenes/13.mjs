// Developer: the client's menu, and the files everything is saved in.
import { readFileSync } from 'node:fs'
import { work } from '../lib.mjs'
export const account = 'dev'
export const journal = true
export async function play(f) {
  const { page, panelUrl, show, click, drag, voice, settle, hold, card } = f
  await page.goto(`${panelUrl}/admin/menu`)
  await page.getByRole('heading', { name: 'Menu', level: 1 }).waitFor()
  await show('menu')
  voice(0)
  settle()
  voice(1)
  await f.camera([page.getByRole('heading', { name: 'Menu', level: 1 }), page.getByText('Nothing hidden', { exact: false })], 1)
  await drag(page.getByRole('button', { name: /^Move Journal/ }), page.getByText('Nothing hidden', { exact: false }), 'drag', 11)
  hold(0.5)
  await click(page.getByRole('button', { name: 'Save', exact: true }), 'saved', null)
  hold(0.4)
  settle()
  voice(2)
  const quote = JSON.parse(readFileSync(`${work}/snapshot/schema/models/quote.json`, 'utf8'))
  const lines = ['{', `  "id": "${quote.id}",`, `  "apiKey": "${quote.apiKey}",`, `  "kind": "${quote.kind}",`, `  "label": "${quote.label}",`, '  "fields": [', ...quote.fields.map((x) => `    { "id": "${x.id}", "apiKey": "${x.apiKey}", … }`), '  ]', '}']
  card({ stagger: 0.09, html: `<div class="card__label" data-in>schema/models/quote.json</div><div class="card__cols" style="grid-template-columns:.8fr 1.6fr"><div class="card__code" data-in style="font-size:34px">schema/
├─ project.json
└─ models/
   ├─ hero.json
   ├─ page.json
   ├─ project.json
   └─ <span style="background:#fff;color:#111">quote.json</span></div><div class="card__code" style="font-size:32px">${lines.map((l) => `<div data-in>${l}</div>`).join('')}</div></div>` })
  settle(0.8)
}
