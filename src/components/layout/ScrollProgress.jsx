import { useEffect } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { spring } from '../../lib/motion.js'

/*
 * The header's bottom line fills with lime as the page scrolls.
 * It lies over the top of the page, so it takes no space. In the light theme the dark line
 * under it keeps it visible, because lime alone is too pale there.
 */
export default function ScrollProgress() {
  const reduced = useReducedMotion()
  const progress = useMotionValue(0)
  const smooth = useSpring(progress, spring.scroll)

  useEffect(() => {
    const page = document.documentElement
    const update = () => {
      const distance = page.scrollHeight - page.clientHeight
      progress.set(distance > 0 ? Math.min(Math.max(window.scrollY / distance, 0), 1) : 0)
    }

    window.addEventListener('scroll', update, { passive: true })
    // The page also changes height, for example when a project opens on a phone.
    // This runs once at the start as well.
    const observer = new ResizeObserver(update)
    observer.observe(page)
    return () => {
      window.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [progress])

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: reduced ? progress : smooth }}
      className="pointer-events-none absolute inset-x-0 top-full h-1 origin-left border-b border-frame bg-accent"
    />
  )
}
