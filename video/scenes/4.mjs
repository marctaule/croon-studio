// Developer: the API a site reads.
export const account = 'dev'
export async function play(f) {
  const { page, panelUrl, voice, settle, card } = f
  const { data } = await (await page.request.get(`${panelUrl}/api/content/project?filter[slug]=harbour-bakery-identity`)).json()
  const project = data[0]
  const line = (k, v) => `<div data-in><span style="color:#a3a39f">  "${k}": </span>${JSON.stringify(v)},</div>`
  card({ stagger: 0.07, html: `<div class="card__label" data-in>GET /api/content/project</div><div class="card__code"><div data-in>{</div>${line('title', project.title)}${line('slug', project.slug)}${line('year', project.year)}${line('brandColor', project.brandColor)}${line('summary', project.summary)}<div data-in>}</div></div><div class="card__foot" data-in>Nuxt · Next · Astro · SvelteKit · anything that speaks HTTP</div>` })
  voice(0)
  settle(0.7)
}
