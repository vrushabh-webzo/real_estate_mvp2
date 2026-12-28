import DemoForm from '../components/common/DemoForm'
import PageHead from '../components/common/PageHead'
import Photo from '../components/common/Photo'

const offers = [['A share in the company', 'Agents earn ownership as they work here.'], ['Support that answers', 'Contracts, photography and marketing are handled by people you can call.'], ['Training on real deals', 'New agents shadow a senior colleague through full sales.']]

export default function Join() {
  return (
    <>
      <PageHead title="Build your own practice here">Keep your clients and your way of working. We bring the team behind it.</PageHead>
      <div className="wrap"><Photo id="1556761175-5973dc0f32e7" alt="A team listening to a colleague in a bright brick office" ratio={2.1} eager sizes="92vw" className="leaf" /></div>
      <section className="wrap grid gap-16 py-24 md:grid-cols-2">
        <dl>{offers.map(([t, d]) => <div key={t} className="border-t border-line py-7"><dt className="text-2xl tracking-tight">{t}</dt><dd className="mt-2 max-w-[42ch] text-lg text-slate">{d}</dd></div>)}</dl>
        <div><h2 className="h-lg mb-8">Introduce yourself</h2><DemoForm submit="Send introduction" fields={[['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['license', 'License number', 'text', 'off', false], ['message', 'Where do you work now?', 'textarea']]} /></div>
      </section>
    </>
  )
}
