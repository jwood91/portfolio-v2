<script setup lang="ts">
const techStack = [
  { name: 'Vue.js', icon: 'i-simple-icons-vuedotjs', color: 'group-hover:text-[#4FC08D]' },
  { name: 'SQL', icon: 'i-simple-icons-mysql', color: 'group-hover:text-[#4479A1]' },
  { name: 'Laravel', icon: 'i-simple-icons-laravel', color: 'group-hover:text-[#FF2D20]' },
  { name: 'TypeScript', icon: 'i-simple-icons-typescript', color: 'group-hover:text-[#3178C6]' },
  { name: 'PHP', icon: 'i-simple-icons-php', color: 'group-hover:text-[#777BB4]' },
  { name: 'JavaScript', icon: 'i-simple-icons-javascript', color: 'group-hover:text-[#F7DF1E]' },
  { name: 'Git', icon: 'i-simple-icons-git', color: 'group-hover:text-[#F05032]' },
  { name: 'Docker', icon: 'i-simple-icons-docker', color: 'group-hover:text-[#2496ED]' },
  { name: 'WordPress', icon: 'i-simple-icons-wordpress', color: 'group-hover:text-[#21759B]' },
  { name: 'Bedrock', icon: 'i-simple-icons-roots', color: 'group-hover:text-[#525DDC]' },
  { name: 'jQuery', icon: 'i-simple-icons-jquery', color: 'group-hover:text-[#0769AD]' },
]
</script>

<template>
    <div class="w-full bg-space-deep py-4 sm:py-6 z-10 shrink-0 border-t border-star-gray/10 shadow-glow-subtle">
        <div class="w-full">
            <UCarousel
                v-slot="{ item }"
                :items="techStack"
                loop
                :auto-scroll="{ speed: 0.7, stopOnInteraction: true}"
                :ui="{
                    // Padding gives the hover glow room, as the viewport clips its overflow
                    viewport: 'py-4 -my-4 sm:py-6 sm:-my-6',
                    container: 'ms-0',
                    item: 'basis-1/3 sm:basis-1/5 md:basis-1/8 px-2 sm:px-3 justify-center'
                }"
            >
            <div class="group flex flex-col items-center justify-center p-2 sm:p-4 w-full h-20 sm:h-24 rounded-xl border border-star-gray/10 bg-space-void cursor-pointer hover:shadow-glow-strong transition-all duration-300 ease-out">
              <UIcon 
                :name="item.icon" 
                :class="['w-8 h-8 sm:w-10 sm:h-10 transition-all duration-300 ease-out group-hover:scale-125 group-hover:-translate-y-1 group-hover:rotate-6', item.color, 'text-star-gray']" 
              />
              <span class="text-[10px] sm:text-xs font-medium mt-1 sm:mt-2 text-star-gray group-hover:text-star-white transition-colors duration-200">{{ item.name }}</span>
            </div>
          </UCarousel>
        </div>
      </div>

</template>
