import { useState } from 'react'
import { types } from '../../data/properties'

const empty = { address: '', type: '', beds: '', size: '', email: '' }

// One window per answer; the door opens when the form is sent.
function House({ lit, sent }) {
  const glass = [[92, 212], [308, 212], [92, 330], [308, 330]]
  const pane = (on) => ({ fill: on ? '#ffb84a' : '#35275c', filter: on ? 'drop-shadow(0 0 14px rgb(255 184 74 / .7))' : 'none', transition: 'fill .6s, filter .6s' })
  return (
    <svg viewBox="0 0 400 480" className="w-full" aria-hidden>
      <path d="M296 60h34v70h-34z" fill="#4c3a7d" />
      <path d="M200 40 372 170v310H28V170Z" fill="#5d4893" />
      <path d="M200 22 392 168l-14 18L200 50 22 186 8 168Z" fill="#8a72c4" />
      <path d="M174 152v-26a26 26 0 0 1 52 0v26Z" style={pane(lit[0])} />
      {glass.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 34} ${y + 76}v-46a34 34 0 0 1 68 0v46Z`} style={pane(lit[i + 1])} />
          <path d={`M${x} ${y - 4}v80M${x - 34} ${y + 34}h68`} stroke="#5d4893" strokeWidth="5" />
        </g>
      ))}
      <path d="M146 480V384a54 54 0 0 1 108 0v96Z" fill="#8a72c4" />
      <path d="M158 480V384a42 42 0 0 1 84 0v96Z" style={pane(sent)} />
      {!sent && <circle cx="228" cy="428" r="4" fill="#8a72c4" />}
    </svg>
  )
}

export default function HomeValue() {
  const [f, setF] = useState(empty)
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const lab = 'block text-slate'
  const box = 'mt-1 h-12 w-full border-b border-slate bg-transparent text-lg text-ink'
  // Connect a form service or API here.
  const submit = (e) => { e.preventDefault(); setSent(true) }

  return (
    <section id="home-value" className="wrap grid items-start gap-x-20 gap-y-14 pt-[clamp(80px,10vw,150px)] md:grid-cols-[1.25fr_1fr]">
      <div className="md:min-h-[600px] md:pb-[clamp(80px,10vw,150px)]">
        <h2 className="h-xl">What is my home worth?</h2>
        {sent ? (
          <div role="status" className="mt-10 border-t border-ink pt-6">
            <h3 className="text-2xl">The form works</h3>
            <p className="mt-3 max-w-[46ch] text-lg text-slate">This is a demo, so nothing was sent and there is no estimate yet. Connect a form service and an agent can reply with a price.</p>
            <button type="button" onClick={() => { setSent(false); setF(empty) }} className="mt-5 min-h-11 underline underline-offset-4">Try another address</button>
          </div>
        ) : (
          <>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-slate">Answer five short questions. An agent who works in your area compares recent sales and writes back with a price range.</p>
            <form onSubmit={submit} className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-3">
              <label className={`${lab} sm:col-span-3`}>Home address<input required value={f.address} onChange={set('address')} autoComplete="street-address" className={box} /></label>
              <label className={lab}>Home type
                <select required value={f.type} onChange={set('type')} className={`${box} capitalize`}><option value="" disabled>Choose</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
              <label className={lab}>Bedrooms
                <select required value={f.beds} onChange={set('beds')} className={box}><option value="" disabled>Choose</option><option>Studio</option>{[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}<option>5 or more</option></select>
              </label>
              <label className={lab}>Size in sq ft<input required type="number" min="100" max="50000" inputMode="numeric" value={f.size} onChange={set('size')} className={box} /></label>
              <label className={`${lab} sm:col-span-3`}>Email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" className={box} /></label>
              <button className="min-h-12 justify-self-start rounded-full bg-ink px-7 font-medium text-white transition-colors hover:bg-lamp hover:text-ink sm:col-span-3">Ask for a price</button>
            </form>
          </>
        )}
      </div>
      <div className="arch mx-auto mb-20 w-full max-w-[420px] bg-night px-[14%] pt-[26%]">
        <House lit={Object.values(f).map(Boolean)} sent={sent} />
      </div>
    </section>
  )
}
