import { FetchError } from 'ofetch'

import { isLocale } from '#shared/routes'

/** The site's content for browsers: the models and parameters its pages use. */
const models = ['siteSettings', 'page', 'project', 'post', 'service', 'teamMember']

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') ?? ''
  const { locale, include, slug, limit } = getQuery(event)

  if (!models.includes(path) || typeof locale !== 'string' || !isLocale(locale)) {
    throw createError({ statusCode: 400 })
  }

  const query: Record<string, string> = { locale }
  if (typeof include === 'string') query.include = include
  if (typeof slug === 'string') query['filter[slug]'] = slug
  if (typeof limit === 'string') query.limit = limit

  setHeader(event, 'Cache-Control', 'private, no-store')

  try {
    return await croonFetch(event, path, query)
  } catch (error) {
    throw createError({
      statusCode: error instanceof FetchError ? (error.status ?? 502) : 502,
      statusMessage: 'Croon did not answer with the content.',
    })
  }
})
