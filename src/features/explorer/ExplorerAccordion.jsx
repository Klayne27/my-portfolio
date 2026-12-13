import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ExplorerFilters from './ExplorerFilters.jsx'
import ExplorerNotes from './ExplorerNotes.jsx'
import ExplorerSwipe from './ExplorerSwipe.jsx'

function Chevron({ isOpen }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-4 self-center transition-transform ${isOpen ? 'rotate-180' : ''}`}
    >
      <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

/* For phones. One project is open at a time, and everything about it sits under its name. */
export default function ExplorerAccordion({ audience, visible, selected, select, chooseAudience }) {
  // Closing is not part of the address, so any later navigation opens the project again.
  const { key } = useLocation()
  const [closedAt, setClosedAt] = useState(null)
  const isClosed = closedAt === key

  // When the project above closes, the page gets shorter. This keeps the tapped name under the finger.
  const tapped = useRef(null)
  useLayoutEffect(() => {
    if (!tapped.current) return
    const { button, top } = tapped.current
    tapped.current = null
    window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' })
  }, [selected, isClosed])

  const onTap = (button, project) => {
    tapped.current = { button, top: button.getBoundingClientRect().top }
    if (project !== selected) select(project)
    else setClosedAt(isClosed ? null : key)
  }

  return (
    <div>
      <div className="p-4 pb-3">
        <ExplorerFilters active={audience} onChoose={chooseAudience} />
      </div>
      {visible.map((project) => {
        const { slug, name, year } = project
        const isOpen = project === selected && !isClosed

        return (
          <div key={slug} className="border-t border-border">
            <h3>
              <button
                id={`explorer-name-${slug}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? `explorer-project-${slug}` : undefined}
                onClick={(event) => onTap(event.currentTarget, project)}
                className={`grid w-full grid-cols-[1fr_auto_auto] items-baseline gap-x-3 px-4 py-3 text-left focus-visible:-outline-offset-2 ${
                  isOpen ? 'bg-pressed' : 'text-text-secondary'
                }`}
              >
                <span className="font-semibold">{name}</span>
                <span className={`text-small ${isOpen ? 'text-text-secondary' : 'text-text-muted'}`}>{year}</span>
                <Chevron isOpen={isOpen} />
              </button>
            </h3>
            {isOpen && (
              <div id={`explorer-project-${slug}`} role="region" aria-labelledby={`explorer-name-${slug}`}>
                <ExplorerSwipe project={project} />
                <div className="border-t border-border p-4">
                  <ExplorerNotes project={project} />
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
