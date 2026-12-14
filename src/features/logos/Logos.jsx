import { logos } from '../../data/tools.js'

export default function Logos({ className = '', ...props }) {
  return (
    <ul className={className} {...props}>
      {logos.map(({ id, name }) => (
        <li key={id} className="flex items-center gap-2.5 whitespace-nowrap">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0">
            <use href={`/logos.svg#${id}`} />
          </svg>
          {name}
        </li>
      ))}
    </ul>
  )
}
