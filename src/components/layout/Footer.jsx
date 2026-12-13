import { links } from '../../data/links.js'
import TextLink from '../ui/TextLink.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="page-container flex items-center justify-between gap-4 py-4 text-small text-text-secondary">
        <p>Wayne Austria, {new Date().getFullYear()}</p>
        <TextLink href={links.github.url} className="py-3.5">
          {links.github.label}
        </TextLink>
      </div>
    </footer>
  )
}
