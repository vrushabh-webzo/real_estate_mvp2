import { useState } from 'react'

/** fields: [name, label, type, autoComplete, required] — `textarea` is allowed as a type. Children go above the button. */
export default function DemoForm({ fields, submit, children }) {
  const [sent, setSent] = useState(false)
  const box = 'mt-2 w-full border-b border-slate bg-transparent py-3 text-lg text-ink'
  const today = new Date().toLocaleDateString('en-CA') // yyyy-mm-dd in local time
  // Connect a form service or API here.
  const onSubmit = (e) => { e.preventDefault(); setSent(true) }

  if (sent) {
    return (
      <div role="status" className="border-t border-ink pt-6">
        <h3 className="text-2xl">The form works</h3>
        <p className="mt-3 max-w-[44ch] text-slate">This is a demo, so nothing was sent. Connect a form service to receive messages here.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-5 min-h-11 underline underline-offset-4">Fill it in again</button>
      </div>
    )
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-7">
      {fields.map(([name, label, type = 'text', auto, required = true]) => (
        <label key={name} className="block text-slate">
          {label}{!required && ' (optional)'}
          {type === 'textarea'
            ? <textarea name={name} rows={4} required={required} className={box} />
            : <input name={name} type={type} autoComplete={auto} min={type === 'date' ? today : undefined} required={required} className={box} />}
        </label>
      ))}
      {children}
      <button className="min-h-12 justify-self-start rounded-full bg-ink px-7 font-medium text-white transition-colors hover:bg-lamp hover:text-ink">{submit}</button>
    </form>
  )
}
