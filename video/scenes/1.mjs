// Opening: the site, and where it is edited.
export async function play({ page, panelUrl, siteUrl, show, pan, voice, settle, hold, camera }) {
  await page.goto(siteUrl)
  await show('site', null, { tall: true, wait: 900 })
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  hold(1.2)
  voice(0)
  pan(Math.min(height - 900, 2500), 4.4)
  await page.goto(`${panelUrl}/admin`)
  await page.getByText(/^Good (morning|afternoon|evening)/).waitFor()
  await show('dashboard')
  settle()
  voice(1)
  await camera([page.locator('#app-nav-content'), page.getByText(/^Good /)], 3)
  settle(0.6)
}
