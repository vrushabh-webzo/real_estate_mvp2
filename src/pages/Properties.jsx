import { useDispatch, useSelector } from 'react-redux'
import { Search } from 'lucide-react'
import { BedButtons, DealSwitch, Dropdown, Pills } from '../components/property/FilterControls'
import PageHead from '../components/common/PageHead'
import PropertyCard from '../components/property/PropertyCard'
import { areas, formatCurrency, types } from '../data/properties'
import { resetFilters, selectResults, setFilters } from '../store/filtersSlice'

const caps = {
  buy: [10000000, 20000000, 30000000, 50000000, 100000000],
  rent: [25000, 50000, 100000, 200000, 500000],
}
const typeOptions = [['any', 'Any type'], ...types.map((t) => [t, t[0].toUpperCase() + t.slice(1)])]

export default function Properties() {
  const f = useSelector((s) => s.filters)
  const homes = useSelector(selectResults)
  const dispatch = useDispatch()
  const set = (k) => (v) => dispatch(setFilters({ [k]: v }))
  const filtered = f.query || f.type !== 'any' || f.beds || f.maxPrice

  return (
    <>
      <PageHead title={f.deal === 'buy' ? 'Homes for sale' : 'Homes for rent'}>Save the ones you like with the heart, then compare them on your saved page.</PageHead>
      <section className="wrap pb-32" aria-label="Homes">
        <div className="leaf rounded-3xl bg-night p-6 text-white sm:p-9 xl:px-12 xl:py-10">
          <div className="flex flex-col gap-4 sm:flex-row">
            <DealSwitch value={f.deal} onChange={set('deal')} />
            <label className="relative flex-1">
              <span className="sr-only">Area, street or name</span>
              <Search size={20} aria-hidden className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate" />
              <input type="search" list="areas" value={f.query} onChange={(e) => set('query')(e.target.value)} placeholder="Area, street or name" className="h-14 w-full rounded-full bg-white pl-13 pr-5 text-lg text-ink outline-lamp placeholder:text-slate" />
              <datalist id="areas">{areas.map((a) => <option key={a} value={a} />)}</datalist>
            </label>
          </div>
          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-7">
            <Pills legend="Home type" options={typeOptions} value={f.type} onChange={set('type')} />
            <BedButtons value={f.beds} onChange={set('beds')} />
            <Dropdown label="Highest price" value={f.maxPrice} onChange={(e) => set('maxPrice')(+e.target.value)} className="min-w-48 flex-1 sm:max-xl:max-w-xs">
              <option value="0">No limit</option>
              {caps[f.deal].map((n) => <option key={n} value={n}>{formatCurrency(n)}</option>)}
            </Dropdown>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <div className="flex items-center gap-5">
            <p role="status" className="font-display text-2xl font-semibold tracking-tight">{homes.length} {homes.length === 1 ? 'home' : 'homes'}</p>
            {!!filtered && homes.length > 0 && <button type="button" onClick={() => dispatch(resetFilters())} className="min-h-11 underline underline-offset-4">Clear filters</button>}
          </div>
          <Dropdown dark={false} label="Sort by" value={f.sort} onChange={(e) => set('sort')(e.target.value)}>
            <option value="newest">Newest first</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="size">Largest first</option>
          </Dropdown>
        </div>

        {homes.length ? (
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{homes.map((h) => <PropertyCard key={h.id} home={h} />)}</div>
        ) : (
          <div className="py-12">
            <h2 className="h-lg">No homes match these filters</h2>
            <p className="mt-3 text-slate">Try fewer bedrooms, a higher price or a wider area.</p>
            <button type="button" onClick={() => dispatch(resetFilters())} className="mt-6 min-h-11 rounded-full bg-ink px-6 font-medium text-white hover:bg-lamp hover:text-ink">Clear filters</button>
          </div>
        )}
      </section>
    </>
  )
}
