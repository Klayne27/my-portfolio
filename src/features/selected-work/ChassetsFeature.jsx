import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { explorerPath, getView } from '../../data/projects.js'
import { demoNote } from '../../data/site.js'

const screens = [
  { id: 'dashboard', position: '' },
  { id: 'budgets', position: 'mt-[32%]' },
]

/* Two phones, one lower than the other, running off the bottom of the mat. */
export default function ChassetsFeature({ project, copy }) {
  return (
    <article aria-labelledby="work-chassets" className="grid gap-x-6 gap-y-6 laptop:grid-cols-12 laptop:items-center">
      <div className="laptop:col-span-5">
        <h3 id="work-chassets" className="text-title">
          {project.name}
        </h3>
        <p className="mt-2 max-w-[24em] text-text-secondary">{copy.text}</p>
        <TextLink to={explorerPath(project.slug)} data-cursor="open" className="mt-3 inline-block py-2.5 font-semibold">
          {copy.explorerLink}
        </TextLink>
      </div>

      <div className="laptop:col-span-5 laptop:col-start-7">
        <ProjectMat
          mat={project.mat}
          className="grid aspect-5/4 grid-cols-2 items-start gap-x-[7%] px-[9%] pt-[9%]"
        >
          {screens.map(({ id, position }) => (
            <div key={id} className={position}>
              <Screenshot
                slug={project.slug}
                view={getView(project, id)}
                sizes="(width >= 64rem) 200px, 40vw"
                loading="lazy"
              />
            </div>
          ))}
        </ProjectMat>
        <p className="mt-3 text-small text-text-muted">{demoNote}</p>
      </div>
    </article>
  )
}
