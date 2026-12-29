export interface Experience {
  role: string
  company: string
  yearsExperience: number
  text: string
  technologySlugs: string[]
  /** Year only, e.g. '2022' */
  startDate: string
  /** Year only, e.g. '2024'. Leave empty ('' or null) for a current role: it displays as 'Present' */
  endDate: string | null
  order: number
}

// technologySlugs must match a `slug` in data/technologies.ts.
export const experience: Experience[] = [
  {
    role: 'Web Developer',
    company: 'Self Employed / Own Projects',
    yearsExperience: 1,
    text: "After leaving Netmatters I focused on my own clients that I picked up, maintaining and updating their websites and plugins while travelling from the UK to Australia. I'm now based in Melbourne, where I'm continuing to build projects with an array of technologies while looking for opportunities.",
    technologySlugs: [
      'wordpress',
      'roots',
      'laravel',
      'vue',
      'nuxt',
      'mysql',
      'inertiajs',
      'jquery',
      'docker',
      'typescript',
      'javascript',
      'php',
      'python',
      'claude-code',
    ],
    startDate: 'Aug-2025',
    endDate: null,
    order: 1,
  },
  {
    role: 'Web Developer',
    company: 'Netmatters Ltd.',
    yearsExperience: 3.5,
    text: 'I worked on large web-based CRMs that businesses used to manage their orders, invoicing, jobs, clients and employee information. I also worked on WordPress sites, from smaller builds to large bespoke ones using the Roots stack.\n\nIt was a true full stack role, with our team managing the hosting and updates as well as the code. I triaged tasks, planned the work and saw it through to completion, testing on development and staging servers alongside automated tests before deploying to live.',
    technologySlugs: [
      'laravel',
      'vue',
      'mysql',
      'wordpress',
      'roots',
      'jquery',
      'typescript',
      'javascript',
      'php',
      'redis',
      'nginx',
      'docker',
      'linux',
      'inertiajs',
      'bitbucket',
      'aws',
      'cpanel',
      'augment',
    ],
    startDate: 'Feb-2022',
    endDate: 'Aug-2025',
    order: 2,
  },
  {
    role: 'Trainee Web Developer - Scion Scheme',
    company: 'Netmatters Ltd.',
    yearsExperience: 1,
    text: 'I completed the Scion Scheme provided by Netmatters. This was where for a year I spent building my skills with various projects and work with Netmatters, using various tools and technologies to reach the level of a full stack web developer.',
    technologySlugs: [
      'html',
      'css',
      'javascript',
      'php',
      'laravel',
      'mysql',
      'vue',
      'jquery',
      'git',
    ],
    startDate: 'Feb-2021',
    endDate: 'Feb-2022',
    order: 3,
  },
]
