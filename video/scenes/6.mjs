// Pro: field types, a conditional field, forms, exports.
export const pro = true
export async function play(f) {
  const { page, panelUrl, show, click, voice, settle, hold, card, op, context } = f
  const { model } = await op('models.create', { apiKey: 'caseStudy', kind: 'collection', label: 'Case studies', publicRead: true })
  const add = async (apiKey, type, label, more = {}) => (await op('fields.create', { modelId: model.id, apiKey, type, label, ...more })).field
  const title = await add('title', 'text', 'Title')
  await op('models.update', { id: model.id, titleField: title.id })
  const types = JSON.stringify((await op('schema.get')).typeOrigins)
  console.log(types)
  const featured = await add('featured', 'boolean', 'Show on the home page')
  await add('headline', 'text', 'Home page headline', { condition: { field: featured.id, values: [true] } })
  await add('story', 'structuredText', 'Story')
  await add('results', 'table', 'Results')
  await add('film', 'video', 'Film')
  await add('widget', 'code', 'Booking widget', { settings: { editors: ['editor'] } })
  const { record } = await op('records.create', { modelId: model.id, values: {
    title: 'Harbour Bakery, one year on', featured: false,
    story: { schema: 'croon-st-1', document: { type: 'doc', content: [
      { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'What changed' }] },
      { type: 'paragraph', content: [{ type: 'text', text: 'A year later, the new identity is on every bag, and the ' }, { type: 'text', text: 'queue goes round the corner', marks: [{ type: 'bold' }] }, { type: 'text', text: '.' }] } ] } },
    results: { columns: ['Measure', 'Before', 'After'], rows: [['Loaves a day', '140', '320'], ['Online orders', '0', '45'], ['Shops', '1', '2']] },
    film: (await op('video.lookup', { url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' })).video,
    widget: { language: 'html', code: '<script src="https://example.com/book.js" async></script>\n' },
  } })
  const { model: form } = await op('models.create', { apiKey: 'contact', kind: 'form', label: 'New project' })
  for (const [apiKey, type, label] of [['name', 'text', 'Name'], ['email', 'email', 'Email'], ['message', 'longText', 'Message']]) await op('fields.create', { modelId: form.id, apiKey, type, label, ...(type === 'longText' ? { settings: { format: 'plain' } } : {}) })
  for (const [name, email, message] of [['Nora Quinn', 'nora@example.com', 'We are opening a small theatre and need a website.'], ['Pau Serra', 'pau@example.com', 'Could you draw a label for our olive oil?'], ['Ines Roca', 'ines@example.com', 'A new logo for a climbing school.']]) {
    const sent = await context.request.post(`${panelUrl}/api/forms/contact`, { data: { name, email, message } })
    if (!sent.ok()) console.log(await sent.text())
  }
  const line = (t, c = '') => `<div class="card__line ${c}" data-in>${t}</div>`
  card({ html: line('Some projects') + line('need more.') })
  hold(0.1); voice(0); settle()
  voice(1)
  card({ html: line('Croon Pro.') })
  settle(0.15)
  await page.goto(`${panelUrl}/admin/content/caseStudy/${record.id}`)
  await page.getByRole('heading', { name: /Harbour Bakery, one/ }).waitFor()
  await page.waitForTimeout(1200)
  voice(2)
  await show('study', null, { wait: 800 })
  hold(0.9)
  await page.getByText('Booking widget').first().scrollIntoViewIfNeeded()
  await show('fields', null, { wait: 900 })
  hold(1.3)
  await page.getByText('Show on the home page').first().scrollIntoViewIfNeeded()
  await page.evaluate(() => document.querySelector('main')?.scrollTo?.(0, 0))
  await show('top', null, { wait: 500 })
  const toggle = page.getByRole('switch', { name: /Show on the home page/ }).or(page.getByRole('checkbox', { name: /Show on the home page/ })).first()
  await click(toggle, 'conditional', [toggle, page.getByRole('heading', { name: /Harbour Bakery, one/ })], () => page.getByText('Home page headline').first().waitFor())
  hold(0.8)
  settle()
  voice(3)
  await page.goto(`${panelUrl}/admin/forms`)
  await page.getByRole('row', { name: /New project/ }).waitFor()
  await page.getByRole('row', { name: /New project/ }).getByRole('link').first().click()
  await page.getByRole('row', { name: /Nora/ }).waitFor()
  await show('forms', [page.getByRole('heading', { name: 'New project' }), page.getByRole('row', { name: /Nora/ })])
  await click(page.getByRole('row', { name: /Nora/ }).getByRole('cell').last(), 'submission', null, () => page.getByRole('dialog').waitFor())
  hold(0.6)
  settle(0.2)
  voice(4)
  await page.goto(`${panelUrl}/admin/content/project`)
  await page.getByRole('row', { name: /Harbour/ }).waitFor()
  await show('list', [page.getByRole('heading', { name: 'Projects' }), page.getByRole('row', { name: /Northwind/ })])
  const dialog = page.getByRole('dialog', { name: /Export/ })
  await click(page.getByRole('button', { name: 'Export' }), 'export', dialog, () => dialog.waitFor())
  hold(0.5)
  const download = page.waitForEvent('download', { timeout: 15000 }).catch(() => null)
  await click(dialog.getByRole('button', { name: 'Export', exact: true }), 'done', dialog, async () => { await download; await page.waitForTimeout(400) })
  hold(0.9)
  settle(0.6)
}
