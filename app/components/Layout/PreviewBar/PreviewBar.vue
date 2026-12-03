<script setup lang="ts">
const { locale, t } = useSiteLocale()

// The cookie is httpOnly, so only the server sees it.
const credential = useCookie('croon_preview', { readonly: true })
const isPreviewing = useState('isPreviewing', () => Boolean(credential.value))
</script>

<template>
  <div v-if="isPreviewing" class="preview-bar">
    {{ t.preview }}
    <a class="preview-bar__exit" :href="`/api/preview-exit?locale=${locale}`">{{ t.exit }}</a>
  </div>
</template>

<style lang="scss" scoped>
.preview-bar {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 10;
  display: flex;
  gap: 14px;
  padding: 10px 18px;
  border-radius: 99px;
  background: var(--ink);
  color: var(--paper);
  font-size: 15px;

  &__exit {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
}
</style>
