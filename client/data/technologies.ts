export type TechnologyCategory =
  | 'language'
  | 'framework'
  | 'cloud'
  | 'tool'
  | 'database'
  | 'other'

export type TechnologyProficiency =
  | 'beginner'
  | 'intermediate'
  | 'advanced'

export interface Technology {
  name: string
  slug: string
  category: TechnologyCategory
  icon: string
  color: string
  proficiency: TechnologyProficiency
  order: number
}

export const technologies: Technology[] = [
    {
      name: 'Go',
      slug: 'go',
      category: 'language',
      icon: 'devicon:go',
      color: '#00add8',
      proficiency: 'advanced',
      order: 1,
    },
    {
      name: 'TypeScript',
      slug: 'typescript',
      category: 'language',
      icon: 'devicon:typescript',
      color: '#3178c6',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Python',
      slug: 'python',
      category: 'language',
      icon: 'devicon:python',
      color: '#3776ab',
      proficiency: 'intermediate',
      order: 3,
    },
    {
      name: 'Vue',
      slug: 'vue',
      category: 'framework',
      icon: 'devicon:vuejs',
      color: '#41b883',
      proficiency: 'advanced',
      order: 1,
    },
    {
      name: 'Nuxt',
      slug: 'nuxt',
      category: 'framework',
      icon: 'devicon:nuxtjs',
      color: '#00dc82',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Kubernetes',
      slug: 'kubernetes',
      category: 'cloud',
      icon: 'devicon:kubernetes',
      color: '#326ce5',
      proficiency: 'advanced',
      order: 1,
    },
    {
      name: 'AWS',
      slug: 'aws',
      category: 'cloud',
      icon: 'devicon:amazonwebservices',
      color: '#ff9900',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Terraform',
      slug: 'terraform',
      category: 'tool',
      icon: 'devicon:terraform',
      color: '#7b42bc',
      proficiency: 'advanced',
      order: 1,
    },
    {
      name: 'GitHub Actions',
      slug: 'github-actions',
      category: 'tool',
      icon: 'devicon:githubactions',
      color: '#2088ff',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'PostgreSQL',
      slug: 'postgresql',
      category: 'database',
      icon: 'devicon:postgresql',
      color: '#336791',
      proficiency: 'advanced',
      order: 1,
    },
    {
      name: 'Redis',
      slug: 'redis',
      category: 'database',
      icon: 'devicon:redis',
      color: '#dc382d',
      proficiency: 'intermediate',
      order: 2,
    },
    {
      name: 'Linux',
      slug: 'linux',
      category: 'other',
      icon: 'devicon:linux',
      color: '#facc15',
      proficiency: 'advanced',
      order: 1,
    },
  ]