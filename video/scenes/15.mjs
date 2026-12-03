// Agents: a client connects ChatGPT, asks for a project, and publishes it. The chat is drawn (`chat.html`);
// the consent, the MCP calls, and the records they make are real.
import { createHash, randomBytes } from 'node:crypto'
import { here } from '../lib.mjs'
export const account = 'editor'
export async function play(f) {
  const { panelUrl, siteUrl, context, show, click, type, voice, settle, hold, op } = f
  const panel = f.page
  const chat = `file://${here}/chat.html`

  // The OAuth client, as ChatGPT's connector registers itself; its address is never reached.
  const redirect = 'https://chatgpt.com/connector_platform_oauth_redirect'
  const { client_id } = await (await context.request.post(`${panelUrl}/api/oauth/register`, { data: { client_name: 'ChatGPT', redirect_uris: [redirect] } })).json()
  const verifier = randomBytes(40).toString('base64url')
  const asked = new URL(`${panelUrl}/admin/authorize`)
  for (const [k, v] of Object.entries({ response_type: 'code', client_id, redirect_uri: redirect, state: 'x', code_challenge: createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256' })) asked.searchParams.set(k, v)
  let code
  await panel.route('https://chatgpt.com/**', async (route) => {
    code = new URL(route.request().url()).searchParams.get('code')
    await route.fulfill({ contentType: 'text/html', body: '<!doctype html><body style="background:#fff">' })
  })

  await panel.goto(chat)
  await show('chat')
  voice(0)
  settle()
  voice(1)
  await panel.goto(asked.href)
  await panel.getByRole('button', { name: 'Connect' }).waitFor()
  await show('consent', panel.locator('form, [class*=card], main').first())
  hold(1.3)
  const { x, y, width, height } = await panel.getByRole('button', { name: 'Connect' }).boundingBox()
  await click(panel.getByRole('button', { name: 'Connect' }), 'sent', null, async () => {
    while (!code) await panel.waitForTimeout(50)
    await panel.goto(chat)
    await panel.evaluate(() => connected())
  })
  settle()
  const token = await (await context.request.post(`${panelUrl}/api/oauth/token`, { form: { grant_type: 'authorization_code', code, redirect_uri: redirect, client_id, code_verifier: verifier } })).json()
  if (!token.access_token) throw new Error(JSON.stringify(token))
  const call = async (name, args) => {
    const response = await f.admin.request.post(`${panelUrl}/api/mcp`, { headers: { Authorization: `Bearer ${token.access_token}`, 'MCP-Protocol-Version': '2025-06-18', Accept: 'application/json, text/event-stream' }, data: { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } } })
    const body = await response.json()
    if (body.error || body.result?.isError) throw new Error(JSON.stringify(body).slice(0, 600))
    return body.result.structuredContent ?? JSON.parse(body.result.content[0].text)
  }
  const { models } = await op('schema.get')
  const project = models.find((each) => each.apiKey === 'project')
  const assets = (await op('assets.list', {})).assets
  const poster = assets.find((each) => /theatre/.test(each.name ?? each.file ?? JSON.stringify(each)))

  const send = panel.getByRole('button', { name: 'Send' })
  voice(2)
  await panel.getByLabel('Message').focus()
  await type('Add a project for the Riverside Theatre, in English and Spanish, as a draft.', 'ask', 3, 0.033)
  await click(send, 'asked', null)
  const { record } = await call('records.create', { modelId: project.id, values: {
    title: { en: 'A season for the Riverside Theatre', es: 'Una temporada para el Riverside Theatre' }, slug: 'riverside-theatre',
    summary: { en: 'A website that takes people straight to their seat.', es: 'Una web que lleva al público directo a su butaca.' },
    description: { en: '<p>One calendar for every stage, and a page for each play.</p>', es: '<p>Un calendario para cada escenario y una página para cada obra.</p>' },
    cover: poster.id, brandColor: '#2a1540', year: 2026, featured: true } })
  await panel.evaluate(() => { add('tool', '<b>Croon</b> records.create <i>✓ Draft saved</i>') })
  await show('tool')
  hold(0.3)
  await panel.evaluate((title) => { add('answer', `Done. “${title}” is in Projects, in English and Spanish. It is a draft.`) }, record.draft.title.en ?? record.draft.title)
  await show('answer')
  settle()
  const conversation = await panel.evaluate(() => document.querySelector('main').innerHTML)

  await panel.goto(`${panelUrl}/admin/content/project`)
  const row = panel.getByRole('link', { name: /Riverside/ }).first()
  await row.waitFor()
  await panel.waitForTimeout(1200)
  await show('list', [panel.getByRole('heading', { name: 'Projects' }), panel.getByRole('row', { name: /Northwind/ })])
  await click(row, 'record', null, () => panel.getByRole('textbox', { name: 'Title' }).first().waitFor().then(() => panel.waitForTimeout(900)))
  voice(3)
  await click(f.main.getByRole('tab', { name: /Español/ }), 'spanish', null)
  hold(0.2)
  await panel.goto(chat)
  await panel.evaluate((html) => { connected(); document.querySelector('main').innerHTML = html }, conversation)
  await show('back')
  await panel.getByLabel('Message').focus()
  await type('Looks good. Publish it.', 'publish', 3, 0.04)
  await click(send, 'sentpublish', null)
  await call('records.publish', { id: record.id })
  await panel.evaluate(() => { add('tool', '<b>Croon</b> records.publish <i>✓ Published</i>'); add('answer', 'Published. It is live on the site.') })
  await show('published')
  hold(0.5)
  settle()
  await panel.goto(`${siteUrl}/work/riverside-theatre`)
  await show('site', null, { tall: true, wait: 1200 })
  hold(1.1)
  voice(4)
  hold(0.4)
  const line = (t) => `<div class="card__line" data-in>${t}</div>`
  f.card({ stagger: 0.55, html: line('Same permissions.') + line('Same checks.') + line('Same history.') })
  settle(0.9)
}
