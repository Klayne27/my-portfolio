import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import { getCover, projects } from '../../data/projects.js'
import ProjectText from './ProjectText.jsx'

/* The same projects without the ring, for reduced motion and very short windows. */
export default function ProjectList() {
  return (
    <ul className="page-container grid gap-x-6 gap-y-18 pb-section tablet:grid-cols-2">
      {projects.map((project) => {
        const view = getCover(project)
        const phone = view.device === 'phone'

        return (
          <li key={project.slug} id={`project-${project.slug}`} tabIndex={-1} className="outline-none">
            <ProjectMat mat={project.mat} className={`mb-6 flex aspect-16/10 justify-center ${phone ? 'pt-[6%]' : 'items-center p-[4%]'}`}>
              <div className={phone ? 'w-[44%]' : 'w-full'}>
                <Screenshot slug={project.slug} view={view} sizes={phone ? '(width >= 48rem) 20vw, 40vw' : '(width >= 48rem) 45vw, 90vw'} loading="lazy" />
              </div>
            </ProjectMat>
            <ProjectText project={project} />
          </li>
        )
      })}
    </ul>
  )
}
