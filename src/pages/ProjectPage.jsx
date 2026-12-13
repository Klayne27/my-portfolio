import { useParams } from 'react-router-dom'
import { projectPages } from '../data/pages.js'
import { getProject } from '../data/projects.js'
import { stories } from '../data/stories.js'
import NextProject from '../features/project/NextProject.jsx'
import ProjectFacts from '../features/project/ProjectFacts.jsx'
import ProjectGallery from '../features/project/ProjectGallery.jsx'
import ProjectIntro from '../features/project/ProjectIntro.jsx'
import B2BStory from '../features/story/B2BStory.jsx'
import KlayneStory from '../features/story/KlayneStory.jsx'
import ShortStory from '../features/story/ShortStory.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import NotFoundPage from './NotFoundPage.jsx'

const slugs = Object.keys(projectPages)

function Story({ slug }) {
  if (slug === 'klayne') return <KlayneStory />
  if (slug === 'b2b-billiards') return <B2BStory />
  return <ShortStory story={stories[slug]} />
}

function Project({ slug }) {
  usePageMeta(projectPages[slug])
  const project = getProject(slug)
  const next = getProject(slugs[(slugs.indexOf(slug) + 1) % slugs.length])

  return (
    <article>
      <ProjectGallery project={project}>
        <ProjectIntro project={project} />
      </ProjectGallery>
      <ProjectFacts project={project} />
      <Story slug={slug} />
      <NextProject project={next} />
    </article>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()

  // The key starts every project fresh, at the beginning of its own gallery.
  return slugs.includes(slug) ? <Project key={slug} slug={slug} /> : <NotFoundPage />
}
