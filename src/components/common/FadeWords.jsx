import { useRef } from 'react'
import { clamp, useScrub } from '../../lib/useScrub'

const draw = (p, el) => {
  const words = el.querySelectorAll('[data-w]')
  words.forEach((w, i) => {
    w.style.opacity = 0.25 + 0.75 * clamp(p * (words.length + 5) - i, 0, 5) / 5
  })
}
const measure = (r, vh) => (vh * 0.95 - r.top) / (vh * 0.42 + r.height)

/** Text that inks in word by word as it scrolls up the screen. */
export default function FadeWords({ as: Tag = 'p', children, className = '' }) {
  const ref = useRef(null)
  useScrub(ref, draw, measure)
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{children}</span>
      {children.split(' ').map((w, i) => (
        <span key={i} aria-hidden data-w style={{ opacity: 0.2 }}>{w}{' '}</span>
      ))}
    </Tag>
  )
}
