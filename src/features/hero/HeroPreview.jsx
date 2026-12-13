import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import { demoNote } from '../../data/site.js'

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
  const active = projects[activeIndex]

  return (
    <figure>
      <ProjectMat mat={active.mat} className="aspect-16/11">
        <Swap activeIndex={activeIndex}>
          {projects.slice(0, loadedCount).map(({ slug, views: [view] }, index) => {
            const layout = layouts[view.device ?? 'desktop']

            return (
              <div key={slug} className={`flex h-full ${layout.box}`}>
                <div className={`w-full ${layout.image}`}>
                  <Screenshot
                    slug={slug}
                    view={view}
                    sizes={layout.sizes}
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
