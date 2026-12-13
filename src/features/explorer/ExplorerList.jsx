import { useState } from 'react'

const steps = {
  ArrowDown: (index, length) => (index + 1) % length,
  ArrowUp: (index, length) => (index - 1 + length) % length,
  Home: () => 0,
  End: (index, length) => length - 1,
}

/*
 * Vertical tabs. Moving to a name only peeks at it. Enter, Space or a click selects it.
 * The whole list is one stop for the Tab key, and the arrow keys move inside it.
 */
export default function ExplorerList({ projects, selected, onPeek, onLeave, onSelect }) {
  const [focused, setFocused] = useState(null)
  const tabStop = projects.includes(focused) ? focused : selected

  const onKeyDown = (event) => {
    const step = steps[event.key]
    if (!step || event.ctrlKey || event.altKey || event.metaKey) return
    event.preventDefault()

    const tabs = [...event.currentTarget.children]
    tabs[step(tabs.indexOf(event.target), tabs.length)].focus()
  }

  const onBlur = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    setFocused(null)
    onLeave()
  }

  return (
    <div
      role="tablist"
      aria-orientation="vertical"
      aria-labelledby="explorer-title"
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onPointerLeave={onLeave}
      className="-mx-4 mt-4 border-b border-border laptop:-mx-5"
    >
      {projects.map((project) => {
        const isSelected = project === selected

        return (
          <button
            key={project.slug}
            id={`explorer-tab-${project.slug}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="explorer-panel"
            tabIndex={project === tabStop ? 0 : -1}
            onClick={() => onSelect(project)}
            onFocus={() => {
              setFocused(project)
              onPeek(project)
            }}
            onPointerEnter={(event) => event.pointerType === 'mouse' && onPeek(project)}
            className={`grid w-full grid-cols-[1fr_auto] items-baseline gap-x-3 border-t border-border px-4 py-3 text-left transition-colors focus-visible:-outline-offset-2 laptop:grid-cols-1 laptop:px-5 ${
              isSelected ? 'bg-pressed' : 'text-text-secondary hover:bg-hover hover:text-text-primary'
            }`}
          >
            <span className="font-semibold">{project.name}</span>
            <span className={`text-small ${isSelected ? 'text-text-secondary' : 'text-text-muted'}`}>
              {project.year}
            </span>
          </button>
        )
      })}
    </div>
  )
}
