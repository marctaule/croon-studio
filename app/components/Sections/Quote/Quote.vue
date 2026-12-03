<script setup lang="ts">
import type { ComponentProps } from './Quote.types'

defineProps<ComponentProps>()
</script>

<template>
  <figure class="quote section">
    <blockquote class="quote__text heading">{{ section.text }}</blockquote>
    <figcaption v-if="section.author" class="label">{{ section.author }}</figcaption>
  </figure>
</template>

<style lang="scss" scoped>
.quote {
  &__text {
    max-width: 22em;
    margin-bottom: 20px;
  }
}
</style>
