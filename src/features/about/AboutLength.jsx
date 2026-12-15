import { useState } from 'react'
import { about } from '../../data/site.js'

const LENGTHS = ['short', 'full']

/*
 * The About text, short for a quick look or in full. The chosen one fades in. What is below moves with it, which is
 * fine because only the visitor's own press causes it.
 */
export default function AboutLength() {
  const [length, setLength] = useState('short')
  // The text on the first draw is there at once. Only a switch fades in.
  const [hasSwitched, setHasSwitched] = useState(false)
  const fade = hasSwitched ? 'fade-in ' : ''
  const choose = (name) => {
    setLength(name)
    setHasSwitched(true)
  }

  return (
    <>
      <div
        role="group"
        aria-label={about.lengthsLabel}
        className="mt-8 inline-flex rounded-control border border-border-strong bg-surface p-[3px]"
      >
        {LENGTHS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={length === name}
            onClick={() => choose(name)}
            className={`h-9 rounded-frame px-3.5 text-small font-semibold transition-colors ${
              length === name ? 'bg-accent text-on-accent' : 'text-text-secondary hover:bg-hover hover:text-text-primary'
            }`}
          >
            {about.lengths[name]}
          </button>
        ))}
      </div>

      {length === 'short' ? (
        <p key="short" className={`${fade}mt-6 measure text-title`}>
          {about.short}
        </p>
      ) : (
        <div key="full" className={`${fade}mt-6 space-y-5 font-serif text-story`}>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="measure-story">
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </>
  )
}
