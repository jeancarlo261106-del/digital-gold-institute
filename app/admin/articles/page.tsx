import { Plus, Edit, Trash2 } from 'lucide-react'
import { articles } from '@/lib/data/articles'
import { authors } from '@/lib/data/authors'
import { categories } from '@/lib/data/categories'
import { formatDate } from '@/lib/utils/helpers'
import Badge from '@/components/ui/Badge'

export default function AdminArticlesPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[rgb(var(--text-primary))]">
            Articles
          </h1>
          <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1">
            {articles.length} total articles
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[rgb(var(--surface-2))] border border-[rgb(var(--border))] text-[rgb(var(--text-primary))] font-sans text-sm px-4 py-2 hover:border-[rgb(var(--text-secondary))] transition-colors">
          <Plus size={15} strokeWidth={1.5} />
          Add Article
        </button>
      </div>

      <div className="border border-[rgb(var(--border-subtle))] overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgb(var(--border-subtle))]">
              {['Reference', 'Title', 'Author', 'Category', 'Date', 'Featured', 'Actions'].map((h) => (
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
            {articles.map((article) => {
              const author = authors.find((a) => a.id === article.authorId)
              const category = categories.find((c) => c.id === article.categoryId)
              return (
                <tr
                  key={article.id}
                  className="hover:bg-[rgb(var(--surface-1))] transition-colors"
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-[9px] text-[rgb(var(--gold))]">
                      {article.referenceId}
                    </span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <span className="font-sans text-sm text-[rgb(var(--text-primary))] line-clamp-1">
                      {article.title}
                    </span>
                    <span className="font-mono text-[9px] text-[rgb(var(--text-tertiary))] block">
                      {article.readingTime} min read
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-sans text-sm text-[rgb(var(--text-secondary))]">
                      {author?.name}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {category && <Badge>{category.name}</Badge>}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                      {formatDate(article.publishedAt)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {article.featured && (
                      <span className="font-mono text-[8px] tracking-widest uppercase text-[rgb(var(--gold))]">
                        ★ Featured
                      </span>
                    )}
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
