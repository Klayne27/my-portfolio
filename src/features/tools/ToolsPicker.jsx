import { useState } from 'react'
import { projects } from '../../data/projects.js'
import { toolsSection } from '../../data/site.js'
import { tools } from '../../data/tools.js'

/*
 * The tools table for phones, where seven columns do not fit. One project at a time.
 * Every tool stays in its place, so only the squares change and projects are easy to compare.
 */
export default function ToolsPicker() {
  const [active, setActive] = useState(projects[0])

  return (
    <div className="mt-8 tablet:hidden">
      <p id="tools-pick" className="text-small text-text-muted">
        {toolsSection.pick}
      </p>
      <div role="group" aria-labelledby="tools-pick" className="mt-3 grid grid-cols-2 gap-2">
        {projects.map((project) => {
          const isActive = project === active

          return (
            <button
              key={project.slug}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(project)}
              className={`min-h-12 rounded-control border px-3 py-2 text-left text-small font-semibold transition-colors ${
                isActive ? 'border-accent-text bg-accent text-on-accent' : 'border-border-strong active:bg-pressed'
              }`}
            >
              {project.name}
            </button>
          )
        })}
      </div>

      <ul aria-label={`${toolsSection.listLabel} ${active.name}`} className="mt-6 grid grid-cols-2 gap-x-4">
        {tools.map((tool) => {
          const isUsed = active.tools.includes(tool.id)

          return (
            <li
              key={tool.id}
              className={`flex items-center gap-2.5 border-t border-border py-2.5 text-small transition-colors ${
                isUsed ? 'font-semibold text-text-primary' : 'text-text-muted'
              }`}
            >
              <span
                aria-hidden="true"
                className={`block size-3.5 shrink-0 border ${isUsed ? 'border-accent-text' : 'border-border-strong'}`}
              >
                <span
                  className={`block size-full bg-accent transition-transform duration-change motion-reduce:transition-none ${
                    isUsed ? '' : 'scale-0'
                  }`}
                />
              </span>
              <span>
                {tool.name}
                <span className="sr-only">, {isUsed ? toolsSection.usedLabel : toolsSection.unusedLabel}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
