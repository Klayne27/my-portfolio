import { useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import ExplorerScreenBar from './ExplorerScreenBar.jsx'

// Phone screens run off the bottom edge. Desktop screens with a `focus` are cropped to a square around it.
const getLayout = ({ device, focus }) => {
  if (device === 'phone') return { slide: 'items-start pt-[6%]', box: 'w-[62%]', image: '', sizes: '62vw' }
  if (focus) return { slide: 'items-center', box: 'w-[88%]', image: 'aspect-square object-cover', sizes: '140vw' }
  return { slide: 'items-center', box: 'w-[88%]', image: '', sizes: '88vw' }
}

/* Native sideways scrolling, so swiping feels the same as everywhere else on the phone. */
export default function ExplorerSwipe({ project }) {
  const scrollerRef = useRef(null)
  const reduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const hasPhones = project.views.some(({ device }) => device === 'phone')

  const onScroll = ({ currentTarget: { scrollLeft, clientWidth } }) =>
    setActiveIndex(Math.round(scrollLeft / clientWidth))

  const goTo = (index) => {
    const scroller = scrollerRef.current
    scroller.scrollTo({ left: index * scroller.clientWidth, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <>
      <ProjectMat mat={project.mat} className={`rounded-none border-0 ${hasPhones ? 'aspect-4/5' : 'aspect-square'}`}>
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          role="group"
          aria-label={project.name}
          tabIndex={0}
          className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:-outline-offset-2"
        >
          {project.views.map((view) => {
            const layout = getLayout(view)

            return (
              <div key={view.id} className={`flex w-full shrink-0 snap-center snap-always justify-center ${layout.slide}`}>
                <div className={layout.box}>
                  <Screenshot
                    slug={project.slug}
                    view={view}
                    sizes={layout.sizes}
                    loading="lazy"
                    className={layout.image}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </ProjectMat>
      <ExplorerScreenBar project={project} activeIndex={activeIndex} onChoose={goTo} />
    </>
  )
}
