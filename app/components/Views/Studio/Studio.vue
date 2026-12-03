<script setup lang="ts">
import type { Service, TeamMember } from '#shared/types/content'

const { locale, t } = useSiteLocale()
const services = await useRecords<Service>('service')
const team = await useRecords<TeamMember>('teamMember')

function price(value: number) {
  return new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)
}

function roleName(role: string) {
  const roles: Record<string, string> = t.value.roles

  return roles[role] ?? role
}

useHead({ title: () => t.value.studio })
</script>

<template>
  <main class="studio section">
    <h1 class="display">{{ t.studio }}</h1>
    <section class="studio__part">
      <h2 class="heading">{{ t.services }}</h2>
      <ul>
        <li v-for="service in services" :key="service.id" class="studio__service">
          <h3 class="studio__name">
            <span class="studio__dot" :style="{ background: service.color ?? undefined }" />
            {{ service.name }}
          </h3>
          <p>{{ service.summary }}</p>
          <p v-if="service.priceFrom" class="label">{{ t.from }} {{ price(service.priceFrom) }}</p>
        </li>
      </ul>
    </section>
    <section class="studio__part">
      <h2 class="heading">{{ t.team }}</h2>
      <ul class="studio__team">
        <li v-for="member in team" :key="member.id">
          <UiPicture
            v-if="member.portrait"
            class="studio__portrait"
            :image="member.portrait"
            ratio="3 / 4"
            sizes="(min-width: 800px) 33vw, 100vw"
          />
          <h3>{{ member.name }}</h3>
          <p v-if="member.role" class="label">{{ roleName(member.role) }}</p>
        </li>
      </ul>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.studio {
  padding-top: clamp(56px, 7vw, 120px);

  &__part {
    display: grid;
    gap: 28px;
    margin-top: clamp(56px, 7vw, 110px);
  }

  &__service {
    display: grid;
    gap: 8px 32px;
    padding: 24px 0;
    border-top: 1px solid var(--line);

    @media (min-width: 800px) {
      grid-template-columns: 1fr 2fr auto;
    }
  }

  &__name {
    font-size: 1.25em;
    font-weight: 500;
    line-height: 1.2;
  }

  &__dot {
    display: inline-block;
    width: 0.55em;
    height: 0.55em;
    margin-right: 0.4em;
    border-radius: 50%;
  }

  &__team {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: 32px clamp(12px, 1.4vw, 24px);
  }

  &__portrait {
    margin-bottom: 14px;
  }
}
</style>
