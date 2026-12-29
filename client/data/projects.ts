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
  thumbnailUrl: string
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
    slug: 'service-mesh-observability',
    shortDescription:
      'My personal portfolio, built with Nuxt, Vue and TypeScript. It has reusable components, content driven by typed data files, and live repository stats from the GitHub API.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=80',
    technologySlugs: ['nuxt', 'vue', 'typescript'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/jwood91/portfolio-v2',
        type: 'github',
      },
    ],
    startDate: '2026-01-01',
    endDate: null,
    projectStatus: 'in_progress',
    order: 1,
  },
]
