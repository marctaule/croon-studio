// Plays a scene in the real panel and site, keeping a still of each state: `node capture.mjs <scene>`.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium, freshUrl, op, panelUrl, siteUrl, size, work } from './lib.mjs'

const name = process.argv[2]
const scene = await import(`./scenes/${name}.mjs`)
for (const part of ['storage', 'media', 'schema']) {
  rmSync(join(work, 'croon', part), { recursive: true, force: true })
  cpSync(join(work, 'snapshot', part), join(work, 'croon', part), { recursive: true })
}
if (scene.fresh) for (const part of ['storage', 'media', 'schema']) {
  rmSync(join(work, 'fresh/croon', part), { recursive: true, force: true })
  cpSync(join(work, 'snapshot-fresh', part), join(work, 'fresh/croon', part), { recursive: true })
}
rmSync(join(work, 'croon/pro'), { recursive: true, force: true })
if (scene.pro) cpSync(join(work, 'pro-pkg/pro'), join(work, 'croon/pro'), { recursive: true })
const dir = join(work, 'scenes', name)
rmSync(dir, { recursive: true, force: true })
mkdirSync(dir, { recursive: true })

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: size, deviceScaleFactor: 2, reducedMotion: 'reduce', storageState: JSON.parse(readFileSync(join(work, `session-${scene.account ?? 'editor'}.json`), 'utf8')) })
const admin = await browser.newContext({ storageState: join(work, 'session-admin.json') })
let page = await context.newPage()
const steps = []
let count = 0
async function still(label, options = {}) {
  const target = options.page ?? page
  await target.waitForLoadState('networkidle')
  await target.waitForTimeout(options.wait ?? 350)
  const file = `${String(++count).padStart(3, '0')}-${label}.png`
  await target.screenshot({ path: join(dir, file), animations: 'disabled', caret: 'hide', fullPage: options.tall ?? false })
  return file
}
const box = async (locator) => locator.boundingBox()
async function around(locators) {
  const boxes = (await Promise.all([locators].flat().map(box))).filter(Boolean)
  const x = Math.min(...boxes.map((b) => b.x)), y = Math.min(...boxes.map((b) => b.y))
  return { x, y, width: Math.max(...boxes.map((b) => b.x + b.width)) - x, height: Math.max(...boxes.map((b) => b.y + b.height)) - y }
}
async function hideJournal() {
  const { navigation, models } = await film.op('schema.get')
  const journal = models.find((each) => each.apiKey === 'post').id
  const items = navigation.items.map((item) => ({ ...item, ...(item.items && { items: item.items.filter((child) => child.model !== journal) }) }))
  await film.op('navigation.update', { items, hidden: [journal] })
}
const film = {
  get page() { return page },
  context, panelUrl, siteUrl, op: (n, d, url) => op(admin.request, n, d, url), ownOp: (n, d) => op(context.request, n, d), freshUrl, browser, admin,
  showStill: (file, focus, tall = false) => steps.push({ kind: 'show', still: file, focus, tall }),
  get main() { return page.getByRole('main') },
  still, around,
  voice: (seg) => steps.push({ kind: 'voice', seg }),
  settle: (extra = 0) => steps.push({ kind: 'settle', extra }),
  hold: (seconds) => steps.push({ kind: 'hold', seconds }),
  card: (card) => steps.push({ kind: 'card', ...card }),
  async show(label, focus, options) { steps.push({ kind: 'show', still: await still(label, options), focus: focus && (await around(focus)), tall: options?.tall ?? false }) },
  pan: (to, seconds) => steps.push({ kind: 'pan', to, seconds }),
  camera: async (focus, seconds = 1.2) => steps.push({ kind: 'camera', focus: focus && (await around(focus)), seconds }),
  zoom: (focus, seconds) => steps.push({ kind: 'camera', focus, seconds }),
  async click(locator, label, focus, after = async () => {}) {
    await locator.scrollIntoViewIfNeeded()
    const b = await box(locator)
    const at = { x: b.x + Math.min(b.width / 2, 160), y: b.y + b.height / 2 }
    await page.mouse.click(at.x, at.y)
    await after()
    steps.push({ kind: 'click', ...at, still: await still(label), focus: focus && (await around(focus)) })
  },
  async type(text, label, per = 2, rate = 0.055) {
    const stills = []
    for (let i = 0; i < text.length; i += per) {
      await page.keyboard.type(text.slice(i, i + per))
      stills.push(await still(`${label}${i}`, { wait: 60 }))
    }
    steps.push({ kind: 'type', stills, per, rate })
  },
  async drag(handle, target, label, parts = 9, dy = 0) {
    const a = await box(handle), b = await box(target)
    const from = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, to = { x: a.x + a.width / 2, y: b.y + b.height / 2 + dy }
    await page.mouse.move(from.x, from.y)
    await page.mouse.down()
    const frames = []
    for (let i = 1; i <= parts; i++) {
      const at = { x: from.x, y: from.y + ((to.y - from.y) * i) / parts }
      await page.mouse.move(at.x, at.y, { steps: 3 })
      frames.push({ ...at, still: await still(`${label}${i}`, { wait: 120 }) })
    }
    await page.mouse.up()
    await page.waitForTimeout(300)
    steps.push({ kind: 'drag', from, frames, still: await still(`${label}-end`) })
  },
}
// The client's menu leaves Journal out, as scene 13 shows it being hidden.
if (!scene.journal) await hideJournal()
await scene.play(film)
writeFileSync(join(dir, 'steps.json'), JSON.stringify({ steps }))
await browser.close()
console.log(name, count, 'stills')
