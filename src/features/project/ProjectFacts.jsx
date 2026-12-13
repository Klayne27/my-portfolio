import { audiences } from '../../data/projects.js'
import { demoNote, projectPage } from '../../data/site.js'
import { tools } from '../../data/tools.js'

const names = (list, ids, key) =>
  list
    .filter(({ id }) => ids.includes(id))
    .map((item) => item[key])
    .join(', ')

/* The short facts between the gallery and the story. */
export default function ProjectFacts({ project }) {
  const facts = [
    [projectPage.madeForLabel, names(audiences, project.madeFor, 'label'), 'laptop:col-span-3'],
    [projectPage.stateLabel, project.state, 'laptop:col-span-3'],
    [projectPage.toolsLabel, names(tools, project.tools, 'name'), 'tablet:col-span-2 laptop:col-span-6'],
  ]

  return (
    <div className="page-container pt-12 pb-section tablet:pt-18">
      <dl className="grid gap-x-6 gap-y-6 tablet:grid-cols-2 laptop:grid-cols-12">
        {facts.map(([label, value, span]) => (
          <div key={label} className={span}>
            <dt className="text-small text-text-muted">{label}</dt>
            <dd className="mt-1 measure">{value}</dd>
          </div>
        ))}
      </dl>
      {project.demoData && <p className="mt-8 text-small text-text-muted">{demoNote}</p>}
    </div>
  )
}
