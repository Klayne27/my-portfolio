import { lazy, Suspense, useEffect, useState } from 'react'

// Only an extra, so if it cannot load the page carries on without it.
const Tooltip = lazy(() =>
  import('react-tooltip').then(
    (module) => ({ default: module.Tooltip }),
    () => ({ default: () => null }),
  ),
)

const FIRST_SIGNS = ['pointermove', 'keydown']

/*
 * One tooltip for the whole page. Elements ask for it with data-tooltip-id="tip" and
 * data-tooltip-content. It loads once the visitor does something, to keep the first load small.
 */
export default function Tooltips() {
  const [isNeeded, setIsNeeded] = useState(false)

  useEffect(() => {
    const load = () => setIsNeeded(true)
    FIRST_SIGNS.forEach((type) => window.addEventListener(type, load, { once: true, passive: true }))
    return () => FIRST_SIGNS.forEach((type) => window.removeEventListener(type, load))
  }, [])

  if (!isNeeded) return null

  return (
    <Suspense fallback={null}>
      <Tooltip
        id="tip"
        noArrow
        offset={8}
        opacity={1}
        delayShow={240}
        positionStrategy="fixed"
        globalCloseEvents={{ escape: true, scroll: true }}
        disableStyleInjection
        style={{
          '--rt-transition-show-delay': 'var(--duration-feedback)',
          '--rt-transition-closing-delay': 'var(--duration-feedback)',
        }}
        className="z-20 w-max rounded-control bg-tooltip px-2.5 py-1 text-small text-on-tooltip"
      />
    </Suspense>
  )
}
