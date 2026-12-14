import { useRef, useState } from 'react'
import { m, useMotionTemplate, useScroll, useTransform } from 'framer-motion'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { getProject } from '../../data/projects.js'
import { demoNote, featured } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'

const project = getProject(featured.slug)
const scenes = featured.scenes.map((scene) => ({ ...scene, screen: project.views.find(({ id }) => id === scene.view) }))

/* One project with the whole width of the page to itself. The three names under the screen choose what it shows. */
export default function FeaturedProject() {
  const matRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const moves = useMediaQuery('(prefers-reduced-motion: no-preference)')

  // The screen rises into place as the mat comes into view.
  const { scrollYProgress } = useScroll({ target: matRef, offset: ['start end', 'center 55%'] })
  const left = useTransform(scrollYProgress, (value) => (1 - value) ** 2)
  const transform = useMotionTemplate`translateY(calc(22% * ${left})) scale(calc(1 - 0.14 * ${left}))`

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="outline-none">
      <div className="page-container">
        <div className="grid gap-x-6 border-t border-border pt-section tablet:grid-cols-12 tablet:items-end">
          <div className="tablet:col-span-6">
            <h2 id="work-title" className="text-title text-text-muted">
              {featured.title}
            </h2>
            <h3 className="mt-2 text-hero">{project.name}</h3>
          </div>
          <div className="mt-5 tablet:col-span-6 laptop:col-span-5 laptop:col-start-8">
            <p className="measure">{project.summary}</p>
            <p className="mt-3 measure text-text-secondary">{featured.text}</p>
            <p className="mt-2 flex flex-wrap gap-x-6 font-semibold">
              <TextLink to={project.links.story} data-cursor="view" className="py-2.5">
                {featured.storyLink}
              </TextLink>
              <TextLink href={project.links.live} data-cursor="open" className="py-2.5">
                {featured.liveLink}
              </TextLink>
            </p>
          </div>
        </div>
      </div>

      <div ref={matRef} className="mt-10">
        <ProjectMat mat={project.mat} className="rounded-none border-x-0 py-[7%] tablet:py-[5svh]">
          <m.div
            style={moves ? { transform } : undefined}
            className="relative mx-auto aspect-square w-[86%] tablet:aspect-16/10 tablet:w-[min(78%,92svh)]"
          >
            <Swap activeIndex={activeIndex}>
              {scenes.map(({ id, screen }) => (
                <Screenshot
                  key={id}
                  slug={project.slug}
                  view={screen}
                  sizes="(width >= 48rem) min(78vw, 92vh), 138vw"
                  loading="lazy"
                  // Phones show a square crop, large enough to read.
                  className="aspect-square object-cover tablet:aspect-auto"
                />
              ))}
            </Swap>
          </m.div>
        </ProjectMat>
      </div>

      <div className="page-container pb-section">
        <ul className="mt-4 grid tablet:grid-cols-3 tablet:gap-x-6">
          {scenes.map(({ id, title, text }, index) => {
            const isActive = index === activeIndex
            const show = () => setActiveIndex(index)

            return (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={show}
                  onFocus={show}
                  // Touch also sends this event, and scrolling past should not change the screen.
                  onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
                  className={`size-full border-t-2 py-4 text-left transition-colors ${
                    isActive ? 'border-accent-text' : 'border-border text-text-secondary'
                  }`}
                >
                  <span className="block text-title">{title}</span>
                  <span className="mt-1 block text-text-secondary">{text}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mt-2 text-small text-text-muted">{demoNote}</p>
      </div>
    </section>
  )
}
