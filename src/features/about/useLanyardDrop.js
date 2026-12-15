import { useEffect, useState } from 'react'

const FIRST_SIGNS = ['scroll', 'pointermove', 'touchstart', 'keydown']

/*
 * `isWanted` turns true at the first sign of a visitor, so the lanyard's code never slows down the first page.
 * `isHeld` is true while its place is in view, so it drops in when it arrives and falls away when it leaves.
 */
export function useLanyardDrop(placeRef) {
  const [isWanted, setIsWanted] = useState(false)
  const [isHeld, setIsHeld] = useState(false)

  useEffect(() => {
    const want = () => setIsWanted(true)
    FIRST_SIGNS.forEach((type) => window.addEventListener(type, want, { once: true, passive: true }))
    return () => FIRST_SIGNS.forEach((type) => window.removeEventListener(type, want))
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsHeld(entry.isIntersecting), {
      // Only once a good part of its place is in the window, so there is something to see when it drops in.
      rootMargin: '0px 0px -30% 0px',
    })
    observer.observe(placeRef.current)
    return () => observer.disconnect()
  }, [placeRef])

  return { isWanted, isHeld }
}
