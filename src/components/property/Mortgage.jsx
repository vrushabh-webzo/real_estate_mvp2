import { useId, useState } from 'react'
import { formatCurrency } from '../../data/properties'

export default function Mortgage({ price = 900000 }) {
  const id = useId()
  const [v, setV] = useState({ price, down: 20, rate: 6.5, years: 30 })
  const loan = v.price * (1 - v.down / 100)
  const r = v.rate / 1200
  const n = v.years * 12
  const pay = r ? (loan * r) / (1 - (1 + r) ** -n) : loan / n
  const row = (k, label, min, max, step, show) => (
    <div key={k}>
      <div className="flex justify-between"><label htmlFor={id + k}>{label}</label><output htmlFor={id + k}>{show}</output></div>
      <input id={id + k} type="range" min={min} max={max} step={step} value={v[k]} onChange={(e) => setV({ ...v, [k]: +e.target.value })} className="mt-1 h-8 w-full accent-lamp" />
    </div>
  )
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="grid gap-5 text-lg">
        {row('price', 'Home price', 200000, 100000000, 100000, formatCurrency(v.price))}
        {row('down', 'Down payment', 0, 80, 1, `${v.down}%`)}
        {row('rate', 'Interest rate', 0, 12, 0.1, `${v.rate.toFixed(1)}%`)}
        {row('years', 'Loan length', 10, 30, 5, `${v.years} years`)}
      </div>
      <div className="self-end md:pl-10">
        <p className="text-lg">Estimated monthly payment</p>
        <p className="mt-2 text-[clamp(3rem,6vw,5.4rem)] leading-none tracking-[-0.05em]">{formatCurrency(pay)}</p>
        <p className="mt-5 max-w-[42ch] opacity-75">Loan principal and interest on {formatCurrency(loan)}. Property tax, insurance and building fees are extra. The rate is an example, not an offer.</p>
      </div>
    </div>
  )
}
