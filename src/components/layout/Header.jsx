import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PaletteButton from '../ui/PaletteButton.jsx'
import TextLink from '../ui/TextLink.jsx'
import ThemeSwitch from '../ui/ThemeSwitch.jsx'
import { projectPages } from '../../data/pages.js'
import { getProject } from '../../data/projects.js'
import { projectPage } from '../../data/site.js'
import HomeLink from './HomeLink.jsx'

// Only an extra that lies over the page, so it loads separately.
const ScrollProgress = lazy(() => import('./ScrollProgress.jsx').catch(() => ({ default: () => null })))

const navigation = [
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#work' },
  { label: 'Contact', to: '/#contact' },
]

export default function Header() {
  const location = useLocation()
  const headerRef = useRef(null)
  const slug = Object.keys(projectPages).find((key) => projectPages[key].path === location.pathname)
  const menuButtonRef = useRef(null)

  // Remembers where the menu was opened, so any navigation closes it.
  const [openedAt, setOpenedAt] = useState(null)
  const isOpen = openedAt === location.key
  const [isNameOpen, setIsNameOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpenedAt(null)
      menuButtonRef.current?.focus()
    }
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpenedAt(null)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-10 border-b border-border bg-background">
      <div className="page-container flex h-(--header-height) items-center justify-between gap-2 cramped:gap-0 tablet:gap-4">
        <div className="flex min-w-0 items-center gap-4 tablet:gap-6">
          {/* The name opens over "W.", and stays open on the way to the button, so the button does not move away. */}
          <div
            className="flex shrink-0 items-center gap-2 tablet:gap-3"
            onPointerLeave={() => setIsNameOpen(false)}
            onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setIsNameOpen(false)}
          >
            <HomeLink
              isOpen={isNameOpen}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setIsNameOpen(true)}
              onFocus={(event) => event.target.matches(':focus-visible') && setIsNameOpen(true)}
            />
            {/* Project pages have a Close link too, which leaves no room for this on phones. */}
            <PaletteButton className={`cramped:hidden ${slug ? 'max-tablet:hidden' : ''}`} />
          </div>
          {slug && (
            // The page heading says the same, so this is only for the eye.
            <span aria-hidden="true" className="hidden truncate text-text-muted laptop:block">
              {getProject(slug).name}
            </span>
          )}
        </div>

        <div className="flex items-center cramped:text-small tablet:gap-8">
          {slug && (
            <TextLink to={`/#project-${slug}`} aria-label={projectPage.closeLabel} className="mr-2 py-2.5 cramped:mr-0 tablet:mr-0">
              {projectPage.close}
            </TextLink>
          )}
          <nav aria-label="Main" className="hidden tablet:block">
            <ul className="flex gap-8">
              {navigation.map(({ label, to }) => (
                <li key={to}>
                  <TextLink to={to} variant="quiet" className="py-2.5">
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setOpenedAt(isOpen ? null : location.key)}
            className="h-11 rounded-control px-2 tablet:hidden"
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>

          <ThemeSwitch />
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-y border-border bg-surface-raised tablet:hidden"
      >
        <ul className="page-container divide-y divide-border">
          {navigation.map(({ label, to }) => (
            <li key={to}>
              <TextLink to={to} variant="quiet" className="block py-4 text-title">
                {label}
              </TextLink>
            </li>
          ))}
        </ul>
      </nav>

      <Suspense fallback={null}>
        <ScrollProgress />
      </Suspense>
    </header>
  )
}
