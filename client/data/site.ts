export interface SiteContent {
  name: string
  /** Browser tab and search result title */
  title: string
  /** Search result summary, ideally under 160 characters */
  description: string
  /** Page language, so screen readers use the right pronunciation */
  language: string
}

export const site: SiteContent = {
  name: 'Joe Wood',
  title: 'Joe Wood | Full Stack Web Developer in Melbourne',
  description:
    'Full stack web developer based in Melbourne, building websites and web applications with PHP, Laravel, Vue, Nuxt and WordPress.',
  language: 'en-AU',
}
