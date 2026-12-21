import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { blogArticles } from '../data/blog'

function BlogPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Të gjitha')
  const categories = ['Të gjitha', ...new Set(blogArticles.map((article) => article.category))]
  const filteredArticles = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('sq-AL')
    return blogArticles.filter((article) => {
      const matchesCategory = category === 'Të gjitha' || article.category === category
      const matchesQuery = !term || [article.title, article.excerpt, article.category, ...article.paragraphs].join(' ').toLocaleLowerCase('sq-AL').includes(term)
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-slate-900">
      <header className="border-b border-white/10 bg-[#14284b] text-white">
        <div className="mx-auto max-w-6xl px-6 py-5"><a href="/" className="text-sm font-semibold tracking-wide text-white/80 hover:text-white">← Fincor Kontabilitet</a></div>
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pb-24 md:pt-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-amber-400">FINCOR · NJOHURI PËR BIZNESIN</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Ide të qarta për financat e biznesit tuaj.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">Udhëzime dhe këshilla për kontabilitetin, fiskalizimin, tatimet dhe administrimin e përditshëm të biznesit.</p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-10 md:py-14" aria-label="Artikujt e blogut">
        <div className="mb-8 flex flex-col gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div><p className="text-sm text-slate-500">Këshilla të përzgjedhura</p><h2 className="mt-1 text-2xl font-bold">Artikujt e fundit</h2></div>
          <label className="block w-full md:max-w-sm"><span className="sr-only">Kërko artikuj</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Kërko në artikuj…" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200" /></label>
        </div>
        <div className="mb-8 flex flex-wrap gap-2" aria-label="Filtro sipas kategorisë">
          {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? 'rounded-full bg-[#14284b] px-4 py-2 text-sm font-medium text-white' : 'rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-500'}>{item}</button>)}
        </div>
        {filteredArticles.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => <article key={article.slug} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">{article.category}</span><span className="text-xs text-slate-500">{article.readTime}</span></div>
            <h3 className="mt-5 text-xl font-bold leading-snug">{article.title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{article.excerpt}</p>
            <div className="mt-6 border-t border-slate-100 pt-4"><time dateTime={article.publishedAt} className="text-xs text-slate-500">{new Intl.DateTimeFormat('sq-AL', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(article.publishedAt + 'T12:00:00'))}</time>
              <details className="group mt-4"><summary className="flex cursor-pointer list-none items-center justify-between rounded-lg bg-slate-50 px-4 py-3 text-sm font-semibold text-[#14284b] hover:bg-slate-100"><span className="group-open:hidden">Lexo artikullin</span><span className="hidden group-open:inline">Mbyll artikullin</span><span aria-hidden="true" className="text-lg">＋</span></summary><div className="mt-5 text-sm leading-7 text-slate-700">{article.paragraphs.map((paragraph, index) => <p key={index} className="mb-4">{paragraph}</p>)}</div></details>
            </div>
          </article>)}
        </div> : <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">Nuk u gjet asnjë artikull. Provoni një fjalë ose kategori tjetër.</p>}
      </section>
      <footer className="mt-8 bg-[#14284b] text-white"><div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between"><div><p className="font-semibold">Keni pyetje për biznesin tuaj?</p><p className="mt-1 text-sm text-slate-300">Ekipi FINCOR është këtu për t’ju ndihmuar.</p></div><a href="/#kontakt" className="inline-flex w-fit rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300">Kërko konsultë</a></div></footer>
    </main>
  )
}

export const Route = createFileRoute('/blog')({ component: BlogPage })
