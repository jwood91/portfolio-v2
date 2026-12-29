# Joe Wood: Developer Portfolio

My personal portfolio: a fast, accessible single-page site covering my experience, skills and projects. It is built with Nuxt 4, Vue 3 and TypeScript.

**[View the live site](https://josephwood.dev)**

![The top of the portfolio website](client/assets/images/portfolio-website.webp)

## Highlights

- **Content kept apart from code.** All text, links and images live in typed data files, ready to be replaced by a CMS.
- **Built for speed.** Pages are server-rendered, sections below the hero only run their JavaScript as you scroll near them, and animations stop when they are off screen.
- **Accessible.** Full keyboard support, checked text contrast, a button to pause movement, and support for the reduced motion setting. The site has no axe-core violations.
- **Live GitHub stats.** Project cards show stars, forks, issues and pull requests from the GitHub API.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Nuxt 4](https://nuxt.com), [Vue 3](https://vuejs.org) |
| Language | TypeScript 6 in strict mode |
| Styling | [Tailwind CSS 4](https://tailwindcss.com), [Nuxt UI 4](https://ui.nuxt.com) |
| Icons | [Iconify](https://iconify.design), bundled at build time |
| Build tool | Vite 8 |
| Development | Docker Compose, Node 22 |

## Getting started

You need [Docker](https://docs.docker.com/get-docker/) with Docker Compose. You do not need Node on your own machine.

```bash
git clone https://github.com/jwood91/portfolio-v2.git
cd portfolio-v2
docker compose up -d
```

Open <http://localhost:3000>. The first start takes a few minutes while the packages install. Changes to the code show up in the browser automatically.

## Commands

Run these from the project root while the container is running.

| Command | What it does |
| --- | --- |
| `docker compose up -d` | Start the development server |
| `docker compose logs -f frontend` | Follow the server and type-check output |
| `docker compose restart frontend` | Restart the server, needed after adding a new icon |
| `docker compose exec frontend npx nuxt typecheck` | Check the types |
| `docker compose exec frontend npm run build` | Create a production build in `client/.output` |
| `docker compose down` | Stop the project |

## Managing packages

**Install packages inside the container, not on your own machine.** Some packages, such as esbuild, download a different version for each operating system. The container needs the Linux versions, so its packages are stored in a separate Docker volume. That is why `client/node_modules` looks empty on your machine.

Add or remove a package:

```bash
docker compose exec frontend npm install <package>
docker compose exec frontend npm uninstall <package>
docker compose restart frontend
```

This also updates `package.json` and `package-lock.json`, so commit both.

After pulling changes to those files, or if the packages stop working, rebuild with a fresh volume:

```bash
docker compose up -d --build --renew-anon-volumes
```

## Project structure

The app is in `client/`. The root holds the Docker Compose setup.

```text
client/
├── assets/         Global styles, design colours and images
├── components/
│   ├── animations/ Scroll reveal
│   ├── content/    Project cards, experience accordion, skill badges
│   ├── layout/     Header and navigation
│   ├── sections/   One component for each section of the page
│   └── ui/         Reusable buttons, cards, carousel and layout parts
├── composables/    Shared logic, such as GitHub stats and on-screen detection
├── data/           All site content
├── layouts/        Page layout with the header and footer
└── pages/          The home page
```

## Updating the content

Edit the files in `client/data/`. The components do not need to change.

| File | Content |
| --- | --- |
| `site.ts` | Page title, description and language |
| `hero.ts` | Heading, animated words, buttons, background and technology strip |
| `about.ts` | About text |
| `experience.ts` | Job history |
| `technologies.ts` | Skills, with their icons and colours |
| `projects.ts` | Projects, links and screenshots |
| `contact.ts` | Contact links |
| `errorPage.ts` | "Page not found" and error messages |

Projects and jobs refer to skills by their `slug` in `technologies.ts`. A slug that does not match is left out of the page without an error.

## Code style

Formatting is set in `client/.prettierrc`. In VS Code, install the Prettier extension and turn on **Format On Save**.

## Deployment

The site is published as plain files on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/), which rebuilds it on every push to `master`. The hosting settings are in `client/wrangler.jsonc`.

To set it up, create a Worker in the Cloudflare dashboard by importing this repository, with these settings:

| Setting | Value |
| --- | --- |
| Project name | `portfolio-v2`, the same as `name` in `wrangler.jsonc` |
| Production branch | `master` |
| Root directory | `client` |
| Build command | `npm run generate` |
| Deploy command | `npx wrangler deploy` |

No environment variables are needed. The Node version is set in `client/.nvmrc`. The build includes the type check, so a type error stops the deploy and the current site stays live.

### Docker

The site can also run on your own server.

`client/Dockerfile.prod` builds a small image that contains only the finished site. `client/Dockerfile` is for local development and should not be used for a live site.

Try it on your own machine at <http://localhost:3100>:

```bash
docker build -f client/Dockerfile.prod -t portfolio client
docker run --rm -p 3100:3000 portfolio
```

To deploy it on a platform that builds from Docker, such as Coolify, use these settings:

| Setting | Value |
| --- | --- |
| Base directory | `/client` |
| Dockerfile | `Dockerfile.prod` |
| Port | `3000` |

The image needs no environment variables. It includes a health check and does not run as root. CSS and JavaScript are served compressed, but the HTML is not, so turn on compression in the proxy in front of it.

## Planned

- Connect a CMS to replace the files in `client/data/`
