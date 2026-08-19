'use client'

import { useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import SearchBar from '@/components/shared/SearchBar'
import Container from '@/components/ui/Container'
import Badge from '@/components/ui/Badge'
import Divider from '@/components/ui/Divider'
import { articles } from '@/lib/data/articles'
import { researchPapers } from '@/lib/data/research'
import { authors } from '@/lib/data/authors'
import { reports } from '@/lib/data/reports'
import { categories } from '@/lib/data/categories'
import { Suspense } from 'react'

function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const q = query.toLowerCase()

  const results = useMemo(() => {
    if (!q) return { articles: [], research: [], authors: [], reports: [] }

    return {
      articles: articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.subtitle.toLowerCase().includes(q)
      ),
      research: researchPapers.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.abstract.toLowerCase().includes(q)
      ),
      authors: authors.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.shortBio.toLowerCase().includes(q) ||
          a.researchAreas.some((ra) => ra.toLowerCase().includes(q))
      ),
      reports: reports.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
      ),
    }
  }, [q])

  const totalResults =
    results.articles.length +
    results.research.length +
    results.authors.length +
    results.reports.length

  return (
    <>
      {query && (
        <div className="mb-8">
          <p className="font-sans text-sm text-[rgb(var(--text-tertiary))]">
            {totalResults === 0
              ? `No results for "${query}"`
              : `${totalResults} result${totalResults === 1 ? '' : 's'} for "${query}"`}
          </p>
        </div>
      )}

      {!query && (
        <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mb-8">
          Enter a search term to find articles, research papers, authors, and reports.
        </p>
      )}

      {/* Articles */}
      {results.articles.length > 0 && (
        <section className="mb-12">
          <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
            Articles ({results.articles.length})
          </h2>
          <div className="space-y-4">
            {results.articles.map((article) => {
              const author = authors.find((a) => a.id === article.authorId)
              const category = categories.find((c) => c.id === article.categoryId)
              return (
                <div key={article.id} className="border-b border-[rgb(var(--border-subtle))] pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    {category && <Badge>{category.name}</Badge>}
                    <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))]">
                      {article.referenceId}
                    </span>
                  </div>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors"
                  >
                    {article.title}
                  </Link>
                  <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="font-sans text-xs text-[rgb(var(--text-tertiary))] mt-2">
                    {author?.name} · {article.readingTime} min read
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* Research */}
      {results.research.length > 0 && (
        <>
          <Divider className="mb-12" />
          <section className="mb-12">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
              Research Papers ({results.research.length})
            </h2>
            <div className="space-y-4">
              {results.research.map((paper) => {
                const paperAuthors = authors.filter((a) => paper.authorIds.includes(a.id))
                return (
                  <div key={paper.id} className="border-b border-[rgb(var(--border-subtle))] pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={paper.status === 'published' ? 'gold' : 'default'}>
                        {paper.status === 'published' ? 'Published' : 'Working Paper'}
                      </Badge>
                      <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))]">
                        {paper.referenceId}
                      </span>
                    </div>
                    <Link
                      href={`/research/${paper.slug}`}
                      className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors"
                    >
                      {paper.title}
                    </Link>
                    <div className="font-sans text-xs text-[rgb(var(--text-tertiary))] mt-2">
                      {paperAuthors.map((a) => a.name).join(', ')} · {paper.pages} pages
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </>
      )}

      {/* Authors */}
      {results.authors.length > 0 && (
        <>
          <Divider className="mb-12" />
          <section className="mb-12">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
              Authors ({results.authors.length})
            </h2>
            <div className="space-y-4">
              {results.authors.map((author) => (
                <div key={author.id} className="border-b border-[rgb(var(--border-subtle))] pb-4">
                  <Link
                    href={`/authors/${author.slug}`}
                    className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors"
                  >
                    {author.name}
                  </Link>
                  <p className="font-sans text-xs text-[rgb(var(--gold))] mt-0.5">{author.role}</p>
                  <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1">
                    {author.shortBio}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Reports */}
      {results.reports.length > 0 && (
        <>
          <Divider className="mb-12" />
          <section>
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
              Reports ({results.reports.length})
            </h2>
            <div className="space-y-4">
              {results.reports.map((report) => (
                <div key={report.id} className="border-b border-[rgb(var(--border-subtle))] pb-4">
                  <Link
                    href={`/reports/${report.slug}`}
                    className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors"
                  >
                    {report.title}
                  </Link>
                  <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1 line-clamp-2">
                    {report.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  )
}

export default function SearchPage() {
  return (
    <>
      <header className="py-16 border-b border-[rgb(var(--border-subtle))]">
        <Container>
          <p className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-5">
            Search
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[rgb(var(--text-primary))] mb-8">
            Search the Institute
          </h1>
          <div className="max-w-2xl">
            <SearchBar placeholder="Search articles, research papers, authors, reports…" />
          </div>
        </Container>
      </header>

      <div className="py-12">
        <Container variant="default">
          <Suspense fallback={
            <p className="font-sans text-sm text-[rgb(var(--text-tertiary))]">Loading…</p>
          }>
            <SearchResults />
          </Suspense>
        </Container>
      </div>
    </>
  )
}
