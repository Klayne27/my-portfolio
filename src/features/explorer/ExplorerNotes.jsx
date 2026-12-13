import TextLink from '../../components/ui/TextLink.jsx'
import { audiences } from '../../data/projects.js'
import { explorer } from '../../data/site.js'
import { tools } from '../../data/tools.js'

const names = (list, ids, key) =>
  list
    .filter(({ id }) => ids.includes(id))
    .map((item) => item[key])
    .join(', ')

export default function ExplorerNotes({ project }) {
  const { links } = project
  const details = [
    [explorer.filterLabel, names(audiences, project.madeFor, 'label')],
    [explorer.stateLabel, project.state],
    [explorer.toolsLabel, names(tools, project.tools, 'name')],
  ]

  return (
    <div className="mt-2 tablet:grid tablet:grid-cols-2 tablet:gap-x-8 laptop:block">
      <div>
        <p className="measure text-text-secondary">{project.summary}</p>
        <ul className="mt-4 measure list-disc space-y-2 pl-4 marker:text-accent-text">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-border pt-4 tablet:mt-0 tablet:border-0 tablet:pt-1 laptop:mt-5 laptop:border-t laptop:pt-4">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-small">
          {details.map(([label, value]) => (
            <div key={label} className="col-span-2 grid grid-cols-subgrid">
              <dt className="text-text-muted">{label}</dt>
              <dd className="text-text-secondary">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-3 flex flex-wrap gap-x-5 font-semibold">
          {links.story && (
            <TextLink to={links.story} data-cursor="open" className="py-2.5">
              {explorer.storyLink}
            </TextLink>
          )}
          {links.live && (
            <TextLink href={links.live} data-cursor="open" className="py-2.5">
              {explorer.liveLink}
            </TextLink>
          )}
          {links.code && (
            <TextLink href={links.code} data-cursor="open" className="py-2.5">
              {explorer.codeLink}
            </TextLink>
          )}
        </p>
      </div>
    </div>
  )
}
