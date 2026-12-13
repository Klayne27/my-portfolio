// Temporary sample for reviewing the A2 tokens. Task A4 replaces it with the real pages.

const swatches = [
  ['background', 'bg-background'],
  ['surface', 'bg-surface'],
  ['surface-raised', 'bg-surface-raised'],
  ['hover', 'bg-hover'],
  ['pressed', 'bg-pressed'],
  ['border', 'bg-border'],
  ['border-strong', 'bg-border-strong'],
  ['frame', 'bg-frame'],
  ['text-primary', 'bg-text-primary'],
  ['text-secondary', 'bg-text-secondary'],
  ['text-muted', 'bg-text-muted'],
  ['accent-text', 'bg-accent-text'],
  ['accent', 'bg-accent'],
  ['accent-hover', 'bg-accent-hover'],
  ['tooltip', 'bg-tooltip'],
]

function Mark({ children }) {
  return <span className="highlight">{children}</span>
}

function Sample({ theme }) {
  return (
    <section data-theme={theme} className="bg-background py-section text-text-primary">
      <div className="page-container grid gap-18">
        <p className="text-small text-text-muted">
          {theme === 'dark' ? 'Dark theme' : 'Light theme'}, temporary sample
        </p>

        <div className="grid gap-6">
          <p className="max-w-[16em] text-hero text-balance">
            I’m Wayne. I built <Mark>a study app</Mark> for <Mark>friends who study online</Mark>.
          </p>
          <p className="text-body text-text-secondary">
            Self-taught developer. I mostly make web apps for people I know.
          </p>
        </div>

        <div className="grid gap-12 border-t border-border pt-8 laptop:grid-cols-12">
          <div className="grid content-start gap-4 laptop:col-span-5">
            <h2 className="text-heading">Everything I’ve made, by who it’s for</h2>
            <h3 className="text-title">B2B Billiards</h3>
            <p className="text-small text-text-muted">2026, a concept for a real hall in Caloocan</p>
          </div>
          <div className="grid content-start gap-6 laptop:col-span-6 laptop:col-start-7">
            <p className="measure-story font-serif text-story">
              I taught myself to code by building things I wanted to use. In June 2025 I started
              Klayne, a place to study with friends online. I worked on it every day, stopped for
              six months, then came back and saw how much I had learned.
            </p>
            <p className="measure text-body text-text-secondary">
              Since then I’ve kept making things for people around me. I like the part where
              someone actually uses it.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="rounded-control bg-accent px-4 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
              >
                Sample button
              </button>
              <button
                type="button"
                className="rounded-control border border-border-strong px-4 py-3 font-semibold transition-colors hover:bg-hover active:bg-pressed"
              >
                Quiet button
              </button>
              <span className="text-accent-text">Accent text</span>
              <span className="rounded-control bg-tooltip px-2 py-1 text-small text-on-tooltip">
                Tooltip
              </span>
            </div>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-border pt-8 tablet:grid-cols-5">
          {swatches.map(([name, color]) => (
            <li key={name} className="grid gap-2">
              <span className={`h-12 rounded-frame border border-border ${color}`} />
              <span className="text-small text-text-secondary">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <h1 className="sr-only">Wayne Austria</h1>
      <Sample theme="dark" />
      <Sample theme="light" />
    </main>
  )
}
