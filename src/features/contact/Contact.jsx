import { lazy, Suspense } from 'react'
import CopyButton from '../../components/ui/CopyButton.jsx'
import TextLink from '../../components/ui/TextLink.jsx'
import { email, links } from '../../data/links.js'
import { contact } from '../../data/site.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'

// Loaded separately. Its box has a fixed size, so nothing moves when it arrives.
const SiteCode = lazy(() => import('./SiteCode.jsx').catch(() => ({ default: () => null })))

export default function Contact() {
  const isWide = useMediaQuery('(width >= 48rem)')

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="outline-none">
      <div className="page-container">
        <div className="border-t border-border py-section">
          <h2 id="contact-title" className="text-heading">
            {contact.title}
          </h2>
          {/* On phones the size follows the width of the window, so the address stays on one line. */}
          <p className="mt-6 text-title max-tablet:text-[min(1.5rem,calc((100vw-2*var(--page-gutter))/15.6))] tablet:text-hero">
            <TextLink href={`mailto:${email}`} variant="large" className="inline-block py-1 wrap-anywhere">
              {email}
            </TextLink>
          </p>
          <div className="mt-6 flex flex-wrap items-start justify-between gap-x-8 gap-y-10">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
              <CopyButton
                text={email}
                label={contact.copy}
                copiedLabel={contact.copied}
                failedLabel={contact.failed}
              />
              {/* Each platform by its mark. The name is read out, and shown on hover with a mouse. */}
              <ul className="-mx-2.5 flex flex-wrap gap-x-2">
                {Object.entries(links).map(([id, { label, url }]) => (
                  <li key={id}>
                    <TextLink
                      href={url}
                      variant="plain"
                      data-cursor="open"
                      data-tooltip-id="tip"
                      data-tooltip-content={label}
                      className="grid size-11 place-items-center text-text-secondary transition-colors duration-change hover:text-text-primary"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
                        <use href={`/platforms.svg#${id}`} />
                      </svg>
                      <span className="sr-only">{label}</span>
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
            {/* Only from tablet up. A phone has no use for a code to open the site on a phone. */}
            {isWide && (
              <figure className="flex items-end gap-4 laptop:flex-row-reverse">
                <div className="size-32 shrink-0 overflow-hidden rounded-control border border-border-strong">
                  <Suspense fallback={null}>
                    <SiteCode />
                  </Suspense>
                </div>
                <figcaption className="max-w-[10em] text-small text-text-muted laptop:text-right">
                  {contact.code}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
