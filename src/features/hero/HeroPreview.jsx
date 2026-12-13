import { m, useReducedMotion } from 'framer-motion'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import { demoNote } from '../../data/site.js'
import { duration, ease } from '../../lib/motion.js'

const SHIFT = 24

const layouts = {
  desktop: {
    box: 'items-center p-[6%]',
    image: '',
    sizes: '(width >= 90rem) 580px, (width >= 64rem) 42vw, 85vw',
  },
  // Phone screens run off the bottom edge, so they stay large enough to read.
  phone: {
    box: 'items-start justify-center pt-[6%]',
    image: 'max-w-[44%]',
    sizes: '(width >= 90rem) 290px, (width >= 64rem) 21vw, 42vw',
  },
}

export default function HeroPreview({ projects, activeIndex, loadedCount }) {
  const reduced = useReducedMotion()
  const active = projects[activeIndex]
  const transition = { duration: reduced ? duration.reducedChange : duration.change, ease }

  return (
    <figure>
      <ProjectMat mat={active.mat} className="aspect-16/11">
        {projects.slice(0, loadedCount).map(({ slug, views: [view] }, index) => {
          const isActive = index === activeIndex
          const layout = layouts[view.device ?? 'desktop']
          const shown = { opacity: 1, x: reduced ? 0 : [SHIFT, 0] }
          const hidden = { opacity: 0, x: reduced ? 0 : -SHIFT }

          return (
            <m.div
              key={slug}
              aria-hidden={!isActive}
              initial={false}
              animate={isActive ? shown : hidden}
              transition={transition}
              className={`absolute inset-0 flex ${layout.box}`}
            >
              <div className={`w-full ${layout.image}`}>
                <Screenshot
                  slug={slug}
                  view={view}
                  sizes={layout.sizes}
                  fetchPriority={index === 0 ? 'high' : 'low'}
                />
              </div>
            </m.div>
          )
        })}
      </ProjectMat>
      <figcaption className="mt-3 flex justify-between gap-4 text-small text-text-muted">
        <span>{active.name}</span>
        {active.demoData && <span>{demoNote}</span>}
      </figcaption>
    </figure>
  )
}
