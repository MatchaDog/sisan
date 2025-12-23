import * as React from 'react'

const MIN_LANES = 2

export function useResponsiveLanes(containerRef: HTMLElement | null, initialLanes: number = MIN_LANES): number {
  const [numberOfLanes, setNumberOfLanes] = React.useState<number>(initialLanes)

  React.useLayoutEffect(() => {
    const containerElement = !containerRef ? document.body : containerRef
    if (!containerElement) return

    const calculateLanes = (width: number): number => {
      if (width <= 1024) {
        return MIN_LANES
      }
      if (width <= 1440) {
        return 3
      }
      if (width <= 1920) {
        return 4
      }
      if (width <= 2560) {
        return 6
      }
      return 8
    }

    setNumberOfLanes(calculateLanes(containerElement.clientWidth))

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width
        setNumberOfLanes(calculateLanes(newWidth))
      }
    })

    resizeObserver.observe(containerElement)

    return () => {
      resizeObserver.unobserve(containerElement)
      resizeObserver.disconnect()
    }
  }, [containerRef])

  return numberOfLanes
}
