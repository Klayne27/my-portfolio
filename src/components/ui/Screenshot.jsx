const formats = {
  desktop: { widths: [800, 1600], width: 1600, height: 1000 },
  phone: { widths: [390, 780], width: 780, height: 1688 },
}

/* `view` comes from projects.js. `sizes` tells the browser how wide the image is shown. */
export default function Screenshot({ slug, view, sizes, className = '', ...props }) {
  const { widths, width, height } = formats[view.device ?? 'desktop']
  const file = (size, type) => `/projects/${slug}/${view.id}-${size}.${type}`
  const sources = (type) => widths.map((size) => `${file(size, type)} ${size}w`).join(', ')

  return (
    <picture>
      <source type="image/avif" srcSet={sources('avif')} sizes={sizes} />
      <img
        src={file(widths[0], 'webp')}
        srcSet={sources('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={view.alt}
        // Only matters where the layout crops the image.
        style={{ objectPosition: view.focus }}
        className={`block h-auto w-full rounded-frame border border-frame ${className}`}
        {...props}
      />
    </picture>
  )
}
