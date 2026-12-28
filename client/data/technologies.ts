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
      name: 'PHP',
      slug: 'php',
      category: 'language',
      icon: 'devicon:php',
      color: '#474A8A',
      proficiency: 'advanced',
      order: 1,
    },
    {
      name: 'JavaScript',
      slug: 'javascript',
      category: 'language',
      icon: 'devicon:javascript',
      color: '#F0DB4F',
      proficiency: 'advanced',
      order: 2,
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
      name: 'Laravel',
      slug: 'laravel',
      category: 'framework',
      icon: 'devicon:laravel',
      color: '#F05340',
      proficiency: 'advanced',
      order: 1,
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
      name: 'WordPress',
      slug: 'wordpress',
      category: 'framework',
      icon: 'devicon:wordpress',
      color: '#21759B',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Inertia.js',
      slug: 'inertiajs',
      category: 'framework',
      icon: 'devicon:inertiajs',
      color: '#9553E9',
      proficiency: 'advanced',
      order: 3,
    },
    {
      name: 'Kubernetes',
      slug: 'kubernetes',
      category: 'cloud',
      icon: 'devicon:kubernetes',
      color: '#326ce5',
      proficiency: 'advanced',
      order: 2,
    },
     {
      name: 'Docker',
      slug: 'docker',
      category: 'cloud',
      icon: 'devicon:docker',
      color: '#326ce5',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Bitbucket',
      slug: 'bitbucket',
      category: 'cloud',
      icon: 'devicon:bitbucket',
      color: '#326ce5',
      proficiency: 'advanced',
      order: 1,
    },
     {
      name: 'GitHub',
      slug: 'github',
      category: 'cloud',
      icon: 'devicon:github',
      color: '#b2b0b0',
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
      name: 'Roots',
      slug: 'roots',
      category: 'tool',
      icon: 'thesvg-color:roots',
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
      name: 'Augment Code',
      slug: 'augment',
      category: 'tool',
      icon: 'arcticons:ai-chat-alt-2',
      color: '#b2b0b0',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Claude Code',
      slug: 'claude-code',
      category: 'tool',
      icon: 'devicon:claudecode',
      color: '#d97757',
      proficiency: 'advanced',
      order: 2,
    },
    {
      name: 'Postman',
      slug: 'postman',
      category: 'tool',
      icon: 'devicon:postman',
      color: '#fda90c',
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
      order: 2,
    },
    {
      name: 'MySQL',
      slug: 'mysql',
      category: 'database',
      icon: 'devicon:mysql',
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
      order: 3,
    },
    {
      name: 'Linux',
      slug: 'linux',
      category: 'other',
      icon: 'simple-icons:linux',
      color: '#facc15',
      proficiency: 'advanced',
      order: 1,
    },
  ]