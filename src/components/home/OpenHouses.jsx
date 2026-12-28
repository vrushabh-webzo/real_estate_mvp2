import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { upcoming } from '../../data/openHouses'
import { money } from '../../data/properties'
import Button from '../common/Button'
import DemoForm from '../common/DemoForm'
import Photo from '../common/Photo'

function Booking({ visit, onClose }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="booking-title" className="m-auto max-h-[92dvh] w-[min(560px,calc(100%-32px))] overflow-auto rounded-3xl bg-mist text-ink backdrop:bg-night/75">
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <h2 id="booking-title" className="h-lg">Visit {visit.home.title}</h2>
          <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center"><X /></button>
        </div>
        <p className="mb-7 mt-3 text-slate">{visit.date}, {visit.hours}<br />{visit.home.address}, {visit.home.area}</p>
        <DemoForm submit="Book a visit" fields={[['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email']]}>
          <fieldset>
            <legend className="text-slate">When will you arrive?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {visit.slots.map((s, i) => (
                <label key={s} className="cursor-pointer">
                  <input type="radio" name="slot" value={s} defaultChecked={i === 0} className="peer sr-only" />
                  <span className="grid min-h-11 place-items-center rounded-full border border-slate px-5 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-violet">{s}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </DemoForm>
      </div>
    </dialog>
  )
}

export default function OpenHouses() {
  const [visits] = useState(() => upcoming())
  const [booking, setBooking] = useState(null)
  const days = [...new Set(visits.map((v) => v.date))]

  return (
    <section id="open-houses" className="wrap py-[clamp(80px,10vw,150px)]">
      <h2 className="h-xl">Open houses this week</h2>
      <p className="mt-5 max-w-[44ch] text-lg text-slate">Come and look around. Book a time and the agent will expect you.</p>
      {days.map((day) => (
        <div key={day} className="mt-14 grid gap-x-10 gap-y-4 lg:grid-cols-[1fr_3fr]">
          <h3 className="text-2xl lg:pt-6">{day}</h3>
          <ul>
            {visits.filter((v) => v.date === day).map((v) => (
              <li key={v.home.id} className="grid grid-cols-[96px_1fr] items-center gap-x-5 gap-y-4 border-t border-line py-6 sm:grid-cols-[130px_1fr_auto] sm:gap-x-8">
                <Photo id={v.home.photos[0]} ratio={0.95} sizes="130px" className="arch" />
                <div>
                  <p className="font-display text-[clamp(1.35rem,2vw,1.8rem)] font-semibold tracking-tight">{v.hours}</p>
                  <Link to={`/properties/${v.home.id}`} className="mt-1 inline-block text-lg underline-offset-4 hover:underline">{v.home.title}, {v.home.area}</Link>
                  <p className="text-slate">{money(v.home)}</p>
                </div>
                <Button look="outline" onClick={() => setBooking(v)} aria-label={`Book a visit to ${v.home.title}`} className="max-sm:col-span-2">Book a visit</Button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {booking && <Booking visit={booking} onClose={() => setBooking(null)} />}
    </section>
  )
}
