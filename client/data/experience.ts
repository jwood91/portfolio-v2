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

// TODO: placeholder content, replace with real roles.
// technologySlugs must match a `slug` in data/technologies.ts.
export const experience: Experience[] = [
  {
    role: 'Job Title',
    company: 'Current Company',
    yearsExperience: 2,
    text: 'Placeholder text. Describe the role, what you built and the impact it had.',
    technologySlugs: ['vue', 'nuxt', 'typescript'],
    startDate: '2024',
    endDate: null,
    order: 1,
  },
  {
    role: 'Job Title',
    company: 'Previous Company',
    yearsExperience: 2,
    text: 'Placeholder text. Describe the role, what you built and the impact it had.',
    technologySlugs: ['php', 'laravel', 'mysql'],
    startDate: '2022',
    endDate: '2024',
    order: 2,
  },
]
