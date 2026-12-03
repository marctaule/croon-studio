// After seed.mjs: the developer and the client's editor, in both Croons, and the snapshots the scenes start from.
import { cpSync, rmSync } from 'node:fs'
import { chromium, freshUrl, op, panelUrl, person, work } from './lib.mjs'
const restore = (from, to) => { for (const part of ['storage', 'media', 'schema']) { rmSync(`${work}/${to}/${part}`, { recursive: true, force: true }); cpSync(`${work}/${from}/${part}`, `${work}/${to}/${part}`, { recursive: true }) } }
const browser = await chromium.launch()
async function join(url, request, email, name, role) {
  const { link } = await op(request, 'users.invite', { email, name, role }, url)
  const context = await browser.newContext()
  const used = await context.request.post(`${url}/api/auth/links/${link.secret}`, { headers: { Origin: url }, data: { name, password: person.password } })
  if (!used.ok()) throw new Error(await used.text())
  return context
}
const admin = await browser.newContext()
const login = async (url) => admin.request.post(`${url}/api/auth/login`, { headers: { Origin: url }, data: { email: person.email, password: person.password } })

// The studio.
restore('snapshot', 'croon')
console.log((await login(panelUrl)).status())
const schema = await op(admin.request, 'schema.get')
const nav = schema.navigation ?? (await op(admin.request, 'navigation.get')).navigation
console.log(JSON.stringify(nav).slice(0, 900))
const dev = await join(panelUrl, admin.request, 'dana@example.com', 'Dana Reyes', 'developer')
const editor = await join(panelUrl, admin.request, 'clara@example.com', 'Clara Linden', 'editor')

// The empty Croon.
const done = await admin.request.post(`${freshUrl}/api/install`, { headers: { Origin: freshUrl }, data: { environment: 'development', schemaEditing: 'open', database: { driver: 'sqlite', prefix: 'croon_' }, admin: person } })
console.log('fresh', done.status(), (await done.text()).slice(0, 200))
await login(freshUrl)
await op(admin.request, 'project.settings.update', { name: 'Studio Marlow' }, freshUrl)
await op(admin.request, 'locales.update', { locales: [{ code: 'en', name: 'English', status: 'public' }, { code: 'es', name: 'Español', status: 'public' }] }, freshUrl).catch((e) => console.log(String(e).slice(0, 300)))
const freshDev = await join(freshUrl, admin.request, 'dana@example.com', 'Dana Reyes', 'developer')
const merged = async (...contexts) => ({ cookies: (await Promise.all(contexts.map((c) => c.cookies()))).flat(), origins: [] })
import { writeFileSync } from 'node:fs'
writeFileSync(`${work}/session-admin.json`, JSON.stringify(await merged(admin)))
writeFileSync(`${work}/session-dev.json`, JSON.stringify(await merged(dev, freshDev)))
writeFileSync(`${work}/session-editor.json`, JSON.stringify(await merged(editor)))
await browser.close()
for (const [from, to] of [['croon', 'snapshot'], ['fresh/croon', 'snapshot-fresh']]) { rmSync(`${work}/${to}`, { recursive: true, force: true }); for (const part of ['storage', 'media', 'schema']) cpSync(`${work}/${from}/${part}`, `${work}/${to}/${part}`, { recursive: true }) }
console.log('ready')
