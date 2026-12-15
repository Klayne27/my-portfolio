import TextLink from '../../components/ui/TextLink.jsx'
import { conceptLabels, projectPage } from '../../data/site.js'

/* The opening panel: the first thing in the row. */
export default function ProjectIntro({ project }) {
  const { slug, name, year, summary, links } = project
  const label = conceptLabels[slug]

  return (
    <header>
      {label && <p className="mb-4 inline-block border-l-2 border-accent-text pl-3 font-semibold">{label}</p>}
      <h1 tabIndex={-1} className="text-hero outline-none">
        {name}
      </h1>
      <p className="mt-4 max-w-[24em] text-title">{projectPage.leads[slug]}</p>
      <p className="mt-5 measure text-text-secondary">{summary}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-6">
        {links.live && (
          <TextLink href={links.live} newTab data-cursor="open" className="py-2.5 font-semibold">
            {projectPage.liveLink}
          </TextLink>
        )}
        {links.code && (
          <TextLink href={links.code} newTab data-cursor="open" className="py-2.5 font-semibold">
            {projectPage.codeLink}
          </TextLink>
        )}
        <span className="py-2.5 text-text-muted">{year}</span>
      </p>
    </header>
  )
}
