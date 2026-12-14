import { lazy, Suspense } from 'react'
import { useReducedMotion } from 'framer-motion'
import { logoStrip } from '../../data/site.js'
import Logos from './Logos.jsx'

const ROW = 'flex gap-10 py-5 pr-10 tablet:gap-14 tablet:pr-14'

// The same row, lying still. It holds the space while the moving one loads, and stays if that fails.
function StillLogos() {
  return (
    <div className="overflow-hidden">
      <Logos className={`w-max ${ROW}`} />
    </div>
  )
}

const MovingLogos = lazy(() => import('./MovingLogos.jsx').catch(() => ({ default: StillLogos })))

/* A quiet line of the tools he works with. With reduced motion it is a plain list that lies still. */
export default function LogoStrip() {
  const reduced = useReducedMotion()

  return (
    <section aria-label={logoStrip.label} className="border-y border-border text-small text-text-muted">
      {reduced ? (
        <Logos className="page-container flex flex-wrap gap-x-8 gap-y-3 py-5" />
      ) : (
        <Suspense fallback={<StillLogos />}>
          <MovingLogos rowClass={ROW} />
        </Suspense>
      )}
    </section>
  )
}
