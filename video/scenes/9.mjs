// Closing.
export async function play(f) {
  const { voice, settle, hold, card } = f
  const line = (t, c = '') => `<div class="card__line ${c}" data-in>${t}</div>`
  card({ stagger: 0.5, html: `<div class="card__label" data-in>Croon Pro</div>${line('One payment')}${line('per project.')}` })
  voice(0); settle()
  voice(1)
  card({ light: true, html: line('croon.dev') })
  settle()
  voice(2)
  card({ html: `<div class="card__line" style="font-size:300px" data-in>Croon.</div>` })
  settle()
  voice(3)
  card({ stagger: 1.15, html: line('Your design.') + line('Your client’s content.') + line('Your hosting.') })
  settle(0.5)
  card({ html: `<div class="card__line" style="font-size:300px" data-in>Croon.</div><div class="card__foot" data-in>croon.dev</div>` })
  hold(2.6)
}
