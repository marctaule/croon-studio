// Pro: extensions, told with their folder and what they may add.
export async function play(f) {
  const { voice, settle, card } = f
  const line = (t, c = '') => `<div class="card__line ${c}" data-in>${t}</div>`
  card({ html: line('When a client needs') + line('something unique.') })
  voice(0); settle()
  voice(1)
  card({ stagger: 0.55, html: `<div class="card__label" data-in>Croon Pro · Extensions</div><div class="card__cols" style="font-size:0"><div class="card__code" data-in>extensions/
└─ your-studio/
   ├─ extension.json
   ├─ src/
   └─ panel/</div><div>${line('Your fields.', '')}${line('Your rules.', '')}${line('Your actions.', '')}</div></div><div class="card__foot" data-in>Updates never touch them.</div>` })
  settle(0.9)
}
