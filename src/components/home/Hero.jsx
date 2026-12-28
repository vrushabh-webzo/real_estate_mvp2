import { useEffect, useRef, useState } from 'react'
import Button from '../common/Button'
import { LOGO_PATHS, LOGO_W } from '../common/Logo'
import { img } from '../../lib/img'
import { ramp, smooth, useScrub } from '../../lib/useScrub'

const measure = (r, vh) => -r.top / (r.height - vh)
const mix = (a, b, t) => a + (b - a) * t

/*
  One pinned scene, driven by scroll:
  1. daytime: headline on the left, the building on the right
  2. the building glides to the middle while the day turns to dusk and its windows light up
  3. everything outside the logo fades, so the lit building is only seen through it
  4. an arched door rises, opens and fills the screen with the living room behind it
*/
const draw = (p, el) => {
  const $ = (n) => el.querySelector(`[data-l="${n}"]`)
  const h = window.innerHeight
  const w = el.clientWidth
  const wide = w >= 768

  const go = smooth(ramp(p, 0, 0.46))
  const x = wide ? mix(w * 0.2, 0, go) : 0
  const y = mix(wide ? 0.24 : 0.5, -0.05, go) * h
  $('tower').style.transform = $('lit').style.transform = `translate3d(calc(-50% + ${x}px), ${y}px, 0)`

  const gone = ramp(p, 0.05, 0.18)
  $('copy').style.opacity = 1 - gone
  $('copy').style.transform = `translate3d(${wide ? -gone * 60 : 0}px, 0, 0)`
  $('copy').style.visibility = gone === 1 ? 'hidden' : 'visible'

  const dusk = smooth(ramp(p, 0.1, 0.42))
  $('sky').style.opacity = $('night').style.opacity = $('cloud').style.opacity = dusk

  // Clouds rise with the building so its base always stays hidden
  $('clouds').style.transform = `translate3d(0, ${-12 * go}vh, 0)`

  const line = ramp(p, 0.24, 0.45)
  $('lines').style.strokeDashoffset = 1 - line
  $('lines').style.opacity = Math.min(1, line * 6) * (1 - ramp(p, 0.54, 0.6))
  const swap = smooth(ramp(p, 0.46, 0.57))
  $('cut').style.opacity = swap * (1 - ramp(p, 0.72, 0.8))
  $('tower').style.opacity = 1 - swap

  // The door: rises first, then widens to the edges of the screen
  const up = smooth(ramp(p, 0.64, 0.77))
  const open = smooth(ramp(p, 0.77, 0.94))
  const door = Math.min(w * 0.46, 300)
  const side = mix((w - door) / 2, 0, open)
  const top = mix(mix(h, h * 0.3, up), 0, open)
  const r = (w / 2 - side) * (1 - ramp(p, 0.86, 0.94))
  $('door').style.clipPath = `inset(${top}px ${side}px 0 ${side}px round ${r}px ${r}px 0 0)`
  $('door').style.visibility = up > 0 ? 'visible' : 'hidden'
  $('room').style.transform = `scale(${mix(1.35, 1, open)})`
  const hi = ramp(p, 0.9, 0.97)
  $('hello').style.opacity = hi
  $('hello').style.transform = `translate3d(0, ${(1 - hi) * 40}px, 0)`
}

const tower = 'absolute left-1/2 top-0 w-[max(60vw,92vh)] will-change-transform'

export default function Hero() {
  const ref = useRef(null)
  const [{ w, h }, setSize] = useState({ w: 1440, h: 800 })
  useScrub(ref, draw, measure, 0.14)

  useEffect(() => {
    const fit = () => setSize({ w: document.documentElement.clientWidth, h: window.innerHeight })
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const logoW = w < 768 ? w * 0.88 : w * 0.5
  const k = logoW / LOGO_W
  const at = `translate(${(w - logoW) / 2} ${h * 0.37}) scale(${k})`

  return (
    <section ref={ref} className="relative -mt-20 h-[560vh]" aria-label="Welcome">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#8cc4f0]">
        <img src="/assets/sky.webp" alt="" className="absolute inset-0 size-full object-cover" />
        <img data-l="sky" src="/assets/sky-night.webp" alt="" className="absolute inset-0 size-full object-cover opacity-0" />

        <div data-l="tower" className={tower}>
          <img src="/assets/building.webp" alt="" fetchPriority="high" className="w-full mask-b-from-88%" />
          <img data-l="night" src="/assets/building-night.webp" alt="" className="absolute inset-0 w-full opacity-0 mask-b-from-88%" />
        </div>

        <svg width="0" height="0" className="absolute" aria-hidden>
          <clipPath id="logo-cut" clipPathUnits="userSpaceOnUse">
            {LOGO_PATHS.map((d) => <path key={d} d={d} clipRule="evenodd" transform={at} />)}
          </clipPath>
        </svg>
        <div data-l="cut" className="absolute inset-0 opacity-0" style={{ clipPath: 'url(#logo-cut)' }}>
          <div className="absolute inset-0 bg-[#e08a4a]" />
          <div data-l="lit" className={tower}><img src="/assets/building-night.webp" alt="" className="w-full brightness-125" /></div>
          <div className="absolute inset-0 bg-[#d0743a] mix-blend-lighten" />
        </div>
        <svg className="absolute inset-0 size-full" aria-hidden>
          <g data-l="lines" transform={at} fill="none" stroke="#ffd592" strokeWidth={1.6 / k} strokeDasharray="1" style={{ opacity: 0, strokeDashoffset: 1 }}>
            {LOGO_PATHS.map((d) => <path key={d} d={d} pathLength="1" />)}
          </g>
        </svg>

        <div data-l="clouds" className="absolute inset-x-0 top-[62vh]">
          <img src="/assets/front.webp" alt="" className="h-[62vh] w-full object-cover object-top" />
          <img data-l="cloud" src="/assets/front-night.webp" alt="" className="absolute inset-0 h-[62vh] w-full object-cover object-top opacity-0" />
        </div>

        <div data-l="copy" className="wrap relative flex h-full flex-col items-start pt-[120px] md:justify-center md:pb-[12vh] md:pt-20">
          <h1 className="max-w-[10ch] text-[clamp(2.9rem,6.6vw,6.8rem)] leading-[.94] tracking-[-0.045em]">Come home to a light left on</h1>
          <p className="mt-5 max-w-[34ch] text-[clamp(1.05rem,1.3vw,1.25rem)] leading-relaxed">Buy, sell or rent in New York with one agent from first call to front door.</p>
          <Button to="/properties" className="mt-6">Find a home</Button>
        </div>

        <div data-l="door" className="invisible absolute inset-0 overflow-hidden bg-night">
          <img data-l="room" src={img('1618221195710-dd6b41faaea6', 1800)} alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-night/85 via-transparent" />
          <p data-l="hello" className="wrap absolute inset-x-0 bottom-[7vh] font-display text-[clamp(3rem,9vw,9rem)] font-semibold leading-none tracking-[-0.045em] text-white opacity-0">Come on in</p>
        </div>
      </div>
    </section>
  )
}
