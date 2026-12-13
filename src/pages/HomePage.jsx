import { usePageMeta } from '../hooks/usePageMeta.js'

// Placeholders. Phases C and D replace each one with the real section.
const sections = [
  { id: 'work', title: 'Selected work' },
  { id: 'explorer', title: 'Everything I’ve made, by who it’s for' },
  { id: 'about', title: 'About' },
  { id: 'tools', title: 'What I used, and where' },
  { id: 'contact', title: 'Contact' },
]

export default function HomePage() {
  usePageMeta()

  return (
    <>
      <div className="page-container py-section">
        <h1 className="text-hero">Wayne Austria</h1>
      </div>
      {sections.map(({ id, title }) => (
        <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="outline-none">
          <div className="page-container">
            <div className="border-t border-border py-section">
              <h2 id={`${id}-title`} className="text-heading">
                {title}
              </h2>
              <p className="mt-4 text-text-muted">This section is not built yet.</p>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
