<script setup lang="ts">
import type { SiteSettings } from '#shared/types/content'

const { t } = useSiteLocale()
const settings = await useSingleton<SiteSettings>('siteSettings')

useHead({ title: () => t.value.contact })
</script>

<template>
  <main class="contact section">
    <h1 class="display">{{ t.contact }}</h1>
    <a
      v-if="settings?.contactEmail"
      class="contact__email heading"
      :href="`mailto:${settings.contactEmail}`"
      >{{ settings.contactEmail }}</a
    >
    <address v-if="settings?.address" class="contact__address">{{ settings.address }}</address>
  </main>
</template>

<style lang="scss" scoped>
.contact {
  padding-top: clamp(56px, 7vw, 120px);

  &__email {
    display: block;
    margin: clamp(40px, 5vw, 80px) 0 24px;
  }

  &__address {
    font-style: normal;
    white-space: pre-line;
  }
}
</style>
