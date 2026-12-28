<script setup lang="ts">
    interface SocialLink {
        name: string
        icon: string
        url: string
    }

    const socialLinks: SocialLink[] = [
        {
            name: 'Email',
            icon: 'mdi-email',
            url: 'mailto:jwood4589@gmail.com'
        },
        {
            name: 'LinkedIn',
            icon: 'mdi-linkedin',
            url: 'https://www.linkedin.com/in/joe-wood-980443211/'
        },
        {
            name: 'GitHub',
            icon: 'mdi-github',
            url: 'https://github.com/jwood91'
        }
    ]
</script>

<template>
    <Section id="contact">
        <Container>
                <ScrollReveal>
                    <div class="pb-10">
                        <h2 class="text-star-white text-3xl font-bold md:text-4xl">
                            My Social and Contact Links
                        </h2>
                        <p class="text-star-gray max-w-2xl text-base leading-relaxed">
                            Please get in touch anytime here's my links below
                        </p>
                    </div>
                    <div class="grid gap-8 md:grid-cols-3 md:place-items-center">
                        <div v-for="(item, index) in socialLinks" :key="index">
                            <a class="inline-flex items-center gap-2" :href="item.url">
                                <Icon :name="item.icon" class="h-20 w-20" aria-hidden="true" />
                                {{ item.name }}
                            </a>
                        </div>
                    </div>
                </ScrollReveal>
        </Container>
    </Section>
</template>