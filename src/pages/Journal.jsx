import ArticleRow from '../components/journal/ArticleRow'
import PageHead from '../components/common/PageHead'
import { articles } from '../data/articles'

export default function Journal() {
  return (
    <>
      <PageHead title="Journal">Plain advice on buying, selling and moving, written by our agents.</PageHead>
      <section className="wrap pb-28" aria-label="Articles">{articles.map((a) => <ArticleRow key={a.id} article={a} />)}</section>
    </>
  )
}
