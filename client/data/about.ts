export interface AboutContent {
  heading: string
  /** Opening paragraph, shown larger than the rest */
  intro: string
  /** Plain text, one entry per paragraph */
  paragraphs: string[]
  action: {
    label: string
    url: string
  }
}

export const about: AboutContent = {
  heading: 'About',
  intro:
    "I'm a full stack developer based in Melbourne with a passion for web development and problem solving. I've spent over 4 years building and maintaining websites and web applications, and I love taking a tricky problem and turning it into something simple to use.",
  paragraphs: [
    "I work mainly with PHP, Laravel and Vue, and I also build with Nuxt and TypeScript. I'm comfortable with MySQL, PostgreSQL, Docker and automated deployments with Bitbucket Pipelines, and I'm currently expanding my skills with projects in Python, Django and React.",
    'I also create bespoke WordPress sites using the Roots stack, including Bedrock and Sage, while keeping the CMS easy for clients to use.',
    "I came to Australia from the UK and love the country and its people. I'm now looking for an opportunity to keep doing the work I love here. I'm currently on a working holiday visa and looking for sponsorship, so please get in touch if you think I'd be a good fit for your team.",
  ],
  action: { label: 'See My Projects', url: '#projects' },
}
