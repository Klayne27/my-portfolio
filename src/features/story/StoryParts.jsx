/* Short parts side by side, under one heading. `isNumbered` is for steps that happen in order. */
export default function StoryParts({ id, title, parts, isNumbered = false }) {
  const List = isNumbered ? 'ol' : 'ul'

  return (
    <section aria-labelledby={id} className="page-container">
      <div className="border-t border-border py-section">
        <h2 id={id} className="text-heading">
          {title}
        </h2>
        <List
          className={`mt-10 grid gap-x-6 gap-y-8 tablet:grid-cols-2 ${parts.length === 3 ? 'laptop:grid-cols-3' : 'laptop:grid-cols-4'}`}
        >
          {parts.map((part, index) => (
            <li key={part.title} className="border-t-2 border-border-strong pt-4">
              {isNumbered && (
                <p aria-hidden="true" className="text-title text-text-muted">
                  {index + 1}
                </p>
              )}
              <h3 className="text-title">{part.title}</h3>
              <p className="mt-2 measure text-text-secondary">{part.text}</p>
            </li>
          ))}
        </List>
      </div>
    </section>
  )
}
