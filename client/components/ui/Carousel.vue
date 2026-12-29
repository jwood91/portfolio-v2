<script setup lang="ts">
import { hero, heroTechnologies } from '~/data/hero'

const techStack = [...heroTechnologies].sort((a, b) => a.order - b.order)

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const carouselRef = useTemplateRef('carouselRef')

const isMotionPaused = useMotionPaused()

let isInView = true
let prefersReducedMotion = false
let isPaused = false
let stopWatching: (() => void) | undefined

// Auto-scroll redraws on every frame, so only run it while the carousel is on screen.
// It also stops for the hero's pause button and the reduced motion setting.
// isPaused is only set here, so a carousel the visitor has stopped stays stopped.
const syncAutoScroll = () => {
  const autoScroll = carouselRef.value?.emblaApi?.plugins().autoScroll
  if (!autoScroll) {
    return
  }

  const canPlay = isInView && !isMotionPaused.value && !prefersReducedMotion

  if (!canPlay && autoScroll.isPlaying()) {
    autoScroll.stop()
    isPaused = true
  } else if (canPlay && isPaused) {
    isPaused = false
    autoScroll.play(0)
  }
}

watch(isMotionPaused, syncAutoScroll)

onMounted(() => {
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!rootRef.value) {
    return
  }

  stopWatching = watchInView(rootRef.value, (inView) => {
    isInView = inView
    syncAutoScroll()
  })

  // The plugin loads late and starts itself, which can happen after scrolling past.
  carouselRef.value?.emblaApi?.on('autoScroll:play', () => queueMicrotask(syncAutoScroll))
})

onBeforeUnmount(() => stopWatching?.())
</script>

<template>
  <div
    ref="rootRef"
    class="w-full bg-space-deep py-4 sm:py-6 z-10 shrink-0 border-t border-star-gray/10 shadow-glow-subtle"
  >
    <div class="w-full">
      <UCarousel
        ref="carouselRef"
        :aria-label="hero.technologiesLabel"
        class="focus-visible:outline-fern focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid"
        v-slot="{ item }"
        :items="techStack"
        loop
        :auto-scroll="{ speed: 0.7, stopOnInteraction: true }"
        :ui="{
          // Padding gives the hover glow room, as the viewport clips its overflow
          viewport: 'py-4 -my-4 sm:py-6 sm:-my-6',
          container: 'ms-0',
          item: 'basis-1/3 sm:basis-1/5 md:basis-1/8 px-2 sm:px-3 justify-center',
        }"
      >
        <div
          class="group flex flex-col items-center justify-center p-2 sm:p-4 w-full h-20 sm:h-24 rounded-xl border border-star-gray/10 bg-space-void cursor-pointer hover:shadow-glow-strong transition-all duration-300 ease-out"
        >
          <UIcon
            :name="item.icon"
            :class="[
              'w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-out group-hover:scale-125 group-hover:-translate-y-1 group-hover:rotate-6',
              'text-star-gray group-hover:text-[var(--tech-color)]',
            ]"
            :style="{ '--tech-color': item.color }"
          />
          <span
            class="text-[10px] sm:text-xs font-medium mt-1 sm:mt-2 text-star-gray group-hover:text-star-white transition-colors duration-200"
          >
            {{ item.name }}
          </span>
        </div>
      </UCarousel>
    </div>
  </div>
</template>
