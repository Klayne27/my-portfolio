import TextLink from '../ui/TextLink.jsx'

/*
 * "W." in the header. The full name rises out of the line beside it when `isOpen` is set.
 * It is decoration: the link is always read out with the full name.
 */
export default function HomeLink({ isOpen, ...props }) {
  return (
    <TextLink to="/" variant="plain" aria-label="W. Wayne Austria" className="flex h-11 items-center font-semibold" {...props}>
      <span className="text-[1.375rem] leading-none tracking-tight">W.</span>
      <span
        className={`grid overflow-hidden transition-[grid-template-columns] duration-change ${
          isOpen ? 'grid-cols-[1fr]' : 'grid-cols-[0fr]'
        }`}
      >
        <span className="min-w-0 overflow-hidden">
          <span
            className={`block pl-2.5 whitespace-nowrap transition-transform duration-scene motion-reduce:transition-none ${
              isOpen ? '' : 'translate-y-full'
            }`}
          >
            Wayne Austria
          </span>
        </span>
      </span>
    </TextLink>
  )
}
