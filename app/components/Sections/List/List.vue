<script setup lang="ts">
import type { ComponentProps } from './List.types'

defineProps<ComponentProps>()
</script>

<template>
  <template v-for="section in sections" :key="section.id">
    <SectionsHero v-if="section.type === 'hero'" :section="section" />
    <SectionsText v-else-if="section.type === 'textBlock'" :section="section" />
    <SectionsGallery v-else-if="section.type === 'galleryBlock'" :section="section" />
    <SectionsQuote v-else-if="section.type === 'quote'" :section="section" />
  </template>
</template>
