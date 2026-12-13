import { useCallback, useSyncExternalStore } from 'react'

/* For layouts that differ too much for CSS alone. Prefer Tailwind breakpoints where they are enough. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}
