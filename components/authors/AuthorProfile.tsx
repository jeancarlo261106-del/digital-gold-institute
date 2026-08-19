import type { Author } from '@/lib/data/authors'
import { getInitials } from '@/lib/utils/helpers'

interface AuthorProfileProps {
  author: Author
}

export default function AuthorProfile({ author }: AuthorProfileProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 items-start">
      {/* Avatar */}
      <div className="w-20 h-20 rounded-full bg-[rgb(var(--surface-3))] border border-[rgb(var(--border))] flex items-center justify-center flex-shrink-0">
        <span className="font-mono text-xl font-medium text-[rgb(var(--gold))]">
          {getInitials(author.name)}
        </span>
      </div>

      <div className="flex-1">
        <h1 className="font-serif text-3xl font-semibold text-[rgb(var(--text-primary))] mb-1">
          {author.name}
        </h1>
        <p className="font-sans text-sm text-[rgb(var(--gold))] mb-4">{author.role}</p>

        <div className="flex flex-wrap gap-2">
          {author.researchAreas.map((area) => (
            <span
              key={area}
              className="font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] border border-[rgb(var(--border-subtle))] px-2.5 py-1"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
