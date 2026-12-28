import { useEffect } from 'react'

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const ramp = (v, a, b) => clamp((v - a) / (b - a))
export const smooth = (t) => t * t * (3 - 2 * t)

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Calls draw(progress, element) while the element is near the screen.
 * measure(rect, viewportHeight) turns its position into progress.
 * `ease` > 0 lets progress glide toward the scroll position.
 */
export function useScrub(ref, draw, measure, ease = 0) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    let now = null
    let visible = false

    const frame = () => {
      raf = 0
      const target = clamp(measure(el.getBoundingClientRect(), window.innerHeight))
      const step = ease && !calm() ? ease : 1
      now = now === null ? target : now + (target - now) * step
      if (Math.abs(target - now) < 0.0004) now = target
      draw(now, el)
      if (now !== target) queue()
    }
    const queue = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        queue()
      },
      { rootMargin: '30% 0px' },
    )
    io.observe(el)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
    // draw and measure are module-level or stable per component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
