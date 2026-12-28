import { useSelector } from 'react-redux'
import Button from '../components/common/Button'
import PageHead from '../components/common/PageHead'
import PropertyCard from '../components/property/PropertyCard'
import { byId } from '../data/properties'

export default function Saved() {
  const homes = useSelector((s) => s.saved).map(byId).filter(Boolean)
  return (
    <>
      <PageHead title="Saved homes">{homes.length ? 'These are kept in this browser, so they’ll be here when you come back.' : 'Tap the heart on any home and it will appear here.'}</PageHead>
      <section className="wrap min-h-[30vh] pb-32" aria-label="Saved homes">
        {homes.length ? <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{homes.map((h) => <PropertyCard key={h.id} home={h} />)}</div> : <Button to="/properties">Browse homes</Button>}
      </section>
    </>
  )
}
