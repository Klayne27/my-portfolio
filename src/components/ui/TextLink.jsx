import { Link, useLocation, useResolvedPath } from 'react-router-dom'

const styles = {
  default:
    'underline decoration-accent-text decoration-1 underline-offset-4 hover:decoration-2',
  // The line grows with the text, for links in heading sizes.
  large:
    'underline decoration-accent-text decoration-[0.05em] underline-offset-[0.14em] hover:decoration-[0.09em]',
  // For links that wrap a whole tile, which show hover in their own way.
  plain: '',
  quiet: 'decoration-accent-text decoration-2 underline-offset-4 hover:underline',
}

/* Fades to another page. Links within the same page just scroll. */
function PageLink({ to, ...props }) {
  const { pathname } = useLocation()
  const isOtherPage = useResolvedPath(to).pathname !== pathname

  return <Link to={to} viewTransition={isOtherPage} {...props} />
}

/* Use `to` for pages on this site and `href` for everything else. */
export default function TextLink({ to, href, variant = 'default', className = '', ...props }) {
  const classes = `rounded-frame ${styles[variant]} ${className}`

  return to ? (
    <PageLink to={to} className={classes} {...props} />
  ) : (
    <a href={href} className={classes} {...props} />
  )
}
