import { useEffect, useState } from 'react'

const page = document.documentElement

/*
 * `isWanted` turns true once the page has loaded, so the lanyard's code never slows down the page itself.
 * `isHeld` is true while its place is in view and the loading screen has gone, so it drops in as the page shows,
 * and falls away when it leaves. `layout` names where the place is drawn, so it is watched again when it moves.
 */
export function useLanyardDrop(placeRef, layout) {
  const [isWanted, setIsWanted] = useState(document.readyState === 'complete')
  const [isShown, setIsShown] = useState(page.dataset.loading !== '')
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    if (isWanted) return
    const want = () => setIsWanted(true)
    window.addEventListener('load', want, { once: true })
    return () => window.removeEventListener('load', want)
  }, [isWanted])

  // The loading screen marks the page 'done' as it starts to fade, which is the moment to drop.
  useEffect(() => {
    if (isShown) return
    const observer = new MutationObserver(() => page.dataset.loading !== '' && setIsShown(true))
    observer.observe(page, { attributes: true, attributeFilter: ['data-loading'] })
    return () => observer.disconnect()
  }, [isShown])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      // Only once a good part of its place is in the window, so there is something to see when it drops in.
      rootMargin: '0px 0px -30% 0px',
    })
    observer.observe(placeRef.current)
    return () => observer.disconnect()
    // The place moves to another element when the layout changes.
  }, [placeRef, layout])

  return { isWanted, isHeld: isShown && isInView }
}
