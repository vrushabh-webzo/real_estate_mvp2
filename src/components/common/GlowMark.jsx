import Logo from './Logo'

// Outlined wordmark. A light follows the cursor: it glows on the background and fills the letters near it.
export default function GlowMark() {
  const follow = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div className="mark relative" onPointerEnter={follow} onPointerMove={follow}>
      <div className="mark-light" aria-hidden />
      <div className="wrap relative py-16"><Logo className="mark-line w-full" /></div>
      <div className="mark-fill absolute inset-0" aria-hidden><div className="wrap py-16"><Logo className="w-full" /></div></div>
    </div>
  )
}
