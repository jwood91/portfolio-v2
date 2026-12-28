export interface ContactLink {
  name: string
  description: string
  icon: string
  url: string
  order: number
}

export const contactLinks: ContactLink[] = [
  {
    name: 'Email',
    description: 'jwood4589@gmail.com',
    icon: 'mdi:email',
    url: 'mailto:jwood4589@gmail.com',
    order: 1,
  },
  {
    name: 'LinkedIn',
    description: 'Connect with me',
    icon: 'mdi:linkedin',
    url: 'https://www.linkedin.com/in/joe-wood-980443211/',
    order: 2,
  },
  {
    name: 'GitHub',
    description: 'See my code',
    icon: 'mdi:github',
    url: 'https://github.com/jwood91',
    order: 3,
  },
]
