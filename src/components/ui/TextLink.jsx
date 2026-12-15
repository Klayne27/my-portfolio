import { Link, useLocation, useResolvedPath } from 'react-router-dom'
import { newTabHint } from '../../data/site.js'

const styles = {
  default: 'underline decoration-accent-text decoration-1 underline-offset-4',
  // For heading sizes. Both of its lines are in styles/effects.css.
  large: '',
  // For links that wrap a whole tile, which show hover in their own way.
  plain: '',
  quiet: '',
}

// The line that moves, in styles/effects.css.
const lines = { default: 'link-line', quiet: 'link-line', large: 'link-line-large' }

/* Fades to another page. Links within the same page just scroll. */
function PageLink({ to, ...props }) {
  const { pathname } = useLocation()
  const isOtherPage = useResolvedPath(to).pathname !== pathname

  return <Link to={to} viewTransition={isOtherPage} {...props} />
}

/*
 * Use `to` for pages on this site and `href` for everything else. `newTab` keeps this site open behind a project's
 * own site, and says so to screen readers.
 */
export default function TextLink({ to, href, newTab = false, variant = 'default', className = '', children, ...props }) {
  const label = lines[variant] ? <span className={lines[variant]}>{children}</span> : children
  const content = newTab ? (
    <>
      {label}
      <span className="sr-only"> ({newTabHint})</span>
    </>
  ) : (
    label
  )
  const tab = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const classes = `rounded-frame ${styles[variant]} ${className}`

  return to ? (
    <PageLink to={to} className={classes} {...props}>
      {content}
    </PageLink>
  ) : (
    <a href={href} className={classes} {...tab} {...props}>
      {content}
    </a>
  )
}
