import { Link } from 'react-router-dom'
import CallToAction from '../components/common/CallToAction'
import PageHead from '../components/common/PageHead'
import Photo from '../components/common/Photo'
import { agents } from '../data/people'

export default function Agents() {
  return (
    <>
      <PageHead title="Agents who know the street">Each of our agents works in a small set of neighborhoods. Pick the one closest to where you want to live.</PageHead>
      <section className="wrap grid gap-x-6 gap-y-14 pb-32 sm:grid-cols-2 lg:grid-cols-4" aria-label="Agents">
        {agents.map((a) => (
          <article key={a.id} className="group relative">
            <Photo id={a.photo} ratio={0.8} sizes="(min-width:1024px) 23vw, (min-width:640px) 46vw, 92vw" className="arch bg-lilac!" />
            <h2 className="mt-4 text-2xl"><Link to={`/agents/${a.id}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{a.name}</Link></h2>
            <p className="mt-1 text-slate">{a.role}</p>
          </article>
        ))}
      </section>
      <CallToAction />
    </>
  )
}
