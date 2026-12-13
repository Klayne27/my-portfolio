import { themeTips } from '../../data/site.js'
import { useTheme } from '../../hooks/useTheme.js'

function SunIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <circle cx="8" cy="8" r="3" fill="currentColor" />
      <path
        d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.4 1.4M11.55 11.55l1.4 1.4M3.05 12.95l1.4-1.4M11.55 4.45l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <path d="M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5Z" fill="currentColor" />
    </svg>
  )
}

/* A rocker switch. The whole plate tips towards the side that is pressed in. */
export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const half = 'grid place-items-center transition-colors duration-change motion-reduce:transition-none'
  const on = 'bg-accent text-on-accent'
  const off = 'bg-surface-raised text-text-secondary'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark theme"
      data-tooltip-id="tip"
      data-tooltip-content={themeTips[theme]}
      data-tooltip-place="bottom"
      onClick={toggleTheme}
      className="group grid h-11 w-16 place-items-center rounded-control"
    >
      <span className="block h-8 w-full rounded-control border border-border-strong bg-surface p-[3px] transition-colors perspective-[110px] group-hover:border-text-primary">
        <span
          className={`grid h-full grid-cols-2 overflow-hidden rounded-frame transition-transform duration-change motion-reduce:transition-none ${
            isDark ? 'rotate-y-[24deg]' : '-rotate-y-[24deg]'
          }`}
        >
          <span className={`${half} ${isDark ? off : on}`}>
            <SunIcon />
          </span>
          <span className={`${half} ${isDark ? on : off}`}>
            <MoonIcon />
          </span>
        </span>
      </span>
    </button>
  )
}
