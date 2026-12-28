import { Link } from 'react-router-dom'
import Photo from '../common/Photo'

export const niceDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function ArticleRow({ article: a, enhancedHover = false }) {
  return (
    <article className="group relative grid gap-6 border-t border-line py-7 md:grid-cols-2">
      <div className="flex flex-col max-md:order-2">
        <time dateTime={a.date} className="text-slate">{niceDate(a.date)}</time>
        <h3 className="h-lg mt-4 max-w-[20ch] md:mt-auto"><Link to={`/journal/${a.id}`} className={`after:absolute after:inset-0 ${enhancedHover ? 'journal-title-link' : 'underline-offset-8 group-hover:underline group-hover:decoration-2'}`}>{a.title}</Link></h3>
        <p className="mt-4 max-w-[46ch] text-lg text-slate">{a.intro}</p>
      </div>
      <Photo id={a.photo} ratio={1.9} sizes="(min-width:768px) 45vw, 92vw" className="leaf" />
    </article>
  )
}
