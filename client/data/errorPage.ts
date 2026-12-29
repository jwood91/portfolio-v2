export interface ErrorPageContent {
  heading: string
  text: string
}

/** Shown when an address does not exist */
export const notFoundPage: ErrorPageContent = {
  heading: 'Page not found',
  text: "Sorry, this page doesn't exist or has been moved.",
}

/** Shown for any other error */
export const generalErrorPage: ErrorPageContent = {
  heading: 'Something went wrong',
  text: 'Sorry, the page could not be loaded. Please try again in a moment.',
}

export const errorPageAction = { label: 'Back to Home', url: '/' }
