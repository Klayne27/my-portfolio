import { useState } from 'react'
import { projects } from '../../data/projects.js'
import ExplorerFilters from './ExplorerFilters.jsx'
import ExplorerList from './ExplorerList.jsx'
import ExplorerNotes from './ExplorerNotes.jsx'
import ExplorerStage from './ExplorerStage.jsx'

const matches = (project, audience) => audience === 'everyone' || project.madeFor.includes(audience)

export default function Explorer() {
  const [audience, setAudience] = useState('everyone')
  const [selected, setSelected] = useState(projects[0])
  const visible = projects.filter((project) => matches(project, audience))

  const chooseAudience = (next) => {
    setAudience(next)
    if (!matches(selected, next)) setSelected(projects.find((project) => matches(project, next)))
  }

  return (
    <div className="grid laptop:grid-cols-[22fr_47fr_31fr]">
      <div className="p-4 laptop:p-5">
        <ExplorerFilters active={audience} onChoose={chooseAudience} />
        <ExplorerList projects={visible} selected={selected} onSelect={setSelected} />
      </div>
      <ExplorerStage project={selected} />
      <ExplorerNotes project={selected} />
    </div>
  )
}
