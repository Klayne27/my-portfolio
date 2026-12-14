import { about } from '../../data/site.js'
import PhotoCard from './PhotoCard.jsx'

/* A one-line intro, then the About text. The photo card starts beside the first and stops beside the second. */
export default function About() {
  return (
    <div className="meet overflow-x-clip">
      <div className="page-container">
        <div className="flex items-center border-t border-border pt-section tablet:h-(--intro-height) tablet:pt-0">
          <p className="max-w-[7em] text-hero">
            {about.intro} <span className="highlight whitespace-nowrap">{about.introMark}</span>
          </p>
        </div>

        <section
          id="about"
          tabIndex={-1}
          aria-labelledby="about-title"
          className="mt-[calc(var(--intro-gap,0px)+2rem)] grid gap-x-6 pb-section outline-none tablet:mt-(--intro-gap,0px) tablet:scroll-mt-12 tablet:grid-cols-12 motion-reduce:pt-10"
        >
          <div className="tablet:col-span-4">
            <PhotoCard />
            <p className="mt-6 max-w-[16em] border-t-2 border-accent-text pt-3 text-text-secondary">{about.note}</p>
          </div>
          <div className="mt-12 tablet:col-span-7 tablet:col-start-6 tablet:mt-0 laptop:col-span-6 laptop:col-start-6">
            <h2 id="about-title" className="text-heading">
              {about.title}
            </h2>
            <div className="mt-6 space-y-5 font-serif text-story">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="measure-story">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
