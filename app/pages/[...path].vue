<script setup lang="ts">
definePageMeta({ key: (route) => route.path })

// Read once: each address is its own page (the key above).
const [area, slug, ...rest] = useSiteLocale().segments.value

if (rest.length || (slug && area !== 'work' && area !== 'journal')) {
  throw createError({ statusCode: 404, fatal: true })
}
</script>

<template>
  <ViewsHome v-if="!area" />
  <ViewsProject v-else-if="area === 'work' && slug" :slug="slug" />
  <ViewsWork v-else-if="area === 'work'" />
  <ViewsPost v-else-if="area === 'journal' && slug" :slug="slug" />
  <ViewsJournal v-else-if="area === 'journal'" />
  <ViewsStudio v-else-if="area === 'studio'" />
  <ViewsContact v-else-if="area === 'contact'" />
  <ViewsPage v-else :slug="area" />
</template>
