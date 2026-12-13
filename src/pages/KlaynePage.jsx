import TextLink from '../components/ui/TextLink.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

// Placeholder. Phase F adds the story.
export default function KlaynePage() {
  usePageMeta({ title: 'Klayne' })

  return (
    <div className="page-container py-section">
      <h1 tabIndex={-1} className="text-hero outline-none">Klayne</h1>
      <p className="mt-4 text-text-muted">This page is not built yet.</p>
      <p className="mt-8">
        <TextLink to="/#work">Back to my work</TextLink>
      </p>
    </div>
  )
}
