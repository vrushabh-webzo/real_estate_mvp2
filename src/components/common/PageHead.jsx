import { useTitle } from '../../lib/useTitle'

export default function PageHead({ title, children }) {
  useTitle(title)
  return (
    <div className="wrap grid gap-6 pb-14 pt-[clamp(48px,8vw,110px)] md:grid-cols-[1.3fr_1fr]">
      <h1 className="h-xl">{title}</h1>
      {children && <p className="max-w-[46ch] self-end text-lg leading-relaxed text-slate">{children}</p>}
    </div>
  )
}
