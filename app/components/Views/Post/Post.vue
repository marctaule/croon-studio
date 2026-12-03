<script setup lang="ts">
import type { Post } from '#shared/types/content'

import type { ComponentProps } from './Post.types'

const props = defineProps<ComponentProps>()

const { locale } = useSiteLocale()
const post = await useRecord<Post>('post', props.slug, 'author')

useHead({ title: post.title })
</script>

<template>
  <main class="post section">
    <p class="label">
      {{ [formatDate(post.publishedOn, locale), post.author?.name].filter(Boolean).join(', ') }}
    </p>
    <h1 class="post__title display">{{ post.title }}</h1>
    <p v-if="post.excerpt" class="post__excerpt">{{ post.excerpt }}</p>
    <UiPicture v-if="post.cover" class="post__cover" :image="post.cover" ratio="2 / 1" />
    <!-- Croon cleans the HTML of its fields when they are saved. -->
    <div v-if="post.body" class="rich" v-html="post.body" />
  </main>
</template>

<style lang="scss" scoped>
.post {
  padding-top: clamp(56px, 7vw, 120px);

  &__title {
    margin: 16px 0 28px;
  }

  &__excerpt {
    max-width: 30em;
    font-size: 1.2em;
    line-height: 1.4;
  }

  &__cover {
    margin: clamp(40px, 5vw, 72px) 0;
  }
}
</style>
