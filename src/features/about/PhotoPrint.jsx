import { about } from '../../data/site.js'

const file = (width, type) => `/about/wayne-${width}.${type}`
const sources = (type) => [360, 627].map((width) => `${file(width, type)} ${width}w`).join(', ')
const SIZES = '(width >= 48rem) 300px, 72vw'

/* The photo as a card that lies still. For reduced motion, and for browsers that cannot draw the lanyard. */
export default function PhotoPrint() {
  return (
    <div className="w-[min(19rem,72vw)] rounded-frame border border-border-strong bg-surface-raised p-2.5 tablet:w-full tablet:max-w-76">
      <picture>
        <source type="image/avif" srcSet={sources('avif')} sizes={SIZES} />
        <img
          src={file(360, 'webp')}
          srcSet={sources('webp')}
          sizes={SIZES}
          width={627}
          height={898}
          alt={about.photoAlt}
          loading="lazy"
          className="block h-auto w-full"
        />
      </picture>
      <p className="mt-2 text-small font-semibold">{about.photoName}</p>
    </div>
  )
}
