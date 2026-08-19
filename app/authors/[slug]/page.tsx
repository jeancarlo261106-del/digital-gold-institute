import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { authors, getAuthorBySlug } from '@/lib/data/authors'
import { getArticlesByAuthor } from '@/lib/data/articles'
import { getResearchByAuthor } from '@/lib/data/research'
import { categories } from '@/lib/data/categories'
import { formatDate } from '@/lib/utils/helpers'
import AuthorProfile from '@/components/authors/AuthorProfile'
import Badge from '@/components/ui/Badge'
import Container from '@/components/ui/Container'
import Divider from '@/components/ui/Divider'
import Link from 'next/link'

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = getAuthorBySlug(slug)
  if (!author) return {}

  return {
    title: author.name,
    description: author.shortBio,
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const author = getAuthorBySlug(slug)
  if (!author) notFound()

  const authorArticles = getArticlesByAuthor(author.id)
  const authorResearch = getResearchByAuthor(author.id)

  return (
    <div>
      {/* Header */}
      <header className="py-16 border-b border-[rgb(var(--border-subtle))]">
        <Container>
          <AuthorProfile author={author} />
        </Container>
      </header>

      {/* Content */}
      <div className="py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Bio */}
            <div className="lg:col-span-7">
              <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
                Biography
              </h2>
              <div className="space-y-4">
                {author.bio.split('\n\n').map((paragraph, i) => (
                  <p
                    key={i}
                    className="font-sans text-sm text-[rgb(var(--text-secondary))] leading-[1.85]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 lg:col-start-9 space-y-8">
              {/* Articles */}
              {authorArticles.length > 0 && (
                <div>
                  <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-4">
                    Articles
                  </h2>
                  <div className="space-y-3">
                    {authorArticles.map((article) => {
                      const category = categories.find((c) => c.id === article.categoryId)
                      return (
                        <div key={article.id} className="border-b border-[rgb(var(--border-subtle))] pb-3 last:border-0">
                          <div className="flex items-center gap-2 mb-1">
                            {category && <Badge>{category.name}</Badge>}
                          </div>
                          <Link
                            href={`/articles/${article.slug}`}
                            className="font-sans text-sm text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors leading-snug"
                          >
                            {article.title}
                          </Link>
                          <div className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] mt-1">
                            {formatDate(article.publishedAt)}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Research */}
              {authorResearch.length > 0 && (
                <div>
                  <Divider className="mb-8" />
                  <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-4">
                    Research Papers
                  </h2>
                  <div className="space-y-3">
                    {authorResearch.map((paper) => (
                      <div key={paper.id} className="border-b border-[rgb(var(--border-subtle))] pb-3 last:border-0">
                        <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] block mb-1">
                          {paper.referenceId}
                        </span>
                        <Link
                          href={`/research/${paper.slug}`}
                          className="font-sans text-sm text-[rgb(var(--text-primary))] hover:text-[rgb(var(--gold))] transition-colors leading-snug"
                        >
                          {paper.title}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
