import { useEffect, useState } from 'react'
import { m, useSpring } from 'framer-motion'
import { cursorLabels } from '../../data/site.js'
import { spring } from '../../lib/motion.js'

// Below and to the right of the pointer, so the real cursor stays clear.
const OFFSET = { x: 14, y: 18 }
// Room for the longest label at the edges of the window.
const LABEL = { width: 112, height: 28 }

const PLAIN_TEXT = 'p, h1, h2, h3, li, dt, dd, th, figcaption'

/* What to show for the element under the pointer: a label, the plain square, or nothing. */
function read(target) {
  const labelled = target.closest('[data-cursor]')
  if (labelled) return { isVisible: true, label: cursorLabels[labelled.dataset.cursor] }
  if (target.closest('a, button')) return { isVisible: true, label: null }
  return { isVisible: !target.closest(PLAIN_TEXT), label: null }
}

/*
 * A small square that trails the cursor and opens into a short label.
 * It only adds to the real cursor. Every label repeats something the page already shows.
 */
export default function CursorTag() {
  const x = useSpring(0, spring.cursor)
  const y = useSpring(0, spring.cursor)
  const [isVisible, setIsVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  // Kept while the label closes, so the word does not vanish before its box does.
  const [label, setLabel] = useState('')

  useEffect(() => {
    let isPlaced = false

    const hide = () => {
      setIsVisible(false)
      setIsOpen(false)
      isPlaced = false
    }

    // Reads the target on every move, because a click can change what an element does.
    const follow = (event) => {
      if (event.pointerType !== 'mouse') return hide()

      const left = Math.min(event.clientX + OFFSET.x, window.innerWidth - LABEL.width)
      const top = Math.min(event.clientY + OFFSET.y, window.innerHeight - LABEL.height)
      if (isPlaced) {
        x.set(left)
        y.set(top)
      } else {
        x.jump(left)
        y.jump(top)
        isPlaced = true
      }

      const next = read(event.target)
      setIsVisible(next.isVisible)
      setIsOpen(Boolean(next.label))
      if (next.label) setLabel(next.label)
    }

    const page = document.documentElement
    window.addEventListener('pointermove', follow, { passive: true })
    // Scrolling moves the page under a still pointer.
    window.addEventListener('pointerover', follow, { passive: true })
    page.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerover', follow)
      page.removeEventListener('pointerleave', hide)
    }
  }, [x, y])

  return (
    <m.div
      aria-hidden="true"
      style={{ x, y }}
      className={`pointer-events-none fixed top-0 left-0 z-30 transition-opacity ${isVisible ? '' : 'opacity-0'}`}
    >
      <div
        // The outline separates it from lime text and highlights.
        className={`grid min-h-[7px] min-w-[7px] bg-accent outline-2 outline-background transition-[grid-template-columns,grid-template-rows] duration-change ${
          isOpen ? 'grid-cols-[1fr] grid-rows-[1fr]' : 'grid-cols-[0fr] grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0 min-w-0 overflow-hidden">
          <div className="px-2 py-0.5 text-small font-semibold whitespace-nowrap text-on-accent">{label}</div>
        </div>
      </div>
    </m.div>
  )
}
