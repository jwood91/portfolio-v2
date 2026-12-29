<script setup lang="ts">
import type { NuxtError } from '#app'
import { errorPageAction, generalErrorPage, notFoundPage } from '~/data/errorPage'
import { site } from '~/data/site'

const props = defineProps<{ error: NuxtError }>()

const statusCode = computed(() => props.error.status ?? 500)
const content = computed(() => (statusCode.value === 404 ? notFoundPage : generalErrorPage))

// This page replaces app.vue, so it sets the language itself.
useHead({
  htmlAttrs: { lang: site.language },
  title: () => `${content.value.heading} | ${site.name}`,
})
</script>

<template>
  <!-- The site header is left out because its links only work on the home page. -->
  <main class="flex min-h-svh items-center py-16">
    <Container class="flex flex-col items-center gap-6 text-center">
      <p
        class="bg-gradient-aurora bg-clip-text text-8xl font-bold text-transparent sm:text-9xl"
        aria-hidden="true"
      >
        {{ statusCode }}
      </p>
      <div class="space-y-3">
        <h1 class="text-star-white text-3xl font-bold md:text-4xl">{{ content.heading }}</h1>
        <p class="text-star-gray text-base leading-relaxed">{{ content.text }}</p>
      </div>
      <!-- A normal link reloads the site, which also clears the error. -->
      <Button tag="a" :href="errorPageAction.url">{{ errorPageAction.label }}</Button>
    </Container>
  </main>
</template>
