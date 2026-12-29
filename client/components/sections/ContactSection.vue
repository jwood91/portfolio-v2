<script setup lang="ts">
import { computed } from 'vue'
import { contactLinks } from '~/data/contact'

const links = computed(() =>
  [...contactLinks]
    .sort((a, b) => a.order - b.order)
    .map((link) => ({ ...link, isExternal: link.url.startsWith('http') }))
)
</script>

<template>
  <Section id="contact">
    <Container>
      <div class="space-y-10">
        <ScrollReveal>
          <div class="space-y-3">
            <h2 class="text-star-white text-3xl font-bold md:text-4xl">Get in Touch</h2>
            <p class="text-star-gray max-w-2xl text-base leading-relaxed">
              I'm open to new opportunities, so feel free to email me or connect with me online.
            </p>
          </div>
        </ScrollReveal>

        <div class="grid gap-6 lg:grid-cols-3 lg:gap-8">
          <ScrollReveal v-for="(link, index) in links" :key="link.name" :delay="150 + index * 100">
            <a
              :href="link.url"
              class="group focus-visible:ring-fern block rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
              :target="link.isExternal ? '_blank' : undefined"
              :rel="link.isExternal ? 'noopener noreferrer' : undefined"
            >
              <Card class="group-hover:shadow-glow-subtle flex items-center gap-4">
                <Icon
                  :name="link.icon"
                  class="bg-gradient-aurora h-10 w-10 shrink-0"
                  aria-hidden="true"
                />
                <div class="min-w-0">
                  <h3 class="text-star-white text-lg font-semibold">{{ link.name }}</h3>
                  <p
                    class="text-star-gray group-hover:text-star-white text-sm break-words transition-colors duration-200"
                  >
                    {{ link.description }}
                    <span v-if="link.isExternal" class="sr-only">(opens in a new tab)</span>
                  </p>
                </div>
              </Card>
            </a>
          </ScrollReveal>
        </div>
      </div>
    </Container>
  </Section>
</template>
