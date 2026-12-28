import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ArticleRow from '../components/journal/ArticleRow'
import Button from '../components/common/Button'
import CallToAction from '../components/common/CallToAction'
import FadeWords from '../components/common/FadeWords'
import Hero from '../components/home/Hero'
import HomeValue from '../components/home/HomeValue'
import Neighborhoods from '../components/home/Neighborhoods'
import OpenHouses from '../components/home/OpenHouses'
import Photo from '../components/common/Photo'
import PropertyCard from '../components/property/PropertyCard'
import SearchBar from '../components/property/SearchBar'
import ServiceDoors from '../components/services/ServiceDoors'
import { articles } from '../data/articles'
import { byId } from '../data/properties'
import { img } from '../lib/img'
import { useTitle } from '../lib/useTitle'
import { ramp, useScrub } from '../lib/useScrub'

const featured = ['terrace-house', 'parquet-flat', 'white-court', 'porch-farmhouse', 'cedar-cube'].map(byId)
const windows = [
  ['A shorter commute', '1449824913935-59a10b8d2000'],
  ['A bigger table', '1556912173-3bb406ef7e77'],
  ['Room for plants', '1502672260266-1c1ef2d93688'],
  ['Somewhere quiet', '1568605114967-8130f3a36994'],
]
const steps = [
  ['Talk', 'Tell an agent what is changing in your life. No forms first, no call center.'],
  ['Choose', 'Together you set a budget, a short list of areas and the things you will not give up.'],
  ['Move in', 'Your agent books viewings, negotiates and stays on until you have the keys.'],
]
const extras = [
  ['Mortgage guidance', 'Know the monthly number before you fall for a house.', '1486406146926-c627a92ad1ab', '/services#mortgage'],
  ['Property management', 'Tenants, rent and repairs handled while you live elsewhere.', '1545324418-cc1a3fa10c00', '/services#management'],
  ['Renovation and building', 'Walk through with a builder before you buy.', '1487958449943-2429e8be8625', '/services#renovation'],
]
const quotes = [
  ['We changed our minds twice about the neighborhood. Maya never rushed us, and the third idea was the right one.', 'Sample client, Beacon'],
  ['Daniel told us not to buy the first house we loved. A month later we found a better one.', 'Sample client, The Hamptons'],
  ['Our apartment sold in the first week, at a price we would not have dared to ask for.', 'Sample client, Brooklyn'],
]

// Each window goes from dark to lit as the row scrolls up the screen
const light = (p, el) =>
  el.querySelectorAll('img').forEach((im, i) => {
    const t = ramp(p, i * 0.2, i * 0.2 + 0.3)
    im.style.filter = `brightness(${0.22 + 0.78 * t}) saturate(${0.4 + 0.6 * t})`
  })

function Quotes() {
  const [i, setI] = useState(0)
  const step = (d) => setI((i + d + quotes.length) % quotes.length)
  const btn = 'grid size-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-lamp hover:text-ink'
  return (
    <section className="bg-lilac">
      <div className="wrap grid items-end gap-10 pt-20 md:grid-cols-[1fr_1.7fr] md:gap-16">
        <img src={img('1551836022-d5d88e9218df', 900, 1150)} alt="An agent listening to a client across a table" loading="lazy" className="arch aspect-[.78] w-full max-w-[420px] object-cover max-md:order-2" />
        <div className="md:pb-20">
          <h2 className="text-xl tracking-tight">What clients say</h2>
          <blockquote aria-live="polite" className="mt-6 font-display text-[clamp(1.8rem,3.6vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.03em] md:min-h-[5.7em]">“{quotes[i][0]}”</blockquote>
          <div className="mt-8 flex items-center justify-between gap-4">
            <p>{quotes[i][1]}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous review" className={btn}><ArrowLeft size={19} /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next review" className={btn}><ArrowRight size={19} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const row = useRef(null)
  useTitle()
  useScrub(row, light, (r, vh) => (vh * 0.8 - r.top) / (vh * 0.6))

  return (
    <>
      <Hero />

      <section className="bg-night text-white">
        <div className="wrap py-[clamp(90px,12vw,170px)]">
          <FadeWords as="h2" className="h-xl max-w-[22ch]">People move for a reason. Tell us yours, and we’ll look for the home that fits it.</FadeWords>
          <div ref={row} className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
            {windows.map(([label, id]) => (
              <figure key={id}>
                <img src={img(id, 640, 900)} alt="" loading="lazy" className="arch aspect-[.7] w-full object-cover" />
                <figcaption className="mt-4 text-lg">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-[clamp(80px,10vw,150px)]">
        <SearchBar />
        <div className="mb-10 mt-20 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-xl">On the market now</h2>
          <Button to="/properties" look="outline">See all homes</Button>
        </div>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          {featured.map((h, i) => (
            <div key={h.id} className={['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'][i]}>
              <PropertyCard home={h} photoClass={i < 2 ? 'lg:aspect-auto! lg:h-[500px]' : ''} sizes={i ? undefined : '(min-width:1024px) 56vw, 92vw'} />
            </div>
          ))}
        </div>
      </section>

      <Neighborhoods />

      <OpenHouses />

      <section className="bg-lamp">
        <div className="wrap grid gap-12 py-[clamp(70px,8vw,120px)]">
          <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="h-xl max-w-[12ch]">Three steps, one agent</h2><Button to="/contact" className="hover:bg-white">Talk to an agent</Button></div>
          <ol className="grid gap-10 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-ink pt-5">
                <h3 className="text-[clamp(2rem,3vw,2.8rem)]">{i + 1}. {t}</h3>
                <p className="mt-4 max-w-[34ch] text-lg leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-night pb-[clamp(80px,10vw,150px)] pt-[clamp(80px,10vw,150px)] text-white">
        <div className="wrap mb-12"><h2 className="h-xl">Pick a door</h2></div>
        <ServiceDoors />
        <div className="wrap mt-24 grid gap-10 md:grid-cols-[1fr_1.7fr]">
          <h2 className="h-lg max-w-[12ch]">Help after the sale, too</h2>
          <div>
            {extras.map(([t, d, id, to]) => (
              <Link key={t} to={to} className="group flex items-center gap-6 border-t border-white/20 py-6">
                <img src={img(id, 200, 260)} alt="" loading="lazy" className="arch h-24 w-[74px] shrink-0 object-cover" />
                <div className="flex-1"><h3 className="text-2xl underline-offset-4 group-hover:underline">{t}</h3><span className="mt-1 block text-white/75">{d}</span></div>
                <ArrowRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-2" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeValue />

      <Quotes />

      <section className="wrap grid items-center gap-10 py-[clamp(80px,10vw,150px)] md:grid-cols-2 md:gap-16">
        <Photo id="1543269865-cbf427effbad" alt="Four colleagues laughing around a table" ratio={1.15} sizes="(min-width:768px) 45vw, 92vw" className="leaf" />
        <div>
          <h2 className="h-xl">Build your own practice here</h2>
          <FadeWords className="mt-7 max-w-[46ch] text-lg leading-relaxed">Arcova agents keep their clients, share in the company and get real help with contracts, photography and training.</FadeWords>
          <Button to="/join" className="mt-8">Join us</Button>
        </div>
      </section>

      <section className="wrap pb-[clamp(80px,10vw,150px)]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><h2 className="h-xl">Useful reading</h2><Button to="/journal" look="outline">Read the journal</Button></div>
        {articles.map((a) => <ArticleRow key={a.id} article={a} />)}
      </section>

      <CallToAction />
    </>
  )
}
