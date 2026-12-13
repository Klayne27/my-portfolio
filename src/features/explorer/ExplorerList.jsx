export default function ExplorerList({ projects, selected, onSelect }) {
  return (
    <ul className="-mx-4 mt-4 border-b border-border laptop:-mx-5">
      {projects.map((project) => {
        const isSelected = project === selected

        return (
          <li key={project.slug}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(project)}
              className={`grid w-full grid-cols-[1fr_auto] items-baseline gap-x-3 border-t border-border px-4 py-3 text-left transition-colors laptop:grid-cols-1 laptop:px-5 ${
                isSelected ? 'bg-pressed' : 'text-text-secondary hover:bg-hover hover:text-text-primary'
              }`}
            >
              <span className="font-semibold">{project.name}</span>
              <span className={`text-small ${isSelected ? 'text-text-secondary' : 'text-text-muted'}`}>
                {project.year}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
