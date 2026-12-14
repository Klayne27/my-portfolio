import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { about } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import PhotoPrint from './PhotoPrint.jsx'
import { useLanyardPlace } from './useLanyardPlace.js'

const PhotoLanyard = lazy(() => import('./PhotoLanyard.jsx').catch(() => ({ default: Failed })))

/* Shown when the lanyard's code does not arrive. */
function Failed({ className, isDecoration }) {
  return isDecoration ? null : (
    <div className={`grid place-items-center ${className}`}>
      <PhotoPrint />
    </div>
  )
}

/*
 * A one-line intro, then the About text. On wide windows the lanyard hangs beside the intro first. On the way down
 * it falls, and drops in again beside the About text. Phones only have the second one, between the two texts.
 */
export default function About() {
  const introRef = useRef(null)
  const aboutRef = useRef(null)
  const { isWanted, place } = useLanyardPlace(introRef, aboutRef)
  const isWide = useMediaQuery('(width >= 48rem)')
  const moves = useMediaQuery('(prefers-reduced-motion: no-preference)')
  const [hasFailed, setHasFailed] = useState(false)
  const fail = useCallback(() => setHasFailed(true), [])
  const isStill = !moves || hasFailed

  return (
    <div className="meet overflow-x-clip">
      <div ref={introRef} className="relative flex items-center py-section tablet:motion-safe:h-(--intro-height) tablet:motion-safe:py-0">
        <div className="page-container">
          <p className="max-w-[7em] text-hero">
            {about.intro} <span className="highlight whitespace-nowrap">{about.introMark}</span>
          </p>
        </div>
        {isWide && isWanted && !isStill && (
          <div aria-hidden="true">
            <Suspense fallback={null}>
              <PhotoLanyard
                isDecoration
                held={place === 'intro'}
                anchor={0.55}
                onFail={fail}
                className="absolute inset-y-0 right-0 w-[56%]"
              />
            </Suspense>
          </div>
        )}
      </div>

      <section
        id="about"
        ref={aboutRef}
        tabIndex={-1}
        aria-labelledby="about-title"
        className="relative border-t border-border outline-none tablet:motion-safe:min-h-(--hang-height)"
      >
        <div
          role={isStill ? undefined : 'img'}
          aria-label={isStill ? undefined : about.photoAlt}
          className={
            isStill
              ? 'page-container pt-section tablet:absolute tablet:w-[41%] tablet:max-w-none'
              : 'h-(--hang-height) tablet:absolute tablet:inset-y-0 tablet:left-0 tablet:w-[41%]'
          }
        >
          {isStill ? (
            <PhotoPrint />
          ) : (
            isWanted && (
              <Suspense fallback={null}>
                <PhotoLanyard
                  held={place === 'about'}
                  anchor={isWide ? 0.52 : 0.5}
                  onFail={fail}
                  className="size-full"
                />
              </Suspense>
            )
          )}
        </div>

        <div className="page-container grid gap-x-6 pt-6 pb-section tablet:grid-cols-12 tablet:pt-section">
          <div className="tablet:col-span-7 tablet:col-start-6 laptop:col-span-6 laptop:col-start-6">
            <h2 id="about-title" className="text-heading">
              {about.title}
            </h2>
            <div className="mt-6 space-y-5 font-serif text-story">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="measure-story">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-8 max-w-[16em] border-t-2 border-accent-text pt-3 text-text-secondary">{about.note}</p>
            <p className="code-note mt-12 text-hero whitespace-nowrap">
              <span aria-hidden="true" style={{ '--from': '-0.35em' }} className="code-brace highlight">
                {'{'}
              </span>{' '}
              {about.braces}{' '}
              <span aria-hidden="true" style={{ '--from': '0.35em' }} className="code-brace highlight">
                {'}'}
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
