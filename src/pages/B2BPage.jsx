import TextLink from '../components/ui/TextLink.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

// Placeholder. Phase F adds the story.
export default function B2BPage() {
  usePageMeta({ title: 'B2B Billiards' })

  return (
    <div className="page-container py-section">
      <h1 tabIndex={-1} className="text-hero outline-none">B2B Billiards</h1>
      <p className="mt-4 text-text-muted">This page is not built yet.</p>
      <p className="mt-8">
        <TextLink to="/#work">Back to my work</TextLink>
      </p>
    </div>
  )
}
