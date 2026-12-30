import crmThumbnail from '~/assets/images/crm-project-placeholder.webp'
import crmThumbnailMobile from '~/assets/images/crm-project-placeholder-mobile.webp'
import portfolioThumbnail from '~/assets/images/portfolio-website.webp'
import portfolioThumbnailMobile from '~/assets/images/portfolio-website-mobile.webp'

export type ProjectStatus = 'in_progress' | 'completed' | 'archived' | 'planned'

export type ProjectLinkType = 'github' | 'demo' | 'article' | 'other'

export interface ProjectLink {
  label: string
  url: string
  type: ProjectLinkType
}

export interface Project {
  title: string
  slug: string
  shortDescription: string
  /** Shown as a wide strip from the top of the image, about 1200px wide */
  thumbnailUrl: string
  /** Optional version for phones, about 720px wide and 16:10, so it downloads faster */
  thumbnailUrlMobile?: string
  /** What the image shows, for people who cannot see it. Leave out if it is only decorative. */
  thumbnailAlt?: string
  technologySlugs: string[]
  links: ProjectLink[]
  startDate: string
  endDate: string | null
  projectStatus: ProjectStatus
  order: number
}

// Example project:
//   {
//     title: 'Developer Platform Toolkit',
//     slug: 'developer-platform-toolkit',
//     shortDescription:
//       'Internal tooling to bootstrap services, pipelines, and environment templates.',
//     thumbnailUrl:
//       'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
//     technologySlugs: ['typescript', 'nuxt', 'bitbucket-pipelines'],
//     links: [
//       { label: 'Live demo', url: '#', type: 'demo' },
//       { label: 'Repository', url: 'https://example.com/repo', type: 'github' },
//     ],
//     startDate: '2022-06-01',
//     endDate: '2023-01-01',
//     projectStatus: 'completed',
//     order: 2,
//   },

export const projects: Project[] = [
  {
    title: 'Portfolio Website',
    slug: 'portfolio-website',
    shortDescription:
      'My personal portfolio, built with Nuxt, Vue and TypeScript. It has reusable components, content driven by typed data files, and live repository stats from the GitHub API. The content is kept in separate data files, so a CMS can be plugged in later.',
    thumbnailUrl: portfolioThumbnail,
    thumbnailUrlMobile: portfolioThumbnailMobile,
    thumbnailAlt: 'The top of the website, with a large heading over a dark photo of code',
    technologySlugs: ['nuxt', 'vue', 'typescript', 'tailwindcss', 'docker', 'cloudflare'],
    links: [
      {
        label: 'Live site',
        url: 'https://josephwood.dev',
        type: 'demo',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/jwood91/portfolio-v2',
        type: 'github',
      },
    ],
    startDate: '2026-01-01',
    endDate: null,
    projectStatus: 'completed',
    order: 1,
  },
  {
    title: 'CRM Project',
    slug: 'crm-project',
    shortDescription:
      'A customer relationship management (CRM) app, built with Laravel, Inertia.js, Vue and TypeScript. It uses a MySQL database and runs in Docker. It is at an early stage, with login and a dashboard shell in place so far.',
    // Placeholder images, to be replaced with screenshots of the app
    thumbnailUrl: crmThumbnail,
    thumbnailUrlMobile: crmThumbnailMobile,
    thumbnailAlt: 'Placeholder image with the text: CRM, preview coming soon',
    technologySlugs: [
      'laravel',
      'php',
      'inertiajs',
      'vue',
      'typescript',
      'tailwindcss',
      'mysql',
      'docker',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/jwood91/crm-project',
        type: 'github',
      },
    ],
    startDate: '2026-12-29',
    endDate: null,
    projectStatus: 'in_progress',
    order: 2,
  },
]
