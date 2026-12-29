# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page developer portfolio built with Nuxt 4, Nuxt UI 4, Tailwind CSS 4 and strict TypeScript. The whole app is in `client/`; the repo root only holds the Docker Compose setup.

## Commands

Development runs in Docker. Do not run `npm install` on a macOS/Windows host: esbuild and other native packages need their Linux builds inside the container. An empty `client/node_modules` on the host is expected (it is the mount point for the container's volume).

From the repo root:

```bash
docker compose up -d                                # dev server on http://localhost:3000
docker compose logs -f frontend                     # server and type-check output
docker compose exec frontend npm run build          # production build
docker compose exec frontend npx nuxt typecheck     # type check only
```

To add or remove a dependency, run npm inside the container, which also updates `package-lock.json`:

```bash
docker compose exec frontend npm install <package>
docker compose restart frontend
```

After pulling dependency changes, or if the packages break, rebuild with a fresh `node_modules` volume:

```bash
docker compose up -d --build --renew-anon-volumes
```

The live site is published as plain files on Cloudflare Workers with `npm run generate` and `client/wrangler.jsonc`, so there is no server at runtime: do not add server routes or anything that needs one without changing the hosting. `client/Dockerfile` is for development and `client/Dockerfile.prod` is an alternative for hosting on a server. The production image must work without environment variables or files outside `client/`, and its health check requests `/`.

Code style is set in `client/.prettierrc`. Prettier is not a dependency, so format through the editor extension or match the existing style by hand. There is no test runner or linter. Type checking is the only automated check, and `typeCheck: true` in `nuxt.config.ts` also runs it during dev and build.

## Architecture

- **Page composition**: `pages/index.vue` stacks the components in `components/sections/`. Each one follows `Section` (with an `id`) > `Container` > `ScrollReveal` > content. The header in `components/layout/Header.vue` navigates by hash links to those ids, so adding or renaming a section means updating both.
- **Component names**: components are auto-imported with `pathPrefix: false`, so the name is the filename alone (`components/ui/Card.vue` is `<Card>`, not `<UiCard>`) and filenames must be unique across folders. The `U` prefix (`<UButton>`, `<UCarousel>`) means Nuxt UI, which is separate from the local `<Button>` and `<Carousel>`.
- **Content is data**: the hero, about text, projects, work experience, skills and contact links are typed data in `data/hero.ts`, `data/about.ts`, `data/projects.ts`, `data/experience.ts`, `data/technologies.ts` and `data/contact.ts`, kept separate from the markup so a CMS can replace them later; edit those rather than the section markup. Put any new editable content (text, links, images, colors) there too, never in a component. `technologySlugs` must match `slug` values in `technologies.ts`, because `ProjectSection` and `ExperienceSection` silently drop unknown slugs. The hero's `Carousel.vue` uses its own list, `heroTechnologies` in `data/hero.ts`.
- **Animated text**: `components/ui/WordSwap.vue` types and deletes words in the hero heading. Its first word is server-rendered so the heading shows before JavaScript loads, and it stays still under `prefers-reduced-motion`. Keep both properties, and do not add a typewriter library.
- **Performance**: sections below the hero use `Lazy` components with `hydrate-on-visible` in `pages/index.vue`, so their JavaScript runs only when they are near the screen. Pause continuous animation off screen with `watchInView` from `composables/useInView.ts`. The media queries on the hero image preloads in `HeroSection.vue` must match the one in its styles.
- **Scroll reveal**: an inline script in `app.vue` reveals `[data-reveal]` blocks before Vue starts, `ScrollReveal.vue` covers blocks added later, and the styles are in `main.css`. Do not make the reveal depend on hydration, because scrolling early would then show blank sections.
- **Accessibility**: the page title, description and language are in `data/site.ts`. Anything that moves by itself must stop for the hero's pause button (`useMotionPaused`) and for `prefers-reduced-motion`. Text needs 4.5:1 contrast, or 3:1 when large, including at the lightest end of gradients. Links that open a new tab need the visually hidden "(opens in a new tab)" text.
- **GitHub stats**: `ProjectCard` takes a project's first link of type `github` and loads its stats in the browser through `composables/useGithubRepoStats.ts`, which caches for 15 minutes in memory, dedupes in-flight requests and returns `null` on any failure. It reads `runtimeConfig.public.githubToken`, but that key is not defined in `nuxt.config.ts`, so requests are unauthenticated. Anything under `runtimeConfig.public` is sent to the browser, so a real token would need a server route instead.
- **Styling**: Tailwind 4 is configured in CSS, with no `tailwind.config`. Design tokens (`space-*`, `forest`, `fern`, `star-white`, `shadow-glow-*`) are in the `@theme` block of `assets/css/main.css`, next to the shared `.glass` class. The site is dark-only.
- **Icons**: use Iconify names through `<Icon>` or `<UIcon>`. Technology icons use the `devicon:` set, and general UI icons use `mdi:`. `icon.clientBundle.scan` in `nuxt.config.ts` bundles the icons it finds in `.vue` files and `data/`, which is what gets them into the server-rendered HTML. For that to work, the icon's set must be installed as `@iconify-json/<set>`. The bundle limit is 256KB and going over it breaks the build, so avoid very detailed icons (`devicon:linux` alone is 191KB).
