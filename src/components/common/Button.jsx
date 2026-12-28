import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const looks = {
  dark: 'bg-ink text-white hover:bg-lamp hover:text-ink',
  light: 'bg-lamp text-ink hover:bg-white',
  line: 'border border-current hover:bg-white hover:text-ink',
  outline: 'border border-line text-ink hover:border-ink',
}

export default function Button({ to, look = 'dark', arrow = true, className = '', children, ...rest }) {
  const cls = `group inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 text-[15px] font-medium transition-colors ${looks[look]} ${className}`
  const body = (
    <>
      {children}
      {arrow && <ArrowRight size={16} strokeWidth={1.8} aria-hidden className="transition-transform group-hover:translate-x-1" />}
    </>
  )
  return to ? <Link to={to} className={cls} {...rest}>{body}</Link> : <button type="button" className={cls} {...rest}>{body}</button>
}
