import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { getView } from '../../data/projects.js'
import { demoNote } from '../../data/site.js'

// Cropped to the part of each screen that has content. At this height the two line up.
const screens = [
  { id: 'booking', crop: 'aspect-5/4 object-center' },
  { id: 'owner-day', crop: 'aspect-square object-[41%]' },
]

/* Both sides of the same evening: the visitor's screen beside the owner's. */
export default function B2BFeature({ project, copy }) {
  return (
    <article aria-labelledby="work-b2b" className="grid gap-x-6 laptop:grid-cols-12">
      <p className="text-text-muted laptop:col-span-3 laptop:pt-2">{copy.label}</p>

      <div className="mt-2 laptop:col-span-9 laptop:mt-0">
        <h3 id="work-b2b" className="text-title">
          {project.name}
        </h3>
        <p className="mt-2 measure text-text-secondary">{copy.text}</p>

        <ProjectMat mat={project.mat} className="mt-6 grid gap-3 p-3 tablet:gap-6 tablet:grid-cols-[5fr_4fr] tablet:p-6 laptop:p-9">
          {screens.map(({ id, crop }) => (
            <Screenshot
              key={id}
              slug={project.slug}
              view={getView(project, id)}
              sizes="(width >= 90rem) 620px, (width >= 64rem) 45vw, (width >= 48rem) 60vw, 130vw"
              loading="lazy"
              className={`object-cover ${crop}`}
            />
          ))}
        </ProjectMat>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6">
          <TextLink to={project.links.story} className="py-2.5 font-semibold">
            {copy.storyLink}
          </TextLink>
          <p className="text-small text-text-muted">{demoNote}</p>
        </div>
      </div>
    </article>
  )
}
