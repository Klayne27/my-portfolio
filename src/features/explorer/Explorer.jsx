import { useEffect, useRef, useState } from 'react'
import { useExplorerParams } from '../../hooks/useExplorerParams.js'
import ExplorerFilters from './ExplorerFilters.jsx'
import ExplorerList from './ExplorerList.jsx'
import ExplorerNotes from './ExplorerNotes.jsx'
import ExplorerStage from './ExplorerStage.jsx'

const PEEK_DELAY = 120

export default function Explorer() {
  const { audience, visible, selected, select, chooseAudience } = useExplorerParams()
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
    <div className="grid laptop:grid-cols-[22fr_78fr]">
      <div className="p-4 laptop:p-5">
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
        className="grid laptop:grid-cols-[47fr_31fr]"
      >
        <ExplorerStage project={shown} />
        <ExplorerNotes project={shown} />
      </div>
    </div>
  )
}
