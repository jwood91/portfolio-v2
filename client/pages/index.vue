<script setup lang="ts">
// Sections below the hero are in the server-rendered HTML, but their JavaScript only runs
// once they are close to the screen.
const nearScreen = { rootMargin: '400px' }
</script>

<template>
  <div>
    <HeroSection />
    <LazyAboutSection :hydrate-on-visible="nearScreen" />
    <LazyExperienceSection :hydrate-on-visible="nearScreen" />
    <LazySkillsSection :hydrate-on-visible="nearScreen" />
    <LazyProjectSection :hydrate-on-visible="nearScreen" />
    <LazyContactSection :hydrate-on-visible="nearScreen" />
  </div>
</template>
