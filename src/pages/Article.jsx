import { useParams } from 'react-router-dom'
import ArticleRow, { niceDate } from '../components/journal/ArticleRow'
import Photo from '../components/common/Photo'
import { articles } from '../data/articles'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function Article() {
  const { id } = useParams()
  const a = articles.find((x) => x.id === id)
  useTitle(a ? a.title : 'Not found')
  if (!a) return <NotFound what="article" to="/journal" back="Read the journal" />
  return (
    <>
      <article>
        <div className="wrap pb-12 pt-16"><h1 className="h-xl max-w-[20ch]">{a.title}</h1><time dateTime={a.date} className="mt-5 block text-slate">{niceDate(a.date)}</time></div>
        <div className="wrap"><Photo id={a.photo} ratio={2.1} eager sizes="92vw" className="leaf" /></div>
        <div className="mx-auto max-w-[68ch] px-5 py-20 text-xl leading-relaxed"><p className="mb-8 text-2xl leading-snug tracking-tight">{a.intro}</p>{a.body.map((t) => <p key={t} className="mb-6">{t}</p>)}</div>
      </article>
      <section className="wrap pb-28"><h2 className="h-lg mb-8">Read next</h2>{articles.filter((x) => x !== a).map((x) => <ArticleRow key={x.id} article={x} />)}</section>
    </>
  )
}
