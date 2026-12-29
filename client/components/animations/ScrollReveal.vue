<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

const props = withDefaults(
  defineProps<{
    delay?: number
    as?: 'div' | 'section' | 'article'
  }>(),
  {
    delay: 0,
    as: 'div',
  }
)

const elementRef = useTemplateRef<HTMLElement>('elementRef')

let stopWatching: (() => void) | undefined

// The styles are in main.css, as a separate stylesheet would delay the hero image.
// On page load the inline script in app.vue reveals blocks before Vue has started.
// This covers blocks added later, such as when navigating from another page.
onMounted(() => {
  const element = elementRef.value
  if (!element || 'revealed' in element.dataset) {
    return
  }

  // Reveal once, when a fifth of the element is on screen.
  stopWatching = watchInView(
    element,
    (isInView) => {
      if (isInView) {
        element.dataset.revealed = ''
        stopWatching?.()
      }
    },
    0.2
  )
})

onBeforeUnmount(() => stopWatching?.())
</script>

<template>
  <component
    :is="props.as"
    ref="elementRef"
    data-reveal
    :style="{ transitionDelay: `${props.delay}ms` }"
  >
    <slot />
  </component>
</template>
