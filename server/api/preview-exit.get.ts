import { defaultLocale, isLocale, localized } from '#shared/routes'

/** Ends the preview: the site shows published content again. */
export default defineEventHandler((event) => {
  deleteCookie(event, PREVIEW_COOKIE, { path: '/' })

  const { locale } = getQuery(event)

  return sendRedirect(
    event,
    localized('/', typeof locale === 'string' && isLocale(locale) ? locale : defaultLocale),
  )
})
