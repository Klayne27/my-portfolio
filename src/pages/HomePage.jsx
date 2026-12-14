import { pages } from '../data/pages.js'
import About from '../features/about/About.jsx'
import Contact from '../features/contact/Contact.jsx'
import Hero from '../features/hero/Hero.jsx'
import Projects from '../features/projects/Projects.jsx'
import ToolsTable from '../features/tools/ToolsTable.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

export default function HomePage() {
  usePageMeta(pages.home)

  return (
    <>
      <Hero />
      <Projects />
      <About />
      <ToolsTable />
      <Contact />
    </>
  )
}
