import { paletteHint } from '../../data/palettes.js'
import { useTheme } from '../../hooks/useTheme.js'

/* Goes to the next colour of the site. The words on it change every time. */
export default function PaletteButton({ className = '' }) {
  const { palette, nextPalette } = useTheme()

  return (
    <button type="button" onClick={nextPalette} className={`group grid h-11 place-items-center rounded-control ${className}`}>
      <span className="rounded-control border border-border-strong px-1.5 py-1 tablet:px-2 text-small font-semibold whitespace-nowrap transition-colors group-hover:border-accent-text group-hover:bg-accent group-hover:text-on-accent">
        {palette.label}
        <span className="sr-only">. {paletteHint}</span>
      </span>
    </button>
  )
}
