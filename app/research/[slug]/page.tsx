import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { researchPapers, getResearchBySlug } from '@/lib/data/research'
import { authors } from '@/lib/data/authors'
import { categories } from '@/lib/data/categories'
import { formatDate, getInitials } from '@/lib/utils/helpers'
import Badge from '@/components/ui/Badge'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Divider from '@/components/ui/Divider'

interface ResearchPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return researchPapers.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: ResearchPageProps): Promise<Metadata> {
  const { slug } = await params
  const paper = getResearchBySlug(slug)
  if (!paper) return {}

  return {
    title: paper.title,
    description: paper.abstract.slice(0, 160),
  }
}

export default async function ResearchDetailPage({ params }: ResearchPageProps) {
  const { slug } = await params
  const paper = getResearchBySlug(slug)
  if (!paper) notFound()

  const paperAuthors = authors.filter((a) => paper.authorIds.includes(a.id))
  const category = categories.find((c) => c.id === paper.categoryId)

  // Citation
  const citationYear = new Date(paper.publishedAt).getFullYear()
  const authorNames = paperAuthors.map((a) => a.name).join(', ')
  const citation = `${authorNames} (${citationYear}). "${paper.title}." DigitalGold Institute Research Paper ${paper.referenceId}. Geneva: DigitalGold Institute.`

  // Related papers
  const related = researchPapers
    .filter((r) => r.id !== paper.id && r.categoryId === paper.categoryId)
    .slice(0, 2)

  return (
    <article>
      {/* Header */}
      <header className="py-16 border-b border-[rgb(var(--border-subtle))]">
        <Container variant="narrow">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-sm font-medium text-[rgb(var(--gold))]">
              {paper.referenceId}
            </span>
            {category && <Badge variant={paper.status === 'published' ? 'gold' : 'default'}>
              {paper.status === 'published' ? 'Published' : 'Working Paper'}
            </Badge>}
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[rgb(var(--text-primary))] leading-[1.1] mb-6">
            {paper.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            {category && (
              <span className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--text-secondary))]">
                {category.name}
              </span>
            )}
            <span className="text-[rgb(var(--border))]">·</span>
            <span className="font-sans text-sm text-[rgb(var(--text-tertiary))]">
              {formatDate(paper.publishedAt)}
            </span>
            <span className="text-[rgb(var(--border))]">·</span>
            <span className="font-sans text-sm text-[rgb(var(--text-tertiary))]">
              {paper.pages} pages
            </span>
          </div>

          {/* Authors */}
          <div className="flex flex-wrap gap-4 pt-5 border-t border-[rgb(var(--border-subtle))]">
            {paperAuthors.map((author) => (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded-full bg-[rgb(var(--surface-3))] border border-[rgb(var(--border))] flex items-center justify-center">
                  <span className="font-mono text-[10px] text-[rgb(var(--gold))]">
                    {getInitials(author.name)}
                  </span>
                </div>
                <div>
                  <div className="font-sans text-sm font-medium text-[rgb(var(--text-primary))] group-hover:text-[rgb(var(--gold))] transition-colors">
                    {author.name}
                  </div>
                  <div className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                    {author.role}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </header>

      {/* Body */}
      <div className="py-16">
        <Container variant="narrow">
          {/* Abstract */}
          <section className="mb-12">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-5">
              Abstract
            </h2>
            <p className="font-sans text-base text-[rgb(var(--text-secondary))] leading-[1.85]">
              {paper.abstract}
            </p>
          </section>

          <Divider className="mb-12" />

          {/* Citation */}
          <section className="mb-12">
            <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-5">
              How to Cite
            </h2>
            <div className="bg-[rgb(var(--surface-1))] border border-[rgb(var(--border-subtle))] p-5">
              <p className="font-mono text-xs text-[rgb(var(--text-secondary))] leading-relaxed">
                {citation}
              </p>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Button variant="gold" size="md" disabled>
              Download PDF (forthcoming)
            </Button>
            <Button variant="outline" size="md" disabled>
              Read Online (forthcoming)
            </Button>
          </div>

          <Divider className="mb-12" />

          {/* Related */}
          {related.length > 0 && (
            <section>
              <h2 className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-6">
                Related Research
              </h2>
              <div className="space-y-4">
                {related.map((r) => {
                  const rAuthors = authors.filter((a) => r.authorIds.includes(a.id))
                  return (
                    <Link
                      key={r.id}
                      href={`/research/${r.slug}`}
                      className="block border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-5 hover:border-[rgb(var(--border))] transition-colors"
                    >
                      <span className="font-mono text-[9px] tracking-widest text-[rgb(var(--text-tertiary))] block mb-2">
                        {r.referenceId}
                      </span>
                      <span className="font-serif text-base font-semibold text-[rgb(var(--text-primary))]">
                        {r.title}
                      </span>
                      <span className="font-sans text-xs text-[rgb(var(--text-tertiary))] block mt-1">
                        {rAuthors.map((a) => a.name).join(', ')}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
        </Container>
      </div>
    </article>
  )
}
