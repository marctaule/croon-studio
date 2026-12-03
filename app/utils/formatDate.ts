import type { Locale } from '#shared/routes'

/** A date without time, such as `2026-11-09`, in the language's long form. */
export function formatDate(value: string | null, locale: Locale): string {
  if (!value) return ''

  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(value),
  )
}
