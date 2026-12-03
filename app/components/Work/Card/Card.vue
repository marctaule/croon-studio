<script setup lang="ts">
import type { ComponentProps } from './Card.types'

defineProps<ComponentProps>()

const { to } = useSiteLocale()
</script>

<template>
  <NuxtLink class="card" :to="to(`/work/${project.slug}`)">
    <div
      class="card__media"
      :style="{ background: project.cover ? undefined : (project.brandColor ?? undefined) }"
    >
      <UiPicture
        v-if="project.cover"
        class="card__cover"
        :image="project.cover"
        ratio="4 / 3"
        sizes="(min-width: 800px) 50vw, 100vw"
      />
    </div>
    <h3 class="card__title">{{ project.title }}</h3>
    <p class="label">
      {{ [project.client?.name, project.year].filter(Boolean).join(', ') }}
    </p>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.card {
  display: block;

  &__media {
    aspect-ratio: 4 / 3;
    margin-bottom: 18px;
    overflow: hidden;
  }

  &__cover {
    transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  &__title {
    font-size: 1.25em;
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  @media (hover: hover) {
    &:hover &__cover {
      transform: scale(1.03);
    }
  }
}
</style>
