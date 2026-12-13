import { useEffect, useState } from 'react'

const RESET_AFTER = 2000

/* Copies `text`, says so on the button for two seconds, and tells screen readers. */
export default function CopyButton({ text, label, copiedLabel, failedLabel }) {
  // Counting the presses restarts the two seconds when the button is pressed again.
  const [result, setResult] = useState({ status: 'idle', presses: 0 })
  const labels = { idle: label, copied: copiedLabel, failed: failedLabel }

  useEffect(() => {
    if (result.status === 'idle') return
    const timer = setTimeout(() => setResult((last) => ({ ...last, status: 'idle' })), RESET_AFTER)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    let status = 'copied'
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Browsers can refuse, for example on pages without HTTPS.
      status = 'failed'
    }
    setResult((last) => ({ status, presses: last.presses + 1 }))
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        data-cursor="copy"
        className="grid min-h-11 place-items-center rounded-control border border-border-strong px-4 font-semibold transition-colors hover:bg-hover active:bg-pressed"
      >
        {/* All labels share one cell, so the button keeps its width. */}
        {Object.entries(labels).map(([status, words]) => (
          <span
            key={status}
            className={`col-start-1 row-start-1 ${status === result.status ? '' : 'invisible'}`}
          >
            {words}
          </span>
        ))}
      </button>
      <span role="status" className="sr-only">
        {result.status !== 'idle' && labels[result.status]}
      </span>
    </>
  )
}
