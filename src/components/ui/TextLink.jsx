import { Link } from 'react-router-dom'

const styles = {
  default:
    'underline decoration-accent-text decoration-1 underline-offset-4 hover:decoration-2',
  quiet: 'decoration-accent-text decoration-2 underline-offset-4 hover:underline',
}

/* Use `to` for pages on this site and `href` for everything else. */
export default function TextLink({ to, href, variant = 'default', className = '', ...props }) {
  const classes = `rounded-frame ${styles[variant]} ${className}`

  return to ? (
    <Link to={to} className={classes} {...props} />
  ) : (
    <a href={href} className={classes} {...props} />
  )
}
