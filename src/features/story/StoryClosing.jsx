/* A short, larger statement to end a story with. */
export default function StoryClosing({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="page-container">
      <div className="grid gap-x-6 gap-y-4 border-t border-border py-section laptop:grid-cols-12">
        <h2 id={id} className="text-heading laptop:col-span-4">
          {title}
        </h2>
        <p className="max-w-[26em] text-title laptop:col-span-8">{children}</p>
      </div>
    </section>
  )
}
