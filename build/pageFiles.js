import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { pages, projectPages, siteUrl } from '../src/data/pages.js'
import { getProject } from '../src/data/projects.js'
// import { heroSizes } from '../src/lib/heroSizes.js'
import { screenSizes } from '../src/lib/gallery.js'

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const { notFound, home } = pages
const publicPages = [home, ...Object.values(projectPages)]

// The picture each page opens with, and how wide it is shown. The home page opens without one.
const firstPictures = new Map([
  // For the earlier hero: [home, { slug: 'klayne', sizes: heroSizes.desktop }],
  ...Object.entries(projectPages).map(([slug, page]) => [page, { slug, sizes: screenSizes(getProject(slug).views[0]) }]),
])

/* Asks for the first picture right away. Otherwise the browser only finds it once React has drawn the page. */
function preloadPicture(page) {
  const { slug, sizes } = firstPictures.get(page)
  const [view] = getProject(slug).views
  const widths = view.device === 'phone' ? [390, 780] : [800, 1600]
  const srcset = widths.map((width) => `/projects/${slug}/${view.id}-${width}.avif ${width}w`).join(', ')

  return `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesrcset="${srcset}" imagesizes="${escape(sizes)}" />`
}

const meta = (kind, name, content) => `<meta ${kind}="${name}" content="${escape(content)}" />`

function headFor(page, address) {
  const { path, title, description, image } = page
  // Apps that show link previews only accept full addresses.
  const withAddress = address
    ? [
        `<link rel="canonical" href="${address}${path}" />`,
        meta('property', 'og:url', address + path),
        meta('property', 'og:image', address + image.src),
        meta('property', 'og:image:width', '1200'),
        meta('property', 'og:image:height', '630'),
        meta('property', 'og:image:alt', image.alt),
      ]
    : []

  return [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('name', 'twitter:card', 'summary_large_image'),
    ...withAddress,
    ...(firstPictures.has(page) ? [preloadPicture(page)] : []),
  ].join('\n    ')
}

/*
 * Link previews do not run JavaScript, so every page needs its own HTML file with its own words.
 * All files start the same app. Unknown addresses get 404.html, which most static hosts look for.
 */
export function pageFiles() {
  let outDir

  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    async closeBundle() {
      const fromHost = process.env.NETLIFY ? process.env.URL : null
      const address = (siteUrl ?? fromHost)?.replace(/\/+$/, '')
      if (!address) {
        console.warn('\nNo live address yet, so link previews have no image and there is no sitemap. Set siteUrl in src/data/pages.js.')
      }

      const template = await readFile(join(outDir, 'index.html'), 'utf8')
      const [title] = template.match(/<!-- The build[^>]*-->\s*<title>.*<\/title>/)
      const write = async (file, text) => {
        await mkdir(dirname(join(outDir, file)), { recursive: true })
        await writeFile(join(outDir, file), text)
      }
      const writePage = (file, head) => write(file, template.replace(title, () => head))

      for (const page of publicPages) {
        await writePage(page === home ? 'index.html' : `${page.path.slice(1)}.html`, headFor(page, address))
      }
      await writePage('404.html', `<title>${escape(notFound.title)}</title>\n    ${meta('name', 'robots', 'noindex')}`)

      await write('robots.txt', `User-agent: *\nAllow: /\n${address ? `\nSitemap: ${address}/sitemap.xml\n` : ''}`)
      if (address) {
        const urls = publicPages.map(({ path }) => `  <url><loc>${address}${path}</loc></url>`).join('\n')
        await write(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        )
      }
    },
  }
}
