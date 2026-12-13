import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import TextLink from '../ui/TextLink.jsx'
import ThemeSwitch from '../ui/ThemeSwitch.jsx'
import ScrollProgress from './ScrollProgress.jsx'

const navigation = [
  { label: 'Work', to: '/#work' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
]

export default function Header() {
  const location = useLocation()
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  // Remembers where the menu was opened, so any navigation closes it.
  const [openedAt, setOpenedAt] = useState(null)
  const isOpen = openedAt === location.key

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
      <div className="page-container flex h-(--header-height) items-center justify-between gap-4">
        <TextLink to="/" variant="quiet" className="py-2.5 font-semibold">
          Wayne Austria
        </TextLink>

        <div className="flex items-center gap-4 tablet:gap-8">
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

      <ScrollProgress />
    </header>
  )
}
