import type { H3Event } from 'h3'

export const PREVIEW_COOKIE = 'croon_preview'

/** Reads the Content API, with an editor's preview credential while they have one. */
export function croonFetch(event: H3Event, path: string, query: Record<string, string>) {
  const { croonUrl } = useRuntimeConfig(event)
  const preview = getCookie(event, PREVIEW_COOKIE)

  return $fetch<unknown>(`${croonUrl}/api/content/${path}`, {
    query: preview ? { ...query, preview: 'true' } : query,
    headers: preview ? { Authorization: `Bearer ${preview}` } : {},
  })
}
