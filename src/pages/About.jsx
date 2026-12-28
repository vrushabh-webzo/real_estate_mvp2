import Button from '../components/common/Button'
import CallToAction from '../components/common/CallToAction'
import FadeWords from '../components/common/FadeWords'
import Photo from '../components/common/Photo'
import PageHead from '../components/common/PageHead'

const beliefs = [
  ['We say no', 'If a house is wrong for you, you’ll hear it from us before you hear it from an inspector.'],
  ['One person, all the way', 'The agent you meet first is the one who hands you the keys.'],
  ['Clear numbers', 'You see every cost and fee in writing before you decide anything.'],
]

export default function About() {
  return (
    <>
      <PageHead title="A brokerage that starts by listening">Arcova is a New York real estate company for people whose lives are about to change.</PageHead>
      <div className="wrap"><Photo id="1534430480872-3498386e7856" alt="Manhattan skyline at dusk" ratio={2.1} eager sizes="92vw" className="leaf max-md:aspect-[1.2]!" /></div>
      <section className="wrap py-[clamp(80px,11vw,150px)]"><FadeWords as="h2" className="h-xl max-w-[26ch]">People rarely move for the square footage. They move for a job, a baby, a parent, a quieter street. We ask about that first.</FadeWords></section>
      <section className="wrap grid gap-12 pb-[clamp(80px,11vw,150px)] md:grid-cols-2">
        <Photo id="1522071820081-009f0129c71c" alt="People working together at a wooden table" ratio={0.95} sizes="(min-width:768px) 45vw, 92vw" className="arch" />
        <div>
          <h2 className="h-lg mb-6">How we work</h2>
          <dl>{beliefs.map(([t, d]) => <div key={t} className="border-t border-line py-6"><dt className="text-xl tracking-tight">{t}</dt><dd className="mt-2 max-w-[44ch] text-lg text-slate">{d}</dd></div>)}</dl>
          <Button to="/agents" className="mt-4">Meet the agents</Button>
        </div>
      </section>
      <CallToAction />
    </>
  )
}
