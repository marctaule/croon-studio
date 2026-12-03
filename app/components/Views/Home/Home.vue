<script setup lang="ts">
import type { Page, Project, SiteSettings } from '#shared/types/content'

const { t, to } = useSiteLocale()
const settings = await useSingleton<SiteSettings>('siteSettings')
const pages = await useRecords<Page>('page')
const projects = await useRecords<Project>('project', { include: 'client,services,team' })

const home = computed(() => pages.value.find((page) => page.id === settings.value?.homePage))
if (!home.value) throw createError({ statusCode: 404, fatal: true })

const featured = computed(() => projects.value.filter((project) => project.featured))

useHead({ title: () => settings.value?.siteName })
</script>

<template>
  <main>
    <SectionsList :sections="home?.sections ?? []" />
    <section v-if="featured.length" class="home section">
      <div class="home__head">
        <h2 class="heading">{{ t.selected }}</h2>
        <NuxtLink class="home__all" :to="to('/work')">{{ t.allWork }}</NuxtLink>
      </div>
      <div class="home__grid">
        <WorkCard v-for="project in featured" :key="project.id" :project="project" />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.home {
  &__head {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 32px;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  &__all {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
    gap: clamp(32px, 3vw, 56px) clamp(12px, 1.4vw, 24px);
  }
}
</style>
