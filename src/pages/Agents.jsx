import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import CallToAction from '../components/common/CallToAction'
import PageHead from '../components/common/PageHead'
import Photo from '../components/common/Photo'
import { agents } from '../data/people'

export default function Agents() {
  const agentList = useRef(null)

  useEffect(() => {
    const list = agentList.current
    if (!list || !('IntersectionObserver' in window)) return

    const cards = list.querySelectorAll('.agent-card')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -32px 0px' })

    list.classList.add('agents-reveal-ready')
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHead title="Agents who know the street">Each of our agents works in a small set of neighborhoods. Pick the one closest to where you want to live.</PageHead>
      <section ref={agentList} className="wrap grid gap-x-6 gap-y-14 pb-32 sm:grid-cols-2 lg:grid-cols-4" aria-label="Agents">
        {agents.map((a, index) => (
          <article key={a.id} className="agent-card group relative" style={{ '--reveal-delay': `${(index % 4) * 90}ms` }}>
            <div className="overflow-hidden arch bg-lilac">
              <Photo id={a.photo} ratio={0.8} sizes="(min-width:1024px) 23vw, (min-width:640px) 46vw, 92vw" className="arch bg-lilac! transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04]" />
            </div>
            <h2 className="mt-4 text-2xl"><Link to={`/agents/${a.id}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{a.name}</Link></h2>
            <p className="mt-1 text-slate">{a.role}</p>
          </article>
        ))}
      </section>
      <CallToAction />
    </>
  )
}
