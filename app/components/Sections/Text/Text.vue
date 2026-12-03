<script setup lang="ts">
import type { ComponentProps } from './Text.types'

defineProps<ComponentProps>()
</script>

<template>
  <section class="text section">
    <!-- Croon cleans the HTML of its fields when they are saved. -->
    <div v-if="section.body" class="rich text__body" v-html="section.body" />
  </section>
</template>

<style lang="scss" scoped>
.text {
  &__body {
    font-size: 1.35em;
    line-height: 1.4;
  }
}
</style>
