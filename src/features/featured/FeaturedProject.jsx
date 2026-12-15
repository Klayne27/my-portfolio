import { useRef, useState } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { getProject } from '../../data/projects.js'
import { demoNote, featured } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'

const project = getProject(featured.slug)
const scenes = featured.scenes.map((scene) => ({ ...scene, screen: project.views.find(({ id }) => id === scene.view) }))

/* The biggest project, with one large screen. The three names beside it choose what it shows. */
export default function FeaturedProject() {
  const plateRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const moves = useMediaQuery('(prefers-reduced-motion: no-preference)')

  // The screen comes closer as it scrolls into view. It only grows into its own space, so it never covers anything.
  const { scrollYProgress } = useScroll({ target: plateRef, offset: ['start end', 'center 55%'] })
  const scale = useTransform(scrollYProgress, (value) => 1 - 0.1 * (1 - value) ** 2)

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
              <TextLink href={project.links.live} newTab data-cursor="open" className="py-2.5">
                {featured.liveLink}
              </TextLink>
            </p>
          </div>
        </div>
      </div>

      <div className="page-container mt-10 grid gap-x-6 pb-section laptop:grid-cols-12">
        <div className="laptop:col-span-8">
          {/* A screen on a plate, like the keys at the top of the page. */}
          <m.div
            ref={plateRef}
            style={moves ? { scale } : undefined}
            className="rounded-control border border-border-strong bg-pressed pb-2.5 tablet:pb-3.5"
          >
            <div className="relative -m-px aspect-square overflow-hidden rounded-control tablet:aspect-16/10">
              <Swap activeIndex={activeIndex}>
                {scenes.map(({ id, screen }) => (
                  <Screenshot
                    key={id}
                    slug={project.slug}
                    view={screen}
                    sizes="(width >= 64rem) min(64vw, 840px), (width >= 48rem) 92vw, 145vw"
                    loading="lazy"
                    // Phones show a square crop, large enough to read.
                    className="aspect-square rounded-control border-border-strong object-cover tablet:aspect-auto"
                  />
                ))}
              </Swap>
            </div>
          </m.div>
          <p className="mt-3 text-small text-text-muted">{demoNote}</p>
        </div>

        {/* Beside the screen on laptops, and as tall as it. Under it everywhere else. */}
        <ul className="mt-4 grid tablet:grid-cols-3 tablet:gap-x-6 laptop:col-span-4 laptop:mt-0 laptop:mb-8 laptop:grid-cols-1 laptop:grid-rows-3">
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
                  className={`flex size-full flex-col items-start border-t-2 py-4 text-left transition-colors ${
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
      </div>
    </section>
  )
}
