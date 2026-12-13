import TextLink from '../../components/ui/TextLink.jsx'

/* Ends a story with a link to the other one, and a way back. */
export default function NextStory({ project, label }) {
  return (
    <nav aria-label="More work" className="page-container">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-6 border-t border-border py-12 tablet:py-18">
        <div>
          <p className="text-text-muted">{label}</p>
          <TextLink to={project.links.story} variant="large" data-cursor="open" className="mt-2 inline-block text-heading">
            {project.name}
          </TextLink>
        </div>
        <TextLink to="/#work" className="py-2.5">
          Back to my work
        </TextLink>
      </div>
    </nav>
  )
}
