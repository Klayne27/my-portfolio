import { useEffect, useRef, useState } from 'react'
import ExplorerFilters from './ExplorerFilters.jsx'
import ExplorerList from './ExplorerList.jsx'
import ExplorerNotes from './ExplorerNotes.jsx'
import ExplorerStage from './ExplorerStage.jsx'

const PEEK_DELAY = 120

/* Laptops get three columns. Tablets get the list beside the stage, with the notes below both. */
export default function ExplorerTabs({ audience, visible, selected, select, chooseAudience }) {
  const [peeked, setPeeked] = useState(null)
  const timer = useRef(null)
  const shown = peeked ?? selected

  useEffect(() => () => clearTimeout(timer.current), [])

  // The short wait keeps the stage still while the pointer only passes over the list.
  const peek = (project) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPeeked(project), PEEK_DELAY)
  }

  const stopPeeking = () => {
    clearTimeout(timer.current)
    setPeeked(null)
  }

  return (
    <div className="grid grid-cols-[34fr_66fr] grid-rows-[1fr_auto] laptop:grid-cols-[22fr_78fr] laptop:grid-rows-1">
      <div className="p-5">
        <ExplorerFilters active={audience} onChoose={chooseAudience} />
        <ExplorerList
          projects={visible}
          selected={selected}
          onPeek={peek}
          onLeave={stopPeeking}
          onSelect={(project) => {
            stopPeeking()
            select(project)
          }}
        />
      </div>
      <div
        id="explorer-panel"
        role="tabpanel"
        aria-labelledby={`explorer-tab-${shown.slug}`}
        className="contents laptop:grid laptop:grid-cols-[47fr_31fr]"
      >
        <ExplorerStage project={shown} />
        <div className="col-span-2 border-t border-border p-5 laptop:col-span-1 laptop:border-0">
          <h3 className="text-title">{shown.name}</h3>
          <ExplorerNotes project={shown} />
        </div>
      </div>
    </div>
  )
}
