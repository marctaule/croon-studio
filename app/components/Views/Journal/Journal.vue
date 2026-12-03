<script setup lang="ts">
import type { Post } from '#shared/types/content'

const { locale, t, to } = useSiteLocale()
const posts = await useRecords<Post>('post', { include: 'author' })

useHead({ title: () => t.value.journal })
</script>

<template>
  <main class="journal section">
    <h1 class="journal__title display">{{ t.journal }}</h1>
    <ul>
      <li v-for="post in posts" :key="post.id">
        <NuxtLink class="journal__post" :to="to(`/journal/${post.slug}`)">
          <UiPicture v-if="post.cover" :image="post.cover" ratio="3 / 2" sizes="260px" />
          <div>
            <h2 class="heading">{{ post.title }}</h2>
            <p v-if="post.excerpt" class="journal__excerpt">{{ post.excerpt }}</p>
          </div>
          <p class="label">{{ formatDate(post.publishedOn, locale) }}</p>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>

<style lang="scss" scoped>
.journal {
  padding-top: clamp(56px, 7vw, 120px);

  &__title {
    margin-bottom: clamp(40px, 5vw, 80px);
  }

  &__post {
    display: grid;
    gap: 16px 32px;
    padding: 28px 0;
    border-top: 1px solid var(--line);

    @media (min-width: 800px) {
      grid-template-columns: 260px 1fr auto;
    }
  }

  &__excerpt {
    max-width: 34em;
    margin-top: 12px;
  }
}
</style>
