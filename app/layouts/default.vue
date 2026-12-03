<script setup lang="ts">
const { locale } = useSiteLocale()

useHead({ htmlAttrs: { lang: locale } })
</script>

<template>
  <div>
    <LayoutHeader :key="locale" />
    <slot />
    <LayoutFooter :key="locale" />
    <LayoutPreviewBar />
  </div>
</template>
