export interface SiteContent {
  name: string
  /** Browser tab and search result title */
  title: string
  /** Search result summary, ideally under 160 characters */
  description: string
  /** Page language, so screen readers use the right pronunciation */
  language: string
  /** Browser tab icons, served from public/ */
  icons: {
    /** Used by most browsers */
    svg: string
    /** Fallback for browsers without SVG icon support */
    ico: string
    /** Shown when the site is saved to a phone's home screen */
    appleTouch: string
  }
}

export const site: SiteContent = {
  name: 'Joe Wood',
  title: 'Joe Wood | Full Stack Web Developer in Melbourne',
  description:
    'Full stack web developer based in Melbourne, building websites and web applications with PHP, Laravel, Vue, Nuxt and WordPress.',
  language: 'en-AU',
  icons: {
    svg: '/favicon.svg',
    ico: '/favicon.ico',
    appleTouch: '/apple-touch-icon.png',
  },
}
