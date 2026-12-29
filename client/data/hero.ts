import heroBackground from '~/assets/images/coding-image.webp'
import heroBackgroundMobile from '~/assets/images/coding-image-mobile.webp'

export interface HeroAction {
  label: string
  url: string
  variant: 'primary' | 'secondary'
  order: number
}

export interface HeroTechnology {
  name: string
  icon: string
  color: string
  order: number
}

export interface HeroContent {
  greeting: string
  /** Text before the changing word */
  headlinePrefix: string
  /** Typed out in turn. The first one shows on page load. */
  headlineWords: string[]
  /** Text on the line below the changing word */
  headlineSuffix: string
  /** Any image URL. It is decorative, so it needs no alt text. */
  backgroundImage: string
  /** Version for portrait phones, cropped to about 4:5 so it downloads faster */
  backgroundImageMobile: string
  actions: HeroAction[]
  /** Read out by screen readers as the name of the scrolling technology strip */
  technologiesLabel: string
}

export const hero: HeroContent = {
  greeting: "Hi, I'm Joe, a full stack developer.",
  headlinePrefix: 'I',
  headlineWords: ['develop', 'ship', 'deliver', 'maintain'],
  headlineSuffix: 'applications for the web',
  backgroundImage: heroBackground,
  backgroundImageMobile: heroBackgroundMobile,
  actions: [
    { label: 'Get in Touch', url: '#contact', variant: 'secondary', order: 1 },
    { label: 'View Projects', url: '#projects', variant: 'primary', order: 2 },
  ],
  technologiesLabel: 'Technologies I work with',
}

export const heroTechnologies: HeroTechnology[] = [
  { name: 'Vue.js', icon: 'simple-icons:vuedotjs', color: '#4FC08D', order: 1 },
  { name: 'SQL', icon: 'simple-icons:mysql', color: '#4479A1', order: 2 },
  { name: 'Laravel', icon: 'simple-icons:laravel', color: '#FF2D20', order: 3 },
  { name: 'TypeScript', icon: 'simple-icons:typescript', color: '#3178C6', order: 4 },
  { name: 'PHP', icon: 'simple-icons:php', color: '#777BB4', order: 5 },
  { name: 'JavaScript', icon: 'simple-icons:javascript', color: '#F7DF1E', order: 6 },
  { name: 'Git', icon: 'simple-icons:git', color: '#F05032', order: 7 },
  { name: 'Docker', icon: 'simple-icons:docker', color: '#2496ED', order: 8 },
  { name: 'WordPress', icon: 'simple-icons:wordpress', color: '#21759B', order: 9 },
  { name: 'Roots', icon: 'simple-icons:roots', color: '#525DDC', order: 10 },
  { name: 'jQuery', icon: 'simple-icons:jquery', color: '#0769AD', order: 11 },
]
