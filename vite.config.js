import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pageFiles } from './build/pageFiles.js'

/*
 * Asks for the main font right away. Otherwise the browser only finds it once the page has been drawn,
 * and then has to lay out all the text a second time.
 */
function preloadMainFont() {
  return {
    name: 'preload-main-font',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const font = Object.keys(bundle ?? {}).find((file) => /schibsted-grotesk-latin-wght.*\.woff2$/.test(file))
        if (!font) return html

        const attrs = { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${font}`, crossorigin: true }
        return [{ tag: 'link', attrs, injectTo: 'head' }]
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadMainFont(), pageFiles()],
  // The lanyard's 3D code is about 600 kB before compression. It only loads once a visitor does something.
  build: { chunkSizeWarningLimit: 650 },
})
