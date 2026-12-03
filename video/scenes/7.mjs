// Pro: editorial AI. The panel is the real one; the provider's answers are written here (no provider is called).
export const pro = true
const english = {
  title: 'A season for the Riverside Theatre',
  summary: 'For its twentieth season, the Riverside Theatre asked us for a website that shows everything on stage, from opening nights to school matinees, and lets people find a seat without calling the box office first.',
  description: '<p>We drew one calendar for every stage, and gave each play a page of its own.</p>',
  seo: { title: 'Riverside Theatre website', description: 'A calendar and a booking path for a theatre’s twentieth season.' },
}
const shorter = 'A website that shows everything on stage, and takes people straight to their seat.'
const spanish = {
  [english.title]: 'Una temporada para el Riverside Theatre', [shorter]: 'Una web que muestra todo lo que pasa en escena y lleva al público directo a su butaca.',
  [english.description]: '<p>Dibujamos un calendario para todos los escenarios y dimos a cada obra su propia página.</p>',
  [english.seo.title]: 'Web del Riverside Theatre', [english.seo.description]: 'Un calendario y un camino a la reserva para la vigésima temporada de un teatro.',
}
export async function play(f) {
  const { page, panelUrl, show, click, voice, settle, hold, op } = f
  await op('ai.update', { provider: 'anthropic', model: '', key: 'sk-ant-api03-film-0123456789abcdefWXYZ' })
  await f.ownOp('ai.notice.seen')
  const { models } = await op('schema.get')
  const model = models.find((each) => each.apiKey === 'project')
  const { record } = await op('records.create', { modelId: model.id, locales: ['en', 'es'], values: { title: { en: english.title }, slug: 'riverside-theatre', summary: { en: english.summary }, description: { en: english.description }, seo: { en: english.seo } } })
  const waiting = []
  let propose = true
  await page.route('**/api/admin/ai.text', async (route) => {
    const { text } = route.request().postDataJSON()
    await new Promise((resolve) => waiting.push(resolve))
    if (!propose && !spanish[text]) console.log('missing', text)
    await route.fulfill({ json: { text: propose ? shorter : spanish[text] } })
  })
  const release = async () => { while (!waiting.length) await page.waitForTimeout(20); waiting.shift()() }
  await page.goto(`${panelUrl}/admin/content/project/${record.id}`)
  await page.getByRole('heading', { name: english.title }).waitFor()
  await show('record')
  hold(0.2)
  voice(0)
  const box = page.getByRole('region', { name: 'AI proposal for Summary' })
  const summary = page.getByRole('textbox', { name: /^Summary/ })
  const ai = page.getByRole('button', { name: 'AI for Summary' })
  await click(ai, 'menu', null, () => page.getByRole('menu').waitFor())
  await click(page.getByRole('menuitem', { name: 'Shorten…' }), 'ask', [box, summary])
  await click(box.getByRole('button', { name: 'Propose', exact: true }), 'asking', [box, summary])
  await release()
  await box.getByText(shorter).waitFor()
  await show('proposal', [box, summary])
  hold(0.9)
  await click(box.getByRole('button', { name: 'Accept' }), 'accepted', [f.main.getByRole('tab', { name: /English/ }), summary])
  settle()
  propose = false
  voice(1)
  await click(f.main.getByRole('tab', { name: /Español/ }), 'empty', null)
  const dialog = page.getByRole('dialog', { name: /Translate into/ })
  await click(page.getByRole('button', { name: 'Translate with AI…' }), 'dialog', dialog, () => dialog.waitFor())
  const total = 5, status = dialog.getByRole('status')
  await click(dialog.getByRole('button', { name: 'Translate', exact: true }), 'translating', dialog, () => status.getByText(`Translating 0 of ${total}…`).waitFor())
  for (let i = 1; i <= total; i++) { await release(); await status.getByText(i < total ? `Translating ${i} of ${total}…` : `Translated ${total} of ${total}.`).waitFor(); if (i % 2) await show(`done${i}`, dialog) }
  settle()
  voice(2)
  await click(dialog.locator('footer').getByRole('button', { name: 'Close' }), 'translated', [f.main.getByRole('tab', { name: /Español/ }), page.getByRole('textbox', { name: 'Title' }).first(), page.getByLabel(/^Summary/).first()])
  hold(1.4)
  await click(page.getByRole('button', { name: 'Save draft' }), 'saved', null, () => page.getByText('Draft saved').waitFor())
  settle(0.8)
}
