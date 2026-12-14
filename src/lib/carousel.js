// The ring of projects turns in windows tall enough for it, with motion allowed. Everywhere else it is a list.
// The same conditions are in styles/carousel.css.
export const TURNING = '(height >= 34rem) and (prefers-reduced-motion: no-preference)'

// Each screen is cut into strips, and each strip is turned a little, so the screen bends around the ring.
// Together they cover 48 of the 60 degrees every project gets. carousel.css works out their width from STRIP_ANGLE.
export const STRIPS = 12
export const STRIP_ANGLE = 4
