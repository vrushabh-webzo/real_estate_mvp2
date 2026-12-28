import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Photo from '../common/Photo'
import { money } from '../../data/properties'
import { toggleSaved } from '../../store/savedSlice'

export function SaveButton({ home, className = '', withLabel = false }) {
  const dispatch = useDispatch()
  const on = useSelector((s) => s.saved.includes(home.id))
  return (
    <button type="button" aria-pressed={withLabel ? undefined : on} aria-label={withLabel ? undefined : `Save ${home.title}`} onClick={() => dispatch(toggleSaved(home.id))} className={`inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-white text-ink transition-colors hover:bg-lamp ${className}`}>
      <Heart size={18} fill={on ? 'currentColor' : 'none'} aria-hidden />
      {withLabel && (on ? 'Saved' : 'Save home')}
    </button>
  )
}

export default function PropertyCard({ home, photoClass = '', sizes = '(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw' }) {
  return (
    <article className="group relative">
      <div className="leaf overflow-hidden">
        <Photo id={home.photos[0]} ratio={4 / 3} sizes={sizes} className={`transition-transform duration-700 group-hover:scale-[1.03] ${photoClass}`} />
      </div>
      <SaveButton home={home} className="absolute right-3 top-3 z-10" />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl"><Link to={`/properties/${home.id}`} className="after:absolute after:inset-0">{home.title}</Link></h3>
        <p className="shrink-0 text-lg tracking-tight">{money(home)}</p>
      </div>
      <p className="mt-1 text-slate">{home.address}, {home.area}</p>
      <p className="mt-1 text-slate">{home.beds} bed, {home.baths} bath, {home.sqft.toLocaleString('en-US')} sq ft</p>
    </article>
  )
}
