import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import GlowMark from './GlowMark'

export default function Footer() {
  const [done, setDone] = useState(false)
  const col = 'flex flex-col gap-1 [&_a]:py-1 [&_a:hover]:underline [&_a]:underline-offset-4'
  return (
    <footer className="overflow-hidden bg-night text-white">
      <div className="wrap relative z-10 grid gap-12 pt-20 md:grid-cols-[1.6fr_.6fr_.6fr] md:gap-16">
        <div>
          <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="max-w-xl">
            <label htmlFor="news" className="text-lg font-medium">New homes and market notes, once a month</label>
            <div className="mt-4 flex border-b border-white/50 focus-within:border-white">
              <input id="news" type="email" required autoComplete="email" placeholder="Email address" className="min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-white/60" />
              <button aria-label="Subscribe" className="grid size-12 place-items-center"><ArrowRight size={20} /></button>
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm text-white/75">{done && 'Demo form: it works, but no email service is connected yet.'}</p>
          </form>
          <dl className="mt-8 grid gap-6 text-[15px] sm:grid-cols-3 [&_dt]:mb-1 [&_dt]:text-white/65">
            <div><dt>Office</dt><dd>100 Example Street,<br />New York, NY</dd></div>
            <div><dt>Email</dt><dd><a href="mailto:hello@example.com" className="hover:underline">hello@example.com</a></dd></div>
            <div><dt>Phone</dt><dd><a href="tel:+12125550100" className="hover:underline">(212) 555-0100</a></dd></div>
          </dl>
        </div>
        <nav aria-label="Footer" className={`${col} text-lg`}>
          <Link to="/properties">Properties</Link><Link to="/services">Services</Link><Link to="/agents">Agents</Link><Link to="/#neighborhoods">Neighborhoods</Link><Link to="/#open-houses">Open houses</Link>
        </nav>
        <nav aria-label="More" className={`${col} text-lg`}>
          <Link to="/about">About</Link><Link to="/journal">Journal</Link><Link to="/contact">Contact</Link><Link to="/saved">Saved homes</Link><Link to="/#home-value">Home value</Link><Link to="/join">Join us</Link>
        </nav>
      </div>
      <GlowMark />
      <div className="wrap relative pb-8">
        <p className="text-sm text-white/65">© {new Date().getFullYear()} Arcova Real Estate. Equal housing opportunity.</p>
      </div>
    </footer>
  )
}
