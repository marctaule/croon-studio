<script setup lang="ts">
import type { ComponentProps } from './error.types'

const props = defineProps<ComponentProps>()

const { locale, t, to } = useSiteLocale()

// Croon refuses the preview credential: leaving the preview forgets it.
const isPreviewOver = computed(() => props.error.statusCode === 401)
const message = computed(() => {
  if (isPreviewOver.value) return t.value.previewOver

  return props.error.statusCode === 404 ? t.value.notFound : t.value.failed
})

useHead({ htmlAttrs: { lang: locale }, title: () => message.value })
</script>

<template>
  <main class="error section">
    <h1 class="display">{{ message }}</h1>
    <a :href="isPreviewOver ? `/api/preview-exit?locale=${locale}` : to('/')">{{ t.home }}</a>
  </main>
</template>

<style lang="scss" scoped>
.error {
  display: grid;
  gap: 32px;
  padding-top: 15vh;
}
</style>
