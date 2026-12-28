import Button from '../components/common/Button'
import { useTitle } from '../lib/useTitle'

export default function NotFound({ what = 'page', to = '/', back = 'Go to the home page' }) {
  useTitle('Not found')
  return (
    <section className="wrap grid min-h-[60vh] content-center justify-items-start">
      <h1 className="h-xl">We can’t find that {what}</h1>
      <p className="mt-4 text-lg text-slate">It may have been moved or taken down.</p>
      <Button to={to} className="mt-8">{back}</Button>
    </section>
  )
}
