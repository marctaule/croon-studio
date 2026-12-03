// The hand-over: an admin invites the client, who signs in to their content alone.
export const account = 'admin'
import { readFileSync } from 'node:fs'
import { size, work } from '../lib.mjs'
export async function play(f) {
  const { page, panelUrl, show, showStill, still, click, type, voice, settle, hold, op, browser } = f
  const client = await browser.newContext({ viewport: size, deviceScaleFactor: 2, reducedMotion: 'reduce', storageState: JSON.parse(readFileSync(`${work}/session-editor.json`, 'utf8')) })
  const theirs = await client.newPage()
  await theirs.goto(`${panelUrl}/admin`)
  await theirs.getByText(/^Good /).waitFor()
  const dashboard = await still('client', { page: theirs, wait: 800 })
  const nav = await theirs.locator('#app-nav-content').boundingBox()
  const { users } = await op('users.list')
  await op('users.delete', { id: users.find((each) => each.email === 'clara@example.com').id })
  await page.goto(`${panelUrl}/admin/team`)
  await page.getByRole('button', { name: 'Invite' }).waitFor()
  await show('team')
  voice(0)
  const dialog = page.getByRole('dialog')
  await click(page.getByRole('button', { name: 'Invite' }), 'invite', dialog, () => dialog.waitFor())
  await type('clara@example.com', 'email', 3)
  hold(0.5)
  await click(dialog.getByRole('button', { name: 'Create invitation link' }), 'link', dialog, () => dialog.getByRole('textbox', { name: 'Link' }).waitFor())
  hold(0.4)
  settle()
  showStill(dashboard)
  voice(1)
  f.zoom({ x: nav.x, y: 0, width: 560, height: 460 }, 1.4)
  settle(0.5)
}
