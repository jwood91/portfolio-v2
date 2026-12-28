<script setup lang="ts">
import VueTypewriterEffect from "vue-typewriter-effect";

const isReady = ref(false)
onMounted(() => { isReady.value = true })
</script>
 <template>
    <!-- z-10 keeps the carousel glow above the About section that follows -->
    <Section id="hero" class="relative z-10 flex flex-col">
      <Container class="flex flex-1 flex-col items-center justify-center gap-8 py-8 text-center">
        <!-- Fixed minimum height stops the buttons moving while the text types out -->
        <div class="flex min-h-[80px] w-full flex-col justify-center sm:min-h-[120px]">
          <vue-typewriter-effect
            v-show="isReady"
            :strings="['Hello, my name is Joe,\nI am a web developer']"
          />
        </div>

        <div class="flex flex-wrap justify-center gap-4">
          <Button tag="a" href="#contact" variant="secondary">Get in Touch</Button>
          <Button tag="a" href="#projects">View Projects</Button>
        </div>
      </Container>
      <Carousel />
    </Section>
 </template>

 <style scoped>

 #hero {
  /* Drop the default Section padding so the carousel meets the bottom edge */
  padding-block: 0;
  /* Fill the viewport below the sticky header; svh excludes mobile browser toolbars */
  min-height: calc(100svh - 57px);
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
    url('~/assets/images/coding-image.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}

:deep(.Typewriter__wrapper),
:deep(.Typewriter__cursor) {
  font-size: clamp(20px, 5vw, 40px);
  white-space: pre-line;
  line-height: 1.3;
}

@media (max-width: 768px) {
  /* The hamburger button makes the header slightly taller */
  #hero {
    min-height: calc(100svh - 59px);
  }
}
 </style>
