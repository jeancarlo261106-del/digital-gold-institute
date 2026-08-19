'use client'

import { cn } from '@/lib/utils/helpers'
import { categories } from '@/lib/data/categories'

interface ArticleFiltersProps {
  activeCategory: string
  onCategoryChange: (slug: string) => void
}

export default function ArticleFilters({
  activeCategory,
  onCategoryChange,
}: ArticleFiltersProps) {
  const allCategories = [{ id: 'all', name: 'All', slug: 'all' }, ...categories]

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {allCategories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onCategoryChange(cat.slug)}
          className={cn(
            'font-mono text-[10px] tracking-widest uppercase px-4 py-2 transition-all duration-200',
            activeCategory === cat.slug
              ? 'bg-[rgb(var(--surface-2))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))]'
              : 'text-[rgb(var(--text-tertiary))] border border-transparent hover:text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--border-subtle))]'
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
