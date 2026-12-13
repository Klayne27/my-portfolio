import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { pages, siteUrl } from '../src/data/pages.js'

const { notFound, home, klayne, b2b } = pages
const publicPages = [home, klayne, b2b]

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const meta = (kind, name, content) => `<meta ${kind}="${name}" content="${escape(content)}" />`

function headFor({ path, title, description, image }, address) {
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
