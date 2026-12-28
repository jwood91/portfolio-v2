<template>
  <Section id="about">
    <Container>
      <div class="space-y-10">
        <ScrollReveal>
          <div class="space-y-3">
            <h2 class="text-star-white text-3xl font-bold md:text-4xl">About</h2>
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
                I'm a full stack web developer based in Melbourne with over 4 years' experience building and maintaining websites and web applications.
              </p>
              <p>
                I work mainly with PHP and Laravel, using Inertia.js to connect to Vue on the front end, and I also build with Nuxt and TypeScript. I'm comfortable with MySQL and PostgreSQL, Docker and automated deployments with GitHub Actions.
              </p>
              <p>
                I also create bespoke WordPress sites using the Roots stack, including Bedrock and the Sage theme with Laravel's Blade templates, while keeping the user-friendly WordPress CMS for clients.
              </p>
              <p>
                I'm currently expanding my skills with projects in Python, Django and React, and I'm looking for my next opportunity. Please get in touch if you think I'd be a good fit for your team.
              </p>
            </div>
            <Button tag="a" href="#projects" class="shrink-0">See My Projects</Button>
          </Card>
        </ScrollReveal>
      </div>
    </Container>
  </Section>
</template>
