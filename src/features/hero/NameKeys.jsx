import { useRef, useState } from 'react'
import TextLink from '../../components/ui/TextLink.jsx'
import { nameKeys } from '../../data/site.js'

const { keys } = nameKeys

/*
 * His name as five keyboard keys. The one that is down chooses the line under them.
 * The next section, "away from the keyboard", follows on from it.
 */
export default function NameKeys() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTouched, setIsTouched] = useState(false)
  const keyRefs = useRef([])

  const press = (index) => {
    setActiveIndex(index)
    setIsTouched(true)
  }

  // Once a key has focus, the real keyboard works too. Not before, so it never takes over other shortcuts.
  const type = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const index = keys.findIndex(({ letter }) => letter === event.key.toUpperCase())
    if (index < 0) return
    press(index)
    keyRefs.current[index].focus()
  }

  return (
    <div className="page-container pt-10 pb-section tablet:pt-14">
      <div className="flex items-baseline justify-between gap-4">
        <h1 tabIndex={-1} className="text-hero outline-none">
          {nameKeys.greeting}
          {/* The keys below show the name. */}
          <span className="sr-only"> {nameKeys.name}.</span>
        </h1>
        <p id="keys-hint" className="text-small text-text-muted">
          {nameKeys.hint}
        </p>
      </div>

      <div
        role="group"
        aria-label={nameKeys.keysLabel}
        aria-describedby="keys-hint"
        onKeyDown={type}
        className="name-keys mt-5 grid grid-cols-5 gap-1 rounded-control border border-border p-1.5 tablet:mt-8 tablet:gap-2 tablet:p-3"
      >
        {keys.map(({ letter }, index) => (
          <button
            key={letter}
            ref={(element) => {
              keyRefs.current[index] = element
            }}
            type="button"
            aria-pressed={index === activeIndex}
            data-cursor="press"
            onClick={() => press(index)}
            style={{ '--order': index }}
            className="name-key"
          >
            <span className="name-key-cap">
              <span className="name-key-top flex px-1.5 py-1 text-heading tablet:px-4 tablet:py-3">{letter}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-x-6 gap-y-8 tablet:mt-10 laptop:grid-cols-12">
        {/* All lines share one cell, so it is always as tall as the longest and nothing below moves. */}
        <div className="grid laptop:col-span-7">
          {keys.map(({ letter, line }, index) => (
            <p
              key={letter}
              aria-hidden={index !== activeIndex}
              className={`col-start-1 row-start-1 max-w-[22em] text-title transition-opacity duration-change ${
                index === activeIndex ? '' : 'opacity-0'
              }`}
            >
              {line}
            </p>
          ))}
        </div>
        {/* Empty until the first press, so it only speaks when something changes. */}
        <p role="status" className="sr-only">
          {isTouched && keys[activeIndex].line}
        </p>
        <div className="laptop:col-span-4 laptop:col-start-9">
          <p className="max-w-[24em] text-text-secondary">{nameKeys.intro}</p>
          <TextLink to="/#work" className="mt-3 inline-block py-2.5 font-semibold">
            {nameKeys.action}
          </TextLink>
        </div>
      </div>
    </div>
  )
}
