import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

const ring = 'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-lamp'

/** Radio buttons drawn as something nicer. options: [value, label]; children draws each one. */
function Choices({ legend, hideLegend, options, value, onChange, className, children }) {
  const name = useId()
  return (
    <fieldset className="min-w-0 max-sm:w-full">
      <legend className={hideLegend ? 'sr-only' : 'mb-3 text-white/75'}>{legend}</legend>
      <div className={className}>
        {options.map(([v, label]) => (
          <label key={v} className="relative cursor-pointer">
            <input type="radio" name={name} value={v} checked={v === value} onChange={() => onChange(v)} className="peer sr-only" />
            {children(v, label, v === value)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function DealSwitch({ value, onChange }) {
  return (
    <Choices legend="Buy or rent" hideLegend options={[['buy', 'Buy'], ['rent', 'Rent']]} value={value} onChange={onChange} className="relative grid h-14 w-full grid-cols-2 rounded-full bg-white/10 p-1.5 sm:w-52">
      {(v, label, on) => (
        <>
          {v === 'buy' && <span aria-hidden className={`absolute inset-0 rounded-full bg-lamp transition-transform duration-300 ease-out ${value === 'rent' ? 'translate-x-full' : ''}`} />}
          <span className={`relative z-10 grid h-full place-items-center rounded-full text-lg font-medium transition-colors ${on ? 'text-ink' : 'text-white'} ${ring}`}>{label}</span>
        </>
      )}
    </Choices>
  )
}

export function Pills({ legend, options, value, onChange }) {
  return (
    <Choices legend={legend} options={options} value={value} onChange={onChange} className="flex flex-wrap gap-2">
      {(v, label, on) => <span className={`grid min-h-11 place-items-center rounded-full px-5 transition-colors xl:min-h-14 ${on ? 'bg-lamp font-medium text-ink' : 'bg-white/10 hover:bg-white/20'} ${ring}`}>{label}</span>}
    </Choices>
  )
}

/** Bedrooms as round buttons. They shrink a little to fit narrow phones. */
export function BedButtons({ value, onChange }) {
  return (
    <Choices legend="Bedrooms" options={[[0, 'Any'], [1, '1+'], [2, '2+'], [3, '3+'], [4, '4+'], [5, '5+']]} value={value} onChange={onChange} className="flex gap-1.5 sm:gap-2 [&>label]:min-w-0 [&>label]:max-w-14 [&>label]:flex-1 sm:[&>label]:w-14 sm:[&>label]:flex-none">
      {(v, label, on) => <span className={`grid aspect-square w-full place-items-center rounded-full transition-[background-color,box-shadow] duration-300 ${on ? 'bg-lamp font-medium text-ink shadow-[0_0_22px_rgb(255_184_74/.45)]' : 'bg-white/10 hover:bg-white/20'} ${ring}`}>{label}</span>}
    </Choices>
  )
}

export function Dropdown({ label, value, onChange, children, dark = true, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className={dark ? 'mb-3 block text-white/75' : 'sr-only'}>{label}</span>
      <span className="relative block">
        <select value={value} onChange={onChange} className={`w-full appearance-none rounded-full pl-5 pr-11 transition-colors [&>option]:bg-white [&>option]:text-ink ${dark ? 'h-14 bg-white/10 text-white outline-lamp hover:bg-white/20' : 'h-12 border border-line bg-white text-ink hover:border-ink'}`}>{children}</select>
        <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
      </span>
    </label>
  )
}
