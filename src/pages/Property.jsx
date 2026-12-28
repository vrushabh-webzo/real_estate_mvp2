import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DemoForm from '../components/common/DemoForm'
import Mortgage from '../components/property/Mortgage'
import Photo from '../components/common/Photo'
import PropertyCard, { SaveButton } from '../components/property/PropertyCard'
import { agentById } from '../data/people'
import { byId, money, properties } from '../data/properties'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

function Gallery({ home }) {
  const [i, setI] = useState(0)
  return (
    <div className="wrap">
      <Photo id={home.photos[i]} alt={`${home.title}, photo ${i + 1} of ${home.photos.length}`} ratio={1.9} eager sizes="92vw" className="leaf max-h-[78vh]" />
      <div className="mt-3 flex gap-3">
        {home.photos.map((p, n) => (
          <button key={p} type="button" onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} aria-current={n === i} className={`w-32 transition-opacity ${n === i ? '' : 'opacity-50 hover:opacity-100'}`}>
            <Photo id={p} ratio={1.5} sizes="130px" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Property() {
  const home = byId(useParams().id)
  useTitle(home ? home.title : 'Not found')
  if (!home) return <NotFound what="home" to="/properties" back="See all homes" />
  const agent = agentById(home.agent)
  const near = properties.filter((p) => p.id !== home.id && p.deal === home.deal)
    .sort((a, b) => (b.area === home.area) - (a.area === home.area) || Math.abs(a.price - home.price) - Math.abs(b.price - home.price)).slice(0, 3)
  const facts = [['Bedrooms', home.beds], ['Bathrooms', home.baths], ['Interior', `${home.sqft.toLocaleString('en-US')} sq ft`], ['Built', home.year], ['Type', home.type]]

  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-8 pt-10">
        <div><h1 className="h-xl">{home.title}</h1><p className="mt-3 text-lg text-slate">{home.address}, {home.area}</p></div>
        <div className="flex items-center gap-5"><p className="h-lg tracking-tight">{money(home)}</p><SaveButton home={home} withLabel className="border border-line px-5 font-medium" /></div>
      </div>
      <Gallery key={home.id} home={home} />
      <section className="wrap grid gap-16 py-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="h-lg max-w-[30ch] leading-tight tracking-[-0.03em]">{home.text}</p>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-7 sm:grid-cols-5">
            {facts.map(([k, v]) => <div key={k}><dt className="text-slate">{k}</dt><dd className="mt-1 text-xl tracking-tight first-letter:uppercase">{v}</dd></div>)}
          </dl>
          <h2 className="mt-14 text-2xl">What you get</h2>
          <ul className="mt-4 grid text-lg sm:grid-cols-2 sm:gap-x-8">{home.features.map((x) => <li key={x} className="border-b border-line py-3">{x}</li>)}</ul>
        </div>
        <aside>
          <Link to={`/agents/${agent.id}`} className="mb-10 flex items-center gap-4 hover:underline">
            <span className="w-20 shrink-0"><Photo id={agent.photo} ratio={1} sizes="80px" /></span>
            <span><span className="block text-xl tracking-tight">{agent.name}</span><span className="text-slate">{agent.phone}</span></span>
          </Link>
          <h2 className="mb-6 text-2xl">Book a viewing</h2>
          <DemoForm key={home.id} submit="Request viewing" fields={[['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['date', 'Preferred day', 'date']]} />
        </aside>
      </section>
      {home.deal === 'buy' && <section className="bg-night py-20 text-white"><div className="wrap"><h2 className="h-xl mb-10">What it could cost each month</h2><Mortgage key={home.id} price={home.price} /></div></section>}
      <section className="wrap py-24">
        <h2 className="h-xl mb-10">Similar homes</h2>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{near.map((h) => <PropertyCard key={h.id} home={h} />)}</div>
      </section>
    </>
  )
}
