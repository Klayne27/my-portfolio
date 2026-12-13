import { about } from '../../data/site.js'

/* Reads like a page with a note written in its margin. On small screens the note follows the text. */
export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="outline-none">
      <div className="page-container">
        <div className="grid gap-x-6 border-t border-border py-section laptop:grid-cols-12">
          <h2 id="about-title" className="text-heading laptop:col-span-6 laptop:col-start-5">
            {about.title}
          </h2>
          <div className="mt-6 space-y-5 font-serif text-story laptop:col-span-6 laptop:col-start-5">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="measure-story">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-8 max-w-[16em] border-t-2 border-accent-text pt-3 text-text-secondary laptop:col-span-3 laptop:col-start-1 laptop:row-start-2 laptop:self-start">
            {about.note}
          </p>
        </div>
      </div>
    </section>
  )
}
