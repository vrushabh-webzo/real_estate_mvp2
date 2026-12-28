import { useEffect } from 'react'

/** Names the browser tab after the page. */
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Arcova` : 'Arcova Real Estate'
  }, [title])
}
