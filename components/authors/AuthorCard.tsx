import Link from 'next/link'
import type { Author } from '@/lib/data/authors'
import { getInitials } from '@/lib/utils/helpers'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group flex flex-col border border-[rgb(var(--border-subtle))] bg-[rgb(var(--surface-1))] p-6 hover:border-[rgb(var(--border))] transition-colors duration-200"
    >
      {/* Avatar */}
      <div className="w-14 h-14 rounded-full bg-[rgb(var(--surface-3))] border border-[rgb(var(--border))] flex items-center justify-center mb-5">
        <span className="font-mono text-sm font-medium text-[rgb(var(--gold))]">
          {getInitials(author.name)}
        </span>
      </div>

      {/* Name & role */}
      <h3 className="font-serif text-lg font-semibold text-[rgb(var(--text-primary))] leading-snug mb-1 group-hover:text-[rgb(var(--text-secondary))] transition-colors">
        {author.name}
      </h3>
      <p className="font-sans text-xs text-[rgb(var(--gold))] mb-3">
        {author.role}
      </p>

      {/* Short bio */}
      <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] leading-relaxed flex-1">
        {author.shortBio}
      </p>

      {/* Research areas */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {author.researchAreas.slice(0, 3).map((area) => (
          <span
            key={area}
            className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] border border-[rgb(var(--border-subtle))] px-2 py-0.5"
          >
            {area}
          </span>
        ))}
      </div>

      {/* Article count */}
      <div className="mt-4 pt-4 border-t border-[rgb(var(--border-subtle))]">
        <span className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))]">
          {author.articleCount} Articles Published
        </span>
      </div>
    </Link>
  )
}
