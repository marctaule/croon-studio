// The walkthrough video is made from the real panel of a throwaway Croon (`.work/croon`)
// and the Studio site reading it. See README.md.
import { createRequire } from 'node:module'
import { resolve, join } from 'node:path'

export const here = import.meta.dirname
export const work = join(here, '.work')
export const panelUrl = 'http://127.0.0.1:8145'
/** An empty Croon, where the structure starts; on `localhost`, so its session is its own. */
export const freshUrl = 'http://localhost:8146'
export const siteUrl = 'http://localhost:3012'
export const person = { name: 'Alex Morgan', email: 'alex@example.com', password: 'correct horse battery' }
export const size = { width: 1600, height: 900 }
export const require = createRequire(resolve(here, '../../cms/package.json'))
export const { chromium } = require('@playwright/test')

export async function op(request, name, data = {}, url = panelUrl) {
  const response = await request.post(`${url}/api/admin/${name}`, { data, headers: { Origin: url } })
  if (!response.ok()) throw new Error(`${name}: ${await response.text()}`)
  return response.json()
}
