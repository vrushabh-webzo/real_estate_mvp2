import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { areas } from '../../data/properties'
import { resetFilters, setFilters } from '../../store/filtersSlice'
import { BedButtons, DealSwitch, Dropdown } from './FilterControls'

export default function SearchBar() {
  const [deal, setDeal] = useState('buy')
  const [area, setArea] = useState('')
  const [beds, setBeds] = useState(0)
  const dispatch = useDispatch()
  const go = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    dispatch(resetFilters())
    dispatch(setFilters({ deal, query: area, beds }))
    go('/properties')
  }
  return (
    <form onSubmit={submit} className="leaf flex flex-col gap-8 rounded-3xl bg-night p-6 text-white sm:p-9 xl:flex-row xl:items-end xl:gap-8 xl:px-10">
      <DealSwitch value={deal} onChange={setDeal} />
      <Dropdown label="Where" value={area} onChange={(e) => setArea(e.target.value)} className="xl:flex-1">
        <option value="">Anywhere</option>
        {areas.map((a) => <option key={a}>{a}</option>)}
      </Dropdown>
      <BedButtons value={beds} onChange={setBeds} />
      <button className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-lamp px-8 text-lg font-medium text-ink outline-lamp transition-colors hover:bg-white"><Search size={18} aria-hidden /> Search homes</button>
    </form>
  )
}
