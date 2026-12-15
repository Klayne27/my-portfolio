import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import TextLink from '../../components/ui/TextLink.jsx'
import { about } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import PhotoPrint from './PhotoPrint.jsx'
import { useLanyardDrop } from './useLanyardDrop.js'

const PhotoLanyard = lazy(() => import('./PhotoLanyard.jsx').catch(() => ({ default: Failed })))

/* Shown when the lanyard's code does not arrive. */
function Failed({ className }) {
  return (
    <div className={`grid place-items-center ${className}`}>
      <PhotoPrint />
    </div>
  )
}

/*
 * The top of the home page: a welcome, the About text, and the lanyard with Wayne's photo. On wide windows it hangs
 * beside the text from the header's line, and is drawn across the whole section so dragging it over the text does
 * not cut it off. Only the right side takes the pointer, so the text can still be selected. On phones it hangs
 * under the text.
 */
export default function About() {
  const placeRef = useRef(null)
  const { isWanted, isHeld } = useLanyardDrop(placeRef)
  const isWide = useMediaQuery('(width >= 48rem)')
  const moves = useMediaQuery('(prefers-reduced-motion: no-preference)')
  const [hasFailed, setHasFailed] = useState(false)
  const fail = useCallback(() => setHasFailed(true), [])
  const isStill = !moves || hasFailed

  return (
    <section id="about" aria-labelledby="about-title" className="meet relative overflow-x-clip">
      <div className="page-container grid gap-x-6 pt-10 pb-12 tablet:min-h-(--hang-height) tablet:grid-cols-12 tablet:pt-16 tablet:pb-section laptop:pt-20">
        <div className="tablet:col-span-7">
          <h1 id="about-title" tabIndex={-1} className="text-hero outline-none">
            {about.greeting} {about.welcome} <span className="highlight">{about.welcomeMark}</span>
          </h1>
          <p className="mt-8 measure text-title">{about.lead}</p>
          <div className="mt-6 space-y-5 font-serif text-story">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="measure-story">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-8 max-w-[16em] border-t-2 border-accent-text pt-3 text-text-secondary">{about.note}</p>
          <TextLink to="/#work" className="mt-6 inline-block py-2.5 font-semibold">
            {about.action}
          </TextLink>
          <p aria-hidden="true" className="code-note mt-10 text-heading whitespace-nowrap">
            <span className="highlight">{'{'}</span> {about.braces} <span className="highlight">{'}'}</span>
          </p>
        </div>
      </div>

      <div
        ref={placeRef}
        role={isStill ? undefined : 'img'}
        aria-label={isStill ? undefined : about.photoAlt}
        className={
          isStill
            ? 'page-container pb-section tablet:absolute tablet:top-16 tablet:right-0 tablet:w-[41%] tablet:pb-0 laptop:top-20'
            : 'h-(--hang-height) tablet:absolute tablet:inset-y-0 tablet:right-0 tablet:h-auto tablet:w-[41%]'
        }
      >
        {isStill && <PhotoPrint />}
      </div>
      {!isStill && isWanted && (
        <Suspense fallback={null}>
          <PhotoLanyard
            held={isHeld}
            // The middle of the right 41% on wide windows.
            anchor={isWide ? 0.795 : 0.5}
            onFail={fail}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-(--hang-height) tablet:top-0 tablet:h-auto"
            grabClassName="pointer-events-auto absolute inset-0 tablet:left-auto tablet:w-[41%]"
          />
        </Suspense>
      )}
    </section>
  )
}
