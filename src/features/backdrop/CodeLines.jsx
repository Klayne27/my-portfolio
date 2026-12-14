import { useEffect, useRef, useState } from 'react'
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { spring } from '../../lib/motion.js'

// Two blocks of made-up code. Each row is how far it is indented, then the length of each word.
const BLOCKS = [
  { x: 40, rows: [[0, 64, 118], [0, 40, 84, 150], [], [0, 92, 44, 70], [1, 52, 130], [1, 70, 36, 96], [2, 110, 60], [2, 44, 148], [1, 28], [1, 64, 88, 40], [0, 20], [], [0, 76, 132], [1, 48, 58, 110], [1, 120], [2, 66, 92], [1, 24], [0, 20], []] },
  { x: 560, rows: [[2, 88, 42], [2, 56, 104, 30], [1, 24], [0, 20], [], [], [0, 58, 96, 64], [1, 132, 48], [1, 40, 76], [2, 98, 54, 70], [3, 62, 120], [2, 24], [1, 84, 36], [0, 20], [], [0, 110, 66], [0, 48, 140], [1, 72, 50], [1, 36, 90, 44]] },
]
const ROW = 38
const INDENT = 30
const TILE = { width: 1040, height: ROW * BLOCKS[0].rows.length }
// How wide the lit area is.
const LIGHT = 460

// The only text that bright lines would make hard to read.
const PALE_TEXT = '.text-text-muted'

const wrap = (value, size) => ((value % size) + size) % size

/* The same lines, repeated over any area, in the current text colour. */
function Lines({ id, ...props }) {
  return (
    <svg {...props}>
      <pattern id={id} width={TILE.width} height={TILE.height} patternUnits="userSpaceOnUse">
        {BLOCKS.flatMap(({ x, rows }) =>
          rows.flatMap(([indent, ...words], row) => {
            let left = x + indent * INDENT
            return words.map((width, index) => {
              const place = left
              left += width + 12
              return <rect key={`${x}-${row}-${index}`} x={place} y={row * ROW + 15} width={width} height="8" rx="2" fill="currentColor" />
            })
          }),
        )}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/*
 * The lines around the pointer, in a brighter colour. A window that follows the pointer,
 * with lines that move the other way inside it, so they always lie exactly on the faint ones.
 */
function Light({ layerRef }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const softX = useSpring(x, spring.light)
  const softY = useSpring(y, spring.light)
  const left = useTransform(reduced ? x : softX, (value) => value - LIGHT / 2)
  const top = useTransform(reduced ? y : softY, (value) => value - LIGHT / 2)
  const backX = useTransform(left, (value) => -wrap(value, TILE.width))
  const backY = useTransform(top, (value) => -wrap(value, TILE.height))
  // Dimmer over pale words, so they stay easy to read.
  const [level, setLevel] = useState('opacity-0')

  useEffect(() => {
    let last = null

    const place = () => {
      if (!last) return
      const box = layerRef.current.getBoundingClientRect()
      x.set(last.clientX - box.left)
      y.set(last.clientY - box.top)
    }
    const follow = (event) => {
      if (event.pointerType !== 'mouse') return
      const isFirst = !last
      last = event
      place()
      if (isFirst) {
        softX.jump(x.get())
        softY.jump(y.get())
      }
      setLevel(event.target.closest(PALE_TEXT) ? 'opacity-30' : '')
    }
    const hide = () => {
      last = null
      setLevel('opacity-0')
    }

    const page = document.documentElement
    window.addEventListener('pointermove', follow, { passive: true })
    // Scrolling moves the page under a still pointer.
    window.addEventListener('scroll', place, { passive: true })
    page.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('scroll', place)
      page.removeEventListener('pointerleave', hide)
    }
  }, [layerRef, x, y, softX, softY])

  return (
    <m.div
      style={{ x: left, y: top, width: LIGHT, height: LIGHT }}
      className={`code-light absolute top-0 left-0 overflow-hidden text-line-lit transition-opacity duration-scene ${level}`}
    >
      <m.div style={{ x: backX, y: backY }}>
        <Lines id="code-lit" width={TILE.width + LIGHT} height={TILE.height + LIGHT} className="max-w-none" />
      </m.div>
    </m.div>
  )
}

/* Faint lines of code behind the home page. With a mouse, the ones near the pointer light up. */
export default function CodeLines() {
  const layerRef = useRef(null)
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)')

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 overflow-hidden forced-colors:hidden">
      <Lines id="code-faint" className="absolute size-full text-line" />
      {hasMouse && <Light layerRef={layerRef} />}
    </div>
  )
}
