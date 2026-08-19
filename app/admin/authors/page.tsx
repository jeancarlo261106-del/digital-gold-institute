import { Plus, Edit, Trash2 } from 'lucide-react'
import { authors } from '@/lib/data/authors'
import { formatDate, getInitials } from '@/lib/utils/helpers'

export default function AdminAuthorsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[rgb(var(--text-primary))]">
            Authors
          </h1>
          <p className="font-sans text-sm text-[rgb(var(--text-tertiary))] mt-1">
            {authors.length} research fellows
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[rgb(var(--surface-2))] border border-[rgb(var(--border))] text-[rgb(var(--text-primary))] font-sans text-sm px-4 py-2 hover:border-[rgb(var(--text-secondary))] transition-colors">
          <Plus size={15} strokeWidth={1.5} />
          Add Author
        </button>
      </div>

      <div className="border border-[rgb(var(--border-subtle))] overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgb(var(--border-subtle))]">
              {['Author', 'Role', 'Articles', 'Research Areas', 'Joined', 'Actions'].map((h) => (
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
            {authors.map((author) => (
              <tr
                key={author.id}
                className="hover:bg-[rgb(var(--surface-1))] transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[rgb(var(--surface-3))] border border-[rgb(var(--border))] flex items-center justify-center flex-shrink-0">
                      <span className="font-mono text-[9px] text-[rgb(var(--gold))]">
                        {getInitials(author.name)}
                      </span>
                    </div>
                    <span className="font-sans text-sm text-[rgb(var(--text-primary))] font-medium">
                      {author.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 max-w-xs">
                  <span className="font-sans text-xs text-[rgb(var(--text-secondary))] line-clamp-1">
                    {author.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono text-sm text-[rgb(var(--gold))]">
                    {author.articleCount}
                  </span>
                </td>
                <td className="px-4 py-3 max-w-xs">
                  <span className="font-sans text-xs text-[rgb(var(--text-tertiary))] line-clamp-1">
                    {author.researchAreas.slice(0, 2).join(', ')}
                    {author.researchAreas.length > 2 && '…'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-sans text-xs text-[rgb(var(--text-tertiary))]">
                    {formatDate(author.joinedAt)}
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
