import { useState } from 'react'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import { demoNote, explorer } from '../../data/site.js'

const layouts = {
  desktop: { box: 'w-full', sizes: '(width >= 90rem) 560px, (width >= 64rem) 42vw, 85vw' },
  phone: { box: 'aspect-390/844 h-full', sizes: '320px' },
}

export default function ExplorerStage({ project }) {
  const [view, setView] = useState(project.views[0])
  // Screens stay once they have been shown, so going back to one is instant.
  const [shown, setShown] = useState([{ project, view }])

  const show = (nextProject, nextView) => {
    setView(nextView)
    if (!shown.some((screen) => screen.view === nextView)) {
      setShown([...shown, { project: nextProject, view: nextView }])
    }
  }

  // A different project was chosen: start at its first screen, in this same render.
  if (!project.views.includes(view)) show(project, project.views[0])

  return (
    <div className="flex flex-col border-y border-border laptop:border-x laptop:border-y-0">
      <ProjectMat mat={project.mat} className="aspect-square max-h-[460px] w-full grow rounded-none border-0 laptop:aspect-auto laptop:max-h-none">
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

      <div className="flex min-h-16 flex-wrap items-center gap-x-4 px-4 py-2">
        <div role="group" aria-label={explorer.viewsLabel} className="-ml-2 flex">
          {project.views.map((option, index) => {
            const isActive = option === view

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                aria-label={`${index + 1}, ${option.label}`}
                onClick={() => show(project, option)}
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
        <p className="text-small text-text-secondary">{view.label}</p>
        {project.demoData && <p className="ml-auto text-small text-text-muted">{demoNote}</p>}
      </div>
    </div>
  )
}
