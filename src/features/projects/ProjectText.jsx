import TextLink from '../../components/ui/TextLink.jsx'
import { conceptLabels, demoNote, projectPage, projectsSection } from '../../data/site.js'

/* A project's name, line and link. The ring and the list both use it. `children` replaces the plain name. */
export default function ProjectText({ project, className = '', linkProps, children }) {
  const { slug, name, year, demoData, links } = project
  const label = conceptLabels[slug]

  return (
    <>
      <h3 className="text-hero">{children ?? name}</h3>
      <p className="mt-3 max-w-[32em] text-text-secondary">{projectPage.leads[slug]}</p>
      <p className={`mt-2 flex flex-wrap gap-x-4 text-small text-text-muted ${className}`}>
        {label && <span className="font-semibold text-text-primary">{label}</span>}
        <span>{year}</span>
        {demoData && <span>{demoNote}</span>}
      </p>
      <TextLink to={links.story} data-cursor="view" className="mt-2 inline-block py-2.5 font-semibold" {...linkProps}>
        {projectsSection.link}
        <span className="sr-only">: {name}</span>
      </TextLink>
    </>
  )
}
