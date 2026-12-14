import { useEffect, useRef, useState } from 'react'
import { m, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { projects } from '../../data/projects.js'
import { projectsSection } from '../../data/site.js'
import { STRIP_ANGLE, STRIPS } from '../../lib/carousel.js'
import { spring } from '../../lib/motion.js'
import ProjectText from './ProjectText.jsx'
import RingScreen from './RingScreen.jsx'

const LAST = projects.length - 1
const TURN = 360 / projects.length
// How far the ring leans towards the pointer, in degrees.
const LEAN = 5
// Shorter moves are taps. Longer ones turn the ring.
const SWIPE = 40

/*
 * The name lights up from left to right as its screen comes to the front.
 * The two layers move in opposite directions, so the letters stay still and only the edge between them moves.
 */
function LitName({ name, index, position }) {
  const hidden = useTransform(position, [index - 0.5, index - 0.05], ['-100%', '0%'])
  const opposite = useTransform(position, [index - 0.5, index - 0.05], ['100%', '0%'])

  return (
    <span className="relative inline-block text-text-muted">
      {name}
      {/* A little larger than the text, so tall letters are not cut off. */}
      <m.span aria-hidden="true" style={{ x: hidden }} className="absolute -inset-[0.12em] overflow-hidden text-text-primary">
        <m.span style={{ x: opposite }} className="block p-[0.12em]">
          {name}
        </m.span>
      </m.span>
    </span>
  )
}

export default function ProjectRing() {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])
  const swipe = useRef(null)
  const [front, setFront] = useState(0)
  const [announced, setAnnounced] = useState('')
  const [isPageLoaded, setIsPageLoaded] = useState(() => document.readyState === 'complete')

  // The ring is just below the first screen, so its pictures wait until that one is finished.
  useEffect(() => {
    if (isPageLoaded) return
    const onLoad = () => setIsPageLoaded(true)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [isPageLoaded])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 60px', 'end end'] })
  const position = useTransform(scrollYProgress, [0, 1], [0, LAST])
  const turn = useTransform(position, (value) => value * -TURN)
  const lean = useSpring(0, spring.lean)
  const transform = useMotionTemplate`translateZ(calc(var(--radius) * -1)) rotateX(${lean}deg) rotateY(${turn}deg)`

  useMotionValueEvent(position, 'change', (value) => setFront(Math.round(value)))

  /* Turning the ring means scrolling the page, so the scroll bar, the buttons and the keyboard always agree. */
  const goTo = (index, behavior = 'smooth') => {
    const target = Math.min(LAST, Math.max(0, index))
    itemRefs.current[target].marker.scrollIntoView({ behavior, block: 'start' })
    return target
  }

  const step = (by) => {
    const target = goTo(front + by)
    setAnnounced(projects[target].name)
  }

  const endSwipe = ({ clientX, clientY }) => {
    const start = swipe.current
    if (!start) return
    const x = clientX - start.x
    start.moved = Math.abs(x) > 8
    if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(clientY - start.y)) goTo(front + (x < 0 ? 1 : -1))
  }

  const pressScreen = (event, index) => {
    if (swipe.current?.moved) return event.preventDefault()
    if (index === front) return
    event.preventDefault()
    goTo(index)
  }

  return (
    <div ref={sectionRef} className="carousel relative" style={{ '--count': projects.length }}>
      {/* One marker for each project at its place in the scroll, so links and buttons can lead there. */}
      {projects.map(({ slug }, index) => (
        <span
          key={slug}
          id={`project-${slug}`}
          ref={(marker) => {
            itemRefs.current[index] = { ...itemRefs.current[index], marker }
          }}
          tabIndex={-1}
          onFocus={() => itemRefs.current[index].text.focus({ preventScroll: true })}
          style={{ top: `calc(var(--step) * ${index})` }}
          className="absolute left-0 outline-none"
        />
      ))}

      <div className="sticky top-(--header-height) flex h-(--stage-height) flex-col justify-center overflow-clip">
        <h2 id="work-title" className="page-container text-title">
          {projectsSection.title}
        </h2>

        <div
          aria-hidden="true"
          className="carousel-scene relative mt-[3svh] select-none"
          style={{ '--strips': STRIPS, '--strip-angle': `${STRIP_ANGLE}deg` }}
          onPointerMove={({ pointerType, currentTarget, clientY }) => {
            if (pointerType !== 'mouse') return
            const { top, height } = currentTarget.getBoundingClientRect()
            lean.set(((clientY - top) / height - 0.5) * -2 * LEAN)
          }}
          onPointerLeave={() => lean.set(0)}
          onPointerDown={({ clientX, clientY }) => {
            swipe.current = { x: clientX, y: clientY, moved: false }
          }}
          onPointerUp={endSwipe}
        >
          <m.div className="carousel-ring" style={{ transform }}>
            {projects.map((project, index) => (
              <RingScreen
                key={project.slug}
                project={project}
                angle={index * TURN}
                isFront={index === front}
                hasPictures={isPageLoaded}
                onClick={(event) => pressScreen(event, index)}
              />
            ))}
          </m.div>
        </div>

        <div className="page-container relative mt-[4svh]">
          <ul className="grid pt-11 tablet:pt-0">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                ref={(text) => {
                  itemRefs.current[index] = { ...itemRefs.current[index], text }
                }}
                tabIndex={-1}
                className={`col-start-1 row-start-1 flex flex-col items-center text-center outline-none transition-opacity ${
                  index === front ? '' : 'pointer-events-none opacity-0'
                }`}
              >
                <ProjectText
                  project={project}
                  className="justify-center"
                  linkProps={{
                    // Tabbing to a project brings it to the front. A mouse press is already on the front one.
                    onFocus: ({ target }) => target.matches(':focus-visible') && goTo(index, 'instant'),
                  }}
                >
                  <LitName name={project.name} index={index} position={position} />
                </ProjectText>
              </li>
            ))}
          </ul>
          <div className="absolute inset-x-(--page-gutter) -top-1 pointer-events-none flex justify-between tablet:top-[calc(var(--text-hero)/2)] tablet:-translate-y-1/4">
            {[
              { label: projectsSection.previous, by: -1, isEnd: front === 0 },
              { label: projectsSection.next, by: 1, isEnd: front === LAST },
            ].map(({ label, by, isEnd }) => (
              <button
                key={label}
                type="button"
                // Not `disabled`, because that would drop keyboard focus at the last project.
                aria-disabled={isEnd}
                onClick={() => !isEnd && step(by)}
                className="pointer-events-auto rounded-control py-2.5 text-text-secondary hover:text-text-primary aria-disabled:cursor-default aria-disabled:text-text-muted"
              >
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">
            {announced}
          </p>
        </div>
      </div>
    </div>
  )
}
