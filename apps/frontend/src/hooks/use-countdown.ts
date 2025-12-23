import * as React from 'react'

export interface CountdownState {
  count: number
  running: boolean
}

export type CountdownActionType = { type: 'start' } | { type: 'tick' } | { type: 'pause' } | { type: 'reset' }

const createInitialValue = (count = 60) => ({
  running: false,
  count,
})

const countdownReducer = (state: CountdownState, action: CountdownActionType) => {
  switch (action.type) {
    case 'start':
      return { count: state.count, running: true }
    case 'tick':
      if (state.count - 1 === 0) return { count: 0, running: false }
      return { count: Math.max(0, state.count - 1), running: true }
    case 'pause':
      return { count: state.count, running: false }
    case 'reset':
      return { count: state.count, running: false }
  }
}

export const useCountdown = (initialCount = 60) => {
  const [state, dispatch] = React.useReducer(countdownReducer, initialCount, createInitialValue)

  const raf = React.useRef(0)
  const lastTimestamp = React.useRef(0)

  const tick = (time: number) => {
    if (time - lastTimestamp.current >= 1000) {
      lastTimestamp.current = time
      dispatch({ type: 'tick' })
    }
    raf.current = window.requestAnimationFrame(tick)
  }

  React.useEffect(() => {
    if (state.running && raf.current === 0) {
      lastTimestamp.current = performance.now()
      raf.current = window.requestAnimationFrame(tick)
    }
    if (!state.running && raf.current !== 0) {
      window.cancelAnimationFrame(raf.current)
      raf.current = 0
    }
    if (state.count === 0 && raf.current !== 0) {
      window.cancelAnimationFrame(raf.current)
      raf.current = 0
    }

    // 清理函数，组件卸载时取消
    return () => {
      if (raf.current !== 0) {
        window.cancelAnimationFrame(raf.current)
        raf.current = 0
      }
    }
  }, [state.running, state.count, dispatch])

  const start = () => dispatch({ type: 'start' })
  const pause = () => dispatch({ type: 'pause' })
  const reset = () => dispatch({ type: 'reset' })

  return {
    count: state.count,
    running: state.running,
    start,
    pause,
    reset,
  }
}
