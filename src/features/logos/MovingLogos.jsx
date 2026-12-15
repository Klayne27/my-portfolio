import { useEffect, useRef } from 'react'
import { m, useAnimationFrame, useMotionValue } from 'framer-motion'
// import { logoStrip } from '../../data/site.js'
import { strip } from '../../lib/motion.js'
import Logos from './Logos.jsx'

// Enough copies to fill very wide windows while the first one scrolls out.
const COPIES = [0, 1, 2]

// function PauseButton({ isPaused, onToggle }) {
//   return (
//     <button
//       type="button"
//       onClick={onToggle}
//       aria-label={isPaused ? logoStrip.play : logoStrip.pause}
//       className="absolute inset-y-0 right-0 grid w-12 place-items-center border-l border-border bg-background hover:text-text-primary focus-visible:-outline-offset-4"
//     >
//       <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
//         <path d={isPaused ? 'M4 2v12l9-6z' : 'M4 2h3v12H4zM9 2h3v12H9z'} fill="currentColor" />
//       </svg>
//     </button>
//   )
// }

/* Moves by itself, slowly. Holding stops it, dragging moves it, and letting go lets it glide back to its own speed. */
export default function MovingLogos({ rowClass }) {
  const x = useMotionValue(0)
  const boxRef = useRef(null)
  const rowRef = useRef(null)
  // const [isPaused, setIsPaused] = useState(false)
  const isVisible = useRef(false)
  // Pixels a second. While held, `from` is the last place of the pointer and `moved` what the next frame adds.
  const hand = useRef({ isHeld: false, from: 0, moved: 0, speed: strip.speed })

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      isVisible.current = entry.isIntersecting
    })
    observer.observe(boxRef.current)
    return () => observer.disconnect()
  }, [])

  useAnimationFrame((_, delta) => {
    if (!isVisible.current) return
    const state = hand.current
    // A tab in the background sends one very long frame when it comes back.
    const seconds = Math.min(delta, 50) / 1000
    if (seconds === 0) return

    let step
    if (state.isHeld) {
      step = state.moved
      state.moved = 0
      // Averaged over a few frames, so one uneven frame does not throw the strip.
      state.speed += (step / seconds - state.speed) * 0.3
    } else {
      // Back to its own speed after a hold or a throw. The pause button is switched off, so there is nothing else to aim for.
      state.speed += (strip.speed - state.speed) * (1 - Math.exp(-seconds / strip.settle))
      step = state.speed * seconds
    }

    // Starts over after one copy, in both directions.
    const width = rowRef.current.offsetWidth
    if (step !== 0 && width > 0) x.set(((x.get() + step) % width) - (x.get() + step > 0 ? width : 0))
  })

  const hold = (event) => {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    Object.assign(hand.current, { isHeld: true, from: event.clientX, moved: 0, speed: 0 })
  }

  const drag = (event) => {
    const state = hand.current
    if (!state.isHeld) return
    state.moved += event.clientX - state.from
    state.from = event.clientX
  }

  const release = () => {
    hand.current.isHeld = false
  }

  return (
    <div ref={boxRef} className="relative overflow-hidden">
      <div
        data-cursor="drag"
        onPointerDown={hold}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        // Sideways belongs to the strip. Up and down still scrolls the page.
        className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <m.div style={{ x }} className="flex w-max">
          {COPIES.map((copy) => (
            <div key={copy} ref={copy === 0 ? rowRef : undefined} aria-hidden={copy > 0}>
              <Logos className={rowClass} />
            </div>
          ))}
        </m.div>
      </div>
      {/* <PauseButton isPaused={isPaused} onToggle={() => setIsPaused(!isPaused)} /> */}
    </div>
  )
}
