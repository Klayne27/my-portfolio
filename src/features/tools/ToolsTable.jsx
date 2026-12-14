import { useState } from 'react'
import TextLink from '../../components/ui/TextLink.jsx'
import { projects } from '../../data/projects.js'
import { toolsSection } from '../../data/site.js'
import { tools } from '../../data/tools.js'

const uses = (project, tool) => project.tools.includes(tool.id)

/* Phones get a list, because seven columns do not fit. */
function ToolsList() {
  return (
    <dl className="mt-8 tablet:hidden">
      {tools.map((tool) => (
        <div key={tool.id} className="border-t border-border py-3">
          <dt className="font-semibold">{tool.name}</dt>
          <dd className="mt-0.5 text-text-secondary">
            {projects
              .filter((project) => uses(project, tool))
              .map((project) => project.name)
              .join(', ')}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default function ToolsTable() {
  // Pointing at a tool marks its projects. Pointing at or focusing a project marks its tools.
  const [marked, setMarked] = useState(null)
  const clear = () => setMarked(null)

  const tone = (isMarked) => {
    if (!marked) return 'text-text-secondary'
    return isMarked ? 'text-text-primary' : 'text-text-muted'
  }

  return (
    <section id="tools" tabIndex={-1} aria-labelledby="tools-title" className="outline-none">
      <div className="page-container">
        <div className="border-t border-border py-section">
          <h2 id="tools-title" className="text-heading">
            {toolsSection.title}
          </h2>
          <p className="mt-3 text-text-secondary">{toolsSection.intro}</p>

          <ToolsList />

          <table
            aria-labelledby="tools-title"
            onPointerLeave={clear}
            className="mt-10 hidden w-full table-fixed border-collapse text-left tablet:table"
          >
            <thead>
              <tr className="align-bottom">
                <th scope="col" className="w-[26%]">
                  <span className="sr-only">{toolsSection.toolLabel}</span>
                </th>
                {projects.map((project) => (
                  <th
                    key={project.slug}
                    scope="col"
                    onPointerEnter={() => setMarked({ project })}
                    className={`px-2 pb-2 text-small transition-colors ${marked?.project === project ? 'bg-hover' : ''} ${tone(
                      marked?.project === project || (marked?.tool && uses(project, marked.tool)),
                    )}`}
                  >
                    <TextLink
                      to={project.links.story}
                      onFocus={() => setMarked({ project })}
                      onBlur={clear}
                      data-cursor="open"
                      className="inline-block py-3"
                    >
                      {project.name}
                    </TextLink>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tools.map((tool) => (
                <tr
                  key={tool.id}
                  onPointerEnter={() => setMarked({ tool })}
                  className={`border-t border-border transition-colors ${marked?.tool === tool ? 'bg-hover' : ''}`}
                >
                  <th
                    scope="row"
                    className={`py-2.5 pr-2 font-semibold transition-colors ${tone(
                      marked?.tool === tool || (marked?.project && uses(marked.project, tool)),
                    )}`}
                  >
                    {tool.name}
                  </th>
                  {projects.map((project, column) => (
                    <td
                      key={project.slug}
                      className={`px-2 transition-colors ${marked?.project === project ? 'bg-hover' : ''}`}
                    >
                      {uses(project, tool) && (
                        // The edge keeps the square visible in the light theme, where lime alone is too pale.
                        <span
                          data-tooltip-id="tip"
                          data-tooltip-content={`${tool.name} ${toolsSection.join} ${project.name}`}
                          className="block size-3.5 border border-accent-text"
                        >
                          <span style={{ '--column': column }} className="fill-in block size-full bg-accent" />
                        </span>
                      )}
                      <span className="sr-only">
                        {uses(project, tool) ? toolsSection.usedLabel : toolsSection.unusedLabel}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
