export const locales = ['en', 'es'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value)
}

export function localized(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path

  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/** The address of a record's page, or null for a model without one. */
export function recordPath(model: string, slug: string, locale: Locale): string | null {
  switch (model) {
    case 'project':
      return localized(slug ? `/work/${slug}` : '/work', locale)
    case 'post':
      return localized(slug ? `/journal/${slug}` : '/journal', locale)
    case 'page':
      return localized(slug === 'home' ? '/' : `/${slug}`, locale)
    case 'service':
      return localized('/studio', locale)
    case 'siteSettings':
      return localized('/', locale)
    default:
      return null
  }
}

/** The path without its language, and the language. */
export function splitLocale(path: string): { locale: Locale; segments: string[] } {
  const [first, ...rest] = path.split('/').filter(Boolean)

  if (first && first !== defaultLocale && isLocale(first)) return { locale: first, segments: rest }

  return { locale: defaultLocale, segments: first ? [first, ...rest] : [] }
}
