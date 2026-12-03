<script setup lang="ts">
import { recordPath } from '#shared/routes'

import type { ComponentProps } from './Hero.types'

const props = defineProps<ComponentProps>()

const { locale, to } = useSiteLocale()

const target = computed(() => {
  const link = props.section.buttonLink
  if (!link) return null
  if (link.type === 'record') return recordPath(link.model, link.slug ?? '', locale.value)

  return link.type === 'path' ? to(link.url) : link.url
})
</script>

<template>
  <section class="hero section">
    <h1 class="display">{{ section.heading }}</h1>
    <div class="hero__row">
      <p v-if="section.intro" class="hero__intro">{{ section.intro }}</p>
      <NuxtLink v-if="target && section.buttonLabel" class="hero__button" :to="target">
        {{ section.buttonLabel }}
      </NuxtLink>
    </div>
    <UiPicture v-if="section.image" :image="section.image" ratio="2 / 1" />
  </section>
</template>

<style lang="scss" scoped>
.hero {
  padding-top: clamp(56px, 7vw, 120px);

  &__row {
    display: flex;
    flex-wrap: wrap;
    gap: 24px 48px;
    align-items: flex-end;
    justify-content: space-between;
    margin: clamp(32px, 4vw, 64px) 0;
  }

  &__intro {
    max-width: 28em;
    font-size: 1.2em;
    line-height: 1.4;
  }

  &__button {
    padding: 0.8em 1.4em;
    border-radius: 99px;
    background: var(--ink);
    color: var(--paper);
    transition: opacity 0.2s;

    @media (hover: hover) {
      &:hover {
        opacity: 0.8;
      }
    }
  }
}
</style>
