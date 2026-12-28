<script setup lang="ts">
import { computed } from 'vue'
import { experience } from '~/data/experience'
import { technologies } from '~/data/technologies'

const experienceItems = computed(() =>
  [...experience]
    .sort((a, b) => a.order - b.order)
    .map(({ technologySlugs, ...role }) => ({
      ...role,
      technologies: technologySlugs
        .map((slug) =>
          technologies.find((technology) => technology.slug === slug)
        )
        .filter((technology) => technology !== undefined),
    }))
)
</script>

<template>
  <Section id="experience">
    <Container>
      <div class="space-y-10">
        <ScrollReveal>
          <h2 class="text-star-white text-3xl font-bold md:text-4xl">
            Professional Experience
          </h2>
        </ScrollReveal>

        <ScrollReveal :delay="150">
          <ExperienceAccordion :items="experienceItems" />
        </ScrollReveal>
      </div>
    </Container>
  </Section>
</template>
