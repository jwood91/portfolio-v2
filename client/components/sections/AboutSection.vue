<script setup lang="ts">
import { about } from '~/data/about'
</script>

<template>
  <Section id="about">
    <Container>
      <div class="space-y-10">
        <ScrollReveal>
          <div class="space-y-3">
            <h2 class="text-star-white text-3xl font-bold md:text-4xl">{{ about.heading }}</h2>
            <div class="bg-gradient-aurora h-[2px] w-16 rounded-full" />
          </div>
        </ScrollReveal>

        <ScrollReveal :delay="150">
          <Card
            padding="lg"
            class="shadow-glow-subtle flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between md:gap-12"
          >
            <div class="text-star-gray max-w-3xl space-y-4 text-base leading-relaxed">
              <p class="text-star-white text-lg leading-relaxed md:text-xl">
                {{ about.intro }}
              </p>
              <p v-for="paragraph in about.paragraphs" :key="paragraph">
                {{ paragraph }}
              </p>
            </div>
            <Button tag="a" :href="about.action.url" class="shrink-0">
              {{ about.action.label }}
            </Button>
          </Card>
        </ScrollReveal>
      </div>
    </Container>
  </Section>
</template>
