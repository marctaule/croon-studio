<script setup lang="ts">
import type { Project } from '#shared/types/content'

const { t } = useSiteLocale()
const projects = await useRecords<Project>('project', { include: 'client,services,team' })

useHead({ title: () => t.value.work })
</script>

<template>
  <main class="work section">
    <h1 class="work__title display">{{ t.work }}</h1>
    <div class="work__grid">
      <WorkCard v-for="project in projects" :key="project.id" :project="project" />
    </div>
  </main>
</template>

<style lang="scss" scoped>
.work {
  padding-top: clamp(56px, 7vw, 120px);

  &__title {
    margin-bottom: clamp(40px, 5vw, 80px);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
    gap: clamp(32px, 3vw, 56px) clamp(12px, 1.4vw, 24px);
  }
}
</style>
