<script setup lang="ts">
import { site } from '~/data/site'

useHead({
  htmlAttrs: { lang: site.language },
  title: site.title,
  meta: [{ name: 'description', content: site.description }],
  link: [
    { rel: 'icon', href: site.icons.ico, sizes: '32x32' },
    { rel: 'icon', href: site.icons.svg, type: 'image/svg+xml' },
    { rel: 'apple-touch-icon', href: site.icons.appleTouch },
  ],
})

// Runs as soon as the HTML has arrived, so scrolling before Vue starts never shows blank sections.
// Works with components/animations/ScrollReveal.vue, and must use the same attributes and threshold.
const revealScript = `(() => {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting) {
        target.dataset.revealed = ''
        observer.unobserve(target)
      }
    }
  }, { threshold: 0.2 })
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
})()`

if (import.meta.server) {
  useHead({ script: [{ innerHTML: revealScript, tagPosition: 'bodyClose' }] })
}
</script>

<template>
  <NuxtLayout>
    <div>
      <NuxtPage />
    </div>
  </NuxtLayout>
</template>
