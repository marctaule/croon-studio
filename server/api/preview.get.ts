import { FetchError } from 'ofetch'

import { isLocale, recordPath } from '#shared/routes'

/** Receives a preview from the panel: keeps the credential for an hour and opens the page. */
export default defineEventHandler(async (event) => {
  const { model, locale, slug, token } = getQuery(event)

  if (
    typeof model !== 'string' ||
    typeof locale !== 'string' ||
    !isLocale(locale) ||
    typeof token !== 'string' ||
    !token.startsWith('crp_')
  ) {
    throw createError({ statusCode: 400 })
  }

  const { croonUrl } = useRuntimeConfig(event)

  await $fetch(`${croonUrl}/api/content`, {
    headers: { Authorization: `Bearer ${token}` },
  }).catch((error: unknown) => {
    // 401 when Croon refuses the credential, 502 when it does not answer.
    throw createError({ statusCode: error instanceof FetchError ? (error.status ?? 502) : 502 })
  })

  const path = recordPath(model, typeof slug === 'string' ? slug : '', locale)

  // Only pages of this site, never `//host` or `/\host`.
  if (!path || !/^\/(?![/\\])/.test(path)) {
    throw createError({ statusCode: 404, statusMessage: 'This content has no page on the site.' })
  }

  setCookie(event, PREVIEW_COOKIE, token, {
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: 'lax',
    maxAge: 3600,
    path: '/',
  })

  return sendRedirect(event, path)
})
