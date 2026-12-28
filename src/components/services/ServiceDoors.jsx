import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { resetFilters, setFilters } from '../../store/filtersSlice'
import { img } from '../../lib/img'

const doors = [
  { word: 'Buy', to: '/properties', deal: 'buy', photo: '1600585154340-be6161a56a0c', text: 'See homes that match how you live. We check the building, the numbers and the paperwork before you make an offer.' },
  { word: 'Sell', to: '/services#sell', photo: '1600210492486-724fe5c67fb0', text: 'Get a price based on recent local sales, a home prepared for photos and one person handling every viewing.' },
  { word: 'Rent', to: '/properties', deal: 'rent', photo: '1502672260266-1c1ef2d93688', text: 'Find a lease you understand. We compare fees, terms and landlords, then help you put the application together.' },
]

export default function ServiceDoors() {
  const dispatch = useDispatch()
  // Start from a clean search so an old area or price never hides homes
  const open = (deal) => { if (deal) { dispatch(resetFilters()); dispatch(setFilters({ deal })) } }
  return (
    <div className="wrap flex flex-col gap-5 md:h-[clamp(480px,78vh,760px)] md:flex-row">
      {doors.map((d) => (
        <Link key={d.word} to={d.to} onClick={() => open(d.deal)} className="door arch relative flex min-h-[460px] items-end overflow-hidden text-white md:min-h-0">
          <img src={img(d.photo, 1000, 1200)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <span className="absolute inset-0 bg-linear-to-t from-night from-10% to-transparent to-70%" />
          <div className="relative p-6 lg:p-9">
            <h3 className="text-[clamp(3.6rem,6.5vw,6.4rem)] leading-none">{d.word}</h3>
            <span className="mt-4 block max-w-[34ch] leading-relaxed md:min-h-[11.4em] lg:min-h-[6.6em]">{d.text}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
