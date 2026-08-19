'use client'

import { cn } from '@/lib/utils/helpers'
import { categories } from '@/lib/data/categories'

interface ResearchFiltersProps {
  activeCategory: string
  activeStatus: string
  onCategoryChange: (slug: string) => void
  onStatusChange: (status: string) => void
}

export default function ResearchFilters({
  activeCategory,
  activeStatus,
  onCategoryChange,
  onStatusChange,
}: ResearchFiltersProps) {
  const allCategories = [{ id: 'all', name: 'All', slug: 'all' }, ...categories]
  const statuses = [
    { label: 'All', value: 'all' },
    { label: 'Published', value: 'published' },
    { label: 'Working Papers', value: 'working-paper' },
  ]

  return (
    <div className="space-y-4 mb-8">
      <div className="flex flex-wrap gap-2">
        {allCategories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => onCategoryChange(cat.slug)}
            className={cn(
              'font-mono text-[10px] tracking-widest uppercase px-4 py-2 transition-all duration-200',
              activeCategory === cat.slug
                ? 'bg-[rgb(var(--surface-2))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))]'
                : 'text-[rgb(var(--text-tertiary))] border border-transparent hover:text-[rgb(var(--text-secondary))]'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        {statuses.map((s) => (
          <button
            key={s.value}
            onClick={() => onStatusChange(s.value)}
            className={cn(
              'font-mono text-[9px] tracking-widest uppercase px-3 py-1.5 transition-all duration-200',
              activeStatus === s.value
                ? 'text-[rgb(var(--gold))] border border-[rgb(var(--gold-subtle))]'
                : 'text-[rgb(var(--text-tertiary))] border border-transparent hover:text-[rgb(var(--text-secondary))]'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
