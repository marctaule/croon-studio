// After seed.mjs: four published Journal posts, in English and Spanish, so the demo's Journal is not empty.
import { chromium, op, panelUrl, person } from './lib.mjs'

const browser = await chromium.launch()
const request = (await browser.newContext()).request
await request.post(`${panelUrl}/api/auth/login`, { headers: { Origin: panelUrl }, data: { email: person.email, password: person.password } })

const { models } = await op(request, 'schema.get')
const model = Object.fromEntries(models.map((each) => [each.apiKey, each]))
const { assets } = await op(request, 'assets.list', { limit: 100 })
const art = (name) => assets.find((each) => each.filename?.startsWith(name) || each.name?.startsWith(name))?.id ?? null
const team = (await op(request, 'records.list', { modelId: model.teamMember.id })).records
const both = (en, es) => ({ en, es })

const posts = [
  {
    slug: 'a-new-season-at-the-riverside', publishedOn: '2026-11-20', tags: ['news'], cover: art('theatre'), author: team[0]?.id ?? null,
    title: both('A new season at the Riverside', 'Una nueva temporada en el Riverside'),
    excerpt: both('Posters, programme, and a website for the theatre’s winter season.', 'Carteles, programa y web para la temporada de invierno del teatro.'),
    body: both(
      '<p>The Riverside Theatre asked us for one idea that could carry a whole season. We chose two spotlights, and let every play find its own colour inside them.</p><h2>One system, eleven plays</h2><p>Each poster keeps the same grid, so the season reads as one story from across the street.</p>',
      '<p>El Riverside Theatre nos pidió una idea capaz de sostener toda una temporada. Elegimos dos focos y dejamos que cada obra encontrara su color dentro de ellos.</p><h2>Un sistema, once obras</h2><p>Todos los carteles comparten la misma retícula, así la temporada se lee como una sola historia desde la otra acera.</p>',
    ),
  },
  {
    slug: 'how-we-name-things', publishedOn: '2026-10-28', tags: ['guide'], cover: art('g3'), author: team[1]?.id ?? null,
    title: both('How we name things', 'Cómo ponemos nombres'),
    excerpt: both('Five questions we ask before a brand gets its name.', 'Cinco preguntas que hacemos antes de que una marca tenga nombre.'),
    body: both(
      '<p>A name has to work out loud, in a hurry, and on a paper bag. Before we suggest one, we ask:</p><ol><li>Can you say it on the phone?</li><li>Does it still fit in ten years?</li><li>Is it yours alone?</li><li>Does it sound like the people behind it?</li><li>Would you put it on a door?</li></ol>',
      '<p>Un nombre tiene que funcionar en voz alta, con prisa y en una bolsa de papel. Antes de proponer uno, preguntamos:</p><ol><li>¿Se entiende por teléfono?</li><li>¿Seguirá encajando dentro de diez años?</li><li>¿Es solo tuyo?</li><li>¿Suena a las personas que hay detrás?</li><li>¿Lo pondrías en una puerta?</li></ol>',
    ),
  },
  {
    slug: 'the-studio-moves-to-the-harbour', publishedOn: '2026-09-15', tags: ['studio', 'news'], cover: art('home'), author: team[0]?.id ?? null,
    title: both('The studio moves to the harbour', 'El estudio se muda al puerto'),
    excerpt: both('More light, a bigger table, and the bakery next door.', 'Más luz, una mesa más grande y la panadería al lado.'),
    body: both(
      '<p>After six years in the old town, Studio Marlow has a new home by the harbour. There is room for the whole team around one table, and for visitors who want to see work in progress.</p><p>Come and say hello: the coffee is on us, the bread is on the bakery.</p>',
      '<p>Después de seis años en el casco antiguo, Studio Marlow tiene casa nueva junto al puerto. Cabe todo el equipo alrededor de una mesa, y también quien quiera venir a ver el trabajo en marcha.</p><p>Pasad a saludar: el café corre de nuestra cuenta y el pan, de la panadería.</p>',
    ),
  },
  {
    slug: 'what-a-good-brief-looks-like', publishedOn: '2026-08-04', tags: ['guide'], cover: art('g4'), author: team[2]?.id ?? null,
    title: both('What a good brief looks like', 'Cómo es un buen briefing'),
    excerpt: both('It fits on one page, and it says what should change.', 'Cabe en una página y dice qué tiene que cambiar.'),
    body: both(
      '<p>The best briefs we get are short. They say who the work is for, what should be different afterwards, and when it has to be ready.</p><p>Everything else we can find out together, in the first meeting.</p>',
      '<p>Los mejores briefings que recibimos son cortos. Dicen para quién es el trabajo, qué debería ser distinto después y para cuándo tiene que estar.</p><p>Todo lo demás lo descubrimos juntos en la primera reunión.</p>',
    ),
  },
]

for (const values of posts) await op(request, 'records.create', { modelId: model.post.id, values, publish: true })
console.log(`${posts.length} posts published; covers: ${posts.map((each) => each.cover ? 'yes' : 'none').join(', ')}`)
await browser.close()
