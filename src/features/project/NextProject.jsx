import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { projectPage } from '../../data/site.js'

/* A full-width way on to the next project. The screen runs off the bottom of the mat. */
export default function NextProject({ project }) {
  const [view] = project.views
  const phone = view.device === 'phone'

  return (
    <nav aria-label={projectPage.next} className="border-t border-border">
      <TextLink to={project.links.story} variant="plain" data-cursor="open" className="group block focus-visible:-outline-offset-4">
        <span className="page-container flex flex-wrap items-baseline justify-between gap-x-6 py-8 tablet:py-10">
          <span className="text-text-muted">{projectPage.next}</span>
          <span className="text-heading underline decoration-transparent decoration-[0.05em] underline-offset-[0.14em] transition-colors group-hover:decoration-accent-text group-focus-visible:decoration-accent-text">
            {project.name}
          </span>
        </span>
        <ProjectMat mat={project.mat} className="h-[46svh] rounded-none border-x-0 border-b-0 tablet:h-[60svh]">
          <div
            className={`mx-auto pt-8 transition-transform duration-change group-hover:-translate-y-3 motion-reduce:transform-none tablet:pt-14 ${
              phone ? 'w-3/5 max-w-[340px]' : 'w-[88%] max-w-[1080px]'
            }`}
          >
            {/* The name is in the link already. */}
            <Screenshot
              slug={project.slug}
              view={{ ...view, alt: '' }}
              sizes={phone ? '340px' : '(width >= 80rem) 1080px, 88vw'}
              loading="lazy"
            />
          </div>
        </ProjectMat>
      </TextLink>
    </nav>
  )
}
