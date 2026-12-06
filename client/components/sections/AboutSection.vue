<template>
    <Section id="about">
        <Container>
            <UCard class="flex flex-col max-w-[1200px] bg-white border border-solid flex-1 p-4 items-center gap-4 text-black">
                <template #header>
                    <h2 class="text-5xl">About</h2>
                </template>

                <p class="text-4xl text-center">I am a web developer based in the Melbourne area currently looking for opportunities.  I have Over 4 Years experience as a Full Stack Web Developer using an array of different web technologies.</p>

                <template #footer>
                    <UButton to="#projects" icon="i-lucide-rocket" size="xl" class="bg-default text-white hover:cursor-pointer hover:text-[#0f172b] hover:bg-white hover:border hover:border-[#0f172b] hover:border-solid hover:border-" variant="solid">See My Projects</UButton>
                </template>
            </UCard>
        </Container>
    </Section>
</template>