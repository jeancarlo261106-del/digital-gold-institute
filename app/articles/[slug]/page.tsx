import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { articles, getArticleBySlug, getArticlesByCategory } from '@/lib/data/articles'
import { authors } from '@/lib/data/authors'
import { categories } from '@/lib/data/categories'
import { formatDate, getInitials } from '@/lib/utils/helpers'
import ArticleContent from '@/components/articles/ArticleContent'
import ArticleCard from '@/components/articles/ArticleCard'
import Badge from '@/components/ui/Badge'
import Container from '@/components/ui/Container'
import Divider from '@/components/ui/Divider'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}

  return {
    title: article.title,
    description: article.excerpt,
  }
}

function extractHeadings(html: string): string[] {
  const matches = html.match(/<h2[^>]*>(.*?)<\/h2>/g) || []
  return matches.map((m) => m.replace(/<[^>]*>/g, ''))
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const author = authors.find((a) => a.id === article.authorId)
  const category = categories.find((c) => c.id === article.categoryId)
  const headings = extractHeadings(article.content)

  const relatedArticles = getArticlesByCategory(article.categoryId)
    .filter((a) => a.id !== article.id)
    .slice(0, 3)

  return (
    <article>
      {/* Article header */}
      <header className="py-16 border-b border-[rgb(var(--border-subtle))]">
        <Container variant="narrow">
          <div className="flex items-center gap-3 mb-6">
            {category && <Badge variant="gold">{category.name}</Badge>}
            <span className="font-mono text-[9px] tracking-widest text-[rgb(var(--text-tertiary))] uppercase">
              {article.referenceId}
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[rgb(var(--text-primary))] leading-[1.1] mb-4">
            {article.title}
          </h1>

          <p className="font-serif italic text-xl text-[rgb(var(--text-secondary))] mb-8 leading-relaxed">
            {article.subtitle}
          </p>

          {/* Author meta */}
          {author && (
            <div className="flex items-center gap-4 pt-6 border-t border-[rgb(var(--border-subtle))]">
              <Link href={`/authors/${author.slug}`}>
                <div className="w-10 h-10 rounded-full bg-[rgb(var(--surface-3))] border border-[rgb(var(--border))] flex items-center justify-center">
                  <span className="font-mono text-xs text-[rgb(var(--gold))]">
                    {getInitials(author.name)}
                  </span>
                </div>
              </Link>
              <div>
                <Link
                  href={`/authors/${author.slug}`}
                  className="font-sans text-sm font-medium text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors"
                >
                  {author.name}
                </Link>
                <div className="font-sans text-xs text-[rgb(var(--text-tertiary))] mt-0.5">
                  {formatDate(article.publishedAt)} &nbsp;·&nbsp; {article.readingTime} min read
                </div>
              </div>
            </div>
          )}
        </Container>
      </header>

      {/* Article body */}
      <div className="py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Table of contents — sidebar */}
            {headings.length > 0 && (
              <aside className="lg:col-span-3 hidden lg:block">
                <div className="sticky top-24">
                  <h2 className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] mb-4">
                    Contents
                  </h2>
                  <nav className="space-y-2">
                    {headings.map((heading, i) => (
                      <div
                        key={i}
                        className="font-sans text-xs text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--text-secondary))] transition-colors leading-relaxed cursor-default"
                      >
                        {heading}
                      </div>
                    ))}
                  </nav>
                </div>
              </aside>
            )}

            {/* Content */}
            <div className={headings.length > 0 ? 'lg:col-span-9' : 'lg:col-span-9 lg:col-start-3'}>
              <ArticleContent content={article.content} />

              {/* Share */}
              <div className="mt-12 pt-8 border-t border-[rgb(var(--border-subtle))]">
                <p className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))]">
                  Share This Article
                </p>
                <div className="mt-3 flex gap-4">
                  <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                    {article.referenceId} · DigitalGold Institute
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 border-t border-[rgb(var(--border-subtle))]">
          <Container>
            <Divider label="Related Research" className="mb-10" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => {
                const relAuthor = authors.find((a) => a.id === related.authorId)
                const relCategory = categories.find((c) => c.id === related.categoryId)
                if (!relAuthor || !relCategory) return null
                return (
                  <ArticleCard
                    key={related.id}
                    article={related}
                    author={relAuthor}
                    category={relCategory}
                    variant="compact"
                  />
                )
              })}
            </div>
          </Container>
        </section>
      )}
    </article>
  )
}
