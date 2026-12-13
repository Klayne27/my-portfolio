import { lazy, Suspense, useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

// Every page opened directly has the key "default". Adding the full address stops one page
// or section from starting at another one's saved scroll position.
const getScrollKey = ({ key, pathname, search, hash }) => `${pathname}${search}${hash}:${key}`

// Only an extra, so if it cannot load the page carries on without it.
const CursorTag = lazy(() => import('./CursorTag.jsx').catch(() => ({ default: () => null })))

export default function Layout() {
  const hasMouse = useMediaQuery(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  )
  const location = useLocation()
  const mainRef = useRef(null)

  // ScrollRestoration scrolls to the section in the URL. This moves keyboard focus there too.
  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.focus({ preventScroll: true })
    }
  }, [location])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only rounded-control bg-accent font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="grow outline-none">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={getScrollKey} />
      {hasMouse && (
        <Suspense fallback={null}>
          <CursorTag />
        </Suspense>
      )}
    </div>
  )
}
