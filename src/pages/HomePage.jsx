import About from '../features/about/About.jsx'
import Contact from '../features/contact/Contact.jsx'
import Hero from '../features/hero/Hero.jsx'
import SelectedWork from '../features/selected-work/SelectedWork.jsx'
import ToolsTable from '../features/tools/ToolsTable.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

// Phase D replaces this with the project explorer.
function Placeholder({ id, title }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="outline-none">
      <div className="page-container">
        <div className="border-t border-border py-section">
          <h2 id={`${id}-title`} className="text-heading">
            {title}
          </h2>
          <p className="mt-4 text-text-muted">This section is not built yet.</p>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  usePageMeta()

  return (
    <>
      <Hero />
      <SelectedWork />
      <Placeholder id="explorer" title="Everything I’ve made, by who it’s for" />
      <About />
      <ToolsTable />
      <Contact />
    </>
  )
}
