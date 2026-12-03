// Community: what is yours. The installer is the real one of a new Croon (8146).
export async function play(f) {
  const { page, show, voice, settle, card, hold } = f
  const line = (t, c = '') => `<div class="card__line ${c}" data-in>${t}</div>`
  card({ html: line('Great hosted CMSs') + line('already exist.') })
  voice(0); settle()
  voice(1)
  card({ stagger: 1.5, html: line('Where your content lives.') + line('What you pay.') })
  settle()
  voice(2)
  card({ light: true, html: line('The hosting') + line('you choose.') })
  settle()
  voice(3)
  await page.goto('http://127.0.0.1:8146/install/')
  await page.getByRole('button', { name: 'Continue' }).waitFor()
  await page.waitForTimeout(1500)
  await show('install', page.getByRole('main').or(page.locator('form, .installer')).first())
  settle()
  voice(4)
  card({ stagger: 1.3, html: line('No monthly fee to us.') + line('No limits on records') + line('or users.') })
  settle()
  voice(5)
  card({ light: true, stagger: 0.9, html: line('Your hosting.') + line('Your content.') })
  settle()
  voice(6)
  card({ stagger: 0.8, html: line('Croon Community.') + line('Free.') })
  settle(0.9)
}
