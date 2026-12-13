import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import { demoNote } from '../../data/site.js'
import { heroSizes } from '../../lib/heroSizes.js'

const layouts = {
  desktop: {
    box: 'items-center p-[6%]',
    image: '',
  },
  // Phone screens run off the bottom edge, so they stay large enough to read.
  phone: {
    box: 'items-start justify-center pt-[6%]',
    image: 'max-w-[44%]',
  },
}

export default function HeroPreview({ projects, activeIndex, loadedCount }) {
  const active = projects[activeIndex]

  return (
    <figure>
      <ProjectMat mat={active.mat} className="aspect-16/11">
        <Swap activeIndex={activeIndex}>
          {projects.slice(0, loadedCount).map(({ slug, views: [view] }, index) => {
            const kind = view.device ?? 'desktop'
            const layout = layouts[kind]

            return (
              <div key={slug} className={`flex h-full ${layout.box}`}>
                <div className={`w-full ${layout.image}`}>
                  <Screenshot
                    slug={slug}
                    view={view}
                    sizes={heroSizes[kind]}
                    fetchPriority={index === 0 ? 'high' : 'low'}
                  />
                </div>
              </div>
            )
          })}
        </Swap>
      </ProjectMat>
      <figcaption className="mt-3 flex justify-between gap-4 text-small text-text-muted">
        <span>{active.name}</span>
        {active.demoData && <span>{demoNote}</span>}
      </figcaption>
    </figure>
  )
}
