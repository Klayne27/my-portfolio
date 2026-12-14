import { memo } from 'react'
import { Link } from 'react-router-dom'
import { getCover, projects } from '../../data/projects.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { STRIP_ANGLE, STRIPS } from '../../lib/carousel.js'

const strips = Array.from({ length: STRIPS }, (_, index) => index)

// Where pictures go on a screen, as parts of its width. Screens are 16 wide and 10 high.
const PHONE = { width: 0.256, gap: 0.052, top: 0.036 }
const DESKTOP = { width: 0.93, left: 0.035, top: 0.0219 }

const imageSet = (path, sizes) =>
  `image-set(${sizes
    .flatMap(([size, density]) => ['avif', 'webp'].map((type) => `url("${path}-${size}.${type}") type("image/${type}") ${density}x`))
    .join(', ')})`

// Pixel densities for each file. Screens on the ring are about 260 to 300px wide on phones, so small files are enough.
const densities = {
  phone: [[390, 2], [780, 3]],
  desktop: [[800, 1], [1600, 2]],
  desktopSmall: [[800, 1]],
}

/* Desktop projects show one picture, and phone projects show three side by side. */
function getPictures(project, isSmall) {
  const { slug, views } = project
  const isPhone = views[0].device === 'phone'
  const shown = isPhone ? views.slice(0, 3) : [getCover(project)]
  const left = (index) =>
    isPhone ? 0.5 - (PHONE.width * shown.length + PHONE.gap * (shown.length - 1)) / 2 + index * (PHONE.width + PHONE.gap) : DESKTOP.left

  return shown.map(({ id }, index) => ({
    image: imageSet(`/projects/${slug}/${id}`, densities[isPhone ? 'phone' : isSmall ? 'desktopSmall' : 'desktop']),
    left: left(index),
    ...(isPhone ? { width: PHONE.width, top: PHONE.top } : { width: DESKTOP.width, top: DESKTOP.top }),
  }))
}

/* Kept apart and remembered, so turning the ring never redraws the strips. */
const Strips = memo(function Strips({ project }) {
  const isSmall = useMediaQuery('(width < 48rem)')
  const pictures = getPictures(project, isSmall)
  const each = (write) => pictures.map(write).join(', ')

  return strips.map((index) => (
    <span
      key={index}
      className="carousel-strip"
      style={{
        '--strip-turn': `${(index - (STRIPS - 1) / 2) * STRIP_ANGLE}deg`,
        backgroundImage: each(({ image }) => image),
        backgroundSize: each(({ width }) => `calc(var(--screen-width) * ${width}) auto`),
        backgroundPosition: each(
          ({ left, top }) => `calc(var(--screen-width) * ${left} - var(--strip) * ${index}) calc(var(--screen-width) * ${top})`,
        ),
      }}
    />
  ))
})

/*
 * One project on the ring. It repeats the link beside the project's name for people who use a mouse or touch,
 * so keyboards and screen readers skip it.
 */
function RingScreen({ project, angle, isFront, onClick }) {
  return (
    <Link
      to={project.links.story}
      viewTransition
      tabIndex={-1}
      draggable={false}
      onClick={onClick}
      data-front={isFront}
      data-cursor={isFront ? 'view' : undefined}
      className="carousel-screen"
      style={{
        '--angle': `${angle}deg`,
        '--project-mat': project.mat.background,
        '--project-line': project.mat.line ?? 'var(--raw-frame)',
      }}
    >
      <Strips project={project} />
    </Link>
  )
}

/* Everything on the ring. It loads separately, because the names and links beside it work without it. */
export default function RingScreens({ front, onPress }) {
  return projects.map((project, index) => (
    <RingScreen
      key={project.slug}
      project={project}
      angle={(index * 360) / projects.length}
      isFront={index === front}
      onClick={(event) => onPress(event, index)}
    />
  ))
}
