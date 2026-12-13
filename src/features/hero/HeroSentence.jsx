import { Fragment } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { hero } from '../../data/site.js'
import { duration, ease } from '../../lib/motion.js'

function NextArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="inline-block size-[0.62em] text-accent-text transition-transform group-hover:translate-x-[0.12em] group-active:translate-x-[0.2em] motion-reduce:transform-none"
    >
      <path d="M2 12h19M12.5 3.5 21 12l-8.5 8.5" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  )
}

/*
 * On wide screens the preview covers columns 7 and 8 from the third line down. This empty
 * float keeps the words out of that area. It starts just over one line into the button, because
 * "I built" is the line above it, and it is three lines tall, the length of the longest sentence.
 */
function PreviewSpace() {
  return (
    <span
      aria-hidden="true"
      className="hidden h-[3.06em] w-[calc(25%+0.375rem)] [shape-outside:inset(1.2em_0_0)] laptop:float-right laptop:block"
    />
  )
}

/* Each word is marked too, so the highlight keeps its side margins where a line breaks. */
function Marked({ children }) {
  return (
    <span className="highlight">
      {children.split(' ').map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span className="highlight">{word}</span>
        </Fragment>
      ))}
    </span>
  )
}

/*
 * Every version of the sentence sits in the same grid cell, so the button is always
 * as tall as the longest one and nothing below it moves.
 */
export default function HeroSentence({ projects, activeSlug, onNext }) {
  const reduced = useReducedMotion()
  // The old words leave before the new ones arrive. Together they take one "change".
  const total = reduced ? duration.reducedChange : duration.change
  const leave = { duration: total / 3, ease }
  const arrive = { duration: (total / 3) * 2, delay: total / 3, ease }

  return (
    <h1 tabIndex={-1} className="text-hero outline-none">
      {hero.greeting} {hero.built}{' '}
      <button
        type="button"
        onClick={onNext}
        aria-describedby="hero-hint"
        data-cursor="next"
        className="group grid w-full text-left outline-none laptop:text-wrap"
      >
        {projects.map(({ slug, hero: { what, who } }) => {
          const isActive = slug === activeSlug

          return (
            <m.span
              key={slug}
              aria-hidden={!isActive}
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={isActive ? arrive : leave}
              className="col-start-1 row-start-1"
            >
              <PreviewSpace />
              {/* The focus ring follows the words, because the button itself reaches under the preview. */}
              <span className="rounded-control group-focus-visible:outline-2">
                <Marked>{what}</Marked> {hero.join} <Marked>{who}</Marked>.&nbsp;
                <NextArrow />
              </span>
            </m.span>
          )
        })}
      </button>
    </h1>
  )
}
