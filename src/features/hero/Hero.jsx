import { useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import TextLink from '../../components/ui/TextLink.jsx'
import { projects } from '../../data/projects.js'
import { hero } from '../../data/site.js'
import { duration, ease } from '../../lib/motion.js'
import HeroPreview from './HeroPreview.jsx'
import HeroSentence from './HeroSentence.jsx'

const heroProjects = projects.filter((project) => project.hero)

export default function Hero() {
  const reduced = useReducedMotion()
  const [presses, setPresses] = useState(0)
  const activeIndex = presses % heroProjects.length
  const active = heroProjects[activeIndex]

  const enter = (from, delay = 0) => ({
    initial: reduced ? false : { opacity: 0, ...from },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: duration.scene, delay, ease },
  })

  return (
    // Clipped sideways, so the preview cannot widen small screens while it slides in.
    <div className="page-container grid gap-x-6 overflow-x-clip pt-10 pb-section tablet:pt-14 laptop:grid-cols-12 laptop:grid-rows-[auto_1fr]">
      <m.div {...enter({ y: 16 })} className="laptop:col-span-8 laptop:col-start-1 laptop:row-start-1">
        <HeroSentence
          projects={heroProjects}
          activeSlug={active.slug}
          onNext={() => setPresses((count) => count + 1)}
        />
        <p id="hero-hint" hidden>
          {hero.next}
        </p>
        {/* Empty until the first press, so it only speaks when something changes. */}
        <p role="status" className="sr-only">
          {presses > 0 && `${active.hero.what} ${hero.join} ${active.hero.who}`}
        </p>
      </m.div>

      <m.div
        {...enter({ x: 24 }, 0.08)}
        className="mt-8 laptop:col-span-6 laptop:col-start-7 laptop:row-span-2 laptop:row-start-1 laptop:mt-[calc(2.2*var(--text-hero))]"
      >
        {/* One image ahead, so the next press never shows an empty mat. */}
        <div className="drift">
          <HeroPreview projects={heroProjects} activeIndex={activeIndex} loadedCount={presses + 2} />
        </div>
      </m.div>

      <div className="mt-8 laptop:mt-12 laptop:col-span-5 laptop:col-start-1 laptop:row-start-2">
        <p className="max-w-[24em] text-text-secondary">{hero.intro}</p>
        <TextLink to="/#work" className="mt-3 inline-block py-2.5 font-semibold">
          {hero.action}
        </TextLink>
      </div>
    </div>
  )
}
