<script setup lang="ts">
import VueTypewriterEffect from "vue-typewriter-effect";

const isReady = ref(false)
onMounted(() => { isReady.value = true })
</script>
 <template>
    <Section id="hero" class="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <Container>
        <div class="mx-auto w-full flex-1 min-h-0 p-4 sm:p-8 flex flex-col-reverse md:flex-row justify-center md:justify-between items-center gap-4 sm:gap-6 md:gap-8">
          
          <div class="flex-none md:flex-1 w-full md:w-auto h-auto min-h-[80px] sm:min-h-[120px] flex flex-col justify-center text-center md:text-left px-2">
              <vue-typewriter-effect 
                  v-show="isReady" 
                  :strings="['Hello, my name is Joe,\nI am a web developer']" 
              />
          </div> 

          <div class="flex justify-center items-center shrink min-h-0">
            <div class="circle-image rounded-full border-2 sm:border-4 border-white transition-all duration-300 ease-in-out"></div>   
          </div>
        </div>
        <UiCarousel />
    </Container>
  </Section>
 </template>

 <style scoped>

 #hero {
  height: calc(100vh - 57px);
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

.circle-image {
  width: min(300px, 35vh);         
  height: min(300px, 35vh);        
  background-image: url('https://picsum.photos/400'); 
  background-size: cover;
  background-position: center;
}

@media (max-width: 768px) {
  .circle-image {
    width: min(150px, 22vh);                  
    height: min(150px, 22vh);
  }
}

@media (max-width: 480px) {
  .circle-image {
    width: min(120px, 18vh);                  
    height: min(120px, 18vh);
  }
}
 </style>
