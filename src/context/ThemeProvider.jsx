import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from './themeContext.js'

const STORAGE_KEY = 'theme' // also read by the inline script in index.html
const root = document.documentElement
const prefersLight = window.matchMedia('(prefers-color-scheme: light)')
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

const isTheme = (value) => value === 'light' || value === 'dark'
const systemTheme = () => (prefersLight.matches ? 'light' : 'dark')

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isTheme(saved) ? saved : null
  } catch {
    return null
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked. The choice then lasts until the page closes.
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (isTheme(root.dataset.theme) ? root.dataset.theme : systemTheme()))
  const hasChosen = useRef(readSavedTheme() !== null)
  const latestChange = useRef(0)

  const applyTheme = useCallback((next) => {
    root.dataset.theme = next
    setTheme(next)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    hasChosen.current = true
    saveTheme(next)

    if (prefersReducedMotion.matches) {
      applyTheme(next)
      return
    }

    // transitions.css animates while this attribute is present.
    const change = ++latestChange.current
    const finish = () => {
      if (change === latestChange.current) delete root.dataset.themeChange
    }

    if (!document.startViewTransition) {
      root.dataset.themeChange = 'fade'
      applyTheme(next)
      setTimeout(finish, 300)
      return
    }

    root.dataset.themeChange = 'wipe'
    const transition = document.startViewTransition(() => flushSync(() => applyTheme(next)))
    transition.ready.catch(() => {}) // a quick second press skips the first wipe
    transition.finished.finally(finish)
  }, [applyTheme])

  // Keep following the system until the visitor picks a theme.
  useEffect(() => {
    const onSystemChange = () => {
      if (!hasChosen.current) applyTheme(systemTheme())
    }
    prefersLight.addEventListener('change', onSystemChange)
    return () => prefersLight.removeEventListener('change', onSystemChange)
  }, [applyTheme])

  // Keep other open tabs in step.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY || !isTheme(event.newValue)) return
      hasChosen.current = true
      applyTheme(event.newValue)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [applyTheme])

  // Match the mobile browser bar to the page.
  useEffect(() => {
    const background = getComputedStyle(root).getPropertyValue('--raw-background').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background)
  }, [theme])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
