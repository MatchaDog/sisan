import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light' | 'system'

interface UseDarkModeOptions {
  defaultTheme?: Theme
  storageKey?: string
}

export function useDarkMode(options: UseDarkModeOptions = {}) {
  const { defaultTheme = 'system', storageKey = 'theme' } = options

  const isClient = typeof window !== 'undefined'

  // 获取当前主题
  const getThemeFromStorage = (): Theme => {
    if (!isClient) return defaultTheme

    try {
      const storedTheme = localStorage.getItem(storageKey)
      return (storedTheme as Theme) || defaultTheme
    } catch (error) {
      console.error('Error accessing localStorage:', error)
      return defaultTheme
    }
  }

  // 检查系统偏好
  const getSystemTheme = (): 'dark' | 'light' => {
    if (!isClient || !window.matchMedia) return 'light'
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  const [theme, setTheme] = useState<Theme>(getThemeFromStorage)
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>(
    theme === 'system' ? getSystemTheme() : (theme as 'dark' | 'light'),
  )

  // 设置主题
  const setMode = (newTheme: Theme) => {
    setTheme(newTheme)

    try {
      if (isClient) {
        localStorage.setItem(storageKey, newTheme)
      }
    } catch (error) {
      console.error('Error setting localStorage:', error)
    }
  }

  const toggleDarkMode = () => {
    setMode(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  useEffect(() => {
    const resolvedMode = theme === 'system' ? getSystemTheme() : theme
    setResolvedTheme(resolvedMode)

    if (resolvedMode === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  useEffect(() => {
    if (!isClient || !window.matchMedia) return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = () => {
      if (theme === 'system') {
        setResolvedTheme(getSystemTheme())
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme, isClient])

  return {
    theme,
    setTheme: setMode,
    resolvedTheme,
    isDarkMode: resolvedTheme === 'dark',
    toggleDarkMode,
  }
}
