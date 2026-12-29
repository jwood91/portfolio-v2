<script setup lang="ts"></script>
<!-- layouts/default.vue -->
<template>
  <div class="layout-container">
    <!-- Hidden until focused, so keyboard users can jump past the menu -->
    <a
      href="#main-content"
      class="bg-space-deep text-star-white sr-only z-200 rounded-xl px-6 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to main content
    </a>

    <Header />

    <main id="main-content" class="main-content outline-none" tabindex="-1">
      <slot />
    </main>

    <footer class="site-footer">
      <p>&copy; 2026 Joe Wood. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.layout-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.main-content {
  flex-grow: 1;
}
.site-footer {
  background-color: var(--color-space-deep);
  color: var(--color-star-gray);
  text-align: center;
  padding: 1rem;
  border-top: 1px solid color-mix(in srgb, var(--color-star-gray) 10%, transparent);
}
</style>
