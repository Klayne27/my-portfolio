import { useEffect } from 'react'

const SITE_NAME = 'Wayne Austria'

/* Sets the browser tab title. Call it without a title on the home page. */
export function usePageMeta({ title } = {}) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  }, [title])
}
