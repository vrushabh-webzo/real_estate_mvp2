import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { guide } from '../../data/areas'
import { money, properties } from '../../data/properties'
import { img } from '../../lib/img'
import { resetFilters, setFilters } from '../../store/filtersSlice'

const deals = (area) =>
  ['buy', 'rent']
    .map((deal) => ({ deal, homes: properties.filter((p) => p.area === area && p.deal === deal).sort((a, b) => a.price - b.price) }))
    .filter((d) => d.homes.length)

export default function Neighborhoods() {
  const [on, setOn] = useState(0)
  const dispatch = useDispatch()
  const show = (deal, query) => { dispatch(resetFilters()); dispatch(setFilters({ deal, query })) }

  return (
    <section id="neighborhoods" className="bg-lilac">
      <div className="wrap grid gap-x-16 pt-[clamp(70px,8vw,120px)] md:grid-cols-[1.25fr_1fr]">
        <div className="pb-[clamp(70px,8vw,120px)]">
          <h2 className="h-xl max-w-[12ch]">Pick the place before the house</h2>
          <ul className="mt-10">
            {guide.map((a, i) => {
              const open = i === on
              return (
                <li key={a.name} className="border-t border-ink/20">
                  <h3>
                    <button type="button" aria-expanded={open} aria-controls={`area-${i}`} onClick={() => setOn(i)} className={`w-full py-3 text-left text-[clamp(1.6rem,2.7vw,2.5rem)] transition-[color,padding] duration-300 hover:pl-3 hover:text-ink ${open ? 'text-ink' : 'text-ink/60'}`}>{a.name}</button>
                  </h3>
                  <div id={`area-${i}`} hidden={!open} className="pb-8">
                    <img src={img(a.photo, 800, 600)} alt="" loading="lazy" className="leaf mb-6 aspect-[1.4] w-full object-cover md:hidden" />
                    <p className="max-w-[46ch] text-lg leading-relaxed">{a.text}</p>
                    <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 [&_dt]:text-sm [&_dt]:text-slate">
                      <div><dt>To Midtown</dt><dd>{a.travel}</dd></div>
                      <div><dt>Close by</dt><dd>{a.near}</dd></div>
                    </dl>
                    <div className="mt-5 flex flex-wrap gap-x-8">
                      {deals(a.name).map(({ deal, homes }) => (
                        <Link key={deal} to="/properties" onClick={() => show(deal, a.name)} className="group inline-flex min-h-11 items-center gap-2 font-medium underline underline-offset-4">
                          {homes.length} {homes.length === 1 ? 'home' : 'homes'} {deal === 'buy' ? 'for sale' : 'for rent'}, from {money(homes[0])}
                          <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="relative hidden md:block">
          <div className="arch sticky top-[110px] h-[min(78vh,760px)] overflow-hidden bg-night">
            {guide.map((a, i) => <img key={a.name} src={img(a.photo, 900, 1200)} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${i === on ? 'opacity-100' : 'opacity-0'}`} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
