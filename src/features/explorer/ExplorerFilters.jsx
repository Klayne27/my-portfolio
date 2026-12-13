import { audiences } from '../../data/projects.js'
import { explorer } from '../../data/site.js'

export default function ExplorerFilters({ active, onChoose }) {
  return (
    <div role="group" aria-labelledby="explorer-filters">
      <p id="explorer-filters" className="text-small text-text-muted">
        {explorer.filterLabel}
      </p>
      <div className="mt-1 -ml-2 flex flex-wrap">
        {audiences.map(({ id, label }) => {
          const isActive = id === active

          return (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChoose(id)}
              className="group min-h-11 rounded-control text-small laptop:min-h-9"
            >
              <span
                className={`block rounded-control px-2 py-1 transition-colors ${
                  isActive ? 'bg-accent font-semibold text-on-accent' : 'text-text-secondary group-hover:bg-hover'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
