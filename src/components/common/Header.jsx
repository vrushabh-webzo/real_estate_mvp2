import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  ['/properties', 'Properties'],
  ['/services', 'Services'],
  ['/agents', 'Agents'],
  ['/journal', 'Journal'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

export default function Header() {
  const saved = useSelector((s) => s.saved.length)
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="wrap sticky top-3 z-30 mt-3">
      <div className="flex h-[68px] items-center justify-between gap-6 rounded-full bg-mist pl-7 pr-3 shadow-[0_6px_30px_rgb(35_25_65/.14)]">
        <Link to="/" aria-label="Arcova, home"><Logo className="h-[20px]" /></Link>
        <nav aria-label="Main" className="hidden gap-7 text-[15px] lg:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `py-2 underline-offset-8 hover:underline ${isActive ? 'underline' : ''}`}>{label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/saved" className="flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-[15px] font-medium text-white transition-colors hover:bg-lamp hover:text-ink">
            <Heart size={16} aria-hidden /> Saved{saved > 0 && <span>{saved}</span>}
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-11 place-items-center lg:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" onClick={() => setOpen(false)} aria-label="Main" className="absolute inset-x-5 top-[76px] flex flex-col rounded-3xl bg-mist px-7 py-4 shadow-xl lg:hidden">
          {links.map(([to, label]) => <NavLink key={to} to={to} className="border-b border-line py-4 last:border-0 text-2xl tracking-tight">{label}</NavLink>)}
        </nav>
      )}
    </header>
  )
}
