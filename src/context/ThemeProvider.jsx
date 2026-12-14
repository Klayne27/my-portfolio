import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { palettes } from '../data/palettes.js'
import { ThemeContext } from './themeContext.js'

// Both are also read by the inline script in index.html.
const STORAGE_KEY = 'theme'
const PALETTE_KEY = 'palette'
const root = document.documentElement
const prefersLight = window.matchMedia('(prefers-color-scheme: light)')
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

const isTheme = (value) => value === 'light' || value === 'dark'
const findPalette = (id) => palettes.find((palette) => palette.id === id) ?? palettes[0]
const systemTheme = () => (prefersLight.matches ? 'light' : 'dark')

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isTheme(saved) ? saved : null
  } catch {
    return null
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can be blocked. The choice then lasts until the page closes.
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (isTheme(root.dataset.theme) ? root.dataset.theme : systemTheme()))
  const [palette, setPalette] = useState(() => findPalette(root.dataset.palette))
  const hasChosen = useRef(readSavedTheme() !== null)
  const latestChange = useRef(0)

  const applyTheme = useCallback((next) => {
    root.dataset.theme = next
    setTheme(next)
  }, [])

  const applyPalette = useCallback((next) => {
    root.dataset.palette = next.id
    setPalette(next)
  }, [])

  // Both changes come down the page the same way.
  const animate = useCallback((apply) => {
    if (prefersReducedMotion.matches) {
      apply()
      return
    }

    // transitions.css animates while this attribute is present.
    const change = ++latestChange.current
    const finish = () => {
      if (change === latestChange.current) delete root.dataset.themeChange
    }

    if (!document.startViewTransition) {
      root.dataset.themeChange = 'fade'
      apply()
      setTimeout(finish, 300)
      return
    }

    root.dataset.themeChange = 'wipe'
    const transition = document.startViewTransition(() => flushSync(apply))
    transition.ready.catch(() => {}) // a quick second press skips the first wipe
    transition.finished.finally(finish)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    hasChosen.current = true
    save(STORAGE_KEY, next)
    animate(() => applyTheme(next))
  }, [animate, applyTheme])

  const nextPalette = useCallback(() => {
    const next = palettes[(palettes.indexOf(findPalette(root.dataset.palette)) + 1) % palettes.length]
    save(PALETTE_KEY, next.id)
    animate(() => applyPalette(next))
  }, [animate, applyPalette])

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
      if (event.key === PALETTE_KEY) applyPalette(findPalette(event.newValue))
      if (event.key !== STORAGE_KEY || !isTheme(event.newValue)) return
      hasChosen.current = true
      applyTheme(event.newValue)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [applyTheme, applyPalette])

  // Match the mobile browser bar to the page.
  useEffect(() => {
    const background = getComputedStyle(root).getPropertyValue('--raw-background').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background)
  }, [theme, palette])

  const value = useMemo(
    () => ({ theme, toggleTheme, palette, nextPalette }),
    [theme, toggleTheme, palette, nextPalette],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
