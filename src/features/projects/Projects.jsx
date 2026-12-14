import { projectsSection } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { TURNING } from '../../lib/carousel.js'
import ProjectList from './ProjectList.jsx'
import ProjectRing from './ProjectRing.jsx'

export default function Projects() {
  const isTurning = useMediaQuery(TURNING)

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="border-t border-border outline-none">
      {isTurning ? (
        <ProjectRing />
      ) : (
        <>
          <h2 id="projects-title" className="page-container pt-section pb-10 text-heading">
            {projectsSection.title}
          </h2>
          <ProjectList />
        </>
      )}
    </section>
  )
}
