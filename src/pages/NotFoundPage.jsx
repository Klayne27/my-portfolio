import TextLink from '../components/ui/TextLink.jsx'
import { pages } from '../data/pages.js'
import { usePageMeta } from '../hooks/usePageMeta.js'

export default function NotFoundPage() {
  usePageMeta(pages.notFound)

  return (
    <div className="page-container grid gap-6 py-section">
      <h1 tabIndex={-1} className="max-w-[12em] text-hero outline-none">
        There’s <span className="highlight">nothing</span> at this address.
      </h1>
      <p className="measure text-text-secondary">
        The link might be old, or there’s a typo in it. Everything I’ve made is on the home page.
      </p>
      <p>
        <TextLink to="/">Go to the home page</TextLink>
      </p>
    </div>
  )
}
