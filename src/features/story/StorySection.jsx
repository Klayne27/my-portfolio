/* A part of the story, with room on the left for a note. On small screens the note follows the text. */
export default function StorySection({ id, title, note, children }) {
  return (
    <section aria-labelledby={id} className="page-container">
      <div className="grid gap-x-6 border-t border-border py-section laptop:grid-cols-12">
        <h2 id={id} className="text-heading laptop:col-span-7 laptop:col-start-5">
          {title}
        </h2>
        <div className="mt-6 space-y-5 font-serif text-story laptop:col-span-7 laptop:col-start-5">{children}</div>
        {note && (
          <div className="mt-10 laptop:col-span-3 laptop:col-start-1 laptop:row-start-2 laptop:mt-8">{note}</div>
        )}
      </div>
    </section>
  )
}
