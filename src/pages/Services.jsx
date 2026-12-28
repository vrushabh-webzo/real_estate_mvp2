import Button from '../components/common/Button'
import CallToAction from '../components/common/CallToAction'
import Mortgage from '../components/property/Mortgage'
import PageHead from '../components/common/PageHead'
import Photo from '../components/common/Photo'
import ServiceDoors from '../components/services/ServiceDoors'

const blocks = [
  ['sell', 'Selling your home', '1600210492486-724fe5c67fb0', 'We start with recent sales on your street and agree on a price range. Then we prepare the rooms, take the photos, host the viewings and bring you every offer with our honest view of it.', 'Ask for a valuation'],
  ['management', 'Property management', '1545324418-cc1a3fa10c00', 'If you own a place and live elsewhere, we find the tenant, collect the rent and send someone when the boiler stops. You get one statement a month.', 'Ask about management'],
  ['renovation', 'Renovation and building', '1487958449943-2429e8be8625', 'Bring us the house before you buy it. We can walk through with a builder, estimate the work and tell you whether the plan makes sense at that price.', 'Plan a renovation'],
]

export default function Services() {
  return (
    <>
      <PageHead title="Buy, sell, rent and what comes after">Choose the part you need. The same agent can stay with you for all of it.</PageHead>
      <ServiceDoors />
      <div className="wrap py-[clamp(70px,9vw,130px)]">
        {blocks.map(([id, title, photo, text, cta]) => (
          <section key={id} id={id} className="grid scroll-mt-24 items-center gap-10 border-t border-line py-12 md:grid-cols-2">
            <Photo id={photo} ratio={1.45} sizes="(min-width:768px) 45vw, 92vw" className="leaf" />
            <div className="md:pl-8"><h2 className="h-lg">{title}</h2><p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-slate">{text}</p><Button to="/contact" className="mt-8">{cta}</Button></div>
          </section>
        ))}
      </div>
      <section id="mortgage" className="bg-night py-24 text-white"><div className="wrap"><h2 className="h-xl mb-12">Work out a monthly payment</h2><Mortgage /></div></section>
      <CallToAction />
    </>
  )
}
