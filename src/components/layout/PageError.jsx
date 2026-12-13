import { pages } from '../../data/pages.js'
import { pageError } from '../../data/site.js'
import { usePageMeta } from '../../hooks/usePageMeta.js'

/* Shown when a page that loads separately does not arrive, for example when the connection drops. */
export default function PageError() {
  usePageMeta(pages.failed)

  return (
    <div className="page-container grid justify-items-start gap-6 py-section">
      <h1 tabIndex={-1} className="text-hero outline-none">
        {pageError.title}
      </h1>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="rounded-frame py-2.5 font-semibold underline decoration-accent-text decoration-1 underline-offset-4 hover:decoration-2"
      >
        {pageError.reload}
      </button>
    </div>
  )
}
