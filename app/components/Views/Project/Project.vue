<script setup lang="ts">
import type { Project } from '#shared/types/content'

import type { ComponentProps } from './Project.types'

const props = defineProps<ComponentProps>()

const { t } = useSiteLocale()
const project = await useRecord<Project>('project', props.slug, 'client,services,team')

useHead({ title: project.title })
</script>

<template>
  <main class="project">
    <header class="project__head section">
      <h1 class="display">{{ project.title }}</h1>
      <p v-if="project.summary" class="project__summary">{{ project.summary }}</p>
    </header>
    <div
      v-if="project.cover"
      class="project__cover"
      :style="{ background: project.brandColor ?? undefined }"
    >
      <UiPicture :image="project.cover" ratio="16 / 9" />
    </div>
    <section class="project__body section">
      <div class="project__facts">
        <dl class="project__facts">
          <div v-if="project.client">
            <dt class="label">{{ t.client }}</dt>
            <dd>{{ project.client.name }}</dd>
          </div>
          <div v-if="project.year">
            <dt class="label">{{ t.year }}</dt>
            <dd>{{ project.year }}</dd>
          </div>
          <div v-if="project.services.length">
            <dt class="label">{{ t.services }}</dt>
            <dd v-for="service in project.services" :key="service.id">{{ service.name }}</dd>
          </div>
          <div v-if="project.team.length">
            <dt class="label">{{ t.team }}</dt>
            <dd v-for="member in project.team" :key="member.id">{{ member.name }}</dd>
          </div>
        </dl>
        <a v-if="project.liveUrl" class="project__visit" :href="project.liveUrl">{{ t.visit }}</a>
      </div>
      <!-- Croon cleans the HTML of its fields when they are saved. -->
      <div v-if="project.description" class="rich" v-html="project.description" />
    </section>
    <SectionsGallery
      v-if="project.gallery.length"
      :section="{ images: project.gallery, caption: null }"
    />
  </main>
</template>

<style lang="scss" scoped>
.project {
  &__head {
    padding-top: clamp(56px, 7vw, 120px);
    margin-bottom: clamp(40px, 5vw, 80px);
  }

  &__summary {
    max-width: 30em;
    margin-top: 28px;
    font-size: 1.2em;
    line-height: 1.4;
  }

  &__cover {
    padding: clamp(20px, 6vw, 110px) var(--gutter);
    margin-bottom: clamp(48px, 5vw, 88px);
  }

  &__body {
    display: grid;
    gap: 40px;

    @media (min-width: 800px) {
      grid-template-columns: 1fr 2fr;
    }
  }

  &__facts {
    display: grid;
    gap: 18px;
    align-content: start;
  }

  &__visit {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
}
</style>
