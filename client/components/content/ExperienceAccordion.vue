<script setup lang="ts">
import type { Technology } from '~/data/technologies'

export interface ExperienceItem {
  role: string
  company: string
  yearsExperience: number
  text: string
  technologies: Technology[]
  startDate: string
  endDate: string | null
}

const props = defineProps<{
  items: ExperienceItem[]
}>()

const yearsLabel = (years: number) => `${years} ${years === 1 ? 'year' : 'years'} experience`
</script>

<template>
  <!-- Items are keyed by index, so '0' opens the first one by default. -->
  <!-- Closed panels stay in the HTML so their text is still server-rendered. -->
  <UAccordion
    :items="props.items"
    default-value="0"
    :unmount-on-hide="false"
    :ui="{
      root: 'space-y-4',
      item: 'rounded-2xl border-b-0 transition-shadow duration-200 data-[state=open]:shadow-glow-subtle',
      trigger:
        'glass cursor-pointer gap-4 rounded-xl bg-origin-border px-5 py-4 text-star-white transition duration-200 hover:border-nebula-purple/30 hover:bg-space-void data-[state=open]:bg-gradient-nebula md:px-8 md:py-5',
      label:
        'flex min-w-0 flex-1 flex-col gap-1 text-base font-semibold sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:text-xl',
      body: 'p-0 pt-4 text-base',
    }"
  >
    <template #default="{ item }">
      <span>{{ item.role }} @ {{ item.company }}</span>
      <span class="shrink-0">{{ item.startDate }} - {{ item.endDate || 'Present' }}</span>
    </template>

    <template #trailing="{ open }">
      <Icon
        :name="open ? 'mdi:minus' : 'mdi:plus'"
        class="h-6 w-6 shrink-0"
        aria-hidden="true"
      />
    </template>

    <template #body="{ item }">
      <Card class="space-y-5">
        <p class="text-star-gray inline-flex items-center gap-2 font-mono text-sm">
          <Icon
            name="mdi:briefcase-outline"
            class="text-nebula-purple h-5 w-5"
            aria-hidden="true"
          />
          {{ yearsLabel(item.yearsExperience) }}
        </p>

        <p class="text-star-white leading-relaxed whitespace-pre-line">{{ item.text }}</p>

        <div v-if="item.technologies.length > 0" class="flex flex-wrap gap-3">
          <SkillBadge
            v-for="tech in item.technologies"
            :key="tech.slug"
            :label="tech.name"
            :icon="tech.icon"
            :color="tech.color"
          />
        </div>
      </Card>
    </template>
  </UAccordion>
</template>
