import { useState } from 'react'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { getView } from '../../data/projects.js'
import { demoNote } from '../../data/site.js'

// Phones show a square crop, large enough to read. This picks the part that matters.
const phoneCrop = { study: 'object-center', talk: 'object-right', 'level-up': 'object-right' }

/* One wide screen. The three names under it choose what it shows. */
export default function KlayneFeature({ project, copy }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <article aria-labelledby="work-klayne">
      <div className="grid gap-x-6 gap-y-3 laptop:grid-cols-12 laptop:items-end">
        <div className="laptop:col-span-7">
          <h3 id="work-klayne" className="text-title">
            {project.name}
          </h3>
          <p className="mt-2 measure text-text-secondary">{project.summary}</p>
        </div>
        <p className="flex flex-wrap gap-x-6 font-semibold laptop:col-span-5 laptop:justify-end">
          <TextLink to={project.links.story} className="py-2.5">
            {copy.storyLink}
          </TextLink>
          <TextLink href={project.links.live} className="py-2.5">
            {copy.liveLink}
          </TextLink>
        </p>
      </div>

      <ProjectMat mat={project.mat} className="mt-6 aspect-square tablet:aspect-16/11 laptop:aspect-[2.05]">
        <Swap activeIndex={activeIndex}>
          {copy.scenes.map(({ id, view }) => (
            <div key={id} className="mx-auto h-full p-[6%] laptop:w-4/5 laptop:px-0 laptop:pt-10 laptop:pb-0">
              <Screenshot
                slug={project.slug}
                view={getView(project, view)}
                sizes="(width >= 90rem) 1012px, (width >= 64rem) 74vw, (width >= 48rem) 82vw, 130vw"
                loading="lazy"
                className={`aspect-square object-cover tablet:aspect-auto ${phoneCrop[id]}`}
              />
            </div>
          ))}
        </Swap>
      </ProjectMat>

      <ul className="mt-4 grid tablet:grid-cols-3 tablet:gap-x-6">
        {copy.scenes.map(({ id, title, text }, index) => {
          const isActive = index === activeIndex
          const show = () => setActiveIndex(index)

          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={show}
                onFocus={show}
                // Touch also sends this event, and scrolling past should not change the screen.
                onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
                className={`size-full border-t-2 py-4 text-left transition-colors ${
                  isActive ? 'border-accent-text' : 'border-border text-text-secondary'
                }`}
              >
                <span className="block text-title">{title}</span>
                <span className="mt-1 block text-text-secondary">{text}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="mt-2 text-small text-text-muted">{demoNote}</p>
    </article>
  )
}
