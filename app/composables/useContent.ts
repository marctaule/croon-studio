import type { ContentQuery, RecordList, SingleRecord } from '#shared/types/content'

type Filters = Omit<ContentQuery, 'locale'>

function useContentRequest<T>(model: string, filters: Filters) {
  const { locale } = useSiteLocale()
  // Read once: a page in another language or of another record is another page.
  const query: ContentQuery = { locale: locale.value, ...filters }

  return useFetch<T>(`/api/content/${model}`, {
    key: `${model}:${JSON.stringify(query)}`,
    query,
  })
}

export async function useRecords<T>(model: string, filters: Filters = {}) {
  const { data, error } = await useContentRequest<RecordList<T>>(model, { limit: 100, ...filters })
  if (error.value) throw createError({ statusCode: error.value.statusCode ?? 502, fatal: true })

  return computed(() => data.value?.data ?? [])
}

export async function useSingleton<T>(model: string) {
  const { data, error } = await useContentRequest<SingleRecord<T>>(model, {})
  if (error.value) throw createError({ statusCode: error.value.statusCode ?? 502, fatal: true })

  return computed(() => data.value?.data ?? null)
}

/** The record with that slug; a missing one is a 404. */
export async function useRecord<T>(model: string, slug: string, include?: string) {
  const records = await useRecords<T>(model, { slug, include, limit: 1 })
  const record = records.value[0]
  if (!record) throw createError({ statusCode: 404, fatal: true })

  return record
}
