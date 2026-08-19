import Link from 'next/link'
import type { ResearchPaper } from '@/lib/data/research'
import type { Author } from '@/lib/data/authors'
import type { Category } from '@/lib/data/categories'
import { formatDate } from '@/lib/utils/helpers'
import Badge from '@/components/ui/Badge'

interface ResearchCardProps {
  paper: ResearchPaper
  authors: Author[]
  category: Category
}

export default function ResearchCard({
  paper,
  authors,
  category,
}: ResearchCardProps) {
  return (
    <article className="border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-6 hover:border-[rgb(var(--border))] transition-colors duration-200 flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <Badge variant={paper.status === 'published' ? 'gold' : 'default'}>
            {paper.status === 'published' ? 'Published' : 'Working Paper'}
          </Badge>
          <span className="font-mono text-[9px] tracking-widest text-[rgb(var(--text-tertiary))]">
            {paper.referenceId}
          </span>
        </div>
      </div>

      {/* Category */}
      <p className="font-mono text-[10px] tracking-widest uppercase text-[rgb(var(--gold))] mb-3">
        {category.name}
      </p>

      {/* Title */}
      <Link href={`/research/${paper.slug}`} className="group flex-1">
        <h3 className="font-serif text-xl font-semibold text-[rgb(var(--text-primary))] leading-snug mb-3 group-hover:text-[rgb(var(--text-secondary))] transition-colors">
          {paper.title}
        </h3>
        <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed line-clamp-3">
          {paper.abstract.slice(0, 200)}…
        </p>
      </Link>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-[rgb(var(--border-subtle))] flex items-center justify-between">
        <div>
          <div className="font-sans text-xs text-[rgb(var(--text-secondary))]">
            {authors.map((a) => a.name).join(', ')}
          </div>
          <div className="font-sans text-[10px] text-[rgb(var(--text-tertiary))] mt-0.5">
            {formatDate(paper.publishedAt)} · {paper.pages} pages
          </div>
        </div>
      </div>
    </article>
  )
}
