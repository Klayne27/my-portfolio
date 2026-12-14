import { useRef } from 'react'
import { m, useMotionTemplate, useScroll, useSpring, useTransform } from 'framer-motion'
import { about } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { spring } from '../../lib/motion.js'

const WIDE = '(width >= 48rem)'

// 0 before `from`, 1 after `to`, and a smooth curve in between.
const between = (value, from, to) => {
  const part = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return part * part * (3 - 2 * part)
}

const file = (width, type) => `/about/wayne-${width}.${type}`
const sources = (type) => [360, 627].map((width) => `${file(width, type)} ${width}w`).join(', ')
const SIZES = '(width >= 48rem) 352px, 72vw'

/*
 * A photo print that moves with the scroll, and back the same way.
 * Wide windows: it travels from the intro to its place beside the About text, crosses the page and turns over once.
 * Phones: it waits in the middle of the window with its lime side up, and is flipped over like a playing card.
 */
export default function PhotoCard() {
  const pathRef = useRef(null)
  const moves = useMediaQuery('(prefers-reduced-motion: no-preference)')
  const isWide = useMediaQuery(WIDE)
  // On wide windows the card keeps its height in the window while the page moves past it.
  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: isWide ? ['start 54%', 'end 64%'] : ['start 72%', 'end 54%'],
  })

  // The mouse wheel moves in steps. Everything but the height glides after it, so the turn stays even.
  const glide = useSpring(scrollYProgress, spring.card)

  const above = useTransform(scrollYProgress, (value) => 1 - value)
  // It crosses while nothing is beside it: after the intro has left, and before the note in braces arrives.
  const aside = useTransform(glide, (value) => 1 - between(value, 0.16, 0.4))
  const turn = useTransform(glide, (value) => between(value, 0.04, 0.97) * -360)
  const tilt = useTransform(glide, (value) => (1 - between(value, 0.2, 1)) * 5)
  const size = useTransform(glide, (value) => 1.12 - between(value, 0.2, 1) * 0.12)

  const place = useMotionTemplate`translate(calc(var(--across) * ${aside}), calc(var(--travel) * -1 * ${above})) rotate(${tilt}deg) scale(${size})`
  const turned = useMotionTemplate`perspective(1400px) rotateY(${turn}deg)`

  // The flip on phones. It lifts towards the visitor, tips back halfway, and lands straight.
  const lift = useTransform(glide, (value) => Math.sin(between(value, 0.1, 0.9) * Math.PI))
  const flipTilt = useTransform(glide, (value) => (1 - between(value, 0.1, 0.95)) * -9)
  const flipSize = useTransform([glide, lift], ([value, up]) => 0.84 + between(value, 0.1, 0.9) * 0.16 + up * 0.1)
  const flipTurn = useTransform(glide, (value) => (1 - between(value, 0.1, 0.9)) * 180)
  const flipLean = useTransform(lift, (value) => value * 24)
  const flipPlace = useMotionTemplate`rotate(${flipTilt}deg) scale(${flipSize})`
  const flipped = useMotionTemplate`perspective(900px) rotateX(${flipLean}deg) rotateY(${flipTurn}deg)`

  return (
    <>
      {/* The path of the card's middle, from where it starts to where it stops. */}
      <span ref={pathRef} aria-hidden="true" className="photo-path absolute left-0 w-px" />
      <m.div
        style={moves ? { transform: isWide ? place : flipPlace } : undefined}
        className="photo-card relative z-1 h-(--card-height) w-full"
      >
        <m.div style={moves ? { transform: isWide ? turned : flipped } : undefined} className="photo-card-turn relative size-full">
          <div className="photo-card-side flex h-full flex-col rounded-frame border border-border-strong bg-surface-raised p-2.5">
            <picture>
              <source type="image/avif" srcSet={sources('avif')} sizes={SIZES} />
              <img
                src={file(360, 'webp')}
                srcSet={sources('webp')}
                sizes={SIZES}
                width={627}
                height={898}
                alt={about.photoAlt}
                loading="lazy"
                className="block h-auto w-full"
              />
            </picture>
            <p className="flex grow items-end justify-between gap-2 text-small font-semibold">
              {about.photoName}
              <span aria-hidden="true" className="mb-1 size-2.5 border border-accent-text bg-accent" />
            </p>
          </div>
          <div aria-hidden="true" className="photo-card-side photo-card-back grid place-items-center rounded-frame bg-accent text-on-accent">
            {/* The same letter as the browser tab icon. */}
            <span className="text-hero">W</span>
          </div>
        </m.div>
      </m.div>
    </>
  )
}
