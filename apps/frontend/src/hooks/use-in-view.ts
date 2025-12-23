import * as React from 'react'

export interface UseInViewProps {
  rootMargin?: string
  threshold?: number | number[]
  callback?: IntersectionObserverCallback
}

export function useInView<T extends HTMLElement>(options?: UseInViewProps) {
  const ref = React.useRef<T | null>(null)
  const [state, setState] = React.useState(false)

  const optionsRef = React.useRef(options)
  optionsRef.current = options

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(([entry]) => {
      setState(entry.isIntersecting)
    }, optionsRef.current)

    observer.observe(el)

    return () => {
      observer.unobserve(el)
      observer.disconnect()
    }
  }, [])

  return [ref, state] as const
}
