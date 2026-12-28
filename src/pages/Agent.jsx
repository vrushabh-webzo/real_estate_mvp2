import { useParams } from 'react-router-dom'
import DemoForm from '../components/common/DemoForm'
import Photo from '../components/common/Photo'
import PropertyCard from '../components/property/PropertyCard'
import { agentById } from '../data/people'
import { properties } from '../data/properties'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function Agent() {
  const a = agentById(useParams().id)
  useTitle(a ? a.name : 'Not found')
  if (!a) return <NotFound what="agent" to="/agents" back="See all agents" />
  return (
    <>
      <section className="wrap grid gap-12 pb-24 pt-10 md:grid-cols-2">
        <Photo id={a.photo} alt={a.name} ratio={0.9} eager sizes="(min-width:768px) 45vw, 92vw" className="arch" />
        <div>
          <h1 className="h-xl">{a.name}</h1>
          <p className="mt-3 text-lg text-slate">{a.role}</p>
          <p className="mt-8 max-w-[48ch] text-xl leading-relaxed">{a.bio}</p>
          <dl className="mt-8 grid gap-3 text-lg [&_div]:grid [&_div]:grid-cols-[7rem_1fr] [&_dt]:text-slate">
            <div><dt>Phone</dt><dd><a className="inline-block py-1 hover:underline" href={`tel:+1${a.phone.replace(/\D/g, '')}`}>{a.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a className="inline-block py-1 hover:underline" href={`mailto:${a.email}`}>{a.email}</a></dd></div>
            <div><dt>Speaks</dt><dd>{a.languages}</dd></div>
          </dl>
          <h2 className="mb-6 mt-14 text-2xl">Send {a.name.split(' ')[0]} a message</h2>
          <DemoForm key={a.id} submit="Send message" fields={[['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['message', 'What are you looking for?', 'textarea']]} />
        </div>
      </section>
      <section className="wrap pb-28">
        <h2 className="h-xl mb-10">Homes with {a.name.split(' ')[0]}</h2>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{properties.filter((p) => p.agent === a.id).map((h) => <PropertyCard key={h.id} home={h} />)}</div>
      </section>
    </>
  )
}
