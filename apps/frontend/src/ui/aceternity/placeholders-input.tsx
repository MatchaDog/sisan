import { IconSearch } from '@tabler/icons-react'
import { AnimatePresence, motion } from 'motion/react'
import type * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../utils'

export function PlaceholderInput({
  placeholders,
  onChange,
  onSubmit,
}: {
  placeholders: string[]
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void
}) {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startAnimation = () => {
    intervalRef.current = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length)
    }, 3000)
  }
  const handleVisibilityChange = () => {
    if (document.visibilityState !== 'visible' && intervalRef.current) {
      clearInterval(intervalRef.current) // Clear the interval when the tab is not visible
      intervalRef.current = null
    } else if (document.visibilityState === 'visible') {
      startAnimation() // Restart the interval when the tab becomes visible
    }
  }

  useEffect(() => {
    startAnimation()
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [placeholders])

  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState('')

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onSubmit?.(e as unknown as React.FormEvent<HTMLFormElement>)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit?.(e)
  }
  return (
    <form
      className={cn(
        'w-full relative max-w-xl bg-white dark:bg-zinc-800 h-10 rounded-sm overflow-hidden shadow-xs border-1 transition duration-200',
        value && 'bg-gray-50',
      )}
      onSubmit={handleSubmit}
    >
      <input
        onChange={(e) => {
          setValue(e.target.value)
          onChange?.(e)
        }}
        onKeyDown={handleKeyDown}
        ref={inputRef}
        value={value}
        type='text'
        className={cn(
          'w-full relative text-sm sm:text-base z-50 border-none dark:text-white bg-transparent text-gray-600 h-full rounded-full focus:outline-none focus:ring-0 pl-4 pr-16',
        )}
      />

      <button
        disabled={!value}
        type='submit'
        className='absolute right-4 top-1/2 z-50 text-primary -translate-y-1/2 h-4 text-sm rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed  dark:bg-zinc-900 dark:disabled:bg-zinc-800 transition duration-200 flex items-center justify-center'
      >
        <IconSearch size={18} /> 搜索
      </button>

      <div className='absolute inset-0 flex items-center rounded-full pointer-events-none'>
        <AnimatePresence mode='wait'>
          {!value && (
            <motion.p
              initial={{
                y: 5,
                opacity: 0,
              }}
              key={`current-placeholder-${currentPlaceholder}`}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -15,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
                ease: 'linear',
              }}
              className='dark:text-zinc-500 text-sm sm:text-base font-normal text-neutral-500 pl-4 text-left w-[calc(100%-2rem)] truncate'
            >
              {placeholders[currentPlaceholder]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
