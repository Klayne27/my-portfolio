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
        className="mt-5 grid grid-cols-5 gap-1.5 tablet:mt-8 tablet:gap-3"
      >
        {keys.map(({ letter }, index) => {
          const isActive = index === activeIndex

          return (
            <button
              key={letter}
              ref={(element) => {
                keyRefs.current[index] = element
              }}
              type="button"
              aria-pressed={isActive}
              data-cursor="press"
              onClick={() => press(index)}
              style={{ '--order': index }}
              className="name-key rounded-control border border-border-strong bg-pressed"
            >
              <span
                className={`name-key-cap flex rounded-control border p-2 text-hero tablet:p-4 ${
                  isActive
                    ? 'border-accent-text bg-accent text-on-accent'
                    : 'border-border-strong bg-surface-raised text-text-primary'
                }`}
              >
                {letter}
              </span>
            </button>
          )
        })}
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
