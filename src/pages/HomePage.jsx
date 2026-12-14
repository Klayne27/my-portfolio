import { lazy, Suspense } from 'react'
import { pages } from '../data/pages.js'
import About from '../features/about/About.jsx'
import Contact from '../features/contact/Contact.jsx'
import FeaturedProject from '../features/featured/FeaturedProject.jsx'
// import Hero from '../features/hero/Hero.jsx'
import NameKeys from '../features/hero/NameKeys.jsx'
import LogoStrip from '../features/logos/LogoStrip.jsx'
import Projects from '../features/projects/Projects.jsx'
import ToolsTable from '../features/tools/ToolsTable.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

// Only decoration, so if it cannot load the page carries on without it.
const CodeLines = lazy(() => import('../features/backdrop/CodeLines.jsx').catch(() => ({ default: () => null })))

export default function HomePage() {
  usePageMeta(pages.home)

  return (
    <div className="relative isolate">
      <Suspense fallback={null}>
        <CodeLines />
      </Suspense>
      {/* The earlier hero, with the project sentence. To bring it back, also restore its picture in build/pageFiles.js. */}
      {/* <Hero /> */}
      <NameKeys />
      <LogoStrip />
      <About />
      <FeaturedProject />
      <Projects />
      <ToolsTable />
      <Contact />
    </div>
  )
}
