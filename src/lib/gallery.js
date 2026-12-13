// The gallery moves sideways on large windows with motion allowed. Everywhere else it is a normal stack.
// The same conditions are in styles/gallery.css and in the `sideways` variant in styles/index.css.
const LARGE = '(width >= 64rem) and (height >= 40rem)'
export const SIDEWAYS = `${LARGE} and (prefers-reduced-motion: no-preference)`

// How wide each screenshot is shown. The build also uses this to ask for the first one early.
export const screenSizes = (view) => {
  if (view.device === 'phone') return `${SIDEWAYS} 42vh, (width >= 48rem) 40vw, 60vw`
  return `${SIDEWAYS} min(140vh, 80vw), (width >= 48rem) 90vw, ${view.focus ? '135vw' : '90vw'}`
}
