import { useRef } from 'react'
import { m, useMotionTemplate, useScroll } from 'framer-motion'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import { projectPage } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { screenSizes, SIDEWAYS } from '../../lib/gallery.js'

const isPhone = (view) => view.device === 'phone'

/*
 * One screen on the mat, with its number and name under it. In the row, the mats join into one strip,
 * each reaching 1px into the next so that no seam shows.
 */
function Screen({ project, view, number, isSideways }) {
  const phone = isPhone(view)

  return (
    <figure className={`sideways:flex sideways:flex-none sideways:flex-col ${phone ? '' : 'tablet:col-span-2'}`}>
      <ProjectMat
        mat={project.mat}
        className={`grid place-items-center sideways:w-[calc(100%+1px)] sideways:h-(--mat-height) sideways:rounded-none sideways:border-x-0 sideways:px-[calc(var(--screen-gap)/2)] sideways:py-0 ${
          phone ? 'py-[8%]' : 'p-[5%]'
        }`}
      >
        <div
          className={
            phone
              ? 'w-3/5 sideways:w-[calc(var(--screen-height)*0.4621)]'
              : 'w-full sideways:w-[calc(var(--screen-height)*1.6)]'
          }
        >
          <Screenshot
            slug={project.slug}
            view={view}
            sizes={screenSizes(view)}
            // The browser does not count screens further along the row as near, so there they load at once.
            loading={number === 1 || isSideways ? 'eager' : 'lazy'}
            fetchPriority={number === 1 ? 'high' : 'low'}
            // Phones show a square crop where the project has one, large enough to read.
            className={view.focus ? 'aspect-square object-cover tablet:aspect-auto' : ''}
          />
        </div>
      </ProjectMat>
      <figcaption className="mt-3 flex gap-3 text-small sideways:mt-0 sideways:h-(--caption-height) sideways:items-center sideways:px-[calc(var(--screen-gap)/2)]">
        <span className="font-semibold">{number}</span>
        <span className="text-text-secondary">{view.label}</span>
      </figcaption>
    </figure>
  )
}

/*
 * On large windows the stage stays in place and the row moves sideways as the visitor scrolls down.
 * Everywhere else the screens are stacked under the opening panel. styles/gallery.css has the sizes.
 */
export default function ProjectGallery({ project, children }) {
  const sectionRef = useRef(null)
  const isSideways = useMediaQuery(SIDEWAYS)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 60px', 'end end'] })
  const transform = useMotionTemplate`translateX(calc(var(--shift) * -1 * ${scrollYProgress}))`

  const tall = project.views.filter(isPhone).length
  const wide = project.views.length - tall

  // The row moves without the browser knowing, so a link reached by keyboard could be out of view.
  const showLink = ({ target }) => {
    if (target.closest('a')?.getBoundingClientRect().right <= 0) sectionRef.current.scrollIntoView({ behavior: 'instant' })
  }

  return (
    <div
      ref={sectionRef}
      className="gallery relative"
      // Rows with only phone screens get more space between them, so they still fill the window.
      style={{ '--wide': wide, '--tall': tall, '--gap': wide ? 0.1 : 0.4 }}
    >
      <div className="sideways:sticky sideways:top-(--header-height) sideways:h-(--stage-height) sideways:overflow-clip">
        <m.div style={isSideways ? { transform } : undefined} className="sideways:flex sideways:w-(--row-width)">
          <div
            onFocus={showLink}
            className="page-container pt-12 pb-10 tablet:pt-18 sideways:mx-0 sideways:flex sideways:h-(--mat-height) sideways:w-(--intro-width) sideways:max-w-none sideways:flex-none sideways:flex-col sideways:justify-center sideways:py-0 sideways:pr-12 sideways:pl-(--intro-edge)"
          >
            {children}
          </div>
          <div
            role="group"
            aria-label={projectPage.galleryLabel}
            className={`page-container grid gap-x-6 gap-y-8 sideways:mx-0 sideways:flex sideways:w-auto sideways:max-w-none sideways:gap-0 sideways:px-0 ${
              tall === 3 && !wide ? 'tablet:grid-cols-3' : 'tablet:grid-cols-2'
            }`}
          >
            {project.views.map((view, index) => (
              <Screen key={view.id} project={project} view={view} number={index + 1} isSideways={isSideways} />
            ))}
          </div>
        </m.div>
      </div>
    </div>
  )
}
