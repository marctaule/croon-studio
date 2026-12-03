<script setup lang="ts">
import type { Page, SiteSettings } from '#shared/types/content'

const { to } = useSiteLocale()
const settings = await useSingleton<SiteSettings>('siteSettings')
const pages = await useRecords<Page>('page')

const links = computed(() => pages.value.filter((page) => page.id !== settings.value?.homePage))
</script>

<template>
  <footer class="footer">
    <p>{{ settings?.tagline }}</p>
    <nav class="footer__links">
      <NuxtLink v-for="page in links" :key="page.id" :to="to(`/${page.slug}`)">
        {{ page.title }}
      </NuxtLink>
      <a v-if="settings?.contactEmail" :href="`mailto:${settings.contactEmail}`">
        {{ settings.contactEmail }}
      </a>
    </nav>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  justify-content: space-between;
  padding: 32px var(--gutter) 48px;
  border-top: 1px solid var(--line);

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 32px;
  }
}
</style>
