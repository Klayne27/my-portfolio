import { useEffect, useState } from 'react'

// Long enough for the first card to fall out of view before the next one drops in.
const HANDOVER = 450

const FIRST_SIGNS = ['scroll', 'pointermove', 'touchstart', 'keydown']

/*
 * Where the lanyard hangs: nowhere yet, beside the intro, or beside the About text.
 * `isWanted` turns true at the first sign of a visitor, so its code never slows down the first page.
 */
export function useLanyardPlace(introRef, aboutRef) {
  const [isWanted, setIsWanted] = useState(false)
  const [place, setPlace] = useState(null)

  useEffect(() => {
    const want = () => setIsWanted(true)
    FIRST_SIGNS.forEach((type) => window.addEventListener(type, want, { once: true, passive: true }))
    return () => FIRST_SIGNS.forEach((type) => window.removeEventListener(type, want))
  }, [])

  useEffect(() => {
    const seen = { intro: false, about: false }
    let current = null
    let timer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
          // Once its top has passed the line, it stays the place, also further down the page.
          seen[target === aboutRef.current ? 'about' : 'intro'] = isIntersecting || boundingClientRect.top < 0
        })
        const next = seen.about ? 'about' : seen.intro ? 'intro' : null
        if (next === current) return
        const isHandover = current && next
        current = next
        clearTimeout(timer)
        if (isHandover) setPlace(null)
        timer = setTimeout(() => setPlace(next), isHandover ? HANDOVER : 0)
      },
      // The line is at 70% of the window, so there is something to see when it drops in.
      { rootMargin: '0px 0px -30% 0px' },
    )
    observer.observe(introRef.current)
    observer.observe(aboutRef.current)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [introRef, aboutRef])

  return { isWanted, place }
}
