import Link from 'next/link'
import type { Article } from '@/lib/data/articles'
import type { Author } from '@/lib/data/authors'
import type { Category } from '@/lib/data/categories'
import { formatDate } from '@/lib/utils/helpers'
import Badge from '@/components/ui/Badge'

interface ArticleCardProps {
  article: Article
  author: Author
  category: Category
  variant?: 'default' | 'compact' | 'featured'
}

export default function ArticleCard({
  article,
  author,
  category,
  variant = 'default',
}: ArticleCardProps) {
  if (variant === 'compact') {
    return (
      <article className="border-b border-[rgb(var(--border-subtle))] py-5 last:border-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge>{category.name}</Badge>
              <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))]">
                {article.referenceId}
              </span>
            </div>
            <Link href={`/articles/${article.slug}`} className="group">
              <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] leading-snug group-hover:text-[rgb(var(--text-secondary))] transition-colors">
                {article.title}
              </h3>
            </Link>
            <div className="mt-2 flex items-center gap-2">
              <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                {author.name}
              </span>
              <span className="text-[rgb(var(--border))]">·</span>
              <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                {formatDate(article.publishedAt)}
              </span>
              <span className="text-[rgb(var(--border))]">·</span>
              <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                {article.readingTime} min
              </span>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="flex flex-col border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-6 hover:border-[rgb(var(--border))] transition-colors duration-200">
      <div className="flex items-center gap-3 mb-4">
        <Badge variant={article.featured ? 'gold' : 'default'}>{category.name}</Badge>
        <span className="font-mono text-[9px] tracking-widest text-[rgb(var(--text-tertiary))] uppercase">
          {article.referenceId}
        </span>
      </div>

      <Link href={`/articles/${article.slug}`} className="group flex-1">
        <h3 className="font-serif text-xl font-semibold text-[rgb(var(--text-primary))] leading-snug mb-2 group-hover:text-[rgb(var(--text-secondary))] transition-colors">
          {article.title}
        </h3>
        <p className="font-serif italic text-sm text-[rgb(var(--text-secondary))] mb-3">
          {article.subtitle}
        </p>
        <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
      </Link>

      <div className="mt-5 pt-4 border-t border-[rgb(var(--border-subtle))] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-[rgb(var(--surface-3))] flex items-center justify-center">
            <span className="font-mono text-[8px] text-[rgb(var(--gold))]">
              {author.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </span>
          </div>
          <span className="font-sans text-xs text-[rgb(var(--text-secondary))]">
            {author.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
            {formatDate(article.publishedAt)}
          </span>
          <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
            · {article.readingTime} min
          </span>
        </div>
      </div>
    </article>
  )
}
