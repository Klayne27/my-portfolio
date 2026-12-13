import { useEffect } from 'react'

/* Keeps the browser tab title right when moving between pages. `page` comes from data/pages.js. */
export function usePageMeta(page) {
  useEffect(() => {
    document.title = page.title
  }, [page])
}
