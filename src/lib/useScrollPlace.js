import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const places = new Map()

/** New pages open at the top (or at their #section). Back and Forward return to where you were. */
export function useScrollPlace(mainRef) {
  const { key, hash, pathname } = useLocation()
  const type = useNavigationType()
  const current = useRef(key)
  const lastPath = useRef(pathname)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const note = () => places.set(current.current, window.scrollY)
    // Also note the place just before a link or the Back button changes the page
    const events = ['scroll', 'click', 'popstate']
    events.forEach((e) => window.addEventListener(e, note, { passive: true, capture: true }))
    return () => events.forEach((e) => window.removeEventListener(e, note, { capture: true }))
  }, [])

  useLayoutEffect(() => {
    current.current = key
    const target = hash && document.getElementById(hash.slice(1))
    if (type === 'POP' && places.has(key)) window.scrollTo(0, places.get(key))
    else if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    // Keyboard and screen reader users continue from the new page, not the old link
    if (lastPath.current !== pathname) mainRef.current?.focus({ preventScroll: true })
    lastPath.current = pathname
  }, [key, hash, pathname, type, mainRef])
}
