import Button from './Button'

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-night text-center text-white">
      <img src="/assets/sky-night.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="wrap relative pt-[clamp(80px,10vw,150px)]">
        <h2 className="h-xl">Which window is yours?</h2>
        <p className="mx-auto mt-5 max-w-[40ch] text-lg">Tell us where you want to be, and we’ll help you get the keys.</p>
        <Button to="/contact" look="light" className="mt-8">Talk to an agent</Button>
        <div className="mx-auto mt-14 aspect-[1.9] w-full max-w-[760px] overflow-hidden"><img src="/assets/building-night.webp" alt="" loading="lazy" className="w-full" /></div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-night" />
    </section>
  )
}
