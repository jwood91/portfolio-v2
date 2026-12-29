<script setup lang="ts">
import { hero } from '~/data/hero'

const actions = [...hero.actions].sort((a, b) => a.order - b.order)

const backgroundStyle = {
  '--hero-image': `url("${hero.backgroundImage}")`,
  '--hero-image-mobile': `url("${hero.backgroundImageMobile}")`,
}

// Fetch the background early instead of after the CSS has been applied.
// Leave out fetchpriority: 'high', as it competes with the CSS and delays the first paint.
// These media queries must match the one in the styles below, so only one image downloads.
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: hero.backgroundImageMobile,
      media: '(max-width: 767px) and (orientation: portrait)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: hero.backgroundImage,
      media: '(min-width: 768px), (orientation: landscape)',
    },
  ],
})
</script>

<template>
  <!-- z-10 keeps the carousel glow above the About section that follows -->
  <Section id="hero" class="relative z-10 flex flex-col" :style="backgroundStyle">
    <Container class="flex flex-1 flex-col items-center justify-center gap-8 py-8 text-center">
      <h1 class="text-star-white text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
        <span class="mb-3 block text-balance text-xl font-medium sm:text-2xl">
          {{ hero.greeting }}
        </span>
        <!-- The changing word has its own line so the rest of the heading stays still -->
        <span class="block">
          {{ hero.headlinePrefix }}
          <WordSwap :words="hero.headlineWords" />
        </span>
        <span class="block text-balance">{{ hero.headlineSuffix }}</span>
      </h1>

      <div class="flex flex-wrap justify-center gap-4">
        <Button
          v-for="action in actions"
          :key="action.label"
          tag="a"
          :href="action.url"
          :variant="action.variant"
        >
          {{ action.label }}
        </Button>
      </div>
    </Container>
    <LazyCarousel hydrate-on-idle />
  </Section>
</template>

<style scoped>
#hero {
  /* Drop the default Section padding so the carousel meets the bottom edge */
  padding-block: 0;
  /* Fill the viewport below the sticky header; svh excludes mobile browser toolbars */
  min-height: calc(100svh - 4rem);
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), var(--hero-image);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}

@media (max-width: 767px) and (orientation: portrait) {
  #hero {
    background-image:
      linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), var(--hero-image-mobile);
  }
}
</style>
