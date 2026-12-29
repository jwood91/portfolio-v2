<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

// Each id matches the id of a section on the home page.
const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
]

const isOpen = ref(false)
const isScrolled = ref(false)
const activeId = ref('')

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const closeMenu = () => {
  isOpen.value = false
}

const toggleRef = useTemplateRef<HTMLButtonElement>('toggleRef')

// Move focus back to the button, as the focused link is about to be hidden.
const closeMenuWithKeyboard = () => {
  if (isOpen.value) {
    closeMenu()
    toggleRef.value?.focus()
  }
}

const updateOnScroll = () => {
  isScrolled.value = window.scrollY > 0

  // The active section is the last one whose top has passed the middle of the screen.
  const passed = [...navLinks.map((link) => link.id), 'contact'].filter((id) => {
    const section = document.getElementById(id)
    return section && section.getBoundingClientRect().top <= window.innerHeight / 2
  })
  activeId.value = passed.at(-1) ?? ''
}

onMounted(() => {
  updateOnScroll()
  window.addEventListener('scroll', updateOnScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', updateOnScroll))
</script>

<template>
  <!-- h-16 matches scroll-padding-top in main.css and the hero height in HeroSection.vue -->
  <!-- Solid while the mobile menu is open, so the menu and header read as one panel -->
  <header
    class="border-star-gray/10 sticky top-0 z-100 h-16 border-b transition-colors duration-300"
    :class="isScrolled && !isOpen ? 'bg-space-deep/60 backdrop-blur-lg' : 'bg-space-deep'"
    @keydown.esc="closeMenuWithKeyboard"
  >
    <Container class="flex h-full items-center justify-between">
      <NuxtLink to="/" class="text-star-white text-xl font-bold" @click="closeMenu">
        Joe Wood
      </NuxtLink>

      <button
        ref="toggleRef"
        type="button"
        class="-mr-2 flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden"
        aria-label="Toggle menu"
        aria-controls="site-nav"
        :aria-expanded="isOpen"
        @click="toggleMenu"
      >
        <span
          class="bg-star-white h-0.5 w-6 transition duration-300"
          :class="{ 'translate-y-2 rotate-45': isOpen }"
        />
        <span
          class="bg-star-white h-0.5 w-6 transition duration-300"
          :class="{ 'opacity-0': isOpen }"
        />
        <span
          class="bg-star-white h-0.5 w-6 transition duration-300"
          :class="{ '-translate-y-2 -rotate-45': isOpen }"
        />
      </button>

      <nav
        id="site-nav"
        aria-label="Main"
        class="bg-space-deep border-star-gray/10 absolute inset-x-0 top-full flex-col items-start gap-5 border-b px-4 py-6 sm:px-6 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0"
        :class="isOpen ? 'flex' : 'hidden'"
      >
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="text-star-gray hover:text-star-white aria-[current]:text-star-white after:bg-gradient-aurora relative py-1 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:transition-transform after:duration-200 hover:after:scale-x-100 aria-[current]:after:scale-x-100"
          :aria-current="activeId === link.id ? 'location' : undefined"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>

        <Button tag="a" href="#contact" variant="secondary" size="sm" @click="closeMenu">
          Get in Touch
        </Button>
      </nav>
    </Container>
  </header>
</template>
