import { useState } from 'react'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import ExplorerScreenBar from './ExplorerScreenBar.jsx'

const layouts = {
  desktop: { box: 'w-full', sizes: '(width >= 90rem) 560px, (width >= 64rem) 42vw, 58vw' },
  phone: { box: 'aspect-390/844 h-full', sizes: '320px' },
}

export default function ExplorerStage({ project }) {
  // Each project remembers its screen, so peeking at another one does not lose it.
  const [chosen, setChosen] = useState({})
  const activeIndex = chosen[project.slug] ?? 0
  const view = project.views[activeIndex]

  // Screens stay once they have been shown, so going back to one is instant.
  const [shown, setShown] = useState([{ project, view }])
  if (!shown.some((screen) => screen.view === view)) setShown([...shown, { project, view }])

  return (
    <div className="flex flex-col border-l border-border laptop:border-r">
      <ProjectMat mat={project.mat} className="w-full grow rounded-none border-0">
        <Swap activeIndex={shown.findIndex((screen) => screen.view === view)}>
          {shown.map((screen) => {
            const layout = layouts[screen.view.device ?? 'desktop']

            return (
              <div
                key={`${screen.project.slug}/${screen.view.id}`}
                className="flex h-full items-center justify-center p-[6%]"
              >
                <div className={layout.box}>
                  <Screenshot slug={screen.project.slug} view={screen.view} sizes={layout.sizes} />
                </div>
              </div>
            )
          })}
        </Swap>
      </ProjectMat>
      <ExplorerScreenBar
        project={project}
        activeIndex={activeIndex}
        onChoose={(index) => setChosen({ ...chosen, [project.slug]: index })}
      />
    </div>
  )
}
