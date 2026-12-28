import DemoForm from '../components/common/DemoForm'
import PageHead from '../components/common/PageHead'

const faq = [
  ['Does it cost anything to talk to an agent?', 'No. The first conversation is free, and any fee is agreed in writing before we start work.'],
  ['How early should I get in touch?', 'Three to six months before you want to move is comfortable. If you have less time, call us and we’ll plan around it.'],
  ['Can you help me buy and sell at the same time?', 'Yes. One agent plans both so the dates line up and you don’t have to move twice.'],
  ['Which areas do you cover?', 'New York City, Westchester, the Hudson Valley, the Catskills, the Hamptons and Montclair.'],
]

export default function Contact() {
  return (
    <>
      <PageHead title="Talk to an agent">Tell us a little about the move. The more you share, the better we can match you with the right person.</PageHead>
      <section className="wrap grid gap-16 pb-24 md:grid-cols-[1.3fr_1fr]">
        <DemoForm submit="Send message" fields={[['name', 'Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['phone', 'Phone', 'tel', 'tel', false], ['message', 'What is changing for you?', 'textarea']]} />
        <dl className="grid content-start gap-7 text-xl [&_dt]:text-base [&_dt]:text-slate">
          <div><dt>Phone</dt><dd><a href="tel:+12125550100" className="hover:underline">(212) 555-0100</a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:hello@example.com" className="hover:underline">hello@example.com</a></dd></div>
          <div><dt>Office</dt><dd>100 Example Street, New York, NY</dd></div>
          <div><dt>Open</dt><dd>Monday to Saturday, 9 am to 6 pm</dd></div>
        </dl>
      </section>
      <section className="wrap grid gap-8 pb-32 md:grid-cols-2">
        <h2 className="h-xl">Common questions</h2>
        <div>{faq.map(([q, a]) => <details key={q} className="border-t border-line py-5"><summary className="text-xl tracking-tight">{q}</summary><p className="max-w-[50ch] pt-4 text-lg text-slate">{a}</p></details>)}</div>
      </section>
    </>
  )
}
