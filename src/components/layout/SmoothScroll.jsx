import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

/* Ends a glide where the page is now. Measures too, because a new page can be much longer than the last one. */
function settle(lenis) {
  lenis.stop()
  lenis.resize()
  lenis.start()
}

/*
 * Lets the page glide after the mouse wheel. Everything else that scrolls (links, keys, the scroll bar,
 * back and forward) stays with the browser, and ends a glide at once so the two never pull against each other.
 */
export default function SmoothScroll() {
  const location = useLocation()
  const lenisRef = useRef(null)

  useEffect(() => {
    // A little quicker than the default, so it feels soft but not slow.
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 })
    const stop = () => settle(lenis)
    lenisRef.current = lenis
    window.addEventListener('keydown', stop, true)
    window.addEventListener('pointerdown', stop, true)

    return () => {
      window.removeEventListener('keydown', stop, true)
      window.removeEventListener('pointerdown', stop, true)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // A new page or section has its own place to land. An old glide must not carry on there.
  useLayoutEffect(() => {
    if (lenisRef.current) settle(lenisRef.current)
  }, [location])

  return null
}
