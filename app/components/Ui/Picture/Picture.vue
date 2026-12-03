<script setup lang="ts">
import type { ComponentProps } from './Picture.types'

const props = withDefaults(defineProps<ComponentProps>(), { sizes: '100vw', ratio: undefined })

const position = computed(() => {
  const point = props.image.focalPoint ?? { x: 0.5, y: 0.5 }

  return `${point.x * 100}% ${point.y * 100}%`
})
</script>

<template>
  <picture class="picture">
    <source
      v-if="image.srcset?.['image/webp']"
      type="image/webp"
      :srcset="image.srcset['image/webp']"
      :sizes="sizes"
    />
    <img
      class="picture__image"
      :src="image.url"
      :width="image.width ?? undefined"
      :height="image.height ?? undefined"
      :alt="image.alt ?? ''"
      :style="{ aspectRatio: ratio, objectPosition: position }"
    />
  </picture>
</template>

<style lang="scss" scoped>
.picture {
  display: block;

  &__image {
    width: 100%;
    object-fit: cover;
  }
}
</style>
