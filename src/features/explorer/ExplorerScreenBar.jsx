import { demoNote, explorer } from '../../data/site.js'

/* The numbered buttons under the screenshots, with the name of the one showing. */
export default function ExplorerScreenBar({ project, activeIndex, onChoose }) {
  return (
    <div className="flex min-h-16 flex-wrap items-center gap-x-4 px-4 py-2">
      <div role="group" aria-label={explorer.viewsLabel} className="-ml-2 flex flex-wrap">
        {project.views.map(({ label }, index) => {
          const isActive = index === activeIndex

          return (
            <button
              // By position, so a focused button survives when the project changes around it.
              key={index}
              type="button"
              aria-pressed={isActive}
              data-tooltip-id="tip"
              data-tooltip-content={label}
              aria-label={`${index + 1}, ${label}`}
              onClick={() => onChoose(index)}
              className="group grid size-11 place-items-center rounded-control laptop:w-9"
            >
              <span
                className={`grid size-7 place-items-center rounded-control text-small transition-colors ${
                  isActive ? 'bg-accent font-semibold text-on-accent' : 'text-text-secondary group-hover:bg-hover'
                }`}
              >
                {index + 1}
              </span>
            </button>
          )
        })}
      </div>
      <p className="text-small text-text-secondary">{project.views[activeIndex].label}</p>
      {project.demoData && <p className="ml-auto text-small text-text-muted">{demoNote}</p>}
    </div>
  )
}
