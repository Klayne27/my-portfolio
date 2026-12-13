import { useEffect, useRef, useState } from 'react'
import { explorer } from '../../data/site.js'

let hasArrived = false

/*
 * A link such as /?project=chassets opens at the explorer, not at the top of the page.
 * Only on arrival: reloading or going back keeps the reader's place.
 */
function isSharedLink() {
  if (hasArrived) return false
  hasArrived = true

  const { search, hash } = window.location
  const [visit] = performance.getEntriesByType('navigation')
  return visit?.type === 'navigate' && !hash && new URLSearchParams(search).has('project')
}

/*
 * The explorer loads separately, once the visitor gets close to it.
 * The frame keeps its final height from the start, so nothing below it moves when it arrives.
 */
export default function ExplorerSection() {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const [Explorer, setExplorer] = useState(null)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    if (isSharedLink()) sectionRef.current.scrollIntoView()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        import('./Explorer.jsx').then(
          (module) => setExplorer(() => module.default),
          () => setHasFailed(true),
        )
      },
      { rootMargin: '1000px' },
    )
    observer.observe(frameRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="explorer" tabIndex={-1} aria-labelledby="explorer-title" className="outline-none">
      <div className="page-container">
        <div className="border-t border-border py-section">
          <h2 id="explorer-title" className="max-w-[14em] text-heading">
            {explorer.title}
          </h2>
          <div
            ref={frameRef}
            className="mt-8 grid min-h-[1600px] rounded-frame border border-border-strong bg-surface tablet:mt-10 tablet:min-h-[1480px] laptop:min-h-[744px] min-[68rem]:min-h-[680px]"
          >
            {Explorer && <Explorer />}
            {hasFailed && (
              <p className="p-4">
                {explorer.failed}{' '}
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="min-h-11 rounded-frame underline decoration-accent-text underline-offset-4"
                >
                  {explorer.reload}
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
