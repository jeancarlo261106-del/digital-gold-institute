import { Plus, Edit, Trash2 } from 'lucide-react'
import { categories } from '@/lib/data/categories'
import { articles } from '@/lib/data/articles'

export default function AdminCategoriesPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[rgb(var(--text-primary))]">
            Categories
          </h1>
          <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1">
            {categories.length} categories
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[rgb(var(--surface-2))] border border-[rgb(var(--border))] text-[rgb(var(--text-primary))] font-sans text-sm px-4 py-2 hover:border-[rgb(var(--text-secondary))] transition-colors">
          <Plus size={15} strokeWidth={1.5} />
          Add Category
        </button>
      </div>

      <div className="border border-[rgb(var(--border-subtle))] overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgb(var(--border-subtle))]">
              {['Name', 'Slug', 'Description', 'Articles', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="text-left font-mono text-[9px] tracking-widest uppercase text-[rgb(var(--text-tertiary))] px-4 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgb(var(--border-subtle))]">
            {categories.map((cat) => {
              const articleCount = articles.filter((a) => a.categoryId === cat.id).length
              return (
                <tr
                  key={cat.id}
                  className="hover:bg-[rgb(var(--surface-1))] transition-colors"
                >
                  <td className="px-4 py-3">
                    <span className="font-sans text-sm font-medium text-[rgb(var(--text-primary))]">
                      {cat.name}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-[rgb(var(--gold))]">
                      {cat.slug}
                    </span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <span className="font-sans text-xs text-[rgb(var(--text-tertiary))] line-clamp-2">
                      {cat.description}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-[rgb(var(--gold))]">
                      {articleCount}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        className="text-[rgb(var(--text-tertiary))] hover:text-[rgb(var(--text-primary))] transition-colors"
                        aria-label="Edit"
                      >
                        <Edit size={14} strokeWidth={1.5} />
                      </button>
                      <button
                        className="text-[rgb(var(--text-tertiary))] hover:text-red-500 transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
