<script setup lang="ts">
import { computed } from 'vue'
import { projects } from '~/data/projects'
import { technologies } from '~/data/technologies'

const projectCards = computed(() =>
  [...projects]
    .sort((a, b) => a.order - b.order)
    .map((project) => ({
      title: project.title,
      description: project.shortDescription,
      technologies: project.technologySlugs
        .map((slug) => technologies.find((technology) => technology.slug === slug))
        .filter((technology) => technology !== undefined),
      links: project.links,
      status: project.projectStatus,
      thumbnailUrl: project.thumbnailUrl,
      thumbnailUrlMobile: project.thumbnailUrlMobile,
      thumbnailAlt: project.thumbnailAlt,
    }))
)
</script>

<template>
  <Section id="projects">
    <Container>
      <div class="space-y-10">
        <ScrollReveal>
          <div class="space-y-3">
            <h2 class="text-star-white text-3xl font-bold md:text-4xl">Projects</h2>
            <p class="text-star-gray max-w-2xl text-base leading-relaxed">
              Projects I have built and am working on currently.
            </p>
          </div>
        </ScrollReveal>

        <div class="grid gap-8 md:grid-cols-2">
          <ScrollReveal
            v-for="(project, index) in projectCards"
            :key="project.title"
            :delay="150 + index * 100"
          >
            <ProjectCard v-bind="project" />
          </ScrollReveal>
        </div>
      </div>
    </Container>
  </Section>
</template>
