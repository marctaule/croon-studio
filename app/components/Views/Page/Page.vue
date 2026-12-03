<script setup lang="ts">
import type { Page } from '#shared/types/content'

import type { ComponentProps } from './Page.types'

const props = defineProps<ComponentProps>()

const page = await useRecord<Page>('page', props.slug)

useHead({ title: page.title })
</script>

<template>
  <main>
    <SectionsList :sections="page.sections" />
  </main>
</template>
