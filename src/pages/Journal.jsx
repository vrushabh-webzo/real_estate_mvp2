import { useEffect, useRef } from 'react'
import ArticleRow from '../components/journal/ArticleRow'
import PageHead from '../components/common/PageHead'
import { articles } from '../data/articles'

export default function Journal() {
  const entries = useRef(null)

  useEffect(() => {
    const list = entries.current
    if (!list || !('IntersectionObserver' in window)) return

    const rows = list.querySelectorAll('.journal-entry')
    const observer = new IntersectionObserver((items) => {
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add('is-visible')
          observer.unobserve(item.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })

    list.classList.add('journal-reveal-ready')
    rows.forEach((row) => observer.observe(row))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHead title="Journal">Plain advice on buying, selling and moving, written by our agents.</PageHead>
      <section ref={entries} className="wrap pb-28" aria-label="Articles">
        {articles.map((a, index) => (
          <div key={a.id} className="journal-entry" style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}>
            <ArticleRow article={a} enhancedHover />
          </div>
        ))}
      </section>
    </>
  )
}
