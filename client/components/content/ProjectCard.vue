<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { Technology } from '~/data/technologies'
import type { Project, ProjectLink } from '~/data/projects'
import {
  extractGithubRepoPath,
  fetchGithubRepoStats,
  type GithubRepoStats,
} from '../../composables/useGithubRepoStats'

const props = defineProps<{
  title: string
  description: string
  technologies: Technology[]
  links: ProjectLink[]
  status?: Project['projectStatus']
  thumbnailUrl: string
  thumbnailUrlMobile?: string
  thumbnailAlt?: string
}>()

const linkIconMap: Record<ProjectLink['type'], string> = {
  github: 'mdi:github',
  demo: 'mdi:play-circle',
  article: 'mdi:book-open-variant',
  other: 'mdi:link-variant',
}

const statusLabelMap: Record<Project['projectStatus'], string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  archived: 'Archived',
  planned: 'Planned',
}

const statusColorMap: Record<Project['projectStatus'], string> = {
  completed: '#22c55e',
  in_progress: '#38bdf8',
  archived: '#94a3b8',
  planned: '#a78bfa',
}

const statusLabel = computed(() => (props.status ? statusLabelMap[props.status] : ''))

const statusColor = computed(() => (props.status ? statusColorMap[props.status] : undefined))

// GitHub repository
const githubLink = computed(() => props.links.find((link) => link.type === 'github'))

const githubRepoPath = computed(() => {
  const url = githubLink.value?.url
  return url ? extractGithubRepoPath(url) : null
})

// GitHub statistics
const githubStats = ref<GithubRepoStats | null>(null)
const isStatsLoading = ref(false)

const statItems = computed(() => {
  if (!githubStats.value) {
    return []
  }

  return [
    {
      label: 'Stars',
      icon: 'mdi:star-outline',
      value: githubStats.value.stars,
    },
    {
      label: 'Forks',
      icon: 'mdi:source-fork',
      value: githubStats.value.forks,
    },
    {
      label: 'Issues',
      icon: 'mdi:alert-circle-outline',
      value: githubStats.value.issues,
    },
    {
      label: 'Pull Requests',
      icon: 'mdi:source-pull',
      value: githubStats.value.pullRequests,
    },
  ]
})

const placeholderStatItems = computed(() => [
  { label: 'Stars', icon: 'mdi:star-outline' },
  { label: 'Forks', icon: 'mdi:source-fork' },
  { label: 'Issues', icon: 'mdi:alert-circle-outline' },
  { label: 'Pull Requests', icon: 'mdi:source-pull' },
])

const unavailableMetricsLabel = computed(() => {
  if (!githubRepoPath.value) {
    return 'No repository linked'
  }

  return 'Statistics unavailable'
})

const compactNumber = (value: number) =>
  new Intl.NumberFormat(undefined, {
    notation: 'compact',
  }).format(value)

const displayedStats = computed(() => {
  if (statItems.value.length > 0) {
    return statItems.value.map((item) => ({
      ...item,
      displayValue: compactNumber(item.value),
    }))
  }

  return placeholderStatItems.value.map((item) => ({
    ...item,
    displayValue: '--',
  }))
})

const loadStats = async () => {
  if (!import.meta.client || !githubRepoPath.value) {
    githubStats.value = null
    return
  }

  isStatsLoading.value = true

  try {
    githubStats.value = await fetchGithubRepoStats(githubRepoPath.value)
  } finally {
    isStatsLoading.value = false
  }
}

onMounted(loadStats)

watch(githubRepoPath, loadStats)
</script>

<template>
  <Card class="group hover:shadow-glow-subtle flex h-full flex-col overflow-hidden">
    <!-- Project thumbnail -->
    <picture>
      <source
        v-if="props.thumbnailUrlMobile"
        media="(max-width: 479px)"
        :srcset="props.thumbnailUrlMobile"
      />
      <img
        :src="props.thumbnailUrl"
        :alt="props.thumbnailAlt ?? ''"
        class="h-48 w-full rounded-xl object-cover object-top"
        loading="lazy"
      />
    </picture>

    <!-- GitHub statistics -->
    <div class="from-forest/15 to-mint/10 rounded-xl bg-gradient-to-r p-4">
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div
          v-for="stat in displayedStats"
          :key="stat.label"
          class="border-star-gray/10 bg-space-black/30 flex items-center gap-2 rounded-lg border px-3 py-2"
        >
          <Icon :name="stat.icon" class="text-fern h-4 w-4" aria-hidden="true" />

          <div>
            <div class="text-star-gray text-xs tracking-wide uppercase">
              {{ stat.label }}
            </div>

            <div class="text-star-white text-sm font-semibold">
              {{ stat.displayValue }}
            </div>
          </div>
        </div>
      </div>

      <div v-if="isStatsLoading && statItems.length === 0" class="text-star-gray mt-3 text-xs">
        Loading GitHub statistics...
      </div>

      <div v-else-if="statItems.length === 0" class="text-star-gray mt-3 text-xs">
        {{ unavailableMetricsLabel }}
      </div>
    </div>

    <!-- Project information -->
    <div class="mt-4 flex flex-1 flex-col space-y-4">
      <div>
        <div class="flex flex-wrap items-center gap-3">
          <h3 class="text-star-white text-xl font-semibold">
            {{ props.title }}
          </h3>

          <Badge
            v-if="props.status"
            :label="statusLabel"
            icon="mdi:circle"
            :color="statusColor"
            :icon-color="statusColor"
          />
        </div>

        <p class="text-star-gray mt-2 text-sm leading-relaxed">
          {{ props.description }}
        </p>
      </div>

      <!-- Technologies -->
      <ul class="flex flex-wrap gap-2" aria-label="Technologies used">
        <li v-for="tech in props.technologies" :key="tech.slug" class="flex">
          <SkillBadge
            :label="tech.name"
            :icon="tech.icon ?? undefined"
            :color="tech.color ?? undefined"
          />
        </li>
      </ul>

      <!-- Project links -->
      <div class="mt-auto flex flex-wrap gap-4">
        <a
          v-for="link in props.links"
          :key="link.url"
          :href="link.url"
          class="text-star-gray hover:text-star-white inline-flex items-center gap-2 text-sm transition"
          :target="link.url.startsWith('#') ? undefined : '_blank'"
          :rel="link.url.startsWith('#') ? undefined : 'noopener noreferrer'"
        >
          <Icon :name="linkIconMap[link.type]" class="h-4 w-4" aria-hidden="true" />

          {{ link.label }}
          <span v-if="!link.url.startsWith('#')" class="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  </Card>
</template>
