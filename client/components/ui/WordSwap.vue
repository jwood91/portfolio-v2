<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** The first word is server-rendered, so it shows before any JavaScript runs. */
    words: string[]
    typeMs?: number
    deleteMs?: number
    holdMs?: number
  }>(),
  {
    typeMs: 90,
    deleteMs: 50,
    holdMs: 2000,
  }
)

const text = ref(props.words[0] ?? '')
const elementRef = useTemplateRef<HTMLElement>('elementRef')

let timer: ReturnType<typeof setTimeout> | undefined
let index = 0
let deleting = true
let stopWatching: (() => void) | undefined

function tick() {
  const word = props.words[index] ?? ''

  if (deleting) {
    text.value = text.value.slice(0, -1)
    if (!text.value) {
      deleting = false
      index = (index + 1) % props.words.length
    }
    timer = setTimeout(tick, deleting ? props.deleteMs : props.typeMs)
    return
  }

  text.value = word.slice(0, text.value.length + 1)
  deleting = text.value === word
  timer = setTimeout(tick, deleting ? props.holdMs : props.typeMs)
}

onMounted(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (props.words.length < 2 || reduceMotion || !elementRef.value) {
    return
  }

  // Pause while off screen, then carry on from the same letter.
  stopWatching = watchInView(elementRef.value, (isInView) => {
    clearTimeout(timer)
    if (isInView) {
      timer = setTimeout(tick, props.holdMs)
    }
  })
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  stopWatching?.()
})
</script>

<template>
  <span ref="elementRef">
    <!-- Screen readers get one stable word instead of every keystroke -->
    <span class="sr-only">{{ words[0] }}</span>
    <span aria-hidden="true">
      <span class="text-fern">{{ text }}</span>
      <span class="cursor motion-reduce:hidden" />
    </span>
  </span>
</template>

<style scoped>
.cursor {
  display: inline-block;
  width: 0.06em;
  height: 1em;
  margin-left: 0.08em;
  vertical-align: -0.12em;
  background-color: var(--color-fern);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
