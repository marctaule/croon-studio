<script setup lang="ts">
import type { SiteSettings } from '#shared/types/content'
import { locales, localized } from '#shared/routes'

const areas = ['work', 'studio', 'journal', 'contact'] as const

const { locale, segments, t, to } = useSiteLocale()
const settings = await useSingleton<SiteSettings>('siteSettings')
</script>

<template>
  <header class="header">
    <NuxtLink class="header__name" :to="to('/')">{{ settings?.siteName }}</NuxtLink>
    <nav class="header__nav">
      <NuxtLink
        v-for="area in areas"
        :key="area"
        :class="['header__link', { 'header__link--current': area === segments[0] }]"
        :to="to(`/${area}`)"
        >{{ t[area] }}</NuxtLink
      >
    </nav>
    <div class="header__languages">
      <NuxtLink
        v-for="code in locales"
        :key="code"
        :class="['header__language', { 'header__language--current': code === locale }]"
        :to="localized(`/${segments.join('/')}`, code)"
        >{{ code.toUpperCase() }}</NuxtLink
      >
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  gap: 8px clamp(16px, 2.4vw, 40px);
  align-items: baseline;
  padding: 24px var(--gutter);

  &__name {
    flex: 1 0 auto;
    font-size: 1.1em;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  &__nav {
    display: flex;
    flex-wrap: wrap;
    gap: 4px clamp(16px, 2vw, 32px);
  }

  &__link--current {
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }

  &__languages {
    display: flex;
    gap: 10px;
  }

  &__language {
    color: var(--muted);

    &--current {
      color: var(--ink);
    }
  }
}
</style>
