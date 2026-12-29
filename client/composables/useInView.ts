type InViewCallback = (isInView: boolean) => void

// One observer per threshold is shared by every element, instead of one per component.
const observers = new Map<number, IntersectionObserver>()
const callbacks = new WeakMap<Element, InViewCallback>()

const getObserver = (threshold: number): IntersectionObserver => {
  const existing = observers.get(threshold)
  if (existing) {
    return existing
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        callbacks.get(entry.target)?.(entry.isIntersecting)
      }
    },
    { threshold }
  )

  observers.set(threshold, observer)
  return observer
}

/**
 * Calls back when the element enters or leaves the screen. Browser only.
 * An element can only be watched once at a time. Returns a function that stops watching.
 */
export const watchInView = (
  element: Element,
  callback: InViewCallback,
  threshold = 0
): (() => void) => {
  const observer = getObserver(threshold)
  callbacks.set(element, callback)
  observer.observe(element)

  return () => {
    observer.unobserve(element)
    callbacks.delete(element)
  }
}
