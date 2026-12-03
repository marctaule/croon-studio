// Installs the throwaway Croon with the example project, and gives it the texts and
// pictures of a believable studio. Run once, with serve.sh running.
import { cpSync, rmSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { chromium, op, panelUrl, person, siteUrl, work } from './lib.mjs'

const browser = await chromium.launch()
const context = await browser.newContext()
const request = context.request
const H = { Origin: panelUrl }
const installed = await request.post(`${panelUrl}/api/install`, { headers: H, data: { environment: 'production', schemaEditing: 'open', database: { driver: 'sqlite', prefix: 'croon_' }, admin: person, example: true } })
if (!installed.ok()) throw new Error(await installed.text())
await request.post(`${panelUrl}/api/auth/login`, { headers: H, data: { email: person.email, password: person.password } })

// The example's second language is drawn by lot: the video's is Spanish (`run` again until it is).
if (!JSON.stringify(await (await request.get(`${panelUrl}/api/content`)).json()).includes('"es"')) process.exit(3)

async function upload(name, alt) {
  const buffer = readFileSync(`${work}/art/${name}.png`)
  const start = await (await request.post(`${panelUrl}/api/admin/uploads`, { headers: H, data: { name: `${name}.png`, size: buffer.length } })).json()
  for (let offset = 0; offset < buffer.length; offset += start.chunkBytes) {
    const sent = await request.post(`${panelUrl}/api/admin/uploads/${start.upload.id}`, { headers: H, multipart: { offset: String(offset), chunk: { name: 'chunk', mimeType: 'application/octet-stream', buffer: buffer.subarray(offset, offset + start.chunkBytes) } } })
    if (!sent.ok()) throw new Error(await sent.text())
  }
  const { asset } = await op(request, 'assets.create', { upload: start.upload.id })
  await op(request, 'assets.update', { id: asset.id, alt: { en: alt } })
  return asset.id
}
const art = {}
for (const [name, alt] of Object.entries({ home: 'Geometric shapes', bakery: 'Harbour Bakery poster', museum: 'Arches of the Linden Museum', bikes: 'A Northwind bike', theatre: 'A stage with two spotlights', g1: 'A loaf of bread', g2: 'A pattern of loaves', g3: 'The bakery’s poster', g4: 'Three arches' })) art[name] = await upload(name, alt)

const { models } = await op(request, 'schema.get')
const model = Object.fromEntries(models.map((each) => [each.apiKey, each]))
const list = async (key) => (await op(request, 'records.list', { modelId: model[key].id })).records
const all = async (key) => Promise.all((await list(key)).map(async ({ id }) => (await op(request, 'records.get', { id })).record))
const set = (id, values) => op(request, 'records.update', { id, values, publish: true })
const both = (en, es) => ({ en, es })

const projects = await all('project')
const project = (slug) => projects.find((each) => each.draft.slug === slug || JSON.stringify(each.draft.slug).includes(slug))
await set(project('harbour-bakery').id, {
  summary: both('A bakery by the port wanted to look as good as its bread.', 'Una panadería del puerto que quería verse tan bien como su pan.'),
  description: both('<h2>A loaf, a wordmark, a colour</h2><p>We drew one simple shape and let it work everywhere: on the shop window, on the paper bags, and on the website.</p><blockquote><p>They kept everything we loved and made it easier to recognise.</p></blockquote>', '<h2>Un pan, un logotipo, un color</h2><p>Dibujamos una forma simple que funciona en todas partes: en el escaparate, en las bolsas y en la web.</p>'),
  cover: art.bakery, gallery: [art.g1, art.g2], brandColor: '#c2410c',
})
await set(project('linden-museum').id, { summary: both('A calm website for a museum full of light.', 'Una web tranquila para un museo lleno de luz.'), cover: art.museum, gallery: [art.g4], brandColor: '#21463c' })
await set(project('northwind').id, { summary: both('A printed catalogue that sends people out to ride.', 'Un catálogo impreso que invita a salir a pedalear.'), cover: art.bikes, gallery: [], brandColor: '#1d4ed8', featured: true })
await op(request, 'records.delete', { id: project('in-progress').id })

const pages = await all('page')
const home = pages.find((each) => JSON.stringify(each.draft.slug).includes('home'))
const sections = home.draft.sections
const translate = (list, texts) => list.map((block, index) => {
  const kind = models.find((each) => each.id === block.type)
  return { ...block, values: { ...block.values, ...(texts[kind.apiKey] ?? {}) } }
})
const english = { hero: { heading: 'We design things people keep', intro: 'A small studio for brands, websites, and the pictures that go with them.', image: art.home, buttonLabel: 'See a project' }, textBlock: { body: '<p>We work with bakeries, museums, and bike shops. Same care, every time.</p>' }, galleryBlock: { images: [art.g3, art.g4, art.g2], caption: 'Recent work from the studio' }, quote: { text: 'They listened first, and drew second.', author: 'Clara Linden, Linden Museum' } }
const spanish = { hero: { ...english.hero, heading: 'Diseñamos cosas que se quedan', intro: 'Un estudio pequeño de marcas, webs e ilustración.', buttonLabel: 'Ver un proyecto' }, textBlock: { body: '<p>Trabajamos con panaderías, museos y tiendas de bicis. Con el mismo cuidado.</p>' }, galleryBlock: { ...english.galleryBlock, caption: 'Trabajo reciente del estudio' }, quote: { text: 'Primero escucharon y después dibujaron.', author: 'Clara Linden, Linden Museum' } }
await set(home.id, { sections: { en: translate(sections.en, english), es: translate(sections.es, spanish) }, seo: both({ title: 'Studio Marlow', description: 'A small studio for brands, websites, and pictures.' }, { title: 'Studio Marlow', description: 'Un estudio pequeño de marcas, webs e ilustración.' }) })

const settings = (await all('siteSettings'))[0]
await set(settings.id, { siteName: 'Studio Marlow', tagline: both('Brands, websites, and pictures', 'Marcas, webs e ilustración'), contactEmail: 'hello@example.com' })
const services = await all('service')
for (const [slug, en, es] of [['branding', 'A name, a shape, and a voice that fit.', 'Un nombre, una forma y una voz que encajan.'], ['web-design', 'Websites drawn from scratch, for each client.', 'Webs dibujadas desde cero para cada cliente.'], ['illustration', 'Pictures with the same idea behind them.', 'Imágenes con la misma idea detrás.']]) await set(services.find((each) => JSON.stringify(each.draft.slug).includes(slug)).id, { summary: both(en, es) })
const posts = await all('post')
for (const post of posts) await op(request, 'records.delete', { id: post.id })
await op(request, 'previews.settings.update', { entryUrl: `${siteUrl}/api/preview` })
await op(request, 'project.note.update', { note: 'Welcome to Studio Marlow.' }).catch((e) => console.log(String(e).slice(0, 120)))
await op(request, 'project.settings.update', { name: 'Studio Marlow' }).catch((e) => console.log(String(e).slice(0, 200)))
await context.storageState({ path: `${work}/session.json` })
await browser.close()
execFileSync('python3', ['-c', `
import sqlite3
db=sqlite3.connect('${work}/croon/storage/database.sqlite')
for (t,) in db.execute("select name from sqlite_master where type='table'").fetchall():
    if t.endswith('_records') or t.endswith('_assets'): db.execute(f'update {t} set sample=0')
db.commit()`])
rmSync(`${work}/snapshot`, { recursive: true, force: true })
for (const part of ['storage', 'media', 'schema']) cpSync(`${work}/croon/${part}`, `${work}/snapshot/${part}`, { recursive: true })
console.log('seeded', art)
