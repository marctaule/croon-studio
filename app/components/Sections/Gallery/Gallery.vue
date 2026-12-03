<script setup lang="ts">
import type { ComponentProps } from './Gallery.types'

defineProps<ComponentProps>()
</script>

<template>
  <figure class="gallery section">
    <div class="gallery__images">
      <UiPicture
        v-for="image in section.images"
        :key="image.id"
        :image="image"
        ratio="3 / 2"
        sizes="(min-width: 800px) 50vw, 100vw"
      />
    </div>
    <figcaption v-if="section.caption" class="gallery__caption label">
      {{ section.caption }}
    </figcaption>
  </figure>
</template>

<style lang="scss" scoped>
.gallery {
  &__images {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
    gap: clamp(12px, 1.4vw, 24px);
  }

  &__caption {
    margin-top: 14px;
  }
}
</style>
