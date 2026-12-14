const root = document.documentElement
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

let timer
let start

const stop = () => {
  clearTimeout(timer)
  window.removeEventListener('scrollend', onScrollEnd)
  root.style.scrollBehavior = ''
}

// The end of an earlier scroll can be reported after the press. It only counts once the page has moved.
function onScrollEnd() {
  if (window.scrollY !== start) stop()
}

/*
 * Makes the next jump within the page a smooth one. Called when a link is pressed, and the router scrolls right after.
 * Only for that one jump, so going back, reloading and opening a new page still land at once.
 */
export function glideOnce(event) {
  // These open another tab or window.
  if (prefersReducedMotion.matches || event.ctrlKey || event.metaKey || event.shiftKey) return
  stop()
  start = window.scrollY
  root.style.scrollBehavior = 'smooth'
  window.addEventListener('scrollend', onScrollEnd)
  // In case nothing has to scroll, or the browser does not know `scrollend`.
  timer = setTimeout(stop, 2000)
}
